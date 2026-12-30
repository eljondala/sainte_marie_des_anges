export function safeNavigationHref(href: string) {
  if (
    href.startsWith("#") ||
    (href.startsWith("/") && !href.startsWith("//") && !href.includes("\\")) ||
    /^https:\/\/[^\s]+$/i.test(href)
  ) {
    return href;
  }

  throw new Error(`Destination de navigation invalide : ${href}`);
}

export function safeExternalHref(href: string) {
  const url = new URL(href);
  if (url.protocol !== "https:") {
    throw new Error(`Lien externe non sécurisé : ${href}`);
  }
  return url.toString();
}

export function safeLocalAssetPath(path: string) {
  if (
    path.startsWith("/") &&
    !path.startsWith("//") &&
    !path.includes("\\") &&
    !path.split("/").includes("..")
  ) {
    return path;
  }

  throw new Error(`Chemin de média invalide : ${path}`);
}
