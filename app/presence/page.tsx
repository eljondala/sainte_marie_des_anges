import type { Metadata } from "next";
import Link from "next/link";
import content from "../../content/presence.json";

export const metadata: Metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
  alternates: {
    canonical: "/presence",
  },
};

export default function PresencePage() {
  return (
    <div className="bg-[#fbf8f1] text-ink">
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
            {content.page.eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-burgundy sm:text-5xl lg:text-6xl">
            {content.page.title}
          </h1>
          <p className="mt-5 text-base leading-7 text-ink/75 sm:text-lg">
            {content.page.description}
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {content.statistics.map((statistic, index) => (
            <div
              key={statistic.label}
              className="rounded-sm border border-burgundy/10 bg-paper p-6 shadow-[0_8px_30px_rgba(36,38,33,0.04)]"
            >
              <p
                className={`font-serif text-5xl ${
                  index === 1 ? "text-blue" : "text-burgundy"
                }`}
              >
                {statistic.value}
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.14em] text-ink/65">
                {statistic.label}
              </p>
              <p className="mt-3 text-sm leading-6 text-ink/70">
                {statistic.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="fraternites" className="bg-paper px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
              {content.fraternities.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl text-burgundy sm:text-4xl">
              {content.fraternities.title}
            </h2>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.fraternities.items.map((fraternity) => (
              <li
                key={fraternity}
                className="border-l-2 border-[#b58a58] bg-white p-4 text-sm leading-6 text-ink/80"
              >
                {fraternity}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="paroisses" className="bg-[#f4efe6] px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
              {content.parishes.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl text-burgundy sm:text-4xl">
              {content.parishes.title}
            </h2>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.parishes.items.map((parish) => (
              <li
                key={parish}
                className="border-l-2 border-blue bg-white p-4 text-sm leading-6 text-ink/80"
              >
                {parish}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="freres" className="bg-paper px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
              {content.brothers.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl text-burgundy sm:text-4xl">
              {content.brothers.title}
            </h2>
          </div>

          <div className="space-y-5 text-base leading-7 text-ink/75">
            {content.brothers.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <div className="pt-3">
              <Link
                href="/#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-sm bg-burgundy px-6 font-semibold text-white transition-colors hover:bg-[#602724]"
              >
                {content.brothers.contact}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
