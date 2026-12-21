import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "../components/ui";
import { localizedPath } from "../i18n";
import {
  getHomeDictionary,
  getImageDictionary,
  hasLocale,
  imgAlt,
} from "./dictionaries";

// Real machine list (company presentation, Dec 2026). Codes are MOH's own.
const MACHINES = [
  { code: "M-OB-01", name: "Doosan Puma TT1300SYY", type: "twinY" },
  { code: "M-OB-02", name: "Doosan Puma TT1500", type: "twin" },
  { code: "M-OB-03", name: "Doosan Lynx 220M", type: "live" },
  { code: "M-OB-04", name: "Doosan Puma TT2100SYYB", type: "twinY" },
  { code: "M-OB-05", name: "Doosan Lynx 2600SY", type: "y" },
  { code: "M-OB-17", name: "Doosan Lynx 2600SY", type: "y" },
  { code: "M-OB-18", name: "Doosan Lynx 2100SY", type: "y" },
  { code: "M-OB-20", name: "Doosan Puma DNT 2600L", type: "turning" },
  { code: "M-OB-13", name: "EMAG VL2", type: "vertical" },
  { code: "M-OB-11", name: "Brother Speedio", type: "milling" },
] as const;

// Only photos taken in our own shop.
const GALLERY = [
  { src: "/img/hala/hala-1.webp", className: "col-span-2 row-span-2" },
  { src: "/img/galerija/galerija_12.webp", className: "" },
  { src: "/img/galerija/galerija_11.webp", className: "" },
  { src: "/img/stroji/notranjost-struznice.webp", className: "" },
  { src: "/img/hala/lynx-robot-2.webp", className: "" },
];

// Phone photos of our own machines (Desktop/moh fotografije fabrike, Dec 2026).
const MACHINE_PHOTOS = [
  { src: "/img/stroji/puma-dnt2600.webp", name: "Doosan Puma DNT 2600" },
  { src: "/img/stroji/lynx-2600sy.webp", name: "Doosan Lynx 2600SY" },
  { src: "/img/stroji/puma-tt1300syy.webp", name: "Doosan Puma TT1300SYY" },
  { src: "/img/stroji/puma-tt1500sy.webp", name: "Doosan Puma TT1500SY" },
  { src: "/img/stroji/brother-speedio.webp", name: "Brother Speedio" },
  { src: "/img/stroji/podajalniki-palic.webp", name: null },
] as const;

function SectionHead({
  index,
  label,
  title,
  dark = false,
}: {
  index: string;
  label: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div>
      <p
        className={`font-mono text-xs uppercase tracking-[0.14em] ${
          dark ? "text-white/60" : "text-muted"
        }`}
      >
        <span className="text-brand">{index}</span> / {label}
      </p>
      <h2
        className={`mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl ${
          dark ? "text-white" : ""
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const h = await getHomeDictionary(lang);
  const imgDict = await getImageDictionary(lang);
  const contactHref = localizedPath(lang, "contact");

  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${h.gallery.title} — MOH`,
    associatedMedia: GALLERY.map(({ src }) => ({
      "@type": "ImageObject",
      contentUrl: `https://moh.si${src}`,
      caption: imgAlt(src, imgDict),
      creditText: "MOH d.o.o.",
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGallerySchema) }}
      />

      {/* HERO — our own shop on video, one clear statement */}
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <video
          src="/video/cnc-proizvodnja.mp4"
          poster="/img/hero-poster.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/20"
          aria-hidden
        />
        <Container className="flex min-h-[78vh] flex-col justify-end pb-14 pt-28 sm:pb-20">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/70">
            {h.hero.kicker}
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {h.hero.title}
            <span className="mt-2 block text-white/55">{h.hero.titleSub}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85">
            {h.hero.lead}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href={contactHref}
              className="inline-flex items-center gap-2 rounded-md border border-brand bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-brand-hover hover:bg-brand-hover"
            >
              {h.hero.ctaPrimary} <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#strojni-park"
              className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {h.hero.ctaSecondary}
            </a>
          </div>
        </Container>

        {/* Spec strip — reads like a datasheet */}
        <div className="border-t border-white/15 bg-slate-950/85 backdrop-blur">
          <Container>
            <dl className="grid grid-cols-2 gap-px bg-white/15 sm:grid-cols-3 lg:grid-cols-6">
              {h.specs.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse justify-end bg-slate-950 px-1 py-6 sm:px-5 lg:first:pl-0"
                >
                  <dt className="mt-1 text-xs text-white/60">{s.label}</dt>
                  <dd className="font-mono text-2xl font-medium tabular-nums text-white sm:text-3xl">
                    {s.value}
                    {s.unit && (
                      <span className="ml-1 text-base text-white/50">{s.unit}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
      </section>

      {/* 01 — WHAT WE DO: spec table, no icons */}
      <section>
        <Container className="py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHead index="01" label={h.work.label} title={h.work.title} />
              <p className="mt-6 text-base leading-relaxed text-muted">{h.work.body}</p>
            </div>
            <dl className="border-t border-foreground/80 lg:col-span-7">
              {h.work.rows.map((r) => (
                <div
                  key={r.k}
                  className="grid gap-1 border-b border-border py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"
                >
                  <dt className="font-mono text-xs uppercase tracking-[0.1em] text-muted sm:pt-0.5">
                    {r.k}
                  </dt>
                  <dd className="text-base">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Full-bleed shop photo */}
      <section className="relative h-[46vh] min-h-[320px] overflow-hidden bg-slate-900">
        <Image
          src="/img/hala/lynx-robot.webp"
          alt={imgAlt("/img/hala/lynx-robot.webp", imgDict)}
          fill
          quality={85}
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />
      </section>

      {/* 02 — MACHINE PARK: the real list */}
      <section id="strojni-park" className="scroll-mt-28 bg-surface">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead index="02" label={h.machines.label} title={h.machines.title} />
              <p className="mt-6 text-base leading-relaxed text-muted">{h.machines.body}</p>
            </div>
            <div className="overflow-x-auto lg:col-span-8">
              <table className="w-full min-w-[520px] border-t border-foreground/80 text-left">
                <thead>
                  <tr className="border-b border-border font-mono text-xs uppercase tracking-[0.1em] text-muted">
                    <th className="py-3 pr-4 font-normal">{h.machines.cols.code}</th>
                    <th className="py-3 pr-4 font-normal">{h.machines.cols.machine}</th>
                    <th className="py-3 font-normal">{h.machines.cols.type}</th>
                  </tr>
                </thead>
                <tbody>
                  {MACHINES.map((m) => (
                    <tr key={m.code} className="border-b border-border">
                      <td className="py-3.5 pr-4 font-mono text-sm text-muted">{m.code}</td>
                      <td className="py-3.5 pr-4 font-medium">{m.name}</td>
                      <td className="py-3.5 text-sm text-muted">
                        {h.machines.types[m.type]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {MACHINE_PHOTOS.map((m) => (
              <li key={m.src}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-slate-200">
                  <Image
                    src={m.src}
                    alt={imgAlt(m.src, imgDict)}
                    fill
                    quality={85}
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-muted">{m.name ?? h.machines.barFeeders}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 03 — PROCESS */}
      <section>
        <Container className="py-20 sm:py-28">
          <SectionHead index="03" label={h.process.label} title={h.process.title} />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {h.process.steps.map((s, i) => (
              <li key={s.t} className="bg-background p-6 sm:p-7">
                <span className="font-mono text-sm text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.b}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 04 — PEOPLE: real faces */}
      <section className="bg-slate-950 text-white">
        <Container className="py-20 sm:py-28">
          <SectionHead index="04" label={h.people.label} title={h.people.title} dark />
          {/* Both photos exist only at 575x380 — shown no larger than that so they stay sharp. */}
          <div className="mt-12 grid items-end gap-10 lg:grid-cols-12">
            <figure className="lg:col-span-5">
              <blockquote className="text-2xl leading-snug text-white sm:text-3xl">
                &bdquo;{h.people.quote}&ldquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <Image
                  src="/img/team/direktor.webp"
                  alt={`${h.people.name}, ${h.people.role}`}
                  width={575}
                  height={380}
                  quality={85}
                  sizes="112px"
                  className="h-20 w-28 rounded-md object-cover object-top"
                />
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-white/60">
                  {h.people.name}
                  <br />
                  {h.people.role}
                </span>
              </figcaption>
            </figure>
            <figure className="lg:col-span-7 lg:justify-self-end">
              <Image
                src="/img/team/ekipa.webp"
                alt={h.people.teamCaption}
                width={575}
                height={380}
                quality={85}
                sizes="(min-width: 640px) 575px, 100vw"
                className="w-full max-w-[575px] rounded-md"
              />
              <figcaption className="mt-3 text-sm text-white/60">
                {h.people.teamCaption}
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* 05 — INDUSTRIES: a plain list, no stock photos */}
      <section>
        <Container className="py-20 sm:py-28">
          <SectionHead index="05" label={h.industries.label} title={h.industries.title} />
          <ul className="mt-10 border-t border-foreground/80">
            {h.industries.items.map((it) => (
              <li key={it.slug} className="border-b border-border">
                <Link
                  href={localizedPath(lang, "industries", it.slug)}
                  className="group grid items-baseline gap-2 py-6 sm:grid-cols-[18rem_1fr_auto] sm:gap-8"
                >
                  <span className="text-xl font-semibold tracking-tight group-hover:text-brand">
                    {it.t}
                  </span>
                  <span className="text-muted">{it.b}</span>
                  <ArrowUpRight className="hidden h-5 w-5 text-muted transition-colors group-hover:text-brand sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 06 — GALLERY: own photos only */}
      <section className="bg-surface">
        <Container className="py-20 sm:py-28">
          <SectionHead index="06" label={h.gallery.label} title={h.gallery.title} />
          <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:grid-cols-4">
            {GALLERY.map(({ src, className }) => (
              <div
                key={src}
                className={`relative overflow-hidden rounded-md bg-slate-200 ${className}`}
              >
                <Image
                  src={src}
                  alt={imgAlt(src, imgDict)}
                  fill
                  quality={85}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CONTACT */}
      <section className="bg-slate-950 text-white">
        <Container className="py-20 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                {h.contact.title}
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/75">{h.contact.body}</p>
              <Link
                href={contactHref}
                className="mt-8 inline-flex items-center gap-2 rounded-md border border-brand bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-brand-hover hover:bg-brand-hover"
              >
                {h.contact.button} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="space-y-3 border-t border-white/15 pt-6 text-lg lg:col-span-5">
              <li>
                <a href="tel:+38641639099" className="font-mono hover:text-brand">
                  +386 41 639 099
                </a>
              </li>
              <li>
                <a href="mailto:info@moh.si" className="font-mono hover:text-brand">
                  info@moh.si
                </a>
              </li>
              <li className="text-base text-white/70">Kidričeva cesta 101, 4220 Škofja Loka</li>
              <li className="text-base text-white/70">{h.contact.hours}</li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
