import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { DEFAULT_LOCALE, LOCALES, getDictionary, hasLocale } from "./dictionaries";
import { localizedPath } from "../i18n";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const META_BY_LOCALE: Record<
  string,
  { title: string; description: string; ogLocale: string }
> = {
  sl: {
    title: "MOH — Precizno CNC obdelovanje",
    description:
      "Precizno CNC struženje in serijska proizvodnja kompleksnih kosov. Tier 2 dobavitelj Tier 1 partnerjem v avtomobilski industriji.",
    ogLocale: "sl_SI",
  },
  en: {
    title: "MOH — Precision CNC machining",
    description:
      "Precision CNC turning and serial production of complex components. Tier 2 supplier to Tier 1 partners in the automotive industry.",
    ogLocale: "en_US",
  },
  de: {
    title: "MOH — Präzisions-CNC-Bearbeitung",
    description:
      "Präzisions-CNC-Drehen und Serienfertigung komplexer Bauteile. Tier-2-Zulieferer für Tier-1-Partner in der Automobilindustrie.",
    ogLocale: "de_DE",
  },
  it: {
    title: "MOH — Lavorazione CNC di precisione",
    description:
      "Tornitura CNC di precisione e produzione in serie di componenti complessi. Fornitore Tier 2 per partner Tier 1 nel settore automotive.",
    ogLocale: "it_IT",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : DEFAULT_LOCALE;
  const m = META_BY_LOCALE[locale];

  return {
    metadataBase: new URL("https://moh.si"),
    title: { default: m.title, template: "%s | MOH" },
    description: m.description,
    alternates: {
      canonical: localizedPath(locale, "home"),
      languages: {
        sl: localizedPath("sl", "home"),
        en: localizedPath("en", "home"),
        de: localizedPath("de", "home"),
        it: localizedPath("it", "home"),
        "x-default": localizedPath("sl", "home"),
      },
    },
    openGraph: {
      type: "website",
      locale: m.ogLocale,
      url: `https://moh.si${localizedPath(locale, "home")}`,
      siteName: "MOH",
      title: m.title,
      description: m.description,
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
    },
    robots: { index: true, follow: true },
    other: {
      "geo.region": "SI-052",
      "geo.placename": "Škofja Loka",
      "geo.position": "46.1655;14.3061",
      ICBM: "46.1655, 14.3061",
    },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "MOH",
  alternateName: "MOH CNC",
  description:
    "Precision CNC turning and serial production of complex components. Tier 2 supplier to Tier 1 partners in the automotive industry.",
  url: "https://moh.si",
  logo: "https://moh.si/img/moh-logo.png",
  image: "https://moh.si/opengraph-image",
  telephone: "+386 41 639 099",
  email: "info@moh.si",
  vatID: "SI21221685",
  slogan: "Precizno CNC struženje · Tier 2 partner Tier 1 dobaviteljem",
  foundingDate: "2016",
  foundingLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Škofja Loka",
      addressCountry: "SI",
    },
  },
  knowsAbout: [
    "CNC turning",
    "CNC machining",
    "Serial production of metal parts",
    "Millturn machining with Y-axis and driven tools",
    "Sub-spindle single-setup machining",
    "Finishing operations on forgings and die-cast blanks",
    "PPAP documentation",
    "Tier 2 automotive supply",
    "Hydraulic components",
    "Stainless steel furniture hardware",
    "CMM dimensional inspection",
    "ISO 9001 / ISO 14001 quality management",
  ],
  keywords:
    "CNC struženje, CNC turning, serijska proizvodnja, Tier 2 dobavitelj, PPAP, Mitutoyo CMM, ISO 9001, ISO 14001, avtomobilska industrija, hidravlika, nerjavna jekla, Škofja Loka, Slovenija",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kidričeva cesta 101",
    addressLocality: "Škofja Loka",
    postalCode: "4220",
    addressCountry: "SI",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 46.1655,
    longitude: 14.3061,
  },
  hasMap: "https://www.google.com/maps?q=46.1655,14.3061",
  makesOffer: [
    "CNC turning", "Serial production", "Millturn (Y-axis, driven tools, sub-spindle)",
    "Metal inserts", "Finishing of forgings and die-cast blanks", "PPAP documentation and packaging",
  ].map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s, provider: { "@type": "Organization", name: "MOH" } },
  })),
  areaServed: { "@type": "Place", name: "Europe" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", name: "ISO 9001", credentialCategory: "certification" },
    { "@type": "EducationalOccupationalCredential", name: "ISO 14001", credentialCategory: "certification" },
  ],
  sameAs: [
    "https://www.linkedin.com/company/moh-d-o-o/",
    "https://www.instagram.com/mohcnc/",
    "https://www.facebook.com/profile.php?id=100082137743296",
  ],
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Header lang={lang} dict={dict} />
          <main className="flex-1">{children}</main>
          <Footer lang={lang} dict={dict} />
        </ThemeProvider>
      </body>
    </html>
  );
}
