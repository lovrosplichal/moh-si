import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, PageHero } from "../../components/ui";
import { getDictionary, hasLocale } from "../dictionaries";
import { alternatesFor, breadcrumbSchema } from "../seo";
import { Breadcrumbs } from "../../components/Breadcrumbs";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.legal.imprint.meta.title,
    description: dict.legal.imprint.meta.description,
    alternates: alternatesFor(lang, "imprint"),
    robots: { index: true, follow: true },
  };
}

export default async function ImpresumPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.legal.imprint;

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.legal.imprintLink, path: "/impresum" },
  ];
  const breadcrumb = breadcrumbSchema(lang, crumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} />

      <section>
        <Container className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-xl font-semibold tracking-tight">{t.companyTitle}</h2>
            <dl className="mt-6 divide-y divide-border rounded-xl border border-border bg-surface">
              {t.items.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_2fr] sm:items-center sm:gap-6"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {item.label}
                  </dt>
                  <dd className="text-base font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12 space-y-8">
              {[t.liability, t.externalLinks, t.copyright].map((section, i) => (
                <div key={i}>
                  <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{section.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
