import Image from "next/image";
import Link from "next/link";
import ContactForm from "./components/contact-form";
import NewsCarousel from "./components/news-carousel";
import { siteDocuments } from "../lib/documents";
import { newsArticles } from "../lib/news";
import homeContent from "../content/home.json";
import presenceContent from "../content/presence.json";
import siteContent from "../content/site.json";
import { safeLocalAssetPath } from "../lib/site-content";

const cardClass =
  "rounded-sm border border-burgundy/10 bg-paper p-6 shadow-[0_8px_30px_rgba(36,38,33,0.04)]";

function SectionHeading({
  eyebrow,
  title,
  description,
  inverted = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  inverted?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.18em] ${
          inverted ? "text-white/70" : "text-blue"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-serif text-3xl leading-tight sm:text-4xl ${
          inverted ? "text-white" : "text-burgundy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 leading-7 ${
            inverted ? "text-white/75" : "text-ink/70"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  const [fraternityStats, parishStats, brotherStats] =
    presenceContent.statistics;

  return (
    <>
      <section
        id="accueil"
        className="relative isolate overflow-hidden bg-[#fbf8f1] text-ink"
      >
        <div
          aria-hidden="true"
          className="absolute right-[-8rem] top-[-10rem] -z-10 h-[32rem] w-[32rem] rounded-full border border-[#b58a58]/15 sm:h-[42rem] sm:w-[42rem]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7548] sm:text-sm">
              {homeContent.hero.eyebrow}
            </p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.08] text-burgundy sm:text-6xl lg:text-7xl">
              {homeContent.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
              {homeContent.hero.body}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#a-propos"
                className="inline-flex min-h-12 items-center justify-center rounded-sm bg-burgundy px-6 font-semibold text-white transition-colors hover:bg-[#602724]"
              >
                {homeContent.hero.discover}
              </Link>
              <Link
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-sm border border-burgundy/30 px-6 font-semibold text-burgundy transition-colors hover:bg-white"
              >
                {homeContent.hero.contact}
              </Link>
            </div>
          </div>
          <div className="mx-auto flex h-52 w-52 items-center justify-center rounded-full border border-[#b58a58]/35 bg-white p-8 shadow-[0_18px_50px_rgba(114,47,43,0.12)] sm:h-64 sm:w-64 sm:p-10">
            <Image
              src={safeLocalAssetPath(siteContent.brand.logo)}
              alt={siteContent.brand.logoAlt}
              width={600}
              height={600}
              priority
              className="h-full w-full rounded-full object-contain"
            />
          </div>
        </div>
        <div className="border-y border-[#b58a58]/25 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-[#b58a58]/20 px-5 py-5 text-center sm:px-8 lg:px-10">
            <Link
              href="/presence#fraternites"
              aria-label={`Afficher la liste des ${fraternityStats.label.toLowerCase()}`}
              className="rounded-sm transition-colors hover:bg-cream focus-visible:outline-blue"
            >
              <p className="font-serif text-2xl text-burgundy sm:text-3xl">{fraternityStats.value}</p>
              <p className="mt-1 text-[11px] text-ink/60 sm:text-sm">{fraternityStats.label.toLowerCase()}</p>
            </Link>
            <Link
              href="/presence#paroisses"
              aria-label={`Afficher la liste des ${parishStats.label.toLowerCase()}`}
              className="rounded-sm transition-colors hover:bg-cream focus-visible:outline-blue"
            >
              <p className="font-serif text-2xl text-burgundy sm:text-3xl">{parishStats.value}</p>
              <p className="mt-1 text-[11px] text-ink/60 sm:text-sm">{parishStats.label.toLowerCase()}</p>
            </Link>
            <Link
              href="/presence#freres"
              aria-label={`Afficher les informations sur les ${brotherStats.label.toLowerCase()}`}
              className="rounded-sm transition-colors hover:bg-cream focus-visible:outline-blue"
            >
              <p className="font-serif text-2xl text-burgundy sm:text-3xl">{brotherStats.value}</p>
              <p className="mt-1 text-[11px] text-ink/60 sm:text-sm">{brotherStats.label.toLowerCase()}</p>
            </Link>
          </div>
        </div>
      </section>

      <section id="a-propos" className="bg-paper px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
              {homeContent.about.eyebrow}
            </p>
            <h2 className="mt-4 max-w-sm font-serif text-4xl leading-tight text-burgundy sm:text-5xl">
              {homeContent.about.title}
            </h2>
          </div>
          <div className="self-center">
            <p className="text-lg leading-8 text-ink/85 sm:text-xl sm:leading-9">
              {homeContent.about.paragraphs[0]}
            </p>
            <p className="mt-5 leading-7 text-ink/70">
              {homeContent.about.paragraphs[1]}
            </p>
          </div>
        </div>
      </section>

      <section
        id="presence"
        className="border-y border-burgundy/10 bg-cream px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow={homeContent.presence.eyebrow}
            title={homeContent.presence.title}
            description={homeContent.presence.description}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className={cardClass}>
              <Link
                href="#liste-fraternites"
                aria-label={`Afficher la liste des ${fraternityStats.label.toLowerCase()}`}
                className="inline-block rounded-sm transition-colors hover:text-blue focus-visible:outline-blue"
              >
                <p className="font-serif text-5xl text-burgundy sm:text-6xl">{fraternityStats.value}</p>
                <h3 className="mt-3 font-serif text-2xl text-ink">{fraternityStats.label}</h3>
              </Link>
              <p className="mt-3 leading-7 text-ink/70">
                {homeContent.presence.fraternitiesDescription}
              </p>
            </article>
            <article className={cardClass}>
              <Link
                href="#liste-paroisses"
                aria-label={`Afficher la liste des ${parishStats.label.toLowerCase()}`}
                className="inline-block rounded-sm transition-colors hover:text-burgundy focus-visible:outline-blue"
              >
                <p className="font-serif text-5xl text-blue sm:text-6xl">{parishStats.value}</p>
                <h3 className="mt-3 font-serif text-2xl text-ink">{parishStats.label}</h3>
              </Link>
              <p className="mt-3 leading-7 text-ink/70">
                {homeContent.presence.parishesDescription}
              </p>
            </article>
          </div>
          <div id="liste-fraternites" className="mt-12 scroll-mt-32">
            <h3 className="font-serif text-3xl text-burgundy">
              {homeContent.presence.fraternitiesListTitle}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-ink/70">
              {homeContent.presence.fraternitiesListDescription}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {presenceContent.fraternities.items.map((fraternity) => (
                <li
                  key={fraternity}
                  className="border-l-2 border-[#b58a58] bg-paper p-4 text-sm leading-6 text-ink/80"
                >
                  {fraternity}
                </li>
              ))}
            </ul>
          </div>
          <div id="liste-paroisses" className="mt-12 scroll-mt-32">
            <h3 className="font-serif text-3xl text-burgundy">
              {homeContent.presence.parishesListTitle}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-ink/70">
              {homeContent.presence.parishesListDescription}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {presenceContent.parishes.items.map((parish) => (
                <li
                  key={parish}
                  className="border-l-2 border-blue bg-paper p-4 text-sm leading-6 text-ink/80"
                >
                  {parish}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-sm bg-blue-deep p-7 text-white sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/65">
              {homeContent.provincialMessage.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
              {homeContent.provincialMessage.title}
            </h2>
            <p className="mt-5 leading-7 text-white/80">
              {homeContent.provincialMessage.body}
            </p>
          </article>
          <article
            id="vocations"
            className="flex flex-col justify-center rounded-sm border border-burgundy/10 bg-cream p-7 sm:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
              {homeContent.vocation.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-burgundy sm:text-4xl">
              {homeContent.vocation.title}
            </h2>
            <p className="mt-4 leading-7 text-ink/70">
              {homeContent.vocation.body}
            </p>
            <Link
              href={`mailto:${siteContent.footer.email}?subject=${encodeURIComponent(homeContent.vocation.subject)}`}
              className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-blue hover:text-blue-deep"
            >
              {homeContent.vocation.contact} <span aria-hidden="true">→</span>
            </Link>
          </article>
        </div>
      </section>

      <section id="formation" className="bg-cream px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow={homeContent.formation.eyebrow}
            title={homeContent.formation.title}
            description={homeContent.formation.description}
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeContent.formation.stages.map((stage) => (
              <li
                key={stage.step}
                className="flex min-h-36 flex-col justify-between border-t-2 border-blue bg-paper p-6"
              >
                <span className="text-xs font-semibold text-blue">
                  {stage.label}
                </span>
                <span className="font-serif text-2xl text-burgundy">{stage.step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="commissions" className="bg-paper px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow={homeContent.commissions.eyebrow}
            title={homeContent.commissions.title}
            description={homeContent.commissions.description}
          />
          <h3 className="mt-10 font-serif text-2xl text-burgundy">
            {homeContent.commissions.listTitle}
          </h3>
          <div className="mt-4 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
            {homeContent.commissions.items.map((commission) => (
              <article
                key={commission.number}
                className="border-t border-burgundy/20 py-6"
              >
                <p className="text-xs font-semibold tracking-[0.14em] text-blue">
                  {commission.number}
                </p>
                <h3 className="mt-3 font-serif text-xl leading-snug text-burgundy">
                  {commission.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  {commission.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="projets"
        className="border-y border-burgundy/10 bg-cream px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
          <SectionHeading
            eyebrow={homeContent.projects.eyebrow}
            title={homeContent.projects.title}
            description={homeContent.projects.description}
          />
          <div className="grid gap-4 sm:grid-cols-3 md:pt-1">
            {homeContent.projects.items.map((project) => (
              <div
                key={project.title}
                className="border-l-2 border-[#b58a58] bg-paper p-5"
              >
                <h3 className="font-serif text-xl leading-snug text-burgundy">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink/70">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="documents" className="bg-blue-deep px-5 py-16 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow={homeContent.documents.eyebrow}
            title={homeContent.documents.title}
            description={homeContent.documents.description}
            inverted
          />
          <div className="space-y-3">
            {siteDocuments.map((document) => (
              <div
                key={document.title}
                className="flex items-start gap-4 border-b border-white/20 py-4"
              >
                <span aria-hidden="true" className="font-serif text-xl text-[#ead7bd]">
                  ↗
                </span>
                {document.file ? (
                  <Link
                    href={document.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-7 text-white/85 underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    {document.title}
                  </Link>
                ) : (
                  <p className="leading-7 text-white/85">{document.title}</p>
                )}
              </div>
            ))}
            <Link
              href={`mailto:${siteContent.footer.email}?subject=${encodeURIComponent(homeContent.documents.contact)}`}
              className="mt-4 inline-flex items-center gap-3 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              {homeContent.documents.contact}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="actualites" className="bg-paper px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow={homeContent.news.eyebrow}
            title={homeContent.news.title}
            description={homeContent.news.description}
          />
          {newsArticles.length > 0 ? (
            <NewsCarousel showHeading={false} />
          ) : (
            <div className="mt-8 border-l-2 border-[#b58a58] bg-cream p-6 sm:p-8">
              <h3 className="font-serif text-2xl text-burgundy">
                {homeContent.news.emptyTitle}
              </h3>
              <p className="mt-3 max-w-2xl leading-7 text-ink/70">
                {homeContent.news.emptyDescription}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-cream px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
              {homeContent.donation.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-burgundy sm:text-4xl">
              {homeContent.donation.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-ink/70">
              {homeContent.donation.description}
            </p>
          </div>
          <Link
            href="/dons"
            className="inline-flex min-h-12 items-center justify-center rounded-sm bg-blue px-6 font-semibold text-white transition-colors hover:bg-blue-deep"
          >
            {homeContent.donation.button}
          </Link>
        </div>
      </section>

      <section id="contact" className="bg-paper px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
              {homeContent.contact.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl text-burgundy">
              {homeContent.contact.title}
            </h2>
            <address className="mt-6 text-sm not-italic leading-7 text-ink/75">
              {siteContent.footer.address.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </address>
            <div className="mt-5 flex flex-col items-start gap-2 text-sm">
              <Link
                href={`mailto:${siteContent.footer.email}`}
                className="text-blue underline underline-offset-4"
              >
                {siteContent.footer.email}
              </Link>
              <Link
                href={`tel:${siteContent.footer.phone.replace(/\s/g, "")}`}
                className="text-blue underline underline-offset-4"
              >
                {siteContent.footer.phone}
              </Link>
            </div>
            <div className="mt-8 border-t border-burgundy/15 pt-6">
              <h3 className="font-serif text-xl text-burgundy">
                {homeContent.contact.servicesTitle}
              </h3>
              <p className="mt-3 text-sm leading-6 text-ink/70">
                {homeContent.contact.servicesDescription}
              </p>
            </div>
          </div>
          <div className="rounded-sm border border-burgundy/10 bg-cream p-5 sm:p-8">
            <h3 className="font-serif text-2xl text-burgundy">
              {homeContent.contact.formTitle}
            </h3>
            <ContactForm
              labels={homeContent.contact.form}
              recipient={siteContent.footer.email}
            />
          </div>
        </div>
      </section>
    </>
  );
}
