import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CertBadges, Container, CTASection, Faq, PageHero, PhotoFrame, Title } from "../../components/ui";
import { getDictionary, getImageDictionary, hasLocale, imgAlt } from "../dictionaries";
import { alternatesFor, breadcrumbSchema, faqSchema } from "../seo";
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
    title: dict.kakovost.meta.title,
    description: dict.kakovost.meta.description,
    alternates: alternatesFor(lang, "quality"),
    openGraph: {
      title: dict.kakovost.meta.title,
      description: dict.kakovost.meta.description,
      images: [{ url: "/img/galerija/galerija_16.webp", width: 1920, height: 1080 }],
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
        title={t.hero.title}
        intro={t.hero.intro}
        image="/img/galerija/galerija_16.webp"
        imageAlt={imgAlt("/img/galerija/galerija_16.webp", imgDict)}
      />

      {/* CERTIFICATES */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Title>{t.certificates.title}</Title>
              <p className="mt-6 leading-relaxed text-muted">{t.certificates.intro}</p>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {t.certificates.items.map((cert) => (
                  <div key={cert.label} className="border-t-4 border-brand pt-5">
                    <h3 className="text-lg font-bold">{cert.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{cert.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center gap-6 bg-surface p-8 sm:p-10 lg:col-span-5">
              <p className="font-semibold">{t.certificates.badgeTitle}</p>
              <CertBadges issuer={t.certificates.issuer} />
            </div>
          </div>
        </Container>
      </section>

      {/* MEASURING */}
      <section className="bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Title>{t.cmm.title}</Title>
              <p className="mt-6 leading-relaxed text-muted">{t.cmm.intro}</p>
              <ul className="mt-8 space-y-2">
                {t.cmm.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <PhotoFrame
              src="/img/stroji/dea-scirocco-cmm.webp"
              alt={imgAlt("/img/stroji/dea-scirocco-cmm.webp", imgDict)}
            />
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section>
        <Container className="py-20 sm:py-24">
          <Title center>{t.process.title}</Title>
          <p className="mx-auto mt-6 max-w-2xl text-center text-muted">{t.process.intro}</p>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.items.map((step, i) => (
              <li key={step.step} className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center bg-brand text-2xl font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-surface">
        <Container className="py-20 sm:py-24">
          <Faq title={t.faq.title} items={t.faq.items} />
        </Container>
      </section>

      <CTASection lang={lang} dict={dict.ctaSection} />
    </>
  );
}
