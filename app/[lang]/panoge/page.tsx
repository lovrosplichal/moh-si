import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { btnPrimary, Container, CTASection, PageHero, PhotoFrame, Title } from "../../components/ui";
import { getDictionary, getImageDictionary, hasLocale, imgAlt } from "../dictionaries";
import { localizedPath } from "../../i18n";
import { alternatesFor, breadcrumbSchema } from "../seo";
import { Breadcrumbs } from "../../components/Breadcrumbs";

// Slike panog: Unsplash (brezplačna licenca, komercialna raba dovoljena, brez navedbe avtorja)
const FEATURED_IMAGE = "/img/panoge/avtomobilska-karoserija.webp";

const OTHER_LAYOUT = [
  { key: "furniture", href: "dekorativni", image: "/img/panoge/pohistvo-kljuka.webp" },
  { key: "motorsport", href: "motorsport", image: "/img/panoge/motorsport-motor.webp" },
  { key: "hydraulics", href: "hidravlika", image: "/img/panoge/hidravlika-cilinder.webp" },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.panogeIndex.meta.title,
    description: dict.panogeIndex.meta.description,
    alternates: alternatesFor(lang, "industries"),
    openGraph: {
      title: dict.panogeIndex.meta.title,
      description: dict.panogeIndex.meta.description,
      images: [{ url: FEATURED_IMAGE, width: 1600, height: 1067 }],
    },
  };
}

export default async function PanogePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const imgDict = await getImageDictionary(lang);
  const t = dict.panogeIndex;

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.nav.industries, path: "/panoge" },
  ];
  const breadcrumb = breadcrumbSchema(lang, crumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <PageHero
        title={t.hero.title}
        intro={t.hero.intro}
        image="/img/hala/hala-zgoraj-5.webp"
        imageAlt={imgAlt("/img/hala/hala-zgoraj-5.webp", imgDict)}
      />

      {/* Main industry */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <PhotoFrame src={FEATURED_IMAGE} alt={imgAlt(FEATURED_IMAGE, imgDict)} />
            <div>
              <Title>{t.featured.title}</Title>
              <p className="mt-6 leading-relaxed text-muted">{t.featured.intro}</p>
              <ul className="mt-6 space-y-2">
                {t.featured.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href={localizedPath(lang, "industries", "avtomobilska")}
                className={`${btnPrimary} mt-8`}
              >
                {t.featured.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Other industries */}
      <section className="bg-surface">
        <Container className="py-20 sm:py-24">
          <Title center>{t.others.title}</Title>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {OTHER_LAYOUT.map((layout) => {
              const item = t.others.items.find((i) => i.key === layout.key);
              if (!item) return null;
              return (
                <li key={layout.key}>
                  <Link
                    href={localizedPath(lang, "industries", layout.href)}
                    className="group flex h-full flex-col bg-background"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={layout.image}
                        alt={imgAlt(layout.image, imgDict)}
                        fill
                        quality={85}
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col border-t-4 border-brand p-6">
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand">
                        {t.others.cta}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Same for every industry */}
      <section className="bg-black text-white">
        <Container className="py-16 sm:py-20">
          <Title center light>
            {t.shared.title}
          </Title>
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-x-10 gap-y-4">
            {t.shared.items.map((label) => (
              <li key={label} className="flex items-center gap-3 text-lg">
                <span className="h-2 w-2 bg-brand" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict.ctaSection} />
    </>
  );
}
