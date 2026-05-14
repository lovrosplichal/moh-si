import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CircleDot, Drill, ShieldCheck } from "lucide-react";
import { IndustryLanding } from "../../../components/IndustryLanding";
import { getDictionary, getIndustryDictionary, hasLocale } from "../../dictionaries";

const REASON_ICONS = [CircleDot, Drill, ShieldCheck];
const IMAGE_SRC = "/img/galerija/galerija_4.jpg";
const GALLERY_SRCS = [
  "/img/galerija/cnc-lathe-shaft.jpg",
  "/img/galerija/galerija_1.jpg",
  "/img/galerija/galerija_7.jpg",
  "/img/galerija/die-cast-parts.jpg",
  "/img/galerija/robotic-arm.jpg",
  "/img/galerija/polished-parts.jpg",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const ind = await getIndustryDictionary(lang);
  return ind.industries.avtomobilska.meta;
}

export default async function AvtomobilskaPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const ind = await getIndustryDictionary(lang);
  const t = ind.industries.avtomobilska;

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
