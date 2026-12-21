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
    title: dict.legal.terms.meta.title,
    description: dict.legal.terms.meta.description,
    alternates: alternatesFor(lang, "terms"),
    robots: { index: true, follow: true },
  };
}

export default async function PogojiPoslovanjaPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.legal.terms;

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.legal.termsLink, path: "/pogoji-poslovanja" },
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
            <p className="text-xs font-medium uppercase tracking-widest text-muted">
              {t.updatedLabel}: <span className="text-foreground">{t.updatedDate}</span>
            </p>
            <div className="mt-10 space-y-10">
              {t.sections.map((s, i) => (
                <div key={i}>
                  <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
