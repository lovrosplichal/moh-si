import "server-only";
import { LOCALES, localizedPath, routeFromInternal, type RouteKey } from "../i18n";

export const BASE_URL = "https://www.moh.si";

/** Per-page canonical + hreflang alternates. Without this, every page would
 *  inherit the homepage canonical/hreflang from the root layout. */
export function alternatesFor(lang: string, key: RouteKey, child?: string) {
  return {
    canonical: localizedPath(lang, key, child),
    languages: {
      ...Object.fromEntries(
        LOCALES.map((l) => [l, localizedPath(l, key, child)])
      ),
      "x-default": localizedPath("sl", key, child),
    },
  };
}

export function breadcrumbSchema(
  lang: string,
  segments: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: segments.map((s, i) => {
      const { key, child } = routeFromInternal(s.path);
      return {
        "@type": "ListItem",
        position: i + 1,
        name: s.name,
        item: `${BASE_URL}${localizedPath(lang, key, child)}`,
      };
    }),
  };
}

export function serviceSchema({
  name,
  description,
  serviceType,
  url,
}: {
  name: string;
  description: string;
  serviceType: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    provider: {
      "@type": "Organization",
      name: "MOH",
      url: BASE_URL,
    },
    areaServed: { "@type": "Place", name: "Europe" },
    url,
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function jsonLdScript(data: object | object[]) {
  return JSON.stringify(data);
}
