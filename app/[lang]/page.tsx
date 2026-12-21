import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  Boxes,
  Car,
  CircleDot,
  Clock,
  Cog,
  DoorOpen,
  Droplets,
  FileSearch,
  Flag,
  Globe2,
  Layers,
  Mail,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Users,
} from "lucide-react";
import { Container } from "../components/ui";
import { localizedPath } from "../i18n";
import { getDictionary, getImageDictionary, hasLocale, imgAlt } from "./dictionaries";

const SUPPLY_ICONS = [Boxes, Sparkles, Award, MapPin];
const SERVICE_ICONS = [CircleDot, Layers, ShieldCheck];
const STAT_ICONS = [Sparkles, Users, Cog, FileSearch];
const WHY_ICONS = [Timer, Users, ShieldCheck];
const HOME_GALLERY = [
  "/img/galerija/galerija_2.webp",
  "/img/galerija/galerija_3.webp",
  "/img/galerija/galerija_4.webp",
  "/img/galerija/galerija_7.webp",
  "/img/galerija/galerija_6.webp",
  "/img/galerija/galerija_8.webp",
];
const APPROACH_IMAGES = [
  "/img/galerija/digital-caliper.webp",
  "/img/galerija/cnc-lathe-shaft.webp",
  "/img/galerija/cnc-macro.webp",
];
const INDUSTRY_LAYOUT = [
  {
    key: "automotive",
    icon: Car,
    href: "avtomobilska",
    images: [
      "/img/galerija/galerija_4.webp",
      "/img/galerija/robotic-arm.webp",
      "/img/galerija/die-cast-parts.webp",
    ],
  },
  {
    key: "furniture",
    icon: DoorOpen,
    href: "dekorativni",
    accent: true,
    images: [
      "/img/galerija/inox-handle-marble.webp",
      "/img/galerija/inox-handle-wood.webp",
      "/img/galerija/handle-interior.webp",
    ],
  },
  {
    key: "motorsport",
    icon: Flag,
    href: "motorsport",
    images: [
      "/img/galerija/cnc-lathe-shaft.webp",
      "/img/galerija/car-headlight.webp",
      "/img/galerija/metal-flanges.webp",
    ],
  },
  {
    key: "hydraulics",
    icon: Droplets,
    href: "hidravlika",
    images: [
      "/img/galerija/hydraulic-cylinder.webp",
      "/img/galerija/galerija_8.webp",
      "/img/galerija/hydraulic-valve.webp",
    ],
  },
] as const;
const TRUST_ICONS = [Award, ShieldCheck, Globe2, MapPin];

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const imgDict = await getImageDictionary(lang);
  const t = dict.home;
  const ts = dict.start;

  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${t.gallery.title} — MOH`,
    about: t.gallery.subtitle,
    associatedMedia: HOME_GALLERY.map((src) => ({
      "@type": "ImageObject",
      contentUrl: `https://moh.si${src}`,
      caption: imgAlt(src, imgDict),
      description: imgAlt(src, imgDict),
      creditText: "MOH d.o.o.",
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGallerySchema) }}
      />
      {/* HERO — industry selector */}
      <section className="relative isolate overflow-hidden bg-slate-950">
        <video
          src="/video/cnc-proizvodnja.mp4"
          poster="/img/hero-poster.webp"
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
                {ts.hero.chip}
              </p>
              <h1
                className="animate-fade-up mt-7 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
                style={{ animationDelay: "120ms" }}
              >
                {ts.hero.titlePart1}{" "}
                <span className="text-brand">{ts.hero.titleHighlight}</span>{" "}
                {ts.hero.titlePart2}
              </h1>
              <p
                className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl"
                style={{ animationDelay: "240ms" }}
              >
                {ts.hero.subtitle}
              </p>
            </div>

            <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
              {INDUSTRY_LAYOUT.map((layout, i) => {
                const industry = ts.industries[layout.key];
                const Icon = layout.icon;
                return (
                  <Link
                    key={layout.key}
                    href={localizedPath(lang, "industries", layout.href)}
                    className="group animate-fade-up relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900 p-5 text-left shadow-xl shadow-slate-950/50 ring-1 ring-white/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/20 sm:p-6"
                    style={{ animationDelay: `${360 + i * 100}ms` }}
                  >
                    {layout.images.map((src, idx) => (
                      <Image
                        key={src}
                        src={src}
                        alt={imgAlt(src, imgDict)}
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
                          "accent" in layout && layout.accent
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
                        {ts.cardCta}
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
                    {ts.trustPoints[key]}
                  </div>
                );
              })}
            </div>
          </Container>
        </div>
      </section>

      {/* SUPPLY CHAIN */}
      <section className="border-b border-border bg-surface">
        <Container className="py-16">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.supplyChain.map((item, i) => {
              const Icon = SUPPLY_ICONS[i];
              const isFocus = i === 0;
              return (
                <div
                  key={item.eyebrow}
                  className={`flex items-start gap-5 rounded-xl border p-6 transition-shadow hover:shadow-md ${
                    isFocus
                      ? "border-brand bg-brand text-white"
                      : "border-border bg-background"
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${
                      isFocus ? "bg-white/15 text-white" : "bg-brand-soft text-brand"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                        isFocus ? "text-white/85" : "text-muted"
                      }`}
                    >
                      {item.eyebrow}
                    </p>
                    <p className="mt-1 text-2xl font-bold tracking-tight">{item.value}</p>
                    <p className={`mt-2 text-sm ${isFocus ? "text-white/90" : "text-muted"}`}>
                      {item.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* APPROACH */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                <span className="h-px w-6 bg-brand" /> {t.approach.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {t.approach.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">{t.approach.body}</p>
              <Link
                href={localizedPath(lang, "about")}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand hover:text-brand-hover"
              >
                {t.approach.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-3 lg:col-span-7">
              {APPROACH_IMAGES.map((src, i) => (
                <div
                  key={src}
                  className={`relative overflow-hidden rounded-lg border border-border bg-surface ${
                    i === 1 ? "aspect-[3/4] mt-6" : "aspect-[3/4]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={imgAlt(src, imgDict)}
                    fill
                    sizes="(min-width: 1024px) 20vw, 30vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.services.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.services.title}
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-5">
            {/* FEATURED CARD — first service, with photo + bullets */}
            <Link
              href={localizedPath(lang, "services")}
              className="group relative flex overflow-hidden rounded-2xl border border-brand/40 bg-background shadow-sm transition-all hover:-translate-y-1 hover:border-brand hover:shadow-lg lg:col-span-3 lg:row-span-2"
            >
              <div className="grid w-full lg:grid-cols-2">
                {/* Photo (top on mobile, right on desktop) */}
                <div className="relative aspect-[5/3] overflow-hidden lg:order-2 lg:aspect-auto lg:min-h-[400px]">
                  <Image
                    src="/img/galerija/cnc-lathe-shaft.webp"
                    alt={imgAlt("/img/galerija/cnc-lathe-shaft.webp", imgDict)}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" aria-hidden />
                  <span className="absolute right-4 top-4 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand backdrop-blur lg:left-4 lg:right-auto">
                    Core
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col p-7 sm:p-8 lg:order-1">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-white sm:h-16 sm:w-16">
                    {(() => {
                      const Icon = SERVICE_ICONS[0];
                      return <Icon className="h-7 w-7 sm:h-8 sm:w-8" />;
                    })()}
                  </span>
                  <h3 className="mt-5 text-lg font-bold tracking-wide sm:mt-7 sm:text-xl">
                    {t.services.items[0].title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                    {t.services.items[0].body}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {dict.storitve.capabilities[0].points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand transition-colors group-hover:text-brand-hover">
                    {dict.common.readMore} <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Remaining 2 services — smaller cards */}
            {t.services.items.slice(1).map((s, idx) => {
              const Icon = SERVICE_ICONS[idx + 1];
              return (
                <Link
                  key={s.title}
                  href={localizedPath(lang, "services")}
                  className="group flex flex-col rounded-2xl border border-border bg-background p-7 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg sm:p-8 lg:col-span-2"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-base font-bold tracking-wide">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.body}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand transition-colors group-hover:text-brand-hover">
                    {dict.common.readMore} <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* WHY MOH — inline feature strip */}
      <section className="border-t border-border">
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.why.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.why.title}</h2>
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-x-10 gap-y-8 md:grid-cols-3">
            {t.why.items.map((item, i) => {
              const Icon = WHY_ICONS[i];
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-white ring-4 ring-brand-soft">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* GALLERY */}
      <section className="border-t border-border">
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.gallery.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.gallery.title}
            </h2>
            <p className="mt-4 text-base text-muted">{t.gallery.subtitle}</p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {HOME_GALLERY.map((src) => (
              <div
                key={src}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-surface"
              >
                <Image
                  src={src}
                  alt={imgAlt(src, imgDict)}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* STATS */}
      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.stats.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.stats.title}
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.stats.items.map((stat, i) => {
              const Icon = STAT_ICONS[i];
              return (
                <div
                  key={stat.label}
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-background p-8 text-center transition-shadow hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                    {stat.value}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-border">
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.testimonials.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.testimonials.title}
            </h2>
          </div>
          {/* Featured testimonial — big, centered, brand-colored */}
          <figure className="mx-auto mt-12 max-w-3xl rounded-2xl border border-brand/30 bg-brand p-7 text-white shadow-xl sm:mt-14 sm:p-10 lg:p-14">
            <Quote className="h-8 w-8 text-white/40 sm:h-10 sm:w-10" />
            <blockquote className="mt-5 text-lg font-medium leading-relaxed sm:mt-6 sm:text-xl lg:text-2xl">
              &ldquo;{t.testimonials.items[0].quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-between border-t border-white/20 pt-6">
              <div>
                <p className="text-sm font-semibold">{t.testimonials.items[0].role}</p>
                <p className="mt-0.5 text-xs text-white/75">{t.testimonials.items[0].context}</p>
              </div>
              <span className="flex gap-0.5" aria-label={t.testimonials.starsAria}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-white text-white" />
                ))}
              </span>
            </figcaption>
          </figure>

          {/* 2 smaller testimonials below */}
          <div className="mx-auto mt-6 grid max-w-3xl gap-6 md:grid-cols-2">
            {t.testimonials.items.slice(1).map((item) => (
              <figure
                key={item.role + item.context}
                className="flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <Quote className="h-5 w-5 text-brand" />
                  <span className="flex gap-0.5" aria-label={t.testimonials.starsAria}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-brand text-brand" />
                    ))}
                  </span>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-border pt-4">
                  <p className="text-sm font-semibold">{item.role}</p>
                  <p className="mt-0.5 text-xs text-muted">{item.context}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* LOCATION */}
      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                <span className="h-px w-6 bg-brand" /> {t.location.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {t.location.title}
              </h2>
              <p className="mt-4 text-base text-muted">{t.location.body}</p>

              <dl className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                      {t.location.addressLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium not-italic">
                      <address className="not-italic">
                        Kidričeva cesta 101<br />
                        4220 Škofja Loka
                      </address>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                      {t.location.phoneLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium">
                      <a href="tel:+38641639099" className="hover:text-brand">+386 41 639 099</a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                      {t.location.emailLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium">
                      <a href="mailto:info@moh.si" className="hover:text-brand">info@moh.si</a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                      {t.location.hoursLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium">{t.location.hoursValue}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-background">
                <Image
                  src="/img/galerija/galerija_2.webp"
                  alt={imgAlt("/img/galerija/galerija_2.webp", imgDict)}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Kidri%C4%8Deva+cesta+101+%C5%A0kofja+Loka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-6 bottom-6 inline-flex items-center gap-2 rounded-md bg-white/95 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg transition-colors hover:bg-white"
                >
                  <MapPin className="h-4 w-4 text-brand" />
                  {t.location.openInMaps}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA BAR */}
      <section className="border-t border-border bg-brand">
        <Container className="py-16">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t.ctaBar.title}
              </h2>
              <p className="mt-1 text-sm text-white/85">{t.ctaBar.subtitle}</p>
            </div>
            <Link
              href={localizedPath(lang, "contact")}
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wider text-brand transition-colors hover:bg-slate-100"
            >
              {t.ctaBar.button} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
