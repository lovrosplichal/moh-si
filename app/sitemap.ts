import type { MetadataRoute } from "next";

const BASE_URL = "https://moh.si";
const LOCALES = ["sl", "en", "de", "it"] as const;
const ROUTES = [
  { path: "", priority: 1, freq: "monthly" as const },
  { path: "/storitve", priority: 0.9, freq: "monthly" as const },
  { path: "/panoge", priority: 0.8, freq: "monthly" as const },
  { path: "/panoge/avtomobilska", priority: 0.7, freq: "monthly" as const },
  { path: "/panoge/dekorativni", priority: 0.7, freq: "monthly" as const },
  { path: "/panoge/motorsport", priority: 0.7, freq: "monthly" as const },
  { path: "/panoge/hidravlika", priority: 0.7, freq: "monthly" as const },
  { path: "/kakovost", priority: 0.8, freq: "monthly" as const },
  { path: "/o-nas", priority: 0.7, freq: "monthly" as const },
  { path: "/start", priority: 0.6, freq: "monthly" as const },
  { path: "/kontakt", priority: 0.9, freq: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.flatMap((r) =>
    LOCALES.map((loc) => ({
      url: `${BASE_URL}/${loc}${r.path}`,
      lastModified: now,
      changeFrequency: r.freq,
      priority: r.priority,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [l, `${BASE_URL}/${l}${r.path}`])
        ),
      },
    }))
  );
}
