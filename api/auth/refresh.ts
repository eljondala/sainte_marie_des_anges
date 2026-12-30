import type { IncomingMessage, ServerResponse } from "node:http";
import {
  getAdminAuthConfig,
  verifyGitHubUserAccess,
} from "../../lib/admin-auth";

type GitHubTokenResponse = {
  access_token?: string;
  expires_in?: number;
  refresh_token?: string;
  refresh_token_expires_in?: number;
  error?: string;
  error_description?: string;
};

async function readRequestBody(request: IncomingMessage) {
  const chunks: Buffer[] = [];
  let size = 0;

  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > 8192) {
      throw new Error("Refresh request is too large.");
    }
    chunks.push(buffer);
  }

  return Buffer.concat(chunks).toString("utf8");
}

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse,
) {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Content-Type", "application/json; charset=utf-8");

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    response.statusCode = 405;
    response.end(JSON.stringify({ error: "Method not allowed." }));
    return;
  }

  let config;
  try {
    config = getAdminAuthConfig();
  } catch (error) {
    console.error("CMS token refresh is not configured.", error);
    response.statusCode = 503;
    response.end(JSON.stringify({ error: "CMS authentication is not configured." }));
    return;
  }

  if (
    request.headers.origin !== config.siteUrl.origin ||
    !request.headers["content-type"]?.startsWith(
      "application/x-www-form-urlencoded",
    )
  ) {
    response.statusCode = 403;
    response.end(JSON.stringify({ error: "Invalid token refresh request." }));
    return;
  }

  try {
    const requestUrl = new URL(request.url ?? "/", config.siteUrl);
    if (requestUrl.searchParams.get("site_id") !== config.siteUrl.hostname) {
      response.statusCode = 400;
      response.end(JSON.stringify({ error: "Invalid CMS site." }));
      return;
    }

    const form = new URLSearchParams(await readRequestBody(request));
    const refreshToken = form.get("refresh_token");
    if (!refreshToken || refreshToken.length > 4096) {
      response.statusCode = 400;
      response.end(JSON.stringify({ error: "Invalid refresh token." }));
      return;
    }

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
          grant_type: "refresh_token",
          refresh_token: refreshToken,
        }),
        signal: AbortSignal.timeout(10000),
      },
    );
    const tokenData = (await tokenResponse.json()) as GitHubTokenResponse;
    if (!tokenResponse.ok || !tokenData.access_token) {
      throw new Error(
        tokenData.error_description ?? tokenData.error ?? "GitHub token refresh failed.",
      );
    }

    await verifyGitHubUserAccess(tokenData.access_token, config);
    response.statusCode = 200;
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    response.end(
      JSON.stringify({
        token: tokenData.access_token,
        refresh_token: tokenData.refresh_token,
        expires_in: tokenData.expires_in,
        refresh_token_expires_in: tokenData.refresh_token_expires_in,
      }),
    );
  } catch (error) {
    console.error("CMS GitHub token refresh failed.", error);
    response.statusCode = 401;
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    response.end(JSON.stringify({ error: "La reconnexion à GitHub a échoué." }));
  }
}
