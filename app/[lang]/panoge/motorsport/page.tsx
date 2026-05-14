import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cog, Layers, Target } from "lucide-react";
import { IndustryLanding } from "../../../components/IndustryLanding";
import { getDictionary, getIndustryDictionary, hasLocale } from "../../dictionaries";

const REASON_ICONS = [Layers, Cog, Target];
const IMAGE_SRC = "/img/galerija/cnc-lathe-shaft.jpg";
const GALLERY_SRCS = [
  "/img/galerija/cnc-lathe-shaft.jpg",
  "/img/galerija/galerija_4.jpg",
  "/img/galerija/metal-flanges.jpg",
  "/img/galerija/car-headlight.jpg",
  "/img/galerija/die-cast-parts.jpg",
  "/img/galerija/galerija_5.jpg",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const ind = await getIndustryDictionary(lang);
  return ind.industries.motorsport.meta;
}

export default async function MotorsportPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const ind = await getIndustryDictionary(lang);
  const t = ind.industries.motorsport;

  return (
    <IndustryLanding
      eyebrow={t.eyebrow}
      title={t.title}
      intro={t.intro}
      reasons={t.reasons.map((r, i) => ({ icon: REASON_ICONS[i], ...r }))}
      capabilities={t.capabilities}
      materials={t.materials}
      specs={t.specs}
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
  );
}
