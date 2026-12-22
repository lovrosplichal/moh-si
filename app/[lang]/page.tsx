import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageSquare, Repeat, Ruler } from "lucide-react";
import {
  btnOutline,
  btnOutlineLight,
  btnPrimary,
  Container,
  CTASection,
  PhotoFrame,
  Title,
  WhySection,
} from "../components/ui";
import { localizedPath } from "../i18n";
import {
  getHomeDictionary,
  getImageDictionary,
  hasLocale,
  imgAlt,
} from "./dictionaries";

// Four machines photographed in our own hall — the full list is on /strojni-park/.
const MACHINE_TEASER = [
  { src: "/img/stroji/puma-tt1300syy.webp", name: "Doosan Puma TT1300SYY" },
  { src: "/img/stroji/lynx-2600sy.webp", name: "Doosan Lynx 2600SY" },
  { src: "/img/stroji/puma-dnt2600.webp", name: "Doosan Puma DNT 2600" },
  { src: "/img/stroji/puma-tt1500sy.webp", name: "Doosan Puma TT1500SY" },
];

// Only photos taken in our own shop.
const GALLERY = [
  { src: "/img/galerija/galerija_2.webp", className: "col-span-2 row-span-2" },
  { src: "/img/galerija/galerija_9.webp", className: "" },
  { src: "/img/galerija/galerija_12.webp", className: "" },
  { src: "/img/galerija/galerija_16.webp", className: "" },
  { src: "/img/stroji/notranjost-struznice.webp", className: "" },
  { src: "/img/galerija/galerija_11.webp", className: "col-span-2" },
  { src: "/img/stroji/spinner-tc300.webp", className: "" },
  { src: "/img/galerija/galerija_15.webp", className: "" },
];

const TESTIMONIALS: Record<string, { title: string; items: { name: string; role: string; text: string }[] }> = {
  sl: { title: "Kaj pravijo naše stranke", items: [
    { name: "Marko O.", role: "razvoj (R&D)", text: "Pri podjetju MOH mi vsekakor največ pomeni zanesljivost. S tem imam v mislih, da so vedno dosegljivi in da se držijo zadanih rokov." },
    { name: "Matej P.", role: "lastnik podjetja", text: "Všeč mi je, da pri dobavljenih izdelkih ni reklamacij." },
  ] },
  en: { title: "What our customers say", items: [
    { name: "Marko O.", role: "R&D", text: "At MOH, reliability matters most to me. By that I mean they are always reachable and they stick to agreed deadlines." },
    { name: "Matej P.", role: "company owner", text: "I like that there are no complaints about the delivered parts." },
  ] },
  de: { title: "Was unsere Kunden sagen", items: [
    { name: "Marko O.", role: "Entwicklung (R&D)", text: "Bei MOH bedeutet mir Zuverlässigkeit am meisten. Damit meine ich, dass sie immer erreichbar sind und sich an die vereinbarten Termine halten." },
    { name: "Matej P.", role: "Firmeninhaber", text: "Mir gefällt, dass es bei den gelieferten Teilen keine Reklamationen gibt." },
  ] },
  it: { title: "Cosa dicono i nostri clienti", items: [
    { name: "Marko O.", role: "R&D", text: "Con MOH per me conta soprattutto l’affidabilità: sono sempre raggiungibili e rispettano le scadenze concordate." },
    { name: "Matej P.", role: "titolare", text: "Mi piace che sui pezzi consegnati non ci siano reclami." },
  ] },
};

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
  const machinesHref = localizedPath(lang, "machines");
  const aboutHref = localizedPath(lang, "about");
  const who = WHO[lang] ?? WHO.sl;
  const why = WHY[lang] ?? WHY.sl;
  const WHY_ICONS = [Repeat, MessageSquare, Ruler];

  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${h.gallery.title} — MOH`,
    associatedMedia: GALLERY.map(({ src }) => ({
      "@type": "ImageObject",
      contentUrl: `https://www.moh.si${src}`,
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

      {/* HERO — our own shop on video */}
      <section className="relative isolate overflow-hidden bg-black text-white">
        <video
          src="/video/cnc-proizvodnja.mp4"
          poster="/img/hero-poster.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-55"
        />
        <Container className="flex min-h-[72vh] items-center py-24">
          <div className="max-w-3xl border-l-4 border-brand pl-6 sm:pl-8">
            <h1 className="text-4xl font-bold leading-[1.1] sm:text-6xl">
              {h.hero.title}
              <span className="mt-3 block text-2xl font-semibold text-white/85 sm:text-4xl">
                {h.hero.titleSub}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {h.hero.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={contactHref} className={btnPrimary}>
                {h.hero.ctaPrimary} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href={machinesHref} className={btnOutlineLight}>
                {h.hero.ctaSecondary}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Key figures on a dark band, as on the old site */}
      <section className="bg-black text-white">
        <Container>
          <dl className="grid grid-cols-2 divide-white/15 py-10 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
            {h.specs.map((s) => (
              <div key={s.label} className="flex flex-col-reverse px-4 py-4 text-center">
                <dt className="mt-1 text-sm text-white/70">{s.label}</dt>
                <dd className="text-3xl font-bold">
                  {s.value}
                  {s.unit && <span className="ml-1 text-lg font-semibold text-brand">{s.unit}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* WHO WE ARE — the old site's slogan, kept */}
      <section>
        <Container className="py-20 sm:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                Metal Solutions <span className="text-brand">Simplified.</span>
              </h2>
              <span aria-hidden className="mt-5 block h-1 w-24 bg-brand" />
              <p className="mt-8 text-xl font-semibold leading-snug">{who.sub}</p>
              <p className="mt-4 leading-relaxed text-muted">{h.work.body}</p>
              <Link href={aboutHref} className={`${btnOutline} mt-8`}>
                {who.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative">
              <PhotoFrame
                src="/img/galerija/galerija_12.webp"
                alt={imgAlt("/img/galerija/galerija_12.webp", imgDict)}
              />
              <div className="absolute bottom-0 right-8 bg-white px-4 py-3 shadow-lg">
                <Image src="/img/certifikati.png" alt="ISO 9001 Q-2272, ISO 14001 E-645 — SIQ, IQNet" width={232} height={80} className="h-12 w-auto" />
              </div>
            </div>
          </div>
          <dl className="mt-16 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {h.work.rows.map((r) => (
              <div key={r.k} className="bg-background p-6">
                <dt className="text-sm font-semibold text-brand">{r.k}</dt>
                <dd className="mt-1 leading-relaxed">{r.v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <WhySection
        ghost={why.ghost}
        title={why.title}
        intro={why.intro}
        items={why.items.map(([t, b], i) => {
          const Icon = WHY_ICONS[i];
          return { t, b, icon: <Icon className="h-6 w-6" /> };
        })}
      />

      {/* Full-bleed shop photo */}
      <section className="relative h-[42vh] min-h-[260px] overflow-hidden bg-slate-900 sm:h-[72vh] sm:min-h-[420px]">
        <Image
          src="/img/hala/hala-zgoraj-v2.webp"
          alt={imgAlt("/img/hala/hala-zgoraj-v2.webp", imgDict)}
          fill
          quality={85}
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />
      </section>

      {/* MACHINE PARK teaser */}
      <section className="bg-surface">
        <Container className="py-20 sm:py-28">
          <div className="flex flex-col justify-between gap-6 bg-brand p-8 text-white sm:p-12 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Title light>{h.machines.title}</Title>
              <p className="mt-6 leading-relaxed text-white/90">{h.machines.body}</p>
            </div>
            <Link href={machinesHref} className={`${btnOutlineLight} self-start lg:self-auto`}>
              {h.machines.more} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {MACHINE_TEASER.map((m) => (
              <li key={m.src}>
                <Link href={machinesHref} className="group block bg-background">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={m.src}
                      alt={`${m.name} — CNC stroj v hali MOH, Škofja Loka`}
                      fill
                      quality={85}
                      sizes="(min-width: 1024px) 18rem, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="border-t-4 border-brand px-4 py-3 text-sm font-semibold">
                    {m.name}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* PROCESS */}
      <section>
        <Container className="py-20 sm:py-28">
          <Title center>{h.process.title}</Title>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {h.process.steps.map((s, i) => (
              <li key={s.t} className="border-t-4 border-brand pt-6">
                <span className="block text-6xl font-extrabold leading-none text-brand/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.b}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* PEOPLE — the director (photo exists only at 575x380, shown no larger) */}
      <section className="bg-black text-white">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-[575px_1fr]">
            <div className="mx-auto w-full max-w-[575px]">
              <PhotoFrame
                src="/img/team/direktor.webp"
                alt={`${h.people.name}, ${h.people.role}`}
                aspect="aspect-[575/380]"
                position="object-top"
                sizes="(min-width: 640px) 575px, 100vw"
              />
            </div>
            <figure>
              <Title light>{h.people.title}</Title>
              <blockquote className="mt-8 text-2xl font-light leading-snug sm:text-3xl">
                &bdquo;{h.people.quote}&ldquo;
              </blockquote>
              <figcaption className="mt-6 text-white/75">
                <span className="font-semibold text-white">{h.people.name}</span>, {h.people.role}
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS — the two quotes from the old moh.si */}
      <section className="bg-surface">
        <Container className="py-20 sm:py-24">
          <Title center>{(TESTIMONIALS[lang] ?? TESTIMONIALS.sl).title}</Title>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {(TESTIMONIALS[lang] ?? TESTIMONIALS.sl).items.map((q) => (
              <figure key={q.name} className="border-l-4 border-brand bg-background p-8">
                <blockquote className="text-lg leading-relaxed">&bdquo;{q.text}&ldquo;</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-bold">{q.name}</span>
                  <span className="text-muted"> · {q.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* INDUSTRIES */}
      <section>
        <Container className="py-20 sm:py-28">
          <Title center>{h.industries.title}</Title>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {h.industries.items.map((it) => (
              <li key={it.slug}>
                <Link
                  href={localizedPath(lang, "industries", it.slug)}
                  className="group flex h-full flex-col border-t-4 border-brand bg-surface p-6 transition-colors hover:bg-brand-soft"
                >
                  <span className="text-lg font-bold">{it.t}</span>
                  <span className="mt-3 text-sm leading-relaxed text-muted">{it.b}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand">
                    {h.industries.more} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* GALLERY — own photos only */}
      <section className="bg-surface">
        <Container className="py-20 sm:py-28">
          <Title center>{h.gallery.title}</Title>
          <div className="mt-14 grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:grid-cols-4">
            {GALLERY.map(({ src, className }) => (
              <div key={src} className={`relative overflow-hidden bg-slate-200 ${className}`}>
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

      <CTASection
        lang={lang}
        dict={{ title: h.contact.title, body: h.contact.body, buttonPrimary: h.contact.button }}
      />
    </>
  );
}

const WHO: Record<string, { sub: string; cta: string }> = {
  sl: { sub: "Strugarna iz Škofje Loke, ki dela serije.", cta: "Spoznaj nas" },
  en: { sub: "A turning shop in Škofja Loka that makes series.", cta: "About us" },
  de: { sub: "Eine Dreherei in Škofja Loka, die Serien fertigt.", cta: "Über uns" },
  it: { sub: "Un'officina di tornitura a Škofja Loka che produce in serie.", cta: "Chi siamo" },
};

const WHY: Record<string, { ghost: string; title: string; intro: string; items: [string, string][] }> = {
  sl: {
    ghost: "ZAKAJ MOH", title: "Zakaj MOH",
    intro: "Ne obljubljamo vsega. Obljubimo tisto, kar zmoremo, in to držimo.",
    items: [
      ["Serije, ki se ponavljajo", "Program, orodja in kontrola so pripravljeni enkrat, potem vsaka dobava teče enako."],
      ["Odkrito o tem, kaj zmoremo", "Posameznih kosov in prototipov ne delamo. Če kos ni za nas, vam to povemo takoj."],
      ["Kontrola v lastni hiši", "Kose merimo v lastni merilnici in jih dobavimo z merilnim protokolom."],
    ],
  },
  en: {
    ghost: "WHY MOH", title: "Why MOH",
    intro: "We don't promise everything. We promise what we can do, and we keep to it.",
    items: [
      ["Repeat series", "Programme, tooling and inspection are set up once; after that every delivery runs the same way."],
      ["Honest about what we do", "We don't make single parts or prototypes. If a part isn't for us, we tell you straight away."],
      ["Inspection in-house", "We measure parts in our own measuring room and deliver them with an inspection report."],
    ],
  },
  de: {
    ghost: "WARUM MOH", title: "Warum MOH",
    intro: "Wir versprechen nicht alles. Wir versprechen, was wir können – und halten es.",
    items: [
      ["Wiederkehrende Serien", "Programm, Werkzeuge und Prüfung werden einmal eingerichtet, danach läuft jede Lieferung gleich."],
      ["Offen darüber, was wir können", "Einzelteile und Prototypen fertigen wir nicht. Passt ein Teil nicht zu uns, sagen wir es sofort."],
      ["Prüfung im eigenen Haus", "Wir messen die Teile in unserem eigenen Messraum und liefern sie mit Messprotokoll."],
    ],
  },
  it: {
    ghost: "PERCHÉ MOH", title: "Perché MOH",
    intro: "Non promettiamo tutto. Promettiamo ciò che sappiamo fare, e lo manteniamo.",
    items: [
      ["Serie ripetitive", "Programma, utensili e controllo si preparano una volta; poi ogni consegna procede allo stesso modo."],
      ["Chiari su ciò che facciamo", "Non realizziamo pezzi singoli né prototipi. Se un pezzo non fa per noi, ve lo diciamo subito."],
      ["Controllo interno", "Misuriamo i pezzi nella nostra sala metrologica e li consegniamo con il rapporto di misura."],
    ],
  },
};
