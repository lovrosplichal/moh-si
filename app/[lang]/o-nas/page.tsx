import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container, CTASection, PageHero, PhotoFrame, Title } from "../../components/ui";
import { getDictionary, getImageDictionary, hasLocale, imgAlt } from "../dictionaries";
import { alternatesFor, breadcrumbSchema } from "../seo";
import { Breadcrumbs } from "../../components/Breadcrumbs";

// Plain copy, facts only (company presentation + register): founded 2016,
// 14 people, 13 CNC machines, 650+ projects, ISO 9001/14001.
const T = {
  sl: {
    meta: {
      title: "O nas",
      description: "MOH je strugarna iz Škofje Loke. Od leta 2016 izdelujemo CNC stružene kose v serijah za stranke v Sloveniji in po EU. 14 ljudi, 13 CNC strojev, ISO 9001 in 14001.",
    },
    title: "O nas",
    intro: "Smo MOH, strugarna iz Škofje Loke. Od leta 2016 izdelujemo stružene kose v serijah za stranke v Sloveniji in po Evropi.",
    wordTitle: "Beseda direktorja",
    word: [
      "MOH sem začel z mislijo, da mora biti dober kos predvsem ponovljiv. Prvi kos je lahko narediti, težje je narediti deset tisoč enakih. Na tem gradimo še danes.",
      "Nismo največji in to tudi ni naš cilj. Želimo biti dobavitelj, ki ga stranka pokliče, ker ve, da bo kos prišel pravi in pravočasno.",
    ],
    role: "direktor",
    facts: [
      ["2016", "leto ustanovitve"],
      ["14", "zaposlenih"],
      ["13", "CNC strojev"],
      ["650+", "zaključenih projektov"],
    ],
    howTitle: "Kako delamo",
    how: [
      ["Serije, ki se ponavljajo", "Najbolje se znajdemo pri kosih, ki jih stranka naroča vsak mesec. Program, orodja in kontrola so pripravljeni enkrat, potem pa vsaka dobava teče enako."],
      ["Odkrito o tem, kaj zmoremo", "Posameznih kosov in prototipov ne delamo. Če kos ni za nas, vam to povemo takoj, namesto da bi čakali na ponudbo."],
      ["Kontrola v lastni hiši", "Kose merimo v lastni merilnici in jih dobavimo z merilnim protokolom. Sistem vodenja je certificiran po ISO 9001 in ISO 14001."],
    ],
    hallTitle: "Naša hala",
  },
  en: {
    meta: {
      title: "About us",
      description: "MOH is a turning shop in Škofja Loka, Slovenia. Since 2016 we have been making CNC turned parts in series for customers in Slovenia and across the EU. 14 people, 13 CNC machines, ISO 9001 and 14001.",
    },
    title: "About us",
    intro: "We are MOH, a turning shop in Škofja Loka, Slovenia. Since 2016 we have been making turned parts in series for customers in Slovenia and across Europe.",
    wordTitle: "A word from the director",
    word: [
      "I started MOH with the idea that a good part must above all be repeatable. Making the first part is easy; making ten thousand identical ones is harder. That is still what we build on today.",
      "We are not the biggest and that is not our goal. We want to be the supplier a customer calls because they know the part will arrive right and on time.",
    ],
    role: "managing director",
    facts: [
      ["2016", "founded"],
      ["14", "employees"],
      ["13", "CNC machines"],
      ["650+", "completed projects"],
    ],
    howTitle: "How we work",
    how: [
      ["Repeat series", "We are at our best with parts the customer orders every month. Program, tools and inspection are set up once, and every delivery after that runs the same way."],
      ["Honest about what we can do", "We do not make single pieces or prototypes. If a part is not for us, we tell you straight away instead of making you wait for a quote."],
      ["Inspection in-house", "Parts are measured in our own inspection room and delivered with a measurement report. Our management system is certified to ISO 9001 and ISO 14001."],
    ],
    hallTitle: "Our hall",
  },
  de: {
    meta: {
      title: "Über uns",
      description: "MOH ist eine Dreherei in Škofja Loka, Slowenien. Seit 2016 fertigen wir CNC-Drehteile in Serie für Kunden in Slowenien und in der EU. 14 Mitarbeiter, 13 CNC-Maschinen, ISO 9001 und 14001.",
    },
    title: "Über uns",
    intro: "Wir sind MOH, eine Dreherei in Škofja Loka, Slowenien. Seit 2016 fertigen wir Drehteile in Serie für Kunden in Slowenien und ganz Europa.",
    wordTitle: "Ein Wort vom Geschäftsführer",
    word: [
      "Ich habe MOH mit dem Gedanken gegründet, dass ein gutes Teil vor allem wiederholbar sein muss. Das erste Teil ist leicht, zehntausend gleiche sind schwerer. Darauf bauen wir bis heute.",
      "Wir sind nicht die Größten und wollen es auch nicht sein. Wir wollen der Lieferant sein, den ein Kunde anruft, weil er weiß, dass das Teil richtig und pünktlich kommt.",
    ],
    role: "Geschäftsführer",
    facts: [
      ["2016", "gegründet"],
      ["14", "Mitarbeiter"],
      ["13", "CNC-Maschinen"],
      ["650+", "abgeschlossene Projekte"],
    ],
    howTitle: "Wie wir arbeiten",
    how: [
      ["Wiederkehrende Serien", "Am besten sind wir bei Teilen, die der Kunde jeden Monat bestellt. Programm, Werkzeuge und Prüfung werden einmal eingerichtet, danach läuft jede Lieferung gleich."],
      ["Offen darüber, was wir können", "Einzelteile und Prototypen fertigen wir nicht. Wenn ein Teil nicht zu uns passt, sagen wir es sofort, statt Sie auf ein Angebot warten zu lassen."],
      ["Prüfung im eigenen Haus", "Die Teile werden in unserem eigenen Messraum geprüft und mit Messprotokoll geliefert. Unser Managementsystem ist nach ISO 9001 und ISO 14001 zertifiziert."],
    ],
    hallTitle: "Unsere Halle",
  },
  it: {
    meta: {
      title: "Chi siamo",
      description: "MOH è un'officina di tornitura a Škofja Loka, Slovenia. Dal 2016 produciamo pezzi torniti CNC in serie per clienti in Slovenia e nell'UE. 14 persone, 13 macchine CNC, ISO 9001 e 14001.",
    },
    title: "Chi siamo",
    intro: "Siamo MOH, un'officina di tornitura a Škofja Loka, in Slovenia. Dal 2016 produciamo pezzi torniti in serie per clienti in Slovenia e in tutta Europa.",
    wordTitle: "Una parola dal direttore",
    word: [
      "Ho fondato MOH con l'idea che un buon pezzo debba essere prima di tutto ripetibile. Fare il primo pezzo è facile, farne diecimila uguali è più difficile. Su questo costruiamo ancora oggi.",
      "Non siamo i più grandi e non è il nostro obiettivo. Vogliamo essere il fornitore che il cliente chiama perché sa che il pezzo arriverà giusto e puntuale.",
    ],
    role: "direttore",
    facts: [
      ["2016", "anno di fondazione"],
      ["14", "dipendenti"],
      ["13", "macchine CNC"],
      ["650+", "progetti conclusi"],
    ],
    howTitle: "Come lavoriamo",
    how: [
      ["Serie ripetitive", "Diamo il meglio con pezzi che il cliente ordina ogni mese. Programma, utensili e controllo si preparano una volta, poi ogni consegna procede allo stesso modo."],
      ["Chiari su ciò che sappiamo fare", "Non realizziamo pezzi singoli né prototipi. Se un pezzo non fa per noi, ve lo diciamo subito invece di farvi aspettare un'offerta."],
      ["Controllo interno", "I pezzi vengono misurati nella nostra sala metrologica e consegnati con il rapporto di misura. Il nostro sistema di gestione è certificato ISO 9001 e ISO 14001."],
    ],
    hallTitle: "Il nostro capannone",
  },
} as const;

const HALL = ["/img/hala/hala-2.webp", "/img/galerija/galerija_15.webp", "/img/hala/operater.webp"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = T[lang].meta;
  return {
    title: m.title,
    description: m.description,
    alternates: alternatesFor(lang, "about"),
    openGraph: {
      title: m.title,
      description: m.description,
      images: [{ url: "/img/hala/hala-zgoraj-2.webp", width: 2400, height: 1800 }],
    },
  };
}

export default async function ONasPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const imgDict = await getImageDictionary(lang);
  const t = T[lang];

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Matevž Boh",
    jobTitle: t.role,
    image: "https://www.moh.si/img/team/direktor.webp",
    worksFor: { "@type": "Organization", name: "MOH", url: "https://www.moh.si" },
  };
  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.nav.about, path: "/o-nas" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(lang, crumbs)) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <PageHero
        title={t.title}
        intro={t.intro}
        image="/img/hala/hala-zgoraj-2.webp"
        imageAlt={imgAlt("/img/hala/hala-zgoraj-2.webp", imgDict)}
        position="object-[center_55%]"
      />

      {/* Director — photo exists only at 575x380, shown no larger */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_575px]">
            <div>
              <Title>{t.wordTitle}</Title>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
                {t.word.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-6">
                <span className="font-semibold">Matevž Boh</span>, {t.role}
              </p>
            </div>
            <div className="mx-auto w-full max-w-[575px]">
              <PhotoFrame
                src="/img/team/direktor.webp"
                alt={`Matevž Boh, ${t.role}`}
                aspect="aspect-[575/380]"
                position="object-top"
                sizes="(min-width: 640px) 575px, 100vw"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-black text-white">
        <Container>
          <dl className="grid grid-cols-2 py-12 lg:grid-cols-4">
            {t.facts.map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse py-4 text-center">
                <dt className="mt-1 text-sm text-white/70">{l}</dt>
                <dd className="text-4xl font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section>
        <Container className="py-20 sm:py-24">
          <Title center>{t.howTitle}</Title>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {t.how.map(([title, body]) => (
              <div key={title} className="border-t-4 border-brand pt-6">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface">
        <Container className="py-20 sm:py-24">
          <Title center>{t.hallTitle}</Title>
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {HALL.map((src) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={src}
                  alt={imgAlt(src, imgDict)}
                  fill
                  quality={85}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict.ctaSection} />
    </>
  );
}
