import type { LucideIcon } from "lucide-react";
import { Container, CTASection, Faq, PageHero, PhotoFrame, Title } from "./ui";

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
  materialsIntro: "Materiali, ki jih najpogosteje obdelujemo za to panogo. Druge zlitine obdelujemo po potrebah kupca.",
  specsEyebrow: "Specifikacije",
  specsTitle: "Tehnične karakteristike",
  faqEyebrow: "Pogosta vprašanja",
  faqTitle: "Pogosta vprašanja za to panogo",
  faqIntro: "Hitri odgovori na vprašanja, ki jih najpogosteje dobimo iz povpraševanj v tej panogi.",
};

export type IndustryLandingProps = {
  eyebrow?: string;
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
  layout = DEFAULT_LAYOUT,
  lang,
  ctaSectionDict,
}: IndustryLandingProps) {
  const L = layout;
  return (
    <>
      <PageHero title={title} intro={intro} image={imageSrc} imageAlt={imageAlt} />

      {/* Why MOH for this industry */}
      <section>
        <Container className="py-20 sm:py-24">
          <Title center>{L.reasonsTitle}</Title>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {reasons.map(({ title, body }) => (
              <div key={title} className="border-t-4 border-brand pt-6">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Capabilities + photo */}
      <section className="bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Title>{L.capabilitiesTitle}</Title>
              <ul className="mt-8 space-y-5">
                {capabilities.map((c) => (
                  <li key={c.title} className="border-l-4 border-brand pl-4">
                    <p className="font-semibold">{c.title}</p>
                    <p className="mt-1 text-sm text-muted">{c.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <PhotoFrame src={imageSrc} alt={imageAlt} />
          </div>
        </Container>
      </section>

      {/* Materials + specs */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Title>{L.materialsTitle}</Title>
              <ul className="mt-8 space-y-2">
                {materials.map((m) => (
                  <li key={m} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <Title>{L.specsTitle}</Title>
              <table className="mt-8 w-full text-left">
                <tbody>
                  {specs.map(({ label, value }) => (
                    <tr key={label} className="border-b border-border odd:bg-surface">
                      <th scope="row" className="w-2/5 px-4 py-4 align-top font-semibold">
                        {label}
                      </th>
                      <td className="px-4 py-4 text-muted">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      {faq && faq.length > 0 && (
        <section className="bg-surface">
          <Container className="py-20 sm:py-24">
            <Faq title={L.faqTitle} items={faq} />
          </Container>
        </section>
      )}

      {ctaNote && (
        <Container className="pt-16">
          <p className="mx-auto max-w-3xl border-l-4 border-brand pl-5 leading-relaxed text-muted">
            {ctaNote}
          </p>
        </Container>
      )}

      <CTASection lang={lang} dict={ctaSectionDict} />
    </>
  );
}
