import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Droplets, Gauge, ShieldCheck } from "lucide-react";
import { IndustryLanding } from "../../../components/IndustryLanding";
import { getDictionary, getIndustryDictionary, hasLocale } from "../../dictionaries";
import { alternatesFor, breadcrumbSchema, faqSchema, serviceSchema, BASE_URL } from "../../seo";
import { Breadcrumbs } from "../../../components/Breadcrumbs";
import { localizedPath } from "../../../i18n";

const REASON_ICONS = [Droplets, Gauge, ShieldCheck];
const IMAGE_SRC = "/img/galerija/hydraulic-cylinder.webp";
const GALLERY_SRCS = [
  "/img/galerija/galerija_4.webp",
  "/img/galerija/galerija_8.webp",
  "/img/galerija/hydraulic-valve.webp",
  "/img/galerija/cnc-lathe-shaft.webp",
  "/img/galerija/metal-flanges.webp",
  "/img/galerija/galerija_3.webp",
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
    ...ind.industries.hidravlika.meta,
    alternates: alternatesFor(lang, "industries", "hidravlika"),
    openGraph: {
      title: ind.industries.hidravlika.meta.title,
      description: ind.industries.hidravlika.meta.description,
      images: [{ url: IMAGE_SRC, width: 1600, height: 1067 }],
    },
  };
}

export default async function HidravlikaPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const ind = await getIndustryDictionary(lang);
  const t = ind.industries.hidravlika;

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.nav.industries, path: "/panoge" },
    { name: t.eyebrow, path: "/panoge/hidravlika" },
  ];
  const breadcrumb = breadcrumbSchema(lang, crumbs);
  const service = serviceSchema({
    name: t.title,
    description: t.intro,
    serviceType: t.eyebrow,
    url: `${BASE_URL}${localizedPath(lang, "industries", "hidravlika")}`,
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
