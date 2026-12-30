import type { IncomingMessage, ServerResponse } from "node:http";
import {
  createOAuthState,
  getAdminAuthConfig,
  oauthStateCookie,
} from "../lib/admin-auth";

export default function handler(
  request: IncomingMessage,
  response: ServerResponse,
) {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");

  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    response.statusCode = 405;
    response.end("Method not allowed.");
    return;
  }

  try {
    const config = getAdminAuthConfig();
    const requestUrl = new URL(request.url ?? "/", config.siteUrl);
    const provider = requestUrl.searchParams.get("provider");
    const siteId = requestUrl.searchParams.get("site_id");

    if (provider !== "github" || siteId !== config.siteUrl.hostname) {
      response.statusCode = 400;
      response.end("Invalid CMS authentication request.");
      return;
    }

    const state = createOAuthState();
    const authorizationUrl = new URL(
      "https://github.com/login/oauth/authorize",
    );
    authorizationUrl.searchParams.set("client_id", config.clientId);
    authorizationUrl.searchParams.set(
      "redirect_uri",
      `${config.siteUrl.origin}/api/auth/callback`,
    );
    authorizationUrl.searchParams.set("scope", "offline_access");
    authorizationUrl.searchParams.set("state", state);
    authorizationUrl.searchParams.set("allow_signup", "false");

    response.statusCode = 302;
    response.setHeader(
      "Set-Cookie",
      `${oauthStateCookie}=${state}; Path=/api/auth; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
    );
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("Location", authorizationUrl.toString());
    response.end();
  } catch (error) {
    console.error("CMS OAuth initialization failed.", error);
    response.statusCode = 500;
    response.end("CMS authentication is not configured.");
  }
}
