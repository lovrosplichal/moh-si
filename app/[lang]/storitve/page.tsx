import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizedPath } from "../../i18n";
import { btnOutline, Container, Faq, CTASection, PageHero, PhotoFrame, Title } from "../../components/ui";
import { getDictionary, getImageDictionary, hasLocale, imgAlt } from "../dictionaries";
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
    title: dict.storitve.meta.title,
    description: dict.storitve.meta.description,
    alternates: alternatesFor(lang, "services"),
    openGraph: {
      title: dict.storitve.meta.title,
      description: dict.storitve.meta.description,
      images: [{ url: "/img/hala/lynx-robot-m.webp", width: 2560, height: 1440 }],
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
        title={t.hero.title}
        intro={t.hero.intro}
        image="/img/hala/lynx-robot-m.webp"
        imageAlt={imgAlt("/img/hala/lynx-robot-m.webp", imgDict)}
      />

      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {t.capabilities.map((cap) => (
              <article key={cap.title} className="border-t-4 border-brand pt-6">
                <h2 className="text-xl font-bold">{cap.title}</h2>
                <p className="mt-3 leading-relaxed text-muted">{cap.body}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {cap.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Title>{t.machinePark.title}</Title>
              <p className="mt-6 leading-relaxed text-muted">{t.machinePark.intro}</p>
              <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                {t.machinePark.specs.map((s) => (
                  <div key={s.label} className="border-l-4 border-brand pl-4">
                    <dt className="text-sm text-muted">{s.label}</dt>
                    <dd className="mt-1 text-xl font-bold">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <Link href={localizedPath(lang, "machines")} className={`${btnOutline} mt-10`}>
                {dict.nav.machines} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mx-auto w-full max-w-md">
              <PhotoFrame
                src="/img/stroji/notranjost-struznice.webp"
                alt={imgAlt("/img/stroji/notranjost-struznice.webp", imgDict)}
                aspect="aspect-[4/5]"
                sizes="(min-width: 1024px) 28rem, 100vw"
              />
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <Title center>{t.specs.title}</Title>
            <p className="mt-6 text-center text-muted">{t.specs.intro}</p>
            <table className="mt-12 w-full text-left">
              <tbody>
                {t.specs.rows.map((row) => (
                  <tr key={row.label} className="border-b border-border odd:bg-surface">
                    <th scope="row" className="w-2/5 px-4 py-4 align-top font-semibold">
                      {row.label}
                    </th>
                    <td className="px-4 py-4 text-muted">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-6 text-center text-sm text-muted">{t.specs.footnote}</p>
          </div>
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
