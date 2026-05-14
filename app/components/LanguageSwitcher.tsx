"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";

const LOCALES = ["sl", "en", "de", "it"] as const;
type Locale = (typeof LOCALES)[number];

export function LanguageSwitcher({
  currentLang,
  dict,
}: {
  currentLang: string;
  dict: { switcherLabel: string; sl: string; en: string; de: string; it: string };
}) {
  const pathname = usePathname() || "/";

  // Strip the current locale prefix to get the path within the locale tree
  const pathWithoutLocale = pathname.replace(/^\/(sl|en|de|it)(?=\/|$)/, "") || "";

  return (
    <div className="flex items-center gap-1" aria-label={dict.switcherLabel}>
      <Globe className="mr-1 hidden h-3.5 w-3.5 text-muted lg:inline" aria-hidden />
      {LOCALES.map((loc) => {
        const active = loc === currentLang;
        const href = `/${loc}${pathWithoutLocale}`;
        return (
          <Link
            key={loc}
            href={href}
            hrefLang={loc}
            aria-current={active ? "true" : undefined}
            className={`rounded px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
              active
                ? "bg-brand text-white"
                : "text-muted hover:bg-foreground/5 hover:text-foreground"
            }`}
          >
            {loc}
          </Link>
        );
      })}
    </div>
  );
}
