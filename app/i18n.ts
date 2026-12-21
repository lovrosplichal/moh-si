// Shared i18n routing config. No `server-only` — used by proxy (middleware),
// server components, and the client LanguageSwitcher.

export const LOCALES = ["sl", "en", "de", "it"] as const;
export const DEFAULT_LOCALE = "sl";
export type Locale = (typeof LOCALES)[number];

export type RouteKey =
  | "home"
  | "about"
  | "services"
  | "contact"
  | "industries"
  | "quality"
  | "privacy"
  | "terms"
  | "imprint"
  | "projects"
  | "machines";

// Public, per-locale URL slugs. The sl/en/de values MUST match the existing
// live site exactly (SEO continuity). it is new (no live history).
export const ROUTE_SLUGS: Record<RouteKey, Record<Locale, string>> = {
  home: { sl: "", en: "", de: "", it: "" },
  about: { sl: "o-nas", en: "about-us", de: "ueber-uns", it: "chi-siamo" },
  services: {
    sl: "storitve",
    en: "services",
    de: "dienstleistungen",
    it: "servizi",
  },
  contact: { sl: "kontakt", en: "contact", de: "kontakt", it: "contatto" },
  industries: {
    sl: "panoge",
    en: "industries",
    de: "branchen",
    it: "settori",
  },
  quality: { sl: "kakovost", en: "quality", de: "qualitaet", it: "qualita" },
  privacy: {
    sl: "politika-zasebnosti",
    en: "privacy-policy",
    de: "datenschutz-bestimmungen",
    it: "informativa-privacy",
  },
  terms: {
    sl: "pogoji-poslovanja",
    en: "terms-conditions",
    de: "geschaftsbedingungen",
    it: "termini-e-condizioni",
  },
  imprint: { sl: "impresum", en: "imprint", de: "impressum", it: "note-legali" },
  projects: { sl: "eu-projekti", en: "eu-projects", de: "eu-projekte", it: "progetti-ue" },
  machines: { sl: "strojni-park", en: "machine-fleet", de: "maschinenpark", it: "parco-macchine" },
};

// Internal app/[lang]/<folder> directory for each route key.
export const ROUTE_FOLDER: Record<RouteKey, string> = {
  home: "",
  about: "o-nas",
  services: "storitve",
  contact: "kontakt",
  industries: "panoge",
  quality: "kakovost",
  privacy: "zasebnost",
  terms: "pogoji-poslovanja",
  imprint: "impresum",
  projects: "eu-projekti",
  machines: "strojni-park",
};

export const isLocale = (v: string): v is Locale =>
  (LOCALES as readonly string[]).includes(v);

const segs = (p: string) => p.split("/").filter(Boolean);

/** Pretty, public URL for a route — locale-prefixed except sl, trailing slash. */
export function localizedPath(
  locale: string,
  key: RouteKey,
  child?: string
): string {
  const loc = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const parts: string[] = [];
  if (loc !== DEFAULT_LOCALE) parts.push(loc);
  const slug = ROUTE_SLUGS[key][loc];
  if (slug) parts.push(slug);
  if (child) parts.push(child);
  return parts.length ? `/${parts.join("/")}/` : "/";
}

/** Resolve a public pathname to { locale, key, child }, or null if unknown. */
export function pathInfo(
  pathname: string
): { locale: Locale; key: RouteKey; child?: string } | null {
  const s = segs(pathname);
  let locale: Locale = DEFAULT_LOCALE;
  let rest = s;
  if (s[0] && isLocale(s[0]) && s[0] !== DEFAULT_LOCALE) {
    locale = s[0];
    rest = s.slice(1);
  }
  if (rest.length === 0) return { locale, key: "home" };
  const entry = (Object.keys(ROUTE_SLUGS) as RouteKey[]).find(
    (k) => ROUTE_SLUGS[k][locale] === rest[0]
  );
  if (!entry) return null;
  return { locale, key: entry, child: rest[1] };
}

/** Map an internal folder-style path ("", "/o-nas", "/panoge/avtomobilska")
 *  to its route key + optional child. Used by breadcrumbs. */
export function routeFromInternal(
  path: string
): { key: RouteKey; child?: string } {
  const s = segs(path);
  if (s.length === 0) return { key: "home" };
  const entry = (Object.keys(ROUTE_FOLDER) as RouteKey[]).find(
    (k) => ROUTE_FOLDER[k] && ROUTE_FOLDER[k] === s[0]
  );
  return { key: entry ?? "home", child: s[1] };
}

/** Internal rewrite target (app/[lang]/<folder>) for a resolved route. */
export function internalPath(
  locale: Locale,
  key: RouteKey,
  child?: string
): string {
  const folder = ROUTE_FOLDER[key];
  const parts: string[] = [locale];
  if (folder) parts.push(folder);
  if (child) parts.push(child);
  return `/${parts.join("/")}/`;
}
