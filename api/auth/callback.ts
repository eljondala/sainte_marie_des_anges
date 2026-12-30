import { randomBytes, timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import {
  getAdminAuthConfig,
  oauthStateCookie,
  readCookie,
  secureJson,
  verifyGitHubUserAccess,
} from "../../lib/admin-auth";

type GitHubTokenResponse = {
  access_token?: string;
  expires_in?: number;
  refresh_token?: string;
  refresh_token_expires_in?: number;
  token_type?: string;
  error?: string;
  error_description?: string;
};

function renderPopup(
  response: ServerResponse,
  origin: string,
  result:
    | {
        token: string;
        refresh_token?: string;
        expires_in?: number;
        refresh_token_expires_in?: number;
        token_type?: string;
      }
    | { error: string },
) {
  const nonce = randomBytes(18).toString("base64");
  const isSuccess = "token" in result;
  const message = isSuccess
    ? `authorization:github:success:${JSON.stringify(result)}`
    : `authorization:github:error:${JSON.stringify({ message: result.error })}`;

  response.statusCode = isSuccess ? 200 : 401;
  response.setHeader("Content-Type", "text/html; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Referrer-Policy", "no-referrer");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader(
    "Content-Security-Policy",
    `default-src 'none'; script-src 'nonce-${nonce}'; base-uri 'none'; frame-ancestors 'none'`,
  );
  response.end(`<!doctype html>
<html lang="fr">
  <head><meta charset="utf-8"><title>Connexion CMS</title></head>
  <body>
    <p id="status">Finalisation de la connexion…</p>
    <script nonce="${nonce}">
      const targetOrigin = ${secureJson(origin)};
      const resultMessage = ${secureJson(message)};
      const status = document.getElementById("status");
      if (!window.opener) {
        status.textContent = "La fenêtre de connexion a été fermée.";
      } else {
        const handleHandshake = (event) => {
          if (
            event.source !== window.opener ||
            event.origin !== targetOrigin ||
            event.data !== "authorizing:github"
          ) return;
          window.removeEventListener("message", handleHandshake);
          window.opener.postMessage(resultMessage, targetOrigin);
          window.close();
        };
        window.addEventListener("message", handleHandshake);
        window.opener.postMessage("authorizing:github", targetOrigin);
      }
    </script>
  </body>
</html>`);
}

function statesMatch(expected: string | undefined, received: string | null) {
  if (!expected || !received) return false;

  const expectedBuffer = Buffer.from(expected);
  const receivedBuffer = Buffer.from(received);
  return (
    expectedBuffer.length === receivedBuffer.length &&
    timingSafeEqual(expectedBuffer, receivedBuffer)
  );
}

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse,
) {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Referrer-Policy", "no-referrer");
  response.setHeader("X-Content-Type-Options", "nosniff");

  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    response.statusCode = 405;
    response.end("Method not allowed.");
    return;
  }

  let config;
  try {
    config = getAdminAuthConfig();
  } catch (error) {
    console.error("CMS OAuth callback is not configured.", error);
    response.statusCode = 500;
    response.end("CMS authentication is not configured.");
    return;
  }

  const requestUrl = new URL(request.url ?? "/", config.siteUrl);
  const expectedState = readCookie(
    request.headers.cookie,
    oauthStateCookie,
  );
  const stateCookie = `${oauthStateCookie}=; Path=/api/auth; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
  response.setHeader("Set-Cookie", stateCookie);

  if (
    !statesMatch(expectedState, requestUrl.searchParams.get("state")) ||
    requestUrl.searchParams.has("error")
  ) {
    renderPopup(
      response,
      config.siteUrl.origin,
      { error: "La vérification de la connexion GitHub a échoué." },
    );
    return;
  }

  const code = requestUrl.searchParams.get("code");
  if (!code) {
    renderPopup(
      response,
      config.siteUrl.origin,
      { error: "GitHub n’a pas fourni de code d’autorisation." },
    );
    return;
  }

  try {
    const tokenResponse = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          client_id: config.clientId,
          client_secret: config.clientSecret,
          code,
          redirect_uri: `${config.siteUrl.origin}/api/auth/callback`,
        }),
        signal: AbortSignal.timeout(10000),
      },
    );
    const tokenData = (await tokenResponse.json()) as GitHubTokenResponse;
    if (!tokenResponse.ok || !tokenData.access_token) {
      throw new Error(
        tokenData.error_description ?? tokenData.error ?? "GitHub token exchange failed.",
      );
    }

    await verifyGitHubUserAccess(tokenData.access_token, config);

    renderPopup(response, config.siteUrl.origin, {
      token: tokenData.access_token,
      refresh_token: tokenData.refresh_token,
      expires_in: tokenData.expires_in,
      refresh_token_expires_in: tokenData.refresh_token_expires_in,
      token_type: tokenData.token_type,
    });
  } catch (error) {
    console.error("CMS GitHub authentication failed.", error);
    renderPopup(
      response,
      config.siteUrl.origin,
      { error: "La connexion GitHub ou la vérification des droits a échoué." },
    );
  }
}
