import type { Metadata } from "next";
import Link from "next/link";
import content from "../../content/dons.json";
import siteContent from "../../content/site.json";

export const metadata: Metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
  alternates: {
    canonical: "/dons",
  },
};

export default function DonationsPage() {
  return (
    <>
      <section className="bg-cream px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
            {content.hero.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-burgundy sm:text-6xl">
            {content.hero.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/75">
            {content.hero.description}
          </p>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
                {content.project.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl text-burgundy">
                {content.project.title}
              </h2>
              <p className="mt-5 leading-7 text-ink/75">
                {content.project.numberLabel} <strong>{content.project.number}</strong>
              </p>
              <p className="mt-4 leading-7 text-ink/75">
                {content.project.formInstruction}{" "}
                <Link
                  href={`mailto:${content.project.email}`}
                  className="font-semibold text-blue underline underline-offset-4"
                >
                  {content.project.email}
                </Link>
                .
              </p>
              <p className="mt-4 text-sm leading-6 text-ink/70">
                {content.project.contact}
              </p>
              <p className="mt-6 border-l-2 border-[#b58a58] pl-4 text-sm leading-6 text-ink/70">
                {content.project.notice}
              </p>
              <Link
                href={`mailto:${siteContent.footer.email}?subject=${encodeURIComponent(content.hero.title)}`}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-sm bg-blue px-6 font-semibold text-white transition-colors hover:bg-blue-deep"
              >
                {content.project.contactButton}
              </Link>
            </div>

            <div className="rounded-sm border border-burgundy/10 bg-cream p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-burgundy">
                {content.bank.title}
              </h2>
              <dl className="mt-6 grid content-start gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink/55">
                    {content.bank.bankLabel}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-ink">
                    {content.bank.bank}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink/55">
                    {content.bank.holderLabel}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-ink">
                    {content.bank.holder}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink/55">
                    {content.bank.accountLabel}
                  </dt>
                  <dd className="mt-1 break-all font-mono text-sm leading-6 text-ink">
                    {content.bank.account}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink/55">
                    {content.bank.swiftLabel}
                  </dt>
                  <dd className="mt-1 font-mono text-sm leading-6 text-ink">
                    {content.bank.swift}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink/55">
                    {content.bank.ibanLabel}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-ink">
                    {content.bank.iban}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink/55">
                    {content.bank.bankAddressLabel}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-ink">
                    {content.bank.bankAddress[0]}
                    <br />
                    {content.bank.bankAddress[1]}
                    <br />
                    {content.bank.bankPhoneLabel} :{" "}
                    <Link
                      href={`tel:${content.bank.bankPhoneHref}`}
                      className="text-blue underline underline-offset-4"
                    >
                      {content.bank.bankPhone}
                    </Link>
                    <br />
                    {content.bank.faxLabel} : {content.bank.fax}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink/55">
                    {content.bank.holderAddressLabel}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-ink">
                    {content.bank.holderAddress[0]}
                    <br />
                    {content.bank.holderAddress[1]}
                    <br />
                    {content.bank.holderAddress[2]}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
