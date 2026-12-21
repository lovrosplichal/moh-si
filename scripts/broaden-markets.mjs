import fs from "node:fs";
const DIR = "app/[lang]/dictionaries";

const T = {
  sl: {
    short: "Slovenija in EU",
    body: "Dobave po Sloveniji in širše po EU; izvozno usmerjeni in odprti za stranke iz drugih držav.",
    onasMeta: "MOH je slovenski partner za precizno CNC obdelovanje. Tier 2 dobavitelj Tier 1 partnerjem v avtomobilski industriji. Stranke v Sloveniji in širše po EU.",
    onasHero: "MOH je slovensko CNC obdelovalno podjetje. Že 10 let smo prisotni v panogi kot zanesljiv partner Tier 1 dobaviteljem v avtomobilski industriji in zahtevnim strankam v Sloveniji in širše po EU.",
    onasPillar: "Naši kosi nastajajo v Sloveniji in potujejo k strankam po EU — z dokumentacijo in roki, ki ustrezajo zahtevam Tier 1 panoge.",
    countries: ["Slovenija", "EU"],
  },
  en: {
    short: "Slovenia & EU",
    body: "Deliveries across Slovenia and the EU; export-oriented and open to clients in other countries.",
    onasMeta: "MOH is a Slovenian partner for precision CNC machining. Tier 2 supplier to Tier 1 partners in the automotive industry. Clients in Slovenia and across the EU.",
    onasHero: "MOH is a Slovenian CNC machining company. For 10 years now we've been a reliable partner to Tier 1 suppliers in the automotive industry and to demanding clients in Slovenia and across the EU.",
    onasPillar: "Our parts are made in Slovenia and travel to clients across the EU — with documentation and deadlines that meet Tier 1 industry requirements.",
    countries: ["Slovenia", "EU"],
  },
  de: {
    short: "Slowenien & EU",
    body: "Lieferungen in Slowenien und der EU; exportorientiert und offen für Kunden in weiteren Ländern.",
    onasMeta: "MOH ist ein slowenischer Partner für Präzisions-CNC-Bearbeitung. Tier-2-Zulieferer für Tier-1-Partner in der Automobilindustrie. Kunden in Slowenien und in der gesamten EU.",
    onasHero: "MOH ist ein slowenisches CNC-Bearbeitungsunternehmen. Seit 10 Jahren sind wir ein zuverlässiger Partner für Tier-1-Zulieferer in der Automobilindustrie und für anspruchsvolle Kunden in Slowenien und in der gesamten EU.",
    onasPillar: "Unsere Teile werden in Slowenien gefertigt und gehen zu Kunden in der gesamten EU — mit Dokumentation und Fristen, die den Anforderungen der Tier-1-Branche entsprechen.",
    countries: ["Slowenien", "EU"],
  },
  it: {
    short: "Slovenia e UE",
    body: "Consegne in Slovenia e nell'UE; orientati all'export e aperti a clienti di altri Paesi.",
    onasMeta: "MOH è un partner sloveno per la lavorazione CNC di precisione. Fornitore Tier 2 per partner Tier 1 nel settore automotive. Clienti in Slovenia e in tutta l'UE.",
    onasHero: "MOH è un'azienda slovena di lavorazione CNC. Da 10 anni siamo un partner affidabile per i fornitori Tier 1 nel settore automotive e per clienti esigenti in Slovenia e in tutta l'UE.",
    onasPillar: "I nostri pezzi sono prodotti in Slovenia e raggiungono clienti in tutta l'UE — con documentazione e scadenze conformi agli standard del settore Tier 1.",
    countries: ["Slovenia", "UE"],
  },
};

const RESTRICTIVE = /SI ?· ?IT ?· ?AT ?· ?DE|Avstrij|Nemčij|Österreich|Deutschland|Austria|Germany|Germania|sosednje|srednjeevrop|sosednj|benachbart|neighbouring|vicini/i;

for (const loc of ["sl", "en", "de", "it"]) {
  const path = `${DIR}/${loc}.json`;
  const d = JSON.parse(fs.readFileSync(path, "utf8"));
  const t = T[loc];
  const log = [];
  const setIf = (label, getOld, set) => {
    const old = getOld();
    if (old === undefined) return log.push(`SKIP ${label} (path missing)`);
    if (!RESTRICTIVE.test(String(old)) && !Array.isArray(old))
      return log.push(`WARN ${label} not restrictive: ${JSON.stringify(old).slice(0, 60)}`);
    set();
    log.push(`OK   ${label}`);
  };

  setIf("home.supplyChain[3].value", () => d.home?.supplyChain?.[3]?.value, () => (d.home.supplyChain[3].value = t.short));
  setIf("home.supplyChain[3].body", () => d.home?.supplyChain?.[3]?.body, () => (d.home.supplyChain[3].body = t.body));
  setIf("start.trustPoints.markets", () => d.start?.trustPoints?.markets, () => (d.start.trustPoints.markets = t.short));
  setIf("storitve.specs.rows[8].value", () => d.storitve?.specs?.rows?.[8]?.value, () => (d.storitve.specs.rows[8].value = t.short));
  setIf("onas.meta.description", () => d.onas?.meta?.description, () => (d.onas.meta.description = t.onasMeta));
  setIf("onas.hero.intro", () => d.onas?.hero?.intro, () => (d.onas.hero.intro = t.onasHero));
  setIf("onas.pillars.items[2].body", () => d.onas?.pillars?.items?.[2]?.body, () => (d.onas.pillars.items[2].body = t.onasPillar));
  setIf("onas.facts.marketsBody", () => d.onas?.facts?.marketsBody, () => (d.onas.facts.marketsBody = t.body));
  setIf("onas.facts.countries", () => d.onas?.facts?.countries, () => (d.onas.facts.countries = t.countries));

  fs.writeFileSync(path, JSON.stringify(d, null, 2) + "\n", "utf8");
  console.log(`\n[${loc}]`);
  log.forEach((l) => console.log("  " + l));
}
