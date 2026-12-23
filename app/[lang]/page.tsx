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
  Faq,
  Title,
  WhySection,
} from "../components/ui";
import { HeroVideo } from "../components/HeroVideo";
import { localizedPath } from "../i18n";
import {
  getHomeDictionary,
  getImageDictionary,
  hasLocale,
  imgAlt,
} from "./dictionaries";

// Four machines photographed in our own hall — the full list is on /strojni-park/.
const MACHINE_TEASER = [
  { src: "/img/stroji/puma-tt1300syy-m.webp", name: "Doosan Puma TT1300SYY" },
  { src: "/img/stroji/lynx-2600sy-m.webp", name: "Doosan Lynx 2600SY" },
  { src: "/img/stroji/puma-dnt2600.webp", name: "Doosan Puma DNT 2600" },
  { src: "/img/stroji/puma-tt1500sy-m.webp", name: "Doosan Puma TT1500SY" },
];

// Only photos taken in our own shop.
const GALLERY = [
  { src: "/img/galerija/galerija_8.webp", className: "col-span-2 row-span-2" },
  { src: "/img/galerija/galerija_9.webp", className: "" },
  { src: "/img/galerija/galerija_7.webp", className: "" },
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
  const faq = HOME_FAQ[lang] ?? HOME_FAQ.sl;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* HERO — our own shop on video */}
      <section className="relative isolate overflow-hidden bg-black text-white">
        <HeroVideo
          src="/video/cnc-proizvodnja.mp4"
          poster="/img/hero-poster.webp"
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
          src="/img/galerija/galerija_14.webp"
          alt={imgAlt("/img/galerija/galerija_14.webp", imgDict)}
          fill
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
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

      {/* FAQ — the questions buyers (and search engines / AI assistants) ask */}
      <section>
        <Container className="py-20 sm:py-28">
          <Faq title={faq.title} items={faq.items} />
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
  sl: { sub: "Serijsko CNC struženje iz Škofje Loke.", cta: "Spoznaj nas" },
  en: { sub: "Series CNC turning from Škofja Loka.", cta: "About us" },
  de: { sub: "CNC-Seriendrehen aus Škofja Loka.", cta: "Über uns" },
  it: { sub: "Tornitura CNC in serie da Škofja Loka.", cta: "Chi siamo" },
};

const WHY: Record<string, { ghost: string; title: string; intro: string; items: [string, string][] }> = {
  sl: {
    ghost: "ZAKAJ MOH", title: "Zakaj MOH",
    intro: "Ne obljubljamo vsega. Obljubimo tisto, kar zmoremo, in to držimo.",
    items: [
      ["Ista kakovost pri vsaki dobavi", "Program, orodja in kontrolo pripravimo enkrat, zato je vsaka naslednja dobava enaka prvi."],
      ["Od vzorca do serije", "Pred serijo izdelamo prototipe in vzorce, da kos potrdite. Potem ga dobavljamo v serijah."],
      ["Merilni protokol ob vsaki dobavi", "Kose merimo na 3D merilnem stroju DEA in jih dobavimo z merilnim protokolom."],
    ],
  },
  en: {
    ghost: "WHY MOH", title: "Why MOH",
    intro: "We don't promise everything. We promise what we can do, and we keep to it.",
    items: [
      ["The same quality every delivery", "Programme, tooling and inspection are set up once, so every delivery matches the first."],
      ["From samples to series", "Before the series we make prototypes and samples for your approval, then deliver the part in series."],
      ["A measurement report with every delivery", "We measure parts on a DEA 3D CMM and deliver them with a measurement report."],
    ],
  },
  de: {
    ghost: "WARUM MOH", title: "Warum MOH",
    intro: "Wir versprechen nicht alles. Wir versprechen, was wir können – und halten es.",
    items: [
      ["Gleiche Qualität bei jeder Lieferung", "Programm, Werkzeuge und Prüfung werden einmal eingerichtet, sodass jede Lieferung der ersten entspricht."],
      ["Vom Muster zur Serie", "Vor der Serie fertigen wir Prototypen und Muster zur Freigabe, danach liefern wir das Teil in Serie."],
      ["Messprotokoll zu jeder Lieferung", "Wir messen die Teile auf einer DEA-3D-Koordinatenmessmaschine und liefern sie mit Messprotokoll."],
    ],
  },
  it: {
    ghost: "PERCHÉ MOH", title: "Perché MOH",
    intro: "Non promettiamo tutto. Promettiamo ciò che sappiamo fare, e lo manteniamo.",
    items: [
      ["Stessa qualità a ogni consegna", "Programma, utensili e controllo si preparano una volta, così ogni consegna è uguale alla prima."],
      ["Dal campione alla serie", "Prima della serie realizziamo prototipi e campioni da approvare, poi forniamo il pezzo in serie."],
      ["Rapporto di misura a ogni consegna", "Misuriamo i pezzi su una macchina di misura 3D DEA e li consegniamo con il rapporto di misura."],
    ],
  },
};

// Written so that the words buyers actually search for appear naturally:
// struženje po naročilu, CNC obdelava kovin / contract turning /
// Lohndreherei, Drehteile nach Zeichnung / torneria conto terzi.
const HOME_FAQ: Record<string, { title: string; items: { q: string; a: string }[] }> = {
  sl: {
    title: "Pogosta vprašanja",
    items: [
      { q: "Kaj izdeluje MOH?", a: "MOH d.o.o. iz Škofje Loke je specializiran za serijsko CNC struženje. Izdelujemo CNC stružene kose po risbi kupca — puše, gredi, zatiče, osi, distančnike, priključke in matice — v serijah od 500 do 300.000 kosov na leto. Smo dobavitelj za serijsko struženje po naročilu za stranke v Sloveniji in po EU." },
      { q: "Iz katerih materialov stružite?", a: "Jeklo, nerjavno jeklo (inox), medenina, aluminij in titan. S palice obdelamo kose do Ø82 mm, v vpenjalni glavi do Ø220 mm. Dvovretenske stružnice z Y-osjo in gnanimi orodji kos dokončajo v eni vpetosti." },
      { q: "Kako hitro dobim ponudbo za CNC struženje?", a: "Pošljite risbo (PDF ali STEP) in pričakovano letno količino na info@moh.si ali prek obrazca na strani Kontakt. Ceno in rok dobite v 48 urah." },
      { q: "Ali izdelate tudi prototipe in vzorce?", a: "Da. Pred serijo izdelamo prototipe in vzorce, da kos preverite in potrdite, potem ga dobavljamo v serijah. Pri posameznih kosih brez nadaljnje serije cenovno nismo konkurenčni." },
      { q: "Ali ste certificirani?", a: "Da, po ISO 9001 in ISO 14001 (SIQ). Kose merimo v lastni merilnici in jih dobavimo z merilnim protokolom in certifikatom materiala." },
    ],
  },
  en: {
    title: "Frequently asked questions",
    items: [
      { q: "What does MOH make?", a: "MOH is a CNC turning company in Škofja Loka, Slovenia. We make precision turned parts to the customer's drawing — bushings, shafts, pins, axles, spacers, fittings and nuts — in series from 500 to 300,000 parts a year. We work as a contract turning supplier for customers in Slovenia and across the EU." },
      { q: "Which materials do you turn?", a: "Steel, stainless steel, brass, aluminium and titanium. Bar-fed up to Ø82 mm, chuck work up to Ø220 mm. Twin-spindle lathes with Y-axis and live tooling finish the part in a single setup." },
      { q: "How fast do I get a quote for turned parts?", a: "Send the drawing (PDF or STEP) and the expected annual quantity to info@moh.si or through the contact form. You get price and lead time within 48 hours." },
      { q: "Do you make prototypes and samples?", a: "Yes. Before the series we make prototypes and samples for you to check and approve, then we deliver the part in series. For one-off parts with no series behind them we are not price-competitive." },
      { q: "Are you certified?", a: "Yes, ISO 9001 and ISO 14001 (SIQ). Parts are measured in our own measuring room and delivered with an inspection report and material certificate." },
    ],
  },
  de: {
    title: "Häufige Fragen",
    items: [
      { q: "Was fertigt MOH?", a: "MOH ist eine Lohndreherei in Škofja Loka, Slowenien. Wir fertigen CNC-Drehteile nach Zeichnung — Buchsen, Wellen, Stifte, Achsen, Distanzstücke, Anschlussteile und Muttern — in Serien von 500 bis 300.000 Teilen pro Jahr, als Drehteile-Lieferant für Kunden in Slowenien und der EU." },
      { q: "Welche Werkstoffe drehen Sie?", a: "Stahl, Edelstahl, Messing, Aluminium und Titan. Von der Stange bis Ø82 mm, im Futter bis Ø220 mm. Doppelspindel-Drehmaschinen mit Y-Achse und angetriebenen Werkzeugen bearbeiten das Teil in einer Aufspannung fertig." },
      { q: "Wie schnell bekomme ich ein Angebot für Drehteile?", a: "Senden Sie die Zeichnung (PDF oder STEP) und die erwartete Jahresmenge an info@moh.si oder über das Kontaktformular. Preis und Liefertermin erhalten Sie innerhalb von 48 Stunden." },
      { q: "Fertigen Sie Prototypen und Muster?", a: "Ja. Vor der Serie fertigen wir Prototypen und Muster zur Prüfung und Freigabe, danach liefern wir das Teil in Serie. Bei Einzelteilen ohne Folgeserie sind wir preislich nicht wettbewerbsfähig." },
      { q: "Sind Sie zertifiziert?", a: "Ja, nach ISO 9001 und ISO 14001 (SIQ). Die Teile werden in unserem eigenen Messraum geprüft und mit Messprotokoll und Materialzeugnis geliefert." },
    ],
  },
  it: {
    title: "Domande frequenti",
    items: [
      { q: "Cosa produce MOH?", a: "MOH è una torneria conto terzi a Škofja Loka, in Slovenia. Produciamo pezzi torniti CNC su disegno del cliente — boccole, alberi, perni, assi, distanziali, raccordi e dadi — in serie da 500 a 300.000 pezzi all'anno, per clienti in Slovenia e in tutta l'UE." },
      { q: "Quali materiali tornite?", a: "Acciaio, acciaio inox, ottone, alluminio e titanio. Da barra fino a Ø82 mm, in autocentrante fino a Ø220 mm. Torni bimandrino con asse Y e utensili motorizzati finiscono il pezzo in un solo piazzamento." },
      { q: "In quanto tempo ricevo un'offerta per pezzi torniti?", a: "Inviate il disegno (PDF o STEP) e la quantità annua prevista a info@moh.si o tramite il modulo di contatto. Prezzo e tempi di consegna entro 48 ore." },
      { q: "Realizzate prototipi e campioni?", a: "Sì. Prima della serie realizziamo prototipi e campioni da verificare e approvare, poi forniamo il pezzo in serie. Sui pezzi singoli senza una serie non siamo competitivi nel prezzo." },
      { q: "Siete certificati?", a: "Sì, ISO 9001 e ISO 14001 (SIQ). I pezzi vengono misurati nella nostra sala metrologica e consegnati con rapporto di misura e certificato del materiale." },
    ],
  },
};
