import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container, CTASection, PageHero, PhotoFrame, Title } from "../../components/ui";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { getDictionary, getHomeDictionary, getImageDictionary, hasLocale, imgAlt } from "../dictionaries";
import { alternatesFor, breadcrumbSchema } from "../seo";

// Machine list from the company presentation (Dec 2026). Every machine is
// shown with the manufacturer's picture on the same white canvas, so the grid
// looks even; our own photos from the hall are in a separate gallery below.
const K = (n: string) => `/img/stroji/katalog/${n}.webp`;
const MACHINES: {
  code: string;
  name: string;
  type: "twin" | "twinY" | "live" | "y" | "turning" | "vertical" | "milling";
  src: string;
  count?: number;
}[] = [
  // Codes as in the CRM (Machine table). M-OB-03 Lynx 220LM was sold end of
  // Nov 2026 and replaced by a Puma TT1800SY that is not in the CRM yet.
  { code: "M-OB-01", name: "Doosan Puma TT1300SYY", type: "twinY", src: K("puma-tt1300syy") },
  { code: "M-OB-02", name: "Doosan Puma TT1500SY", type: "twin", src: K("puma-tt1500sy") },
  { code: "TT1800", name: "Doosan Puma TT1800SY", type: "twinY", src: K("puma-tt1800sy") },
  { code: "M-OB-04", name: "Doosan Puma TT2100SYYB", type: "twinY", src: K("puma-tt2100syyb") },
  { code: "M-OB-05+17", name: "Doosan Lynx 2600SY", type: "y", src: K("lynx-2600sy"), count: 2 },
  { code: "M-OB-18", name: "Doosan Lynx 2100SY", type: "y", src: K("lynx-2100sy") },
  { code: "M-OB-06", name: "Doosan Lynx 220LSY", type: "y", src: K("lynx-220lsy") },
  { code: "M-OB-20", name: "Doosan Puma DNT 2600", type: "turning", src: K("puma-dnt2600l") },
  { code: "M-OB-07", name: "Mori Seiki SL-204", type: "turning", src: K("mori-seiki-sl") },
  { code: "M-OB-16", name: "Spinner TC300", type: "live", src: K("spinner-tc300") },
  { code: "M-OB-13", name: "EMAG VL 2", type: "vertical", src: K("emag-vl2") },
  { code: "M-OB-11", name: "Brother Speedio S700X1", type: "milling", src: K("brother-speedio-s700x1") },
];

// Photos taken in our own hall.
const HALL = [
  "/img/stroji/vrsta-strojev-m.webp",
  "/img/stroji/puma-tt1300syy-m.webp",
  "/img/stroji/lynx-2600sy-m.webp",
  "/img/stroji/puma-dnt2600.webp",
  "/img/stroji/brother-speedio.webp",
  "/img/stroji/notranjost-struznice.webp",
  "/img/stroji/spinner-tc300.webp",
  "/img/stroji/puma-tt1500sy-m.webp",
];

const MEASURING = [
  { name: "DEA Scirocco", src: "/img/stroji/dea-scirocco-cmm.webp", key: "cmm" },
  { name: "Mitutoyo SJ-210", src: "/img/stroji/katalog/mitutoyo-sj210.webp", key: "rough" },
  { name: "Mitutoyo PJ-3000", src: "/img/stroji/katalog/mitutoyo-pj3000.webp", key: "proj" },
] as const;

const T = {
  sl: {
    altSuffix: "v hali MOH, Škofja Loka",
    makerNote: "Slike strojev so slike proizvajalcev.",
    hallTitle: "Iz naše hale",
    title: "Strojni park",
    intro: "Trinajst CNC strojev v naši hali v Škofji Loki. Več strojev dela iste družine kosov, zato lahko en kos teče na več strojih hkrati.",
    meta: "Strojni park MOH: 13 CNC strojev, dvovretenske stružnice Doosan z Y-osjo, Ø82 mm s palice, Ø220 mm v vpenjalni glavi.",
    leadTitle: "Stroji, na katerih nastajajo vaši kosi",
    lead: [
      "Struženje je naše glavno delo, zato je večina strojev stružnic. Dvovretenske stružnice kos obdelajo z obeh strani v eni vpetosti, Y-os in gnana orodja pa dodajo izvrtine, utore in ploskve brez prestavljanja na drug stroj.",
      "Stružnice so opremljene z avtomatskimi podajalci palic, zato lahko en operater hkrati skrbi za več strojev. Brez nadzora stroj ne dela nikoli.",
    ],
    facts: [
      ["Ø82 mm", "s palice, avtomatsko"],
      ["Ø220 mm", "v vpenjalni glavi"],
      ["13", "CNC strojev"],
    ],
    listTitle: "Seznam strojev",
    feedTitle: "Podajalci palic",
    feed: "Palice do Ø82 mm se v stroj podajajo samodejno, kos za kosom z istim programom. Operater zato ne stoji ob enem stroju, ampak hkrati nadzoruje več strojev.",
    measureTitle: "Merilna oprema",
    measure: "Kose merimo v lastni merilnici. Prve kose in vzorce iz serije preverimo po kontrolnem planu, rezultate zapišemo v merilni protokol.",
    measureItems: { cmm: "3D koordinatni merilni stroj", rough: "merilec hrapavosti", proj: "profilni projektor" },
  },
  en: {
    altSuffix: "at MOH, Škofja Loka, Slovenia",
    makerNote: "Machine pictures are the manufacturers' images.",
    hallTitle: "From our hall",
    title: "Machine park",
    intro: "Thirteen CNC machines in our hall in Škofja Loka. Several machines run the same families of parts, so one part can run on several machines at once.",
    meta: "MOH machine park: 13 CNC machines, Doosan twin-spindle lathes with Y-axis, Ø82 mm bar-fed, Ø220 mm chuck work.",
    leadTitle: "The machines your parts are made on",
    lead: [
      "Turning is our main work, so most of our machines are lathes. Twin-spindle lathes machine a part from both sides in one setup, while the Y-axis and live tools add holes, slots and flats without moving the part to another machine.",
      "The lathes have automatic bar feeders, so one operator can look after several machines at once. A machine never runs unsupervised.",
    ],
    facts: [
      ["Ø82 mm", "bar-fed, automatic"],
      ["Ø220 mm", "chuck work"],
      ["13", "CNC machines"],
    ],
    listTitle: "Machine list",
    feedTitle: "Bar feeders",
    feed: "Bars up to Ø82 mm are fed into the machine automatically, part after part with the same program. Instead of standing at one machine, the operator supervises several at once.",
    measureTitle: "Measuring equipment",
    measure: "Parts are measured in our own inspection room. First-off parts and samples from the series are checked against the control plan and recorded in a measurement report.",
    measureItems: { cmm: "3D coordinate measuring machine", rough: "surface roughness tester", proj: "profile projector" },
  },
  de: {
    altSuffix: "bei MOH, Škofja Loka, Slowenien",
    makerNote: "Die Maschinenbilder sind Herstellerbilder.",
    hallTitle: "Aus unserer Halle",
    title: "Maschinenpark",
    intro: "Dreizehn CNC-Maschinen in unserer Halle in Škofja Loka. Mehrere Maschinen bearbeiten dieselben Teilefamilien – ein Teil kann also auf mehreren Maschinen gleichzeitig laufen.",
    meta: "Maschinenpark MOH: 13 CNC-Maschinen, Doosan-Doppelspindel-Drehmaschinen mit Y-Achse, Ø82 mm von der Stange, Ø220 mm im Futter.",
    leadTitle: "Die Maschinen, auf denen Ihre Teile entstehen",
    lead: [
      "Drehen ist unsere Hauptarbeit, deshalb sind die meisten Maschinen Drehmaschinen. Doppelspindler bearbeiten ein Teil in einer Aufspannung von beiden Seiten, Y-Achse und angetriebene Werkzeuge ergänzen Bohrungen, Nuten und Flächen ohne Umspannen.",
      "Die Drehmaschinen haben automatische Stangenlader, so betreut ein Bediener mehrere Maschinen gleichzeitig. Unbeaufsichtigt läuft keine Maschine.",
    ],
    facts: [
      ["Ø82 mm", "von der Stange, automatisch"],
      ["Ø220 mm", "im Futter"],
      ["13", "CNC-Maschinen"],
    ],
    listTitle: "Maschinenliste",
    feedTitle: "Stangenlader",
    feed: "Stangen bis Ø82 mm werden automatisch zugeführt, Teil für Teil mit demselben Programm. Der Bediener steht nicht an einer Maschine, sondern überwacht mehrere gleichzeitig.",
    measureTitle: "Messtechnik",
    measure: "Die Teile werden in unserem eigenen Messraum geprüft. Erstteile und Muster aus der Serie prüfen wir nach Prüfplan und halten das Ergebnis im Messprotokoll fest.",
    measureItems: { cmm: "3D-Koordinatenmessgerät", rough: "Rauheitsmessgerät", proj: "Profilprojektor" },
  },
  it: {
    altSuffix: "presso MOH, Škofja Loka, Slovenia",
    makerNote: "Le immagini delle macchine sono dei produttori.",
    hallTitle: "Dal nostro capannone",
    title: "Parco macchine",
    intro: "Tredici macchine CNC nel nostro capannone a Škofja Loka. Più macchine lavorano le stesse famiglie di pezzi, così un pezzo può girare su più macchine contemporaneamente.",
    meta: "Parco macchine MOH: 13 macchine CNC, torni bimandrino Doosan con asse Y, Ø82 mm da barra, Ø220 mm in autocentrante.",
    leadTitle: "Le macchine su cui nascono i vostri pezzi",
    lead: [
      "La tornitura è il nostro lavoro principale, per questo la maggior parte delle macchine sono torni. I bimandrino lavorano il pezzo da entrambi i lati in un solo piazzamento; asse Y e utensili motorizzati aggiungono fori, cave e piani senza spostarlo su un'altra macchina.",
      "I torni hanno caricatori di barre automatici, così un operatore può seguire più macchine contemporaneamente. Nessuna macchina lavora mai senza supervisione.",
    ],
    facts: [
      ["Ø82 mm", "da barra, automatico"],
      ["Ø220 mm", "in autocentrante"],
      ["13", "macchine CNC"],
    ],
    listTitle: "Elenco macchine",
    feedTitle: "Caricatori di barre",
    feed: "Le barre fino a Ø82 mm vengono caricate automaticamente, pezzo dopo pezzo con lo stesso programma. L'operatore non resta fermo a una macchina, ma ne supervisiona diverse contemporaneamente.",
    measureTitle: "Strumenti di misura",
    measure: "I pezzi vengono misurati nella nostra sala metrologica. Primi pezzi e campioni della serie sono controllati secondo il piano di controllo e registrati nel rapporto di misura.",
    measureItems: { cmm: "macchina di misura a coordinate 3D", rough: "rugosimetro", proj: "proiettore di profili" },
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = T[lang];
  return {
    title: t.title,
    description: t.meta,
    alternates: alternatesFor(lang, "machines"),
    openGraph: {
      title: t.title,
      description: t.meta,
      images: [{ url: "/img/hala/hala-zgoraj-v6.webp", width: 2400, height: 1150 }],
    },
  };
}

export default async function StrojniParkPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const h = await getHomeDictionary(lang);
  const imgDict = await getImageDictionary(lang);
  const t = T[lang];

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: t.title, path: "/strojni-park" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(lang, crumbs)) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <PageHero title={t.title} intro={t.intro} image="/img/hala/hala-zgoraj-v6.webp" />

      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Title>{t.leadTitle}</Title>
              {t.lead.map((p) => (
                <p key={p} className="mt-6 leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              <dl className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
                {t.facts.map(([v, l]) => (
                  <div key={l} className="border-l-4 border-brand pl-3 sm:pl-4">
                    <dd className="whitespace-nowrap text-lg font-bold sm:text-3xl">{v}</dd>
                    <dt className="mt-1 text-sm text-muted">{l}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mx-auto w-full max-w-md">
              <PhotoFrame
                src="/img/stroji/vrsta-strojev-m.webp"
                alt={imgAlt("/img/stroji/vrsta-strojev-m.webp", imgDict)}
                aspect="aspect-[4/5]"
                sizes="(min-width: 1024px) 28rem, 100vw"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface">
        <Container className="py-20 sm:py-24">
          <Title center>{t.listTitle}</Title>
          <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {MACHINES.map((m) => (
              <li key={m.code} className="flex flex-col bg-background">
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <Image
                    src={m.src}
                    alt={`${m.name} — ${h.machines.types[m.type]}, ${t.altSuffix}`}
                    fill
                    sizes="(min-width: 1024px) 22rem, 50vw"
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t-4 border-brand p-3 sm:p-5">
                  <h3 className="text-sm font-bold sm:text-lg">
                    {m.count && m.count > 1 && <span className="mr-2 inline-block bg-brand px-1.5 py-0.5 text-xs text-white sm:px-2 sm:text-sm">{m.count} ×</span>}
                    {m.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted sm:text-sm">{h.machines.types[m.type]}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-xs text-muted">{t.makerNote}</p>
        </Container>
      </section>

      <section>
        <Container className="py-20 sm:py-24">
          <Title center>{t.hallTitle}</Title>
          <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {HALL.map((src) => (
              <div key={src} className="relative aspect-[3/4] overflow-hidden bg-surface">
                <Image
                  src={src}
                  alt={imgAlt(src, imgDict)}
                  fill
                  quality={85}
                  sizes="(min-width: 1024px) 18rem, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="order-2 mx-auto w-full max-w-md lg:order-1">
              <PhotoFrame
                src="/img/stroji/podajalci-palic.webp"
                alt={imgAlt("/img/stroji/podajalci-palic.webp", imgDict)}
                aspect="aspect-[4/5]"
                side="left"
                sizes="(min-width: 1024px) 28rem, 100vw"
              />
            </div>
            <div className="order-1 lg:order-2">
              <Title>{t.feedTitle}</Title>
              <p className="mt-6 leading-relaxed text-muted">{t.feed}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="max-w-2xl">
            <Title>{t.measureTitle}</Title>
            <p className="mt-6 leading-relaxed text-muted">{t.measure}</p>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-3">
            {MEASURING.map((m) => (
              <li key={m.name} className="bg-background">
                <div className="relative aspect-[4/3] bg-white">
                  <Image
                    src={m.src}
                    alt={`${m.name} — ${t.measureItems[m.key]}`}
                    fill
                    sizes="(min-width: 640px) 22rem, 100vw"
                    className="object-contain p-6"
                  />
                </div>
                <div className="border-t-4 border-brand p-5">
                  <h3 className="font-bold">{m.name}</h3>
                  <p className="mt-1 text-sm text-muted">{t.measureItems[m.key]}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict.ctaSection} />
    </>
  );
}
