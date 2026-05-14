"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";

type HeaderDict = {
  nav: { home: string; services: string; industries: string; quality: string; about: string; contact: string };
  cta: { inquiry: string; sendRfq: string; menuOpen: string; ariaHome: string };
  topbar: { address: string; hours: string };
  languages: { switcherLabel: string; sl: string; en: string; de: string; it: string };
};

export function Header({ lang, dict }: { lang: string; dict: HeaderDict }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const NAV = [
    { href: `/${lang}`, label: dict.nav.home, exact: true },
    { href: `/${lang}/storitve`, label: dict.nav.services },
    { href: `/${lang}/panoge`, label: dict.nav.industries },
    { href: `/${lang}/kakovost`, label: dict.nav.quality },
    { href: `/${lang}/o-nas`, label: dict.nav.about },
    { href: `/${lang}/kontakt`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      {/* Top contact strip */}
      <div className="hidden border-b border-border bg-surface text-xs text-muted lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <a href="tel:+38641639099" className="inline-flex items-center gap-2 hover:text-foreground">
              <Phone className="h-3.5 w-3.5" /> +386 41 639 099
            </a>
            <a href="mailto:info@moh.si" className="inline-flex items-center gap-2 hover:text-foreground">
              <Mail className="h-3.5 w-3.5" /> info@moh.si
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" /> {dict.topbar.address}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5" /> {dict.topbar.hours}
            </span>
            <LanguageSwitcher currentLang={lang} dict={dict.languages} />
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link
          href={`/${lang}`}
          aria-label={dict.cta.ariaHome}
          className="flex items-center"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/img/moh-logo.png"
            alt="MOH"
            width={160}
            height={56}
            priority
            className="h-12 w-auto sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  active
                    ? "text-foreground font-medium"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={`/${lang}/kontakt`}
            className="hidden rounded-md bg-brand px-4 py-2 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-hover md:inline-flex"
          >
            {dict.cta.inquiry}
          </Link>
          <ThemeToggle />
          <button
            type="button"
            aria-label={dict.cta.menuOpen}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-muted hover:bg-foreground/5 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-border pt-3">
              <LanguageSwitcher currentLang={lang} dict={dict.languages} />
            </div>
            <Link
              href={`/${lang}/kontakt`}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-foreground px-3 py-2 text-center text-sm font-medium text-background"
            >
              {dict.cta.sendRfq}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
