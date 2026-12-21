import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, CircleDot, Cog, Layers, Package, Ruler, Wrench } from "lucide-react";
import { Container, CTASection, PageHero, SectionHeading } from "../../components/ui";
import { getDictionary, getImageDictionary, hasLocale, imgAlt } from "../dictionaries";
import { alternatesFor, breadcrumbSchema } from "../seo";
import { Breadcrumbs } from "../../components/Breadcrumbs";

const CAPABILITY_ICONS = [CircleDot, Cog, Layers, Wrench, Ruler, Package];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.storitve.meta.title,
    description: dict.storitve.meta.description,
    alternates: alternatesFor(lang, "services"),
    openGraph: {
      title: dict.storitve.meta.title,
      description: dict.storitve.meta.description,
      images: [{ url: "/img/galerija/cnc-cutting.webp", width: 1600, height: 1067 }],
    },
  };
}

export default async function StoritvePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const imgDict = await getImageDictionary(lang);
  const t = dict.storitve;

  const servicesSchema = {
    "@context": "https://schema.org",
    "@graph": t.capabilities.map((cap) => ({
      "@type": "Service",
      name: cap.title,
      serviceType: cap.title,
      description: cap.body,
      provider: { "@type": "Organization", name: "MOH", url: "https://www.moh.si" },
      areaServed: { "@type": "Place", name: "Europe" },
    })),
  };
  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.nav.services, path: "/storitve" },
  ];
  const breadcrumb = breadcrumbSchema(lang, crumbs);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        image="/img/galerija/cnc-cutting.webp"
        imageAlt={imgAlt("/img/galerija/cnc-cutting.webp", imgDict)}
      />

      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid gap-6 lg:grid-cols-3">
            {t.capabilities.map((cap, i) => {
              const Icon = CAPABILITY_ICONS[i];
              return (
                <article
                  key={cap.title}
                  className="flex h-full flex-col rounded-xl border border-border bg-background p-6"
                >
                  <Icon className="h-6 w-6 text-foreground" />
                  <h2 className="mt-5 text-lg font-semibold">{cap.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{cap.body}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {cap.points.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow={t.machinePark.eyebrow}
                title={t.machinePark.title}
                intro={t.machinePark.intro}
              />
              <dl className="mt-10 grid gap-6 sm:grid-cols-2">
                {t.machinePark.specs.map((s) => (
                  <div key={s.label}>
                    <dt className="text-xs uppercase tracking-widest text-muted">{s.label}</dt>
                    <dd className="mt-1 text-2xl font-semibold">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-background">
              <Image
                src="/img/galerija/cnc-cutting.webp"
                alt={imgAlt("/img/galerija/cnc-cutting.webp", imgDict)}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.specs.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.specs.title}</h2>
            <p className="mt-4 text-base text-muted">{t.specs.intro}</p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-xl border border-border bg-background">
            <dl className="divide-y divide-border">
              {t.specs.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-2 px-6 py-4 sm:grid-cols-[1fr_2fr] sm:items-center sm:gap-6 sm:py-5"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {row.label}
                  </dt>
                  <dd className="text-base font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-muted">{t.specs.footnote}</p>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.faq.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.faq.title}</h2>
            <p className="mt-4 text-base text-muted">{t.faq.intro}</p>
          </div>
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {t.faq.items.map((item, i) => (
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

      <CTASection lang={lang} dict={dict.ctaSection} />
    </>
  );
}
