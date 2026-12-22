import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CertBadges } from "./ui";
import { localizedPath } from "../i18n";

type FooterDict = {
  nav: { services: string; machines: string; industries: string; quality: string; about: string; contact: string };
  footer: {
    tagline: string;
    navigationTitle: string;
    contactTitle: string;
    address: string;
    hours: string;
    rights: string;
    precisionEu: string;
    linkedinAria: string;
    vatLabel: string;
    vatValue: string;
  };
  legal: { privacyLink: string; termsLink: string; imprintLink: string };
};

// The old moh.si was co-financed (SPS, ERDF); the publicity notice stays.
const COFINANCED: Record<string, string> = {
  sl: "Izdelavo spletne strani sofinancirata Republika Slovenija in Evropska unija iz Evropskega sklada za regionalni razvoj.",
  en: "The website is co-financed by the Republic of Slovenia and the European Union from the European Regional Development Fund.",
  de: "Die Website wird von der Republik Slowenien und der Europäischen Union aus dem Europäischen Fonds für regionale Entwicklung kofinanziert.",
  it: "Il sito web è cofinanziato dalla Repubblica di Slovenia e dall’Unione europea attraverso il Fondo europeo di sviluppo regionale.",
};

const EU_PROJECTS_LABEL: Record<string, string> = {
  sl: "EU projekti",
  en: "EU projects",
  de: "EU-Projekte",
  it: "Progetti UE",
};

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.4v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.11 2.06 2.06 0 0 1 0 4.11Zm1.78 13.02H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

export function Footer({ lang, dict }: { lang: string; dict: FooterDict }) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-4 md:py-12">
        <div className="md:col-span-2">
          <Image src="/img/moh-logo.png" alt="MOH" width={120} height={42} className="h-10 w-auto" />
          <p className="mt-4 max-w-md whitespace-pre-line text-sm text-muted">{dict.footer.tagline}</p>
          <p className="mt-3 font-mono text-xs text-muted">
            {dict.footer.vatLabel}: <span className="font-semibold text-foreground">{dict.footer.vatValue}</span>
          </p>
          <div className="mt-6">
            <CertBadges variant="compact" />
          </div>
          <div className="mt-6 flex gap-2">
            <a
              href="https://www.linkedin.com/company/moh-d-o-o/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.linkedinAria}
              className="inline-flex h-9 w-9 items-center justify-center border border-border bg-background text-muted transition-colors hover:text-brand"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a href="https://www.instagram.com/mohcnc/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-9 w-9 items-center justify-center border border-border bg-background text-muted transition-colors hover:text-brand">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg>
            </a>
            <a href="https://www.facebook.com/MOH-CNC-100594281855803" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-9 w-9 items-center justify-center border border-border bg-background text-muted transition-colors hover:text-brand">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5H16.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" /></svg>
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wide uppercase">{dict.footer.navigationTitle}</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li><Link href={localizedPath(lang, "services")} className="hover:text-foreground">{dict.nav.services}</Link></li>
            <li><Link href={localizedPath(lang, "machines")} className="hover:text-foreground">{dict.nav.machines}</Link></li>
            <li><Link href={localizedPath(lang, "industries")} className="hover:text-foreground">{dict.nav.industries}</Link></li>
            <li><Link href={localizedPath(lang, "quality")} className="hover:text-foreground">{dict.nav.quality}</Link></li>
            <li><Link href={localizedPath(lang, "about")} className="hover:text-foreground">{dict.nav.about}</Link></li>
            <li><Link href={localizedPath(lang, "contact")} className="hover:text-foreground">{dict.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wide uppercase">{dict.footer.contactTitle}</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" />
              <a href="mailto:info@moh.si" className="hover:text-foreground">info@moh.si</a>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" />
              <a href="tel:+38641639099" className="hover:text-foreground">+386 41 639 099</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span className="whitespace-pre-line">{dict.footer.address}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{dict.footer.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:gap-8">
          <div className="flex shrink-0 flex-wrap items-center gap-6">
            <Image src="/img/eu/sofinanciranje/esrr.svg" alt="Evropska unija — Evropski sklad za regionalni razvoj" width={118} height={50} className="h-10 w-auto" />
            <Image src="/img/eu/sofinanciranje/ministrstvo.svg" alt="Republika Slovenija — Ministrstvo za gospodarski razvoj in tehnologijo" width={252} height={50} className="h-10 w-auto" />
            <Image src="/img/eu/sofinanciranje/sps.png" alt="Slovenski podjetniški sklad" width={375} height={138} className="h-10 w-auto" />
          </div>
          <p className="text-xs text-muted">{COFINANCED[lang] ?? COFINANCED.sl}</p>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-6 py-5 text-xs text-muted md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>&copy; {new Date().getFullYear()} MOH. {dict.footer.rights}.</p>
            <Link href={localizedPath(lang, "privacy")} className="hover:text-foreground">
              {dict.legal.privacyLink}
            </Link>
            <Link href={localizedPath(lang, "terms")} className="hover:text-foreground">
              {dict.legal.termsLink}
            </Link>
            <Link href={localizedPath(lang, "imprint")} className="hover:text-foreground">
              {dict.legal.imprintLink}
            </Link>
            <Link href={localizedPath(lang, "projects")} className="hover:text-foreground">
              {EU_PROJECTS_LABEL[lang] ?? EU_PROJECTS_LABEL.sl}
            </Link>
          </div>
          <p>{dict.footer.precisionEu}</p>
        </div>
      </div>
    </footer>
  );
}
