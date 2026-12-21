import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { localizedPath } from "../i18n";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-6 ${className}`}>{children}</div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted">
      <span className="h-px w-6 bg-muted" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export function CTASection({
  lang,
  dict,
}: {
  lang?: string;
  dict?: { title: string; body: string; buttonPrimary: string };
} = {}) {
  const t = dict ?? {
    title: "Imate načrt ali tehnično dokumentacijo?",
    body: "Pošljite nam povpraševanje (RFQ) in v kratkem času vam pripravimo ponudbo s tehničnim odzivom.",
    buttonPrimary: "Pošljite RFQ",
  };
  const kontaktHref = localizedPath(lang ?? "sl", "contact");
  return (
    <section className="border-y border-border bg-surface">
      <Container className="py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-2 text-muted">{t.body}</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              href={kontaktHref}
              className="inline-flex items-center justify-center rounded-md bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {t.buttonPrimary}
            </Link>
            <a
              href="mailto:info@moh.si"
              className="inline-flex items-center justify-center rounded-md border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              info@moh.si
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
}) {
  if (image) {
    return (
      <section className="relative isolate overflow-hidden border-b border-border bg-slate-950">
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover opacity-60"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-950/70 to-slate-950/85"
          aria-hidden
        />
        <div className="relative">
          <Container className="py-20 sm:py-28">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-white/75">
              <span className="h-px w-6 bg-brand" />
              {eyebrow}
            </span>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
            {intro && (
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
                {intro}
              </p>
            )}
          </Container>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
      <div className="relative">
        <Container className="py-20 sm:py-28">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {intro}
            </p>
          )}
        </Container>
      </div>
    </section>
  );
}

const CERTIFICATIONS = [
  { standard: "ISO 9001", number: "Q-2272" },
  { standard: "ISO 14001", number: "E-645" },
] as const;

function CertSeal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path
        fill="currentColor"
        fillOpacity="0.12"
        d="M32 1l6.7 4.9 8.2-1 3.2 7.6 7.6 3.2-1 8.2L63.6 38l-6.9 6.7 1 8.2-7.6 3.2-3.2 7.6-8.2-1L32 67.6 25.3 62.7l-8.2 1-3.2-7.6-7.6-3.2 1-8.2L0.4 38l6.9-6.7-1-8.2 7.6-3.2 3.2-7.6 8.2 1z"
      />
      <circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M23 32.5l6 6 12-12.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CertBadges({
  variant = "card",
  issuer,
}: {
  variant?: "card" | "compact";
  issuer?: string;
}) {
  if (variant === "compact") {
    return (
      <div className="flex items-stretch gap-3">
        {CERTIFICATIONS.map((cert, i) => (
          <div key={cert.standard} className="flex items-center gap-3">
            {i > 0 && <span className="h-10 w-px bg-border" aria-hidden />}
            <CertSeal className="h-9 w-9 shrink-0 text-brand" />
            <div className="leading-tight">
              <p className="text-xs font-semibold tracking-tight">{cert.standard}</p>
              <p className="font-mono text-xs font-semibold text-brand">{cert.number}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="grid w-full gap-4 sm:grid-cols-2">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.standard}
            className="flex flex-col items-center rounded-xl border border-border bg-background px-4 py-6 text-center"
          >
            <CertSeal className="h-16 w-16 text-brand" />
            <p className="mt-3 text-base font-semibold tracking-tight">{cert.standard}</p>
            <p className="mt-1 font-mono text-sm font-semibold text-brand">{cert.number}</p>
            <p className="mt-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted">
              SIQ · IQNet
            </p>
          </div>
        ))}
      </div>
      {issuer && <p className="text-center text-xs text-muted">{issuer}</p>}
    </>
  );
}
