"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { LOCALES, localizedPath, pathInfo } from "../i18n";

export function LanguageSwitcher({
  currentLang,
  dict,
}: {
  currentLang: string;
  dict: { switcherLabel: string; sl: string; en: string; de: string; it: string };
}) {
  const pathname = usePathname() || "/";
  const info = pathInfo(pathname);

  return (
    <div className="flex items-center gap-1" aria-label={dict.switcherLabel}>
      <Globe className="mr-1 hidden h-3.5 w-3.5 text-muted lg:inline" aria-hidden />
      {LOCALES.map((loc) => {
        const active = loc === currentLang;
        const href = info
          ? localizedPath(loc, info.key, info.child)
          : localizedPath(loc, "home");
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
