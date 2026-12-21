import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  Boxes,
  Car,
  Clock,
  DoorOpen,
  Droplets,
  Flag,
  Globe2,
  Microscope,
} from "lucide-react";
import { Container, CTASection, PageHero } from "../../components/ui";
import { getDictionary, getImageDictionary, hasLocale, imgAlt } from "../dictionaries";
import { localizedPath } from "../../i18n";
import { alternatesFor, breadcrumbSchema } from "../seo";
import { Breadcrumbs } from "../../components/Breadcrumbs";

const FEATURED_IMAGE = "/img/galerija/galerija_4.webp";

const OTHER_LAYOUT = [
  { key: "furniture", icon: DoorOpen, href: "dekorativni", image: "/img/galerija/inox-handle-marble.webp" },
  { key: "motorsport", icon: Flag, href: "motorsport", image: "/img/galerija/cnc-lathe-shaft.webp" },
  { key: "hydraulics", icon: Droplets, href: "hidravlika", image: "/img/galerija/hydraulic-cylinder.webp" },
] as const;

const SHARED_ICONS = [Boxes, Microscope, Award, Globe2, Clock];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.panogeIndex.meta.title,
    description: dict.panogeIndex.meta.description,
    alternates: alternatesFor(lang, "industries"),
    openGraph: {
      title: dict.panogeIndex.meta.title,
      description: dict.panogeIndex.meta.description,
      images: [{ url: FEATURED_IMAGE, width: 1600, height: 1067 }],
    },
  };
}

export default async function PanogePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const imgDict = await getImageDictionary(lang);
  const t = dict.panogeIndex;

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.nav.industries, path: "/panoge" },
  ];
  const breadcrumb = breadcrumbSchema(lang, crumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        image="/img/galerija/galerija_2.webp"
        imageAlt={imgAlt("/img/galerija/galerija_2.webp", imgDict)}
      />

      {/* FEATURED — Glavna panoga */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Link
              href={localizedPath(lang, "industries", "avtomobilska")}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface lg:col-span-6"
            >
              <Image
                src={FEATURED_IMAGE}
                alt={imgAlt(FEATURED_IMAGE, imgDict)}
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden
              />
              <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-slate-950/55 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {t.featured.tag}
              </span>
            </Link>

            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Car className="h-6 w-6" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {t.featured.eyebrow}
                </p>
              </div>
              <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {t.featured.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">{t.featured.intro}</p>
              <ul className="mt-8 space-y-3">
                {t.featured.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={localizedPath(lang, "industries", "avtomobilska")}
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-hover"
              >
                {t.featured.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* OTHER INDUSTRIES */}
      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.others.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.others.title}
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {t.others.items.map((item, i) => {
              const layout = OTHER_LAYOUT[i];
              const Icon = layout.icon;
              return (
                <Link
                  key={item.key}
                  href={localizedPath(lang, "industries", layout.href)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <Image
                      src={layout.image}
                      alt={imgAlt(layout.image, imgDict)}
                      fill
                      sizes="(min-width: 768px) 30vw, 90vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/30 bg-slate-950/55 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
                      {item.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-xl font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.body}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand transition-colors group-hover:text-brand-hover">
                      {t.others.cta}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SHARED CAPABILITIES */}
      <section className="border-t border-border">
        <Container className="py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.shared.eyebrow}
            </p>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.shared.title}
            </h2>
            <p className="mt-3 text-sm text-muted">{t.shared.intro}</p>
          </div>
          <div className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-5 rounded-2xl border border-border bg-surface px-6 py-6">
            {t.shared.items.map((label, i) => {
              const Icon = SHARED_ICONS[i];
              return (
                <div
                  key={label}
                  className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground"
                >
                  <Icon className="h-4 w-4 text-brand" />
                  {label}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict.ctaSection} />
    </>
  );
}
