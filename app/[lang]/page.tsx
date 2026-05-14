import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  Boxes,
  CircleDot,
  Clock,
  Cog,
  FileSearch,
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
import { getDictionary, hasLocale } from "./dictionaries";

const SUPPLY_ICONS = [Boxes, Sparkles, Award, MapPin];
const SERVICE_ICONS = [CircleDot, Layers, ShieldCheck];
const STAT_ICONS = [Sparkles, Users, Cog, FileSearch];
const WHY_ICONS = [Timer, Users, ShieldCheck];
const HOME_GALLERY = [
  { src: "/img/galerija/galerija_2.jpg", alt: "MOH" },
  { src: "/img/galerija/galerija_3.jpg", alt: "GROB G550" },
  { src: "/img/galerija/galerija_4.jpg", alt: "" },
  { src: "/img/galerija/galerija_7.jpg", alt: "" },
  { src: "/img/galerija/galerija_6.jpg", alt: "" },
  { src: "/img/galerija/galerija_8.jpg", alt: "" },
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.home;

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-slate-950">
        <video
          src="/video/cnc-proizvodnja.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/40 to-slate-950/80"
          aria-hidden
        />
        <div className="relative">
          <Container className="py-24 text-center sm:py-32 lg:py-40">
            <div className="mx-auto max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand" />
                {t.hero.chip}
              </p>
              <h1 className="mt-6 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
                {t.hero.title}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-lg text-white/80 sm:text-xl">
                {t.hero.subtitle}
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href={`/${lang}/o-nas`}
                  className="inline-flex items-center justify-center rounded-md border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur transition-colors hover:bg-white/15"
                >
                  {t.hero.ctaAbout}
                </Link>
                <Link
                  href={`/${lang}/storitve`}
                  className="inline-flex items-center justify-center rounded-md border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur transition-colors hover:bg-white/15"
                >
                  {t.hero.ctaServices}
                </Link>
                <Link
                  href={`/${lang}/kontakt`}
                  className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-hover"
                >
                  {t.hero.ctaInquiry}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-12 inline-flex flex-col items-center gap-3 rounded-xl border border-white/15 bg-white/95 px-6 py-4 backdrop-blur dark:bg-slate-900/90">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                  {t.hero.isoLabel}
                </p>
                <Image
                  src="/img/certifikati.png"
                  alt="SIQ ISO 9001 (Q-2272), ISO 14001 (E-645), IQNet — MOH"
                  width={260}
                  height={70}
                  priority
                  className="h-12 w-auto"
                />
              </div>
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
                href={`/${lang}/o-nas`}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand hover:text-brand-hover"
              >
                {t.approach.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-3 lg:col-span-7">
              {[
                "/img/galerija/digital-caliper.jpg",
                "/img/galerija/cnc-lathe-shaft.jpg",
                "/img/galerija/cnc-macro.jpg",
              ].map((src, i) => (
                <div
                  key={src}
                  className={`relative overflow-hidden rounded-lg border border-border bg-surface ${
                    i === 1 ? "aspect-[3/4] mt-6" : "aspect-[3/4]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={t.approach.title}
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
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((s, i) => {
              const Icon = SERVICE_ICONS[i];
              return (
                <Link
                  key={s.title}
                  href={`/${lang}/storitve`}
                  className="group flex flex-col rounded-xl border border-border bg-background p-8 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-white">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-base font-bold tracking-wide">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand transition-colors group-hover:text-brand-hover">
                    {dict.common.readMore} <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* WHY MOH */}
      <section className="border-t border-border">
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.why.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.why.title}</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {t.why.items.map((item, i) => {
              const Icon = WHY_ICONS[i];
              return (
                <div key={item.title} className="rounded-xl border border-border bg-surface p-6 text-center">
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.body}</p>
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
            {HOME_GALLERY.map((img) => (
              <div
                key={img.src}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-surface"
              >
                <Image
                  src={img.src}
                  alt={t.gallery.title}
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
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.testimonials.items.map((item) => (
              <figure
                key={item.role + item.context}
                className="flex h-full flex-col rounded-xl border border-border bg-surface p-8 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 text-brand" />
                  <span className="flex gap-0.5" aria-label={t.testimonials.starsAria}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                    ))}
                  </span>
                </div>
                <blockquote className="mt-5 text-base leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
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
                  src="/img/galerija/galerija_2.jpg"
                  alt={t.location.title}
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
              href={`/${lang}/kontakt`}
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
