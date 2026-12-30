import type { Metadata } from "next";
import Image from "next/image";
import {
  formatNewsDate,
  newsArticles,
  newsPageContent,
} from "../../lib/news";

export const metadata: Metadata = {
  title: newsPageContent.title,
  description: newsPageContent.description,
  alternates: {
    canonical: "/actualites",
  },
};

export default function NewsPage() {
  return (
    <div className="bg-[#fbf8f1] text-ink">
      <header className="border-b border-burgundy/10 bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
            {newsPageContent.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-burgundy sm:text-5xl">
            {newsPageContent.title}
          </h1>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        {newsArticles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {newsArticles.map((article, index) => (
              <article
                key={`${article.date}-${article.title}-${index}`}
                className="border border-burgundy/10 bg-paper p-6"
              >
                {article.image && (
                  <div className="relative mb-5 aspect-[16/9] overflow-hidden bg-cream">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue">
                  {formatNewsDate(article.date)}
                </p>
                <h2 className="mt-3 font-serif text-2xl text-burgundy">
                  {article.title}
                </h2>
                <p className="mt-3 leading-7 text-ink/75">{article.summary}</p>
                {article.body && (
                  <p className="mt-4 whitespace-pre-line leading-7 text-ink/70">
                    {article.body}
                  </p>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="border-l-2 border-[#b58a58] bg-paper p-6">
            <h2 className="font-serif text-2xl text-burgundy">
              {newsPageContent.emptyTitle}
            </h2>
            <p className="mt-3 leading-7 text-ink/70">
              {newsPageContent.emptyDescription}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
