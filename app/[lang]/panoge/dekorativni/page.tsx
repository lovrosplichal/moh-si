import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layers, Repeat, Sparkles } from "lucide-react";
import { IndustryLanding } from "../../../components/IndustryLanding";
import { getDictionary, getIndustryDictionary, hasLocale } from "../../dictionaries";

const REASON_ICONS = [Repeat, Sparkles, Layers];
const IMAGE_SRC = "/img/galerija/inox-handle-marble.jpg";
const GALLERY_SRCS = [
  "/img/galerija/inox-handle-wood.jpg",
  "/img/galerija/handle-interior.jpg",
  "/img/galerija/metal-flanges.jpg",
  "/img/galerija/cnc-lathe-shaft.jpg",
  "/img/galerija/handle-white-door.jpg",
  "/img/galerija/galerija_8.jpg",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const ind = await getIndustryDictionary(lang);
  return ind.industries.dekorativni.meta;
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
