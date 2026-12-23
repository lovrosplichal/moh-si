import type { MetadataRoute } from "next";
import { LOCALES, localizedPath, type Locale, type RouteKey } from "./i18n";

const BASE_URL = "https://www.moh.si";
// Stable "content last updated" date — bump when site content changes
// materially. Avoids reporting "modified now" on every crawl, which
// search engines distrust.
const LAST_MODIFIED = "2026-12-21";
const G = (n: string) => `${BASE_URL}/img/galerija/${n}.webp`;

type Entry = {
  key: RouteKey;
  child?: string;
  priority: number;
  freq: "monthly" | "yearly";
  images: string[];
};

const ROUTES: Entry[] = [
  {
    key: "home",
    priority: 1,
    freq: "monthly",
    images: [
      `${BASE_URL}/img/hala/hala-zgoraj-v6.webp`,
      ...["galerija_2", "galerija_12", "galerija_11", "galerija_3", "galerija_8"].map(G),
    ],
  },
  { key: "services", priority: 0.9, freq: "monthly", images: [G("galerija_8"), G("galerija_14")] },
  {
    key: "machines",
    priority: 0.8,
    freq: "monthly",
    images: ["vrsta-strojev-m", "puma-tt1300syy-m", "lynx-2600sy-m", "spinner-tc300", "brother-speedio"].map(
      (n) => `${BASE_URL}/img/stroji/${n}.webp`
    ),
  },
  { key: "industries", priority: 0.8, freq: "monthly", images: [`${BASE_URL}/img/panoge/avtomobilska-karoserija.webp`] },
  { key: "industries", child: "avtomobilska", priority: 0.7, freq: "monthly", images: [`${BASE_URL}/img/panoge/avtomobilska-karoserija.webp`] },
  { key: "industries", child: "dekorativni", priority: 0.7, freq: "monthly", images: [`${BASE_URL}/img/panoge/pohistvo-kljuka.webp`] },
  { key: "industries", child: "motorsport", priority: 0.7, freq: "monthly", images: [`${BASE_URL}/img/panoge/motorsport-motor.webp`] },
  { key: "industries", child: "hidravlika", priority: 0.7, freq: "monthly", images: [`${BASE_URL}/img/panoge/hidravlika-cilinder.webp`] },
  { key: "quality", priority: 0.8, freq: "monthly", images: [G("galerija_16"), G("galerija_15")] },
  {
    key: "about",
    priority: 0.7,
    freq: "monthly",
    images: [`${BASE_URL}/img/team/direktor.webp`, `${BASE_URL}/img/hala/hala-zgoraj-v6.webp`],
  },
  { key: "contact", priority: 0.9, freq: "yearly", images: [G("galerija_2")] },
  { key: "privacy", priority: 0.3, freq: "yearly", images: [] },
  { key: "terms", priority: 0.3, freq: "yearly", images: [] },
  { key: "imprint", priority: 0.3, freq: "yearly", images: [] },
  { key: "projects", priority: 0.3, freq: "yearly", images: [] },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap((r) =>
    LOCALES.map((loc: Locale) => ({
      url: `${BASE_URL}${localizedPath(loc, r.key, r.child)}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: r.freq,
      priority: r.priority,
      images: r.images,
      alternates: {
        languages: {
          ...Object.fromEntries(
            LOCALES.map((l) => [l, `${BASE_URL}${localizedPath(l, r.key, r.child)}`])
          ),
          "x-default": `${BASE_URL}${localizedPath("sl", r.key, r.child)}`,
        },
      },
    }))
  );
}
