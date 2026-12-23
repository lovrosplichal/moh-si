import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { localizedPath } from "../i18n";

// Visual language carried over from the previous moh.si: Sora, bold headings
// with a short teal rule underneath, square outlined buttons, photos framed by
// an offset teal block, and a full teal band for the call to action.

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 border-2 border-brand bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-brand-hover hover:bg-brand-hover";
export const btnOutline =
  "inline-flex items-center justify-center gap-2 border-2 border-brand px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white";
export const btnOutlineLight =
  "inline-flex items-center justify-center gap-2 border-2 border-white/80 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-foreground";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 ${className}`}>{children}</div>
  );
}

/** Kept for API compatibility; the small uppercase kicker is gone on purpose. */
export function Eyebrow(_: { children?: ReactNode }) {
  return null;
}

export function Rule({ center = false, light = false }: { center?: boolean; light?: boolean }) {
  return (
    <span
      aria-hidden
      className={`mt-4 block h-1 w-24 ${light ? "bg-white" : "bg-brand"} ${center ? "mx-auto" : ""}`}
    />
  );
}

export function Title({
  children,
  center = false,
  light = false,
  as: Tag = "h2",
  className = "",
}: {
  children: ReactNode;
  center?: boolean;
  light?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <Tag
        className={`text-3xl font-bold leading-tight sm:text-[2.6rem] ${
          light ? "text-white" : ""
        } ${className}`}
      >
        {children}
      </Tag>
      <Rule center={center} light={light} />
    </div>
  );
}

export function SectionHeading({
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
      <Title center={center}>{title}</Title>
      {intro && <p className="mt-6 text-base leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

/** Photo with the offset teal block behind it, as on the old site. */
export function PhotoFrame({
  src,
  alt,
  sizes = "(min-width: 1024px) 45vw, 100vw",
  aspect = "aspect-[4/3]",
  position = "object-center",
  side = "right",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes?: string;
  aspect?: string;
  position?: string;
  side?: "left" | "right";
  priority?: boolean;
}) {
  return (
    <div className={`relative ${side === "right" ? "mr-4 mb-4" : "ml-4 mb-4"}`}>
      <div
        aria-hidden
        className={`absolute top-4 h-full w-full bg-brand ${side === "right" ? "left-4" : "-left-4"}`}
      />
      <div className={`relative ${aspect} overflow-hidden bg-surface`}>
        <Image
          src={src}
          alt={alt}
          fill
          quality={85}
          sizes={sizes}
          priority={priority}
          className={`object-cover ${position}`}
        />
      </div>
    </div>
  );
}

const OPERATOR_ALT: Record<string, string> = {
  sl: "Operater ob CNC stroju s kolaborativnim robotom v proizvodnji MOH",
  en: "Operator at a CNC machine with a collaborative robot at MOH",
  de: "Bediener an einer CNC-Maschine mit kollaborativem Roboter bei MOH",
  it: "Operatore a una macchina CNC con robot collaborativo presso MOH",
};

export function CTASection({
  lang,
  dict,
}: {
  lang?: string;
  dict?: { title: string; body: string; buttonPrimary: string };
} = {}) {
  const t = dict ?? {
    title: "Imate risbo?",
    body: "Pošljite risbo in letno količino. Ceno in rok dobite v 48 urah.",
    buttonPrimary: "Pošljite povpraševanje",
  };
  const kontaktHref = localizedPath(lang ?? "sl", "contact");
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl md:grid-cols-[2fr_3fr]">
        <div className="relative min-h-[220px]">
          <Image
            src="/img/hala/operater-m.webp"
            alt={OPERATOR_ALT[lang ?? "sl"] ?? OPERATOR_ALT.sl}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="bg-brand px-8 py-10 text-white sm:px-12">
          <h2 className="text-3xl font-bold leading-tight">{t.title}</h2>
          <Rule light />
          <p className="mt-5 max-w-xl text-white/90">{t.body}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={kontaktHref} className={btnOutlineLight}>
              {t.buttonPrimary}
            </Link>
            <a href="mailto:info@moh.si" className={btnOutlineLight}>
              info@moh.si
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  title,
  intro,
  image = "/img/hala/hala-zgoraj-v6.webp",
  imageAlt,
  position = "object-center",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  position?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-black">
      <Image
        src={image}
        alt={imageAlt ?? `${title} — MOH, CNC struženje, Škofja Loka`}
        fill
        priority
        quality={85}
        sizes="100vw"
        className={`absolute inset-0 -z-10 object-cover opacity-55 ${position}`}
      />
      <Container className="py-20 sm:py-28">
        <div className="max-w-3xl border-l-4 border-brand pl-6 sm:pl-8">
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">{title}</h1>
          {intro && (
            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">{intro}</p>
          )}
        </div>
      </Container>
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
              <p className="text-xs font-semibold text-brand">{cert.number}</p>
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
            className="flex flex-col items-center border border-border bg-background px-4 py-6 text-center"
          >
            <CertSeal className="h-16 w-16 text-brand" />
            <p className="mt-3 text-base font-semibold tracking-tight">{cert.standard}</p>
            <p className="mt-1 text-sm font-semibold text-brand">{cert.number}</p>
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

export function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl">
      <Title center>{title}</Title>
      <div className="mt-12 border-t border-border">
        {items.map((item) => (
          <details key={item.q} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5">
              <span className="font-semibold leading-snug">{item.q}</span>
              <span
                aria-hidden
                className="text-2xl leading-none text-brand transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="pb-6 leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/**
 * Black band with a huge faint word behind the title ("ZAKAJ MOH"), three dark
 * cards underneath — the strongest section on the old moh.si, kept in spirit.
 */
export function WhySection({
  ghost,
  title,
  intro,
  items,
}: {
  ghost: string;
  title: string;
  intro?: string;
  items: { icon: ReactNode; t: string; b: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-black text-white">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 select-none whitespace-nowrap text-center text-[17vw] font-extrabold leading-none tracking-tight text-white/[0.06] sm:top-6 lg:text-[11rem]"
      >
        {ghost}
      </span>
      <Container className="py-20 sm:py-28">
        <Title center light>
          {title}
        </Title>
        {intro && (
          <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-white/75">{intro}</p>
        )}
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((it) => (
            <li key={it.t} className="bg-white/[0.07] p-8 transition-colors hover:bg-white/[0.11]">
              <span className="flex h-12 w-12 items-center justify-center bg-brand text-white">{it.icon}</span>
              <h3 className="mt-6 text-xl font-bold">{it.t}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{it.b}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
