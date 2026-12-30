"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  formatNewsDate,
  newsArticles,
  newsPageContent,
} from "../../lib/news";

export default function NewsCarousel({ showHeading = true }: { showHeading?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function scrollToIndex(index: number) {
    const track = trackRef.current;
    if (!track || newsArticles.length === 0) return;

    const nextIndex = (index + newsArticles.length) % newsArticles.length;
    const slide = track.children[nextIndex] as HTMLElement | undefined;
    slide?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
    setActiveIndex(nextIndex);
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;

    const slideOffsets = Array.from(track.children).map(
      (child) => (child as HTMLElement).offsetLeft - track.offsetLeft,
    );
    const closestIndex = slideOffsets.reduce(
      (closest, offset, index) =>
        Math.abs(offset - track.scrollLeft) <
        Math.abs(slideOffsets[closest] - track.scrollLeft)
          ? index
          : closest,
      0,
    );
    setActiveIndex(closestIndex);
  }

  return (
    <section
      aria-labelledby={showHeading ? "news-carousel-title" : undefined}
      aria-label={showHeading ? undefined : "Actualités récentes"}
      className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16"
    >
      {showHeading && (
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
              {newsPageContent.eyebrow}
            </p>
            <h2
              id="news-carousel-title"
              className="mt-3 font-serif text-3xl text-burgundy sm:text-4xl"
            >
              {newsPageContent.title}
            </h2>
          </div>
          {newsArticles.length > 1 && (
            <div className="flex gap-2" aria-label="Navigation du carrousel">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                aria-label="Diapositive précédente"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-burgundy/20 bg-paper text-burgundy transition-colors hover:border-burgundy hover:bg-cream"
              >
                <span aria-hidden="true" className="text-2xl leading-none">‹</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                aria-label="Diapositive suivante"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-burgundy/20 bg-paper text-burgundy transition-colors hover:border-burgundy hover:bg-cream"
              >
                <span aria-hidden="true" className="text-2xl leading-none">›</span>
              </button>
            </div>
          )}
        </div>
      )}
      {!showHeading && newsArticles.length > 1 && (
        <div className="mb-4 flex justify-end gap-2" aria-label="Navigation du carrousel">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            aria-label="Diapositive précédente"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-burgundy/20 bg-paper text-burgundy transition-colors hover:border-burgundy hover:bg-cream"
          >
            <span aria-hidden="true" className="text-2xl leading-none">‹</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            aria-label="Diapositive suivante"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-burgundy/20 bg-paper text-burgundy transition-colors hover:border-burgundy hover:bg-cream"
          >
            <span aria-hidden="true" className="text-2xl leading-none">›</span>
          </button>
        </div>
      )}

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Actualités récentes"
        aria-live="polite"
      >
        {newsArticles.map((article, index) => (
          <article
            key={`${article.date}-${article.title}-${index}`}
            className="relative h-[420px] min-w-full snap-start overflow-hidden rounded-sm bg-blue-deep sm:min-w-[85%] lg:min-w-[62%]"
          >
            {article.image ? (
              <Image
                src={article.image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 85vw, 62vw"
                className="object-cover opacity-30"
              />
            ) : (
              <Image
                src="/logo-smardc-couleur.png"
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 85vw, 62vw"
                className="object-contain p-16 opacity-20"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-blue-deep via-blue-deep/90 to-blue/55"
            />
            <div className="absolute inset-x-0 bottom-0 max-w-xl p-6 text-white sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                {formatNewsDate(article.date)} · Province Sainte Marie des Anges · OFM RDC
              </p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl">
                {article.title}
              </h3>
              <p className="mt-4 leading-7 text-white/80">{article.summary}</p>
            </div>
            <span className="sr-only">
              Diapositive {index + 1} sur {newsArticles.length}
            </span>
          </article>
        ))}
      </div>

      {newsArticles.length > 1 && (
        <div className="mt-2 flex justify-center gap-2" aria-label="Choisir une diapositive">
          {newsArticles.map((article, index) => (
            <button
              key={`${article.date}-${article.title}-${index}`}
              type="button"
              onClick={() => scrollToIndex(index)}
              aria-label={`Afficher ${article.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all ${
                activeIndex === index ? "w-8 bg-burgundy" : "w-2 bg-ink/25"
              }`}
            />
          ))}
        </div>
      )}
      {newsArticles.length === 0 && (
        <p className="mt-8 border-l-2 border-[#b58a58] bg-cream p-6 leading-7 text-ink/70">
          {newsPageContent.emptyDescription}
        </p>
      )}
    </section>
  );
}
