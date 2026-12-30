import { randomBytes } from "node:crypto";

export const githubRepository = "eljondala/sainte_marie_des_anges";
export const oauthStateCookie = "cms_oauth_state";

export type AdminAuthConfig = {
  siteUrl: URL;
  clientId: string;
  clientSecret: string;
  allowedUsername: string;
};

type GitHubUser = { login?: string };
type GitHubRepository = {
  permissions?: {
    admin?: boolean;
    maintain?: boolean;
    push?: boolean;
  };
};

export function getAdminAuthConfig(): AdminAuthConfig {
  const siteUrlValue = process.env.CMS_SITE_URL;
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  const allowedUsername = process.env.CMS_ALLOWED_GITHUB_USER;

  if (!siteUrlValue || !clientId || !clientSecret || !allowedUsername) {
    throw new Error(
      "CMS_SITE_URL, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET et CMS_ALLOWED_GITHUB_USER doivent être configurés.",
    );
  }

  const siteUrl = new URL(siteUrlValue);
  if (
    (siteUrl.protocol !== "https:" && siteUrl.hostname !== "localhost") ||
    siteUrl.pathname !== "/" ||
    siteUrl.search ||
    siteUrl.hash
  ) {
    throw new Error("CMS_SITE_URL doit être une origine HTTPS sans chemin.");
  }

  if (!/^[a-zA-Z0-9-]+$/.test(allowedUsername)) {
    throw new Error("CMS_ALLOWED_GITHUB_USER doit être un nom GitHub valide.");
  }

  return {
    siteUrl,
    clientId,
    clientSecret,
    allowedUsername: allowedUsername.toLowerCase(),
  };
}

export function createOAuthState() {
  return randomBytes(32).toString("base64url");
}

export function readCookie(cookieHeader: string | undefined, name: string) {
  const cookie = cookieHeader
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));

  return cookie ? cookie.slice(name.length + 1) : undefined;
}

export function secureJson(value: unknown) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

export async function verifyGitHubUserAccess(
  accessToken: string,
  config: AdminAuthConfig,
) {
  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${accessToken}`,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "Sainte-Marie-des-Anges-CMS",
  };
  const userResponse = await fetch("https://api.github.com/user", {
    headers,
    signal: AbortSignal.timeout(10000),
  });
  if (!userResponse.ok) {
    throw new Error("GitHub could not verify the signed-in user.");
  }

  const user = (await userResponse.json()) as GitHubUser;
  if (
    !user.login ||
    user.login.toLowerCase() !== config.allowedUsername
  ) {
    throw new Error("This GitHub account is not allowed to access the CMS.");
  }

  const repositoryResponse = await fetch(
    `https://api.github.com/repos/${githubRepository}`,
    {
      headers,
      signal: AbortSignal.timeout(10000),
    },
  );
  if (!repositoryResponse.ok) {
    throw new Error("Could not verify GitHub repository permissions.");
  }

  const repository = (await repositoryResponse.json()) as GitHubRepository;
  if (
    !repository.permissions?.push &&
    !repository.permissions?.maintain &&
    !repository.permissions?.admin
  ) {
    throw new Error("This GitHub account does not have write access to the site.");
  }
}
