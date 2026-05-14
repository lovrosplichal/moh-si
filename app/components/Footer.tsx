import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

type FooterDict = {
  nav: { services: string; industries: string; quality: string; about: string; contact: string };
  footer: {
    tagline: string;
    navigationTitle: string;
    contactTitle: string;
    address: string;
    hours: string;
    rights: string;
    precisionEu: string;
    facebookAria: string;
    instagramAria: string;
    linkedinAria: string;
  };
};

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.19 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.77l-.44 2.91h-2.33V22c4.78-.75 8.44-4.92 8.44-9.94Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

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
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Image src="/img/moh-logo.png" alt="MOH" width={120} height={42} className="h-10 w-auto" />
          <p className="mt-4 max-w-md whitespace-pre-line text-sm text-muted">{dict.footer.tagline}</p>
          <div className="mt-6">
            <Image
              src="/img/certifikati.png"
              alt="SIQ ISO 9001 (Q-2272), ISO 14001 (E-645), IQNet"
              width={220}
              height={60}
              className="h-auto w-auto max-w-[220px] dark:invert dark:brightness-110"
            />
          </div>
          <div className="mt-6 flex gap-2">
            <a
              href="https://www.facebook.com/MOH-CNC-100594281855803"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.facebookAria}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-muted transition-colors hover:text-foreground"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/mohcnc/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.instagramAria}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-muted transition-colors hover:text-brand"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/company/moh-cnc/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.linkedinAria}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-muted transition-colors hover:text-brand"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wide uppercase">{dict.footer.navigationTitle}</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li><Link href={`/${lang}/storitve`} className="hover:text-foreground">{dict.nav.services}</Link></li>
            <li><Link href={`/${lang}/panoge`} className="hover:text-foreground">{dict.nav.industries}</Link></li>
            <li><Link href={`/${lang}/kakovost`} className="hover:text-foreground">{dict.nav.quality}</Link></li>
            <li><Link href={`/${lang}/o-nas`} className="hover:text-foreground">{dict.nav.about}</Link></li>
            <li><Link href={`/${lang}/kontakt`} className="hover:text-foreground">{dict.nav.contact}</Link></li>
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
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-6 text-xs text-muted md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} MOH. {dict.footer.rights}.</p>
          <p>{dict.footer.precisionEu}</p>
        </div>
      </div>
    </footer>
  );
}
