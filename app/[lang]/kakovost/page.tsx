import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Award, ClipboardCheck, FileSearch, Microscope, Recycle, ShieldCheck } from "lucide-react";
import { CertBadges, Container, CTASection, PageHero, SectionHeading } from "../../components/ui";
import { getDictionary, getImageDictionary, hasLocale, imgAlt } from "../dictionaries";
import { alternatesFor, breadcrumbSchema, faqSchema } from "../seo";
import { Breadcrumbs } from "../../components/Breadcrumbs";

const CERT_ICONS = [Award, Recycle];
const PROCESS_ICONS = [ClipboardCheck, Microscope, FileSearch, ShieldCheck];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.kakovost.meta.title,
    description: dict.kakovost.meta.description,
    alternates: alternatesFor(lang, "quality"),
    openGraph: {
      title: dict.kakovost.meta.title,
      description: dict.kakovost.meta.description,
      images: [{ url: "/img/galerija/cmm-measurement.webp", width: 1600, height: 1067 }],
    },
  };
}

export default async function KakovostPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const imgDict = await getImageDictionary(lang);
  const t = dict.kakovost;

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.nav.quality, path: "/kakovost" },
  ];
  const breadcrumb = breadcrumbSchema(lang, crumbs);
  const faq = faqSchema(t.faq.items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        image="/img/galerija/cmm-measurement.webp"
        imageAlt={imgAlt("/img/galerija/cmm-measurement.webp", imgDict)}
      />

      {/* CERTIFICATES */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={t.certificates.eyebrow}
                title={t.certificates.title}
                intro={t.certificates.intro}
              />
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {t.certificates.items.map((cert, i) => {
                  const Icon = CERT_ICONS[i];
                  return (
                    <div
                      key={cert.label}
                      className="rounded-xl border border-border bg-background p-5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-medium uppercase tracking-widest text-muted">
                            {cert.label}
                          </p>
                          <h3 className="text-sm font-semibold">{cert.name}</h3>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-muted">{cert.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-surface p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  {t.certificates.badgeTitle}
                </p>
                <CertBadges issuer={t.certificates.issuer} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CMM */}
      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow={t.cmm.eyebrow}
                title={t.cmm.title}
                intro={t.cmm.intro}
              />
              <ul className="mt-8 space-y-3 text-sm">
                {t.cmm.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-foreground" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-background">
              <Image
                src="/img/galerija/cmm-measurement.webp"
                alt={imgAlt("/img/galerija/cmm-measurement.webp", imgDict)}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section>
        <Container className="py-20 sm:py-24">
          <SectionHeading
            eyebrow={t.process.eyebrow}
            title={t.process.title}
            intro={t.process.intro}
            center
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.items.map((step, i) => {
              const Icon = PROCESS_ICONS[i];
              return (
                <div
                  key={step.step}
                  className="rounded-xl border border-border bg-background p-6"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-foreground" />
                    <span className="font-mono text-xs text-muted">{step.step}</span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              );
            })}
          </div>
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
