import Image from "next/image";
import { CheckCircle2, type LucideIcon } from "lucide-react";
import { Container, CTASection, PageHero, SectionHeading } from "./ui";

export type IndustrySection = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export type IndustryLayoutDict = {
  reasonsEyebrow: string;
  reasonsTitle: string;
  reasonsIntro: string;
  capabilitiesEyebrow: string;
  capabilitiesTitle: string;
  capabilitiesIntro: string;
  galleryEyebrow: string;
  materialsEyebrow: string;
  materialsTitle: string;
  materialsIntro: string;
  specsEyebrow: string;
  specsTitle: string;
  faqEyebrow: string;
  faqTitle: string;
  faqIntro: string;
};

const DEFAULT_LAYOUT: IndustryLayoutDict = {
  reasonsEyebrow: "Zakaj MOH",
  reasonsTitle: "Naša vrednost za to panogo",
  reasonsIntro: "Naše zmogljivosti, prevedene v jezik vaše panoge.",
  capabilitiesEyebrow: "Zmogljivosti",
  capabilitiesTitle: "Tipične komponente in storitve",
  capabilitiesIntro: "Spodaj so primeri kosov in storitev, ki jih dobavljamo v tej panogi.",
  galleryEyebrow: "Galerija",
  materialsEyebrow: "Materiali",
  materialsTitle: "Tipični materiali",
  materialsIntro: "Materiali, ki jih najpogosteje obdelujemo za to panogo. Specifične zlitine se določijo po RFQ.",
  specsEyebrow: "Specifikacije",
  specsTitle: "Tehnične karakteristike",
  faqEyebrow: "Pogosta vprašanja",
  faqTitle: "Pogosta vprašanja za to panogo",
  faqIntro: "Hitri odgovori na vprašanja, ki jih najpogosteje dobimo iz povpraševanj v tej panogi.",
};

export type IndustryLandingProps = {
  eyebrow: string;
  title: string;
  intro: string;
  reasons: IndustrySection[];
  capabilities: { title: string; body: string }[];
  materials: string[];
  specs: { label: string; value: string }[];
  faq?: { q: string; a: string }[];
  imageSrc: string;
  imageAlt: string;
  ctaNote?: string;
  gallery?: { src: string; alt: string }[];
  galleryTitle?: string;
  galleryIntro?: string;
  layout?: IndustryLayoutDict;
  lang?: string;
  ctaSectionDict?: { title: string; body: string; buttonPrimary: string };
};

export function IndustryLanding({
  eyebrow,
  title,
  intro,
  reasons,
  capabilities,
  materials,
  specs,
  faq,
  imageSrc,
  imageAlt,
  ctaNote,
  gallery,
  galleryTitle = "Galerija primerov",
  galleryIntro,
  layout = DEFAULT_LAYOUT,
  lang,
  ctaSectionDict,
}: IndustryLandingProps) {
  const L = layout;
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />

      {/* Why MOH for this industry */}
      <section>
        <Container className="py-20 sm:py-24">
          <SectionHeading
            eyebrow={L.reasonsEyebrow}
            title={L.reasonsTitle}
            intro={L.reasonsIntro}
            center
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reasons.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-xl border border-border bg-surface p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Capabilities + image */}
      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={L.capabilitiesEyebrow}
                title={L.capabilitiesTitle}
                intro={L.capabilitiesIntro}
              />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {capabilities.map((c) => (
                  <li key={c.title} className="rounded-lg border border-border bg-background p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <div>
                        <p className="text-sm font-semibold">{c.title}</p>
                        <p className="mt-1 text-xs text-muted">{c.body}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-background lg:col-span-5">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Gallery */}
      {gallery && gallery.length > 0 && (
        <section className="border-t border-border">
          <Container className="py-20 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                <span className="h-px w-6 bg-brand" /> {L.galleryEyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {galleryTitle}
              </h2>
              {galleryIntro && <p className="mt-4 text-base text-muted">{galleryIntro}</p>}
            </div>
            <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {gallery.map((img) => (
                <div
                  key={img.src}
                  className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-surface"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden
                  />
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Materials + specs */}
      <section className="border-t border-border">
        <Container className="py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={L.materialsEyebrow}
                title={L.materialsTitle}
                intro={L.materialsIntro}
              />
              <ul className="mt-8 flex flex-wrap gap-2">
                {materials.map((m) => (
                  <li
                    key={m}
                    className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <SectionHeading eyebrow={L.specsEyebrow} title={L.specsTitle} />
              <dl className="mt-8 divide-y divide-border rounded-xl border border-border bg-surface">
                {specs.map(({ label, value }) => (
                  <div
                    key={label}
                    className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_2fr] sm:items-center sm:gap-6"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      {label}
                    </dt>
                    <dd className="text-base font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      {faq && faq.length > 0 && (
        <section className="border-t border-border bg-surface">
          <Container className="py-20 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                <span className="h-px w-6 bg-brand" /> {L.faqEyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {L.faqTitle}
              </h2>
              <p className="mt-4 text-base text-muted">{L.faqIntro}</p>
            </div>
            <div className="mx-auto mt-12 max-w-3xl space-y-3">
              {faq.map((item, i) => (
                <details
                  key={i}
                  className="group rounded-xl border border-border bg-background open:border-brand/40 open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 sm:p-6">
                    <span className="text-base font-semibold leading-snug">{item.q}</span>
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand transition-transform group-open:rotate-45">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="h-3.5 w-3.5">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </summary>
                  <div className="border-t border-border px-5 pb-5 pt-4 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Industry-specific closing note */}
      {ctaNote && (
        <section className="border-t border-border bg-brand-soft">
          <Container className="py-12">
            <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-foreground">
              {ctaNote}
            </p>
          </Container>
        </section>
      )}

      <CTASection lang={lang} dict={ctaSectionDict} />
    </>
  );
}
