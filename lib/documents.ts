import content from "../content/documents.json";

export type SiteDocument = {
  title: string;
  file?: string;
};

function isSiteDocument(value: unknown): value is SiteDocument {
  if (!value || typeof value !== "object") return false;

  const document = value as Record<string, unknown>;
  return (
    typeof document.title === "string" &&
    (document.file === undefined ||
      (typeof document.file === "string" &&
        (document.file === "" ||
          (document.file.startsWith("/documents/") &&
            !document.file.includes("\\") &&
            !document.file.split("/").includes("..")))))
  );
}

function parseDocuments(value: unknown): SiteDocument[] {
  if (!Array.isArray(value)) {
    throw new Error("Le fichier content/documents.json doit contenir une liste de documents.");
  }

  const documents: SiteDocument[] = [];
  for (const document of value) {
    if (!isSiteDocument(document)) {
      throw new Error("Un document de content/documents.json contient des champs invalides.");
    }
    documents.push(document);
  }

  return documents;
}

export const siteDocuments = parseDocuments(content.documents);
