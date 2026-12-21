import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layers, Repeat, Sparkles } from "lucide-react";
import { IndustryLanding } from "../../../components/IndustryLanding";
import { getDictionary, getIndustryDictionary, hasLocale } from "../../dictionaries";
import { alternatesFor, breadcrumbSchema, faqSchema, serviceSchema, BASE_URL } from "../../seo";
import { Breadcrumbs } from "../../../components/Breadcrumbs";
import { localizedPath } from "../../../i18n";

const REASON_ICONS = [Repeat, Sparkles, Layers];
const IMAGE_SRC = "/img/galerija/inox-handle-marble.webp";
const GALLERY_SRCS = [
  "/img/galerija/inox-handle-wood.webp",
  "/img/galerija/handle-interior.webp",
  "/img/galerija/metal-flanges.webp",
  "/img/galerija/cnc-lathe-shaft.webp",
  "/img/galerija/handle-white-door.webp",
  "/img/galerija/galerija_8.webp",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const ind = await getIndustryDictionary(lang);
  return {
    ...ind.industries.dekorativni.meta,
    alternates: alternatesFor(lang, "industries", "dekorativni"),
    openGraph: {
      title: ind.industries.dekorativni.meta.title,
      description: ind.industries.dekorativni.meta.description,
      images: [{ url: IMAGE_SRC, width: 1600, height: 1067 }],
    },
  };
}

export default async function DekorativniPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const ind = await getIndustryDictionary(lang);
  const t = ind.industries.dekorativni;

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.nav.industries, path: "/panoge" },
    { name: t.eyebrow, path: "/panoge/dekorativni" },
  ];
  const breadcrumb = breadcrumbSchema(lang, crumbs);
  const service = serviceSchema({
    name: t.title,
    description: t.intro,
    serviceType: t.eyebrow,
    url: `${BASE_URL}${localizedPath(lang, "industries", "dekorativni")}`,
  });
  const faq = faqSchema(t.faq);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <IndustryLanding
      eyebrow={t.eyebrow}
      title={t.title}
      intro={t.intro}
      reasons={t.reasons.map((r, i) => ({ icon: REASON_ICONS[i], ...r }))}
      capabilities={t.capabilities}
      materials={t.materials}
      specs={t.specs}
      faq={t.faq}
      imageSrc={IMAGE_SRC}
      imageAlt={t.imageAlt}
      galleryTitle={t.galleryTitle}
      galleryIntro={t.galleryIntro}
      gallery={GALLERY_SRCS.map((src, i) => ({ src, alt: t.galleryAlts[i] }))}
      ctaNote={t.ctaNote}
      layout={ind.industryLayout}
      lang={lang}
      ctaSectionDict={dict.ctaSection}
    />
    </>
  );
}
