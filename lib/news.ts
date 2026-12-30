import content from "../content/actualites.json";

export const newsPageContent = content.page;

export type NewsArticle = {
  title: string;
  date: string;
  summary: string;
  body?: string;
  image?: string;
};

function isNewsArticle(value: unknown): value is NewsArticle {
  if (!value || typeof value !== "object") return false;

  const article = value as Record<string, unknown>;
  return (
    typeof article.title === "string" &&
    typeof article.date === "string" &&
    Number.isFinite(Date.parse(article.date)) &&
    typeof article.summary === "string" &&
    (article.body === undefined || typeof article.body === "string") &&
    (article.image === undefined ||
      (typeof article.image === "string" &&
        (article.image === "" ||
          (article.image.startsWith("/uploads/") &&
            !article.image.includes("\\") &&
            !article.image.split("/").includes("..")))))
  );
}

function parseNewsArticles(value: unknown): NewsArticle[] {
  if (!Array.isArray(value)) {
    throw new Error("Le fichier content/actualites.json doit contenir une liste d’articles.");
  }

  const articles: NewsArticle[] = [];
  for (const article of value) {
    if (!isNewsArticle(article)) {
      throw new Error("Un article de content/actualites.json contient des champs invalides.");
    }
    articles.push(article);
  }

  return articles;
}

export const newsArticles = parseNewsArticles(content.articles);

export function formatNewsDate(value: string) {
  return new Intl.DateTimeFormat("fr-CD", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(value));
}
