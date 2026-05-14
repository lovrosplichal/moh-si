import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  Car,
  DoorOpen,
  Droplets,
  Flag,
  Globe2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Container } from "../../components/ui";
import { getDictionary, hasLocale } from "../dictionaries";

const INDUSTRY_LAYOUT = [
  {
    key: "automotive",
    icon: Car,
    href: "avtomobilska",
    images: [
      "/img/galerija/galerija_4.jpg",
      "/img/galerija/robotic-arm.jpg",
      "/img/galerija/die-cast-parts.jpg",
    ],
  },
  {
    key: "furniture",
    icon: DoorOpen,
    href: "dekorativni",
    accent: true,
    images: [
      "/img/galerija/inox-handle-marble.jpg",
      "/img/galerija/inox-handle-wood.jpg",
      "/img/galerija/handle-interior.jpg",
    ],
  },
  {
    key: "motorsport",
    icon: Flag,
    href: "motorsport",
    images: [
      "/img/galerija/cnc-lathe-shaft.jpg",
      "/img/galerija/car-headlight.jpg",
      "/img/galerija/metal-flanges.jpg",
    ],
  },
  {
    key: "hydraulics",
    icon: Droplets,
    href: "hidravlika",
    images: [
      "/img/galerija/hydraulic-cylinder.jpg",
      "/img/galerija/galerija_8.jpg",
      "/img/galerija/hydraulic-valve.jpg",
    ],
  },
] as const;

const TRUST_ICONS = [Award, ShieldCheck, Globe2, MapPin];

export default async function StartPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.start;

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-slate-950">
      <video
        src="/video/cnc-proizvodnja.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/80 to-slate-950"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(26,168,178,0.45) 0%, rgba(26,168,178,0) 70%)",
        }}
        aria-hidden
      />

      <div className="relative">
        <Container className="py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <p
              className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur"
              style={{ animationDelay: "0ms" }}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_12px_var(--brand)]" />
              {t.hero.chip}
            </p>
            <h1
              className="animate-fade-up mt-7 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "120ms" }}
            >
              {t.hero.titlePart1}{" "}
              <span className="text-brand">{t.hero.titleHighlight}</span>{" "}
              {t.hero.titlePart2}
            </h1>
            <p
              className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl"
              style={{ animationDelay: "240ms" }}
            >
              {t.hero.subtitle}
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRY_LAYOUT.map((layout, i) => {
              const industry = t.industries[layout.key];
              const Icon = layout.icon;
              return (
                <Link
                  key={layout.key}
                  href={`/${lang}/panoge/${layout.href}`}
                  className="group animate-fade-up relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900 p-5 text-left shadow-xl shadow-slate-950/50 ring-1 ring-white/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/20 sm:p-6"
                  style={{ animationDelay: `${360 + i * 100}ms` }}
                >
                  {layout.images.map((src, idx) => (
                    <Image
                      key={src}
                      src={src}
                      alt={industry.title}
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                      className="animate-card-cycle absolute inset-0 object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ animationDelay: `${idx * 4.666}s` }}
                    />
                  ))}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/30 transition-opacity duration-500 group-hover:from-slate-950/95 group-hover:via-slate-950/55"
                    aria-hidden
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden
                  />

                  <div className="relative flex items-start justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur transition-all duration-300 group-hover:border-brand/60 group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur ${
                        layout.accent
                          ? "border-brand/60 bg-brand/20 text-white shadow-[0_0_16px_rgba(26,168,178,0.35)]"
                          : "border-white/25 bg-white/10 text-white/90"
                      }`}
                    >
                      {industry.tag}
                    </span>
                  </div>

                  <div className="relative">
                    <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {industry.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      {industry.body}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand transition-all duration-300 group-hover:text-white">
                      {t.cardCta}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div
            className="animate-fade-up mx-auto mt-12 flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 backdrop-blur sm:mt-16"
            style={{ animationDelay: "800ms" }}
          >
            {(["tier2", "iso", "markets", "location"] as const).map((key, i) => {
              const Icon = TRUST_ICONS[i];
              return (
                <div
                  key={key}
                  className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85"
                >
                  <Icon className="h-4 w-4 text-brand" />
                  {t.trustPoints[key]}
                </div>
              );
            })}
          </div>

          <div
            className="animate-fade-in mt-10 flex flex-col items-center gap-3 text-center"
            style={{ animationDelay: "1000ms" }}
          >
            <Link
              href={`/${lang}`}
              className="inline-flex items-center gap-1.5 text-sm text-white/65 transition-colors hover:text-white"
            >
              {t.fallback}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
}
