import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MessageSquare, Repeat, Ruler } from "lucide-react";
import { Container, CTASection, PageHero, PhotoFrame, Title, WhySection } from "../../components/ui";
import { getDictionary, getImageDictionary, hasLocale, imgAlt } from "../dictionaries";
import { alternatesFor, breadcrumbSchema } from "../seo";
import { Breadcrumbs } from "../../components/Breadcrumbs";

// Plain copy, facts only (company presentation + register): founded 2016,
// 14 people, 13 CNC machines, 650+ projects, ISO 9001/14001.
const T = {
  sl: {
    meta: {
      title: "O nas",
      description: "MOH d.o.o. iz Škofje Loke od leta 2016 izdeluje CNC stružene kose v serijah za stranke v Sloveniji in po EU. 14 ljudi, 13 CNC strojev, ISO 9001 in 14001.",
    },
    title: "O nas",
    intro: "Smo MOH iz Škofje Loke. Od leta 2016 izdelujemo stružene kose v serijah za stranke v Sloveniji in po Evropi.",
    wordTitle: "Beseda direktorja",
    word: [
      "Vsak dan se trudimo za isto stvar: da kos pride tak, kot je na risbi, in takrat, ko smo se dogovorili. Ni vedno lahko, a če se kje zatakne, vam to povemo sami in pravočasno.",
      "Hvala strankam za zaupanje in sodelavcem, ki to vsak dan delajo v hali.",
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
      ["Ista kakovost pri vsaki dobavi", "Najbolje se znajdemo pri kosih, ki jih stranka naroča vsak mesec. Program, orodja in kontrolo pripravimo enkrat, zato je vsaka naslednja dobava enaka prvi."],
      ["Od vzorca do serije", "Preden steče serija, izdelamo prototipe in vzorce, da kos preverite in potrdite. Ko je potrjen, ga dobavljamo v serijah. Če kos ni za nas, vam to povemo takoj."],
      ["Merilni protokol ob vsaki dobavi", "Kose merimo v lastni merilnici, tudi na 3D koordinatnem merilnem stroju DEA, in jih dobavimo z merilnim protokolom. Sistem vodenja je certificiran po ISO 9001 in ISO 14001."],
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
      "Every day we work towards the same thing: that the part arrives exactly as drawn, and when we agreed. It isn't always easy, but if something goes wrong, we tell you ourselves, and in good time.",
      "Thank you to our customers for their trust, and to my colleagues who make it happen in the shop every day.",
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
      ["The same quality every delivery", "We are at our best with parts the customer orders every month. Program, tools and inspection are set up once, so every delivery matches the first."],
      ["From samples to series", "Before the series starts, we make prototypes and samples for you to check and approve. Once approved, we deliver the part in series. If a part is not for us, we tell you straight away."],
      ["A measurement report with every delivery", "Parts are measured in our own inspection room, including on a DEA 3D coordinate measuring machine, and delivered with a measurement report. Our management system is certified to ISO 9001 and ISO 14001."],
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
      "Wir arbeiten jeden Tag am selben Ziel: dass das Teil so kommt, wie es auf der Zeichnung steht, und dann, wann wir es vereinbart haben. Das ist nicht immer einfach, aber wenn es irgendwo hakt, sagen wir es Ihnen selbst und rechtzeitig.",
      "Danke an unsere Kunden für ihr Vertrauen und an meine Kolleginnen und Kollegen, die das jeden Tag in der Halle möglich machen.",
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
      ["Gleiche Qualität bei jeder Lieferung", "Am besten sind wir bei Teilen, die der Kunde jeden Monat bestellt. Programm, Werkzeuge und Prüfung werden einmal eingerichtet, sodass jede Lieferung der ersten entspricht."],
      ["Vom Muster zur Serie", "Bevor die Serie startet, fertigen wir Prototypen und Muster, die Sie prüfen und freigeben. Nach der Freigabe liefern wir das Teil in Serie. Passt ein Teil nicht zu uns, sagen wir es sofort."],
      ["Messprotokoll zu jeder Lieferung", "Die Teile werden in unserem eigenen Messraum geprüft, auch auf einer DEA-3D-Koordinatenmessmaschine, und mit Messprotokoll geliefert. Unser Managementsystem ist nach ISO 9001 und ISO 14001 zertifiziert."],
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
      "Ogni giorno lavoriamo per la stessa cosa: che il pezzo arrivi come da disegno e quando concordato. Non è sempre facile, ma se qualcosa non va, ve lo diciamo noi e per tempo.",
      "Grazie ai clienti per la fiducia e ai colleghi che ogni giorno lo rendono possibile in officina.",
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
      ["Stessa qualità a ogni consegna", "Diamo il meglio con pezzi che il cliente ordina ogni mese. Programma, utensili e controllo si preparano una volta, così ogni consegna è uguale alla prima."],
      ["Dal campione alla serie", "Prima di avviare la serie realizziamo prototipi e campioni da verificare e approvare. Dopo l'approvazione forniamo il pezzo in serie. Se un pezzo non fa per noi, ve lo diciamo subito."],
      ["Rapporto di misura a ogni consegna", "I pezzi vengono misurati nella nostra sala metrologica, anche su una macchina di misura 3D DEA, e consegnati con il rapporto di misura. Il nostro sistema di gestione è certificato ISO 9001 e ISO 14001."],
    ],
    hallTitle: "Il nostro capannone",
  },
} as const;

const HALL = ["/img/hala/hala-zgoraj-v6.webp", "/img/galerija/galerija_15.webp", "/img/hala/operater-m.webp"];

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
      images: [{ url: "/img/hala/hala-zgoraj-4.webp", width: 2400, height: 1330 }],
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
        image="/img/hala/hala-zgoraj-4.webp"
        imageAlt={imgAlt("/img/hala/hala-zgoraj-4.webp", imgDict)}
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

      <section className="bg-brand text-white">
        <Container>
          <dl className="grid grid-cols-2 py-12 lg:grid-cols-4">
            {t.facts.map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse py-4 text-center">
                <dt className="mt-1 text-sm text-white/85">{l}</dt>
                <dd className="text-4xl font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <WhySection
        ghost={t.howTitle.toUpperCase()}
        title={t.howTitle}
        items={t.how.map(([title, body], i) => {
          const Icon = [Repeat, MessageSquare, Ruler][i] ?? Repeat;
          return { t: title, b: body, icon: <Icon className="h-6 w-6" /> };
        })}
      />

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
