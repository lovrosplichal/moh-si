import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["sl", "en", "de", "it"] as const;
const DEFAULT_LOCALE = "sl";

function detectLocale(request: NextRequest): string {
  const accept = request.headers.get("accept-language") ?? "";
  // Take the first language code (e.g. "en-US" → "en")
  const preferred = accept.split(",")[0]?.split("-")[0]?.toLowerCase() ?? "";
  if ((LOCALES as readonly string[]).includes(preferred)) return preferred;
  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip non-page paths
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/img") ||
    pathname.startsWith("/video") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/opengraph-image"
  ) {
    return;
  }

  // Already has a locale prefix
  const hasLocale = LOCALES.some(
    (loc) => pathname === `/${loc}` || pathname.startsWith(`/${loc}/`)
  );
  if (hasLocale) return;

  // No locale prefix — redirect
  const locale = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|img|video|favicon.ico|robots.txt|sitemap.xml|opengraph-image).*)"],
};
