import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  ROUTE_SLUGS,
  internalPath,
  isLocale,
  localizedPath,
  type Locale,
  type RouteKey,
} from "./app/i18n";

const LEGACY: Record<string, { key: RouteKey; hash?: string }> = {
  "strojni-park": { key: "home", hash: "strojni-park" },
  "machine-fleet": { key: "home", hash: "strojni-park" },
  maschinenpark: { key: "home", hash: "strojni-park" },
  "kontrola-kakovosti": { key: "quality" },
  "quality-control": { key: "quality" },
  qualitatskontrolle: { key: "quality" },
  "uber-uns": { key: "about" },
  trgovina: { key: "home" },
  shop: { key: "home" },
  laden: { key: "home" },
  categories: { key: "home" },
  tags: { key: "home" },
  "nov-trajnostno-krozno-naravnan-poslovni-model-1": { key: "projects" },
  "nov-trajnostno-krozno-naravnan-poslovni-model-2": { key: "projects" },
  "postavitev-trajnostne-organizacije-podjetja-z-uvedbo-informacijske-podpore": {
    key: "projects",
  },
};

function isSkipped(pathname: string): boolean {
  return (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/img") ||
    pathname.startsWith("/video") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/llms.txt" ||
    pathname === "/opengraph-image"
  );
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (isSkipped(pathname)) return;

  // Enforce trailing slash on every public URL (canonical form).
  if (pathname !== "/" && !pathname.endsWith("/")) {
    const url = request.nextUrl.clone();
    url.pathname = `${pathname}/`;
    return NextResponse.redirect(url, 308);
  }

  const parts = pathname.split("/").filter(Boolean);

  // Strip legacy /sl prefix → unprefixed Slovenian (default locale at root).
  if (parts[0] === "sl") {
    const url = request.nextUrl.clone();
    const rest = parts.slice(1);
    url.pathname = rest.length ? `/${rest.join("/")}/` : "/";
    return NextResponse.redirect(url, 308);
  }

  // Determine locale (en/de/it prefixed; otherwise default sl, unprefixed).
  let locale: Locale = DEFAULT_LOCALE;
  let rest = parts;
  if (parts[0] && isLocale(parts[0]) && parts[0] !== DEFAULT_LOCALE) {
    locale = parts[0];
    rest = parts.slice(1);
  }

  // /start (and localized prefixes) → permanent redirect to the home page.
  if (rest[0] === "start") {
    const url = request.nextUrl.clone();
    url.pathname = localizedPath(locale, "home");
    return NextResponse.redirect(url, 308);
  }

  // Addresses from the old Hugo site (www.moh.si until Dec 2026) that have no
  // page of the same name here. Permanent redirects keep their Google ranking.
  const legacy = LEGACY[rest[0]?.replace(/-(en|de)$/, "") ?? ""];
  if (legacy) {
    const url = request.nextUrl.clone();
    url.pathname = localizedPath(locale, legacy.key);
    url.search = "";
    url.hash = legacy.hash ?? "";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();

  // Home.
  if (rest.length === 0) {
    url.pathname = internalPath(locale, "home");
    return NextResponse.rewrite(url);
  }

  // Match a localized slug → internal route.
  const key = (Object.keys(ROUTE_SLUGS) as RouteKey[]).find(
    (k) => ROUTE_SLUGS[k][locale] === rest[0]
  );
  if (!key) return; // unknown → fall through to 404

  url.pathname = internalPath(locale, key, rest[1]);
  if (search) url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!_next|api|img|video|favicon.ico|robots.txt|sitemap.xml|llms.txt|opengraph-image).*)",
  ],
};
