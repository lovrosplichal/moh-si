import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Building2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container, PageHero, Title } from "../../components/ui";
import { RFQForm } from "./RFQForm";
import { getDictionary, hasLocale } from "../dictionaries";
import { alternatesFor, breadcrumbSchema } from "../seo";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { localizedPath } from "../../i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.kontakt.meta.title,
    description: dict.kontakt.meta.description,
    alternates: alternatesFor(lang, "contact"),
    openGraph: {
      title: dict.kontakt.meta.title,
      description: dict.kontakt.meta.description,
      images: [{ url: "/img/galerija/galerija_2.webp", width: 1600, height: 1067 }],
    },
  };
}

const MAP_LABEL: Record<string, string> = { sl: "Pot do nas (Google Maps)", en: "Directions (Google Maps)", de: "Anfahrt (Google Maps)", it: "Come raggiungerci (Google Maps)" };

const PRIVACY_LABEL: Record<string, string> = { sl: "Politika zasebnosti", en: "Privacy policy", de: "Datenschutzerklärung", it: "Informativa privacy" };

export default async function KontaktPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.kontakt;

  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.nav.contact, path: "/kontakt" },
  ];
  const breadcrumb = breadcrumbSchema(lang, crumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} />

      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Title>{t.contact.title}</Title>
              <p className="mt-6 text-muted">{t.contact.intro}</p>

              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-muted">
                      {t.contact.emailLabel}
                    </p>
                    <a
                      href="mailto:info@moh.si"
                      className="mt-1 inline-block text-base font-medium hover:underline"
                    >
                      info@moh.si
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-muted">
                      {t.contact.phoneLabel}
                    </p>
                    <a
                      href="tel:+38641639099"
                      className="mt-1 inline-block text-base font-medium hover:underline"
                    >
                      +386 41 639 099
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-muted">
                      {t.contact.whatsappLabel}
                    </p>
                    <a
                      href="https://wa.me/38641639099"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-base font-medium hover:underline"
                    >
                      +386 41 639 099
                    </a>
                    <p className="mt-1 text-sm text-muted">{t.contact.whatsappHint}</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-muted">
                      {t.contact.locationLabel}
                    </p>
                    <address className="mt-1 text-base font-medium not-italic">
                      {t.contact.addressLine1}<br />
                      {t.contact.addressLine2}
                    </address>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=MOH+d.o.o.%2C+Kidri%C4%8Deva+cesta+101%2C+4220+%C5%A0kofja+Loka"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-semibold text-brand hover:text-brand-hover"
                    >
                      {MAP_LABEL[lang] ?? MAP_LABEL.sl} →
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-muted">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="mt-1 text-base font-medium">{t.contact.hoursValue}</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-muted">
                      {t.contact.companyLabel}
                    </p>
                    <p className="mt-1 text-base font-medium">{t.contact.companyValue}</p>
                    <p className="mt-1 text-sm text-muted">{t.contact.companyMeta}</p>
                    <p className="mt-1 text-xs text-muted">{t.contact.vatLabel}: <span className="font-semibold text-foreground">{t.contact.vatValue}</span></p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <RFQForm dict={dict.rfqForm} privacyHref={localizedPath(lang, "privacy")} privacyLabel={PRIVACY_LABEL[lang] ?? PRIVACY_LABEL.sl} />
            </div>
          </div>
        </Container>
      </section>

      {/* MAP */}
      <section className="border-t border-border bg-surface">
        <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
          <iframe
            src="https://maps.google.com/maps?q=Kidri%C4%8Deva%20cesta%20101%2C%20%C5%A0kofja%20Loka%2C%20Slovenia&t=&z=15&ie=UTF8&iwloc=&output=embed"
            title="MOH — Kidričeva cesta 101, Škofja Loka"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </section>
    </>
  );
}
