import Link from "next/link";
import type { ReactNode } from "react";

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
  const kontaktHref = lang ? `/${lang}/kontakt` : "/kontakt";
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
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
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
