import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Building2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container, PageHero } from "../../components/ui";
import { RFQForm } from "./RFQForm";
import { getDictionary, hasLocale } from "../dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.kontakt.meta.title, description: dict.kontakt.meta.description };
}

export default async function KontaktPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.kontakt;

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} />

      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight">{t.contact.title}</h2>
              <p className="mt-3 text-muted">{t.contact.intro}</p>

              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-muted">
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
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-muted">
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
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-muted">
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
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-muted">
                      {t.contact.locationLabel}
                    </p>
                    <address className="mt-1 text-base font-medium not-italic">
                      {t.contact.addressLine1}<br />
                      {t.contact.addressLine2}
                    </address>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-muted">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="mt-1 text-base font-medium">{t.contact.hoursValue}</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-muted">
                      {t.contact.companyLabel}
                    </p>
                    <p className="mt-1 text-base font-medium">{t.contact.companyValue}</p>
                    <p className="mt-1 text-sm text-muted">{t.contact.companyMeta}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <RFQForm dict={dict.rfqForm} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
