import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container, PageHero } from "../../components/ui";
import { getDictionary, hasLocale } from "../dictionaries";
import { alternatesFor, breadcrumbSchema } from "../seo";
import { Breadcrumbs } from "../../components/Breadcrumbs";

// Publicity for NOO (NextGenerationEU) co-financed projects, carried over
// word for word from the old site (www.moh.si/nov-trajnostno-…, Dec 2026).
// The official texts are Slovenian in every language, as they were before.

const UI = {
  sl: {
    title: "EU projekti",
    intro: "Projekti podjetja MOH d.o.o., sofinancirani iz Načrta za okrevanje in odpornost.",
    note: "",
    crumb: "EU projekti",
    meta: "Projekti MOH d.o.o., sofinancirani iz Načrta za okrevanje in odpornost (NextGenerationEU).",
  },
  en: {
    title: "EU projects",
    intro: "Projects of MOH d.o.o. co-financed by the Recovery and Resilience Plan.",
    note: "The official project texts are published in Slovenian.",
    crumb: "EU projects",
    meta: "Projects of MOH d.o.o. co-financed by the Recovery and Resilience Plan (NextGenerationEU).",
  },
  de: {
    title: "EU-Projekte",
    intro: "Projekte der MOH d.o.o., kofinanziert aus dem Aufbau- und Resilienzplan.",
    note: "Die offiziellen Projekttexte sind auf Slowenisch veröffentlicht.",
    crumb: "EU-Projekte",
    meta: "Projekte der MOH d.o.o., kofinanziert aus dem Aufbau- und Resilienzplan (NextGenerationEU).",
  },
  it: {
    title: "Progetti UE",
    intro: "Progetti di MOH d.o.o. cofinanziati dal Piano per la ripresa e la resilienza.",
    note: "I testi ufficiali dei progetti sono pubblicati in sloveno.",
    crumb: "Progetti UE",
    meta: "Progetti di MOH d.o.o. cofinanziati dal Piano per la ripresa e la resilienza (NextGenerationEU).",
  },
} as const;

const FUNDING = "Naložbo sofinancira Evropska Unija – NextGeneration EU (www.noo.gov.si).";

const PROJECTS = [
  {
    title:
      "Postavitev trajnostne organizacije podjetja z uvedbo informacijske podpore (PTOPUIP)",
    paragraphs: [
      "V podjetju MOH, d.o.o., smo pristopili k izvedbi projekta: »Postavitev trajnostne organizacije podjetja z uvedbo informacijske podpore (PTOPUIP)«.",
      "Namen projekta je izdelava izdelka kot zavestnega in odgovornega pristopa, do vključevanja v reševanje problematike, v povezavi s krožnim gospodarstvo, za uresničevanje trajnostne in krožne poslovne strategije.",
    ],
    listTitle: "Rezultati ob zaključku projekta:",
    list: [
      "Dodana vrednost na zaposlenega",
      "Prihodki iz prodaje",
      "Odstotek prodaje iz tujih trgov",
      "Projekt postavitve trajnostne organizacije podjetja z uvedbo informacijske podpore",
    ],
    after: [
      "Trajanje izvedbe projekta: 01.06.2024 – 31.12.2024",
      "Celotna vrednost projekta znaša 68.699,06 €, od tega se 39.979,53 € sofinancira iz sklada Načrta za okrevanje in odpornost.",
      FUNDING,
      "Naložba je del ukrepov slovenskega načrta, ki se financira iz mehanizem za okrevanje in odpornost (spletno mesto www.noo.gov.si in www.evropskasredstva.si).",
    ],
  },
  {
    title: "Nov trajnostno in krožno naravnan poslovni model – zaključek projekta 1/2024",
    paragraphs: [
      "Z mesecem januarjem 2024 v podjetju MOH d.o.o. zaključujemo projekt programa Akademije TKT /Faze A/ pod vodstvom strokovnjaka dr. Roberta Lična. V okviru programa Akademije TKT smo pripravili dokument:",
    ],
    list: [
      "Trajnostna in krožna poslovna strategija,",
      "Predlog izvedbenega projekta za dodelitev finančnih sredstev v FAZI B v skladu z zahtevano projektno dokumentacijo in obrazci.",
    ],
    after: [
      "Celotna vrednost projekta znaša 15.262,50 EUR, od tega se 15.262,50 EUR sofinancira iz sklada Načrta za okrevanje in odpornost.",
      FUNDING,
      "Več informacij: www.evropskasredstva.si.",
    ],
  },
  {
    title: "Nov trajnostno in krožno naravnan poslovni model – začetek projekta 9/2023",
    paragraphs: [
      "V podjetju MOH d.o.o. se že dolgo zavedamo pomena trajnosti in odgovornega ravnanja z viri. Zato smo se vključili v Fazo A po javnem razpisu - Podpora zagonskim, mikro, malim in srednjim podjetjem pri strateški trajnostni in krožni transformaciji poslovanja v letih 2022-2025 (kratica JR STKTP NOO 2022-2025).",
      "Namen javnega razpisa je strokovna in finančna podpora zagonskim, mikro, majhnim in srednje velikim podjetjem pri intenzivnem procesu trajnostne in krožne transformacije poslovanja, s poudarkom na zasledovanju strateških ciljev učinkovite rabe virov, krožnega gospodarstva, zniževanja negativnih oz. povečanju pozitivnih vplivov na podnebje in okolje, družbo in ekonomsko skupnost ter posledično povečanju produktivnosti in konkurenčnosti podjetja.",
      "V sklopu Akademije TKT /Faze A/ bomo v podjetju MOH d.o.o. pod vodstvom strokovnjaka dr. Roberta Lična pripravili:",
    ],
    list: [
      "5 letno trajnostno in krožno strategijo,",
      "Strateško oceno in analizo vseh negativnih vplivov na okolje, ljudi in skupnost,",
      "Transformacijo obstoječega oz. postavitev novega trajnostno in krožno naravnanega poslovnega modela,",
      "Idejne izvedbe projektov za uresničevanje trajnostnih in krožnih strateških poslovnih strategij,",
      "Izvedbeni projekt za fazo B.",
    ],
    after: [
      "Celotna vrednost projekta znaša 15.262,50 EUR, od tega se 15.262,50 EUR sofinancira iz sklada Načrta za okrevanje in odpornost.",
      FUNDING,
      "Trajanje projekta: 09/2023 – 01/2024",
    ],
  },
];

const LOGOS = [
  { src: "/img/eu/spirit-slovenia.png", alt: "SPIRIT Slovenija" },
  { src: "/img/eu/ministrstvo-za-gospodarstvo.png", alt: "Ministrstvo za gospodarstvo" },
  { src: "/img/eu/noo.png", alt: "Načrt za okrevanje in odpornost" },
  { src: "/img/eu/eu.png", alt: "Financira Evropska unija – NextGenerationEU" },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const u = UI[lang];
  return {
    title: u.title,
    description: u.meta,
    alternates: alternatesFor(lang, "projects"),
    robots: { index: true, follow: true },
  };
}

export default async function EuProjektiPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const u = UI[lang];

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: u.crumb, path: "/eu-projekti" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(lang, crumbs)) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <PageHero eyebrow="NextGenerationEU" title={u.title} intro={u.intro} />

      <section>
        <Container className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            {u.note && <p className="mb-10 text-sm text-muted">{u.note}</p>}

            <div className="space-y-14">
              {PROJECTS.map((p) => (
                <article key={p.title} lang="sl" className="border-t border-foreground/80 pt-6">
                  <h2 className="text-2xl font-semibold tracking-tight">{p.title}</h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed">
                    {p.paragraphs.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                    {"listTitle" in p && p.listTitle && <p>{p.listTitle}</p>}
                    <ul className="list-disc space-y-1 pl-6">
                      {p.list.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    {p.after.map((t) => (
                      <p key={t} className="text-muted">
                        {t}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-16 grid grid-cols-2 items-center gap-6 border-t border-border pt-10 sm:grid-cols-4">
              {LOGOS.map((l) => (
                <Image
                  key={l.src}
                  src={l.src}
                  alt={l.alt}
                  width={726}
                  height={243}
                  sizes="(min-width: 640px) 180px, 45vw"
                  className="h-auto w-full"
                />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
