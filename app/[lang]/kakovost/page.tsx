import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Award, ClipboardCheck, FileSearch, Microscope, Recycle, ShieldCheck } from "lucide-react";
import { Container, CTASection, PageHero, SectionHeading } from "../../components/ui";
import { getDictionary, hasLocale } from "../dictionaries";

const CERT_ICONS = [Award, Recycle];
const PROCESS_ICONS = [ClipboardCheck, Microscope, FileSearch, ShieldCheck];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.kakovost.meta.title, description: dict.kakovost.meta.description };
}

export default async function KakovostPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.kakovost;

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} />

      {/* CERTIFICATES */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={t.certificates.eyebrow}
                title={t.certificates.title}
                intro={t.certificates.intro}
              />
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {t.certificates.items.map((cert, i) => {
                  const Icon = CERT_ICONS[i];
                  return (
                    <div
                      key={cert.label}
                      className="rounded-xl border border-border bg-background p-5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-medium uppercase tracking-widest text-muted">
                            {cert.label}
                          </p>
                          <h3 className="text-sm font-semibold">{cert.name}</h3>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-muted">{cert.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  {t.certificates.badgeTitle}
                </p>
                <Image
                  src="/img/certifikati.png"
                  alt="SIQ ISO 9001 (Q-2272), ISO 14001 (E-645), IQNet"
                  width={320}
                  height={86}
                  className="h-auto w-full max-w-[320px] dark:invert dark:brightness-110"
                />
                <dl className="mt-2 grid w-full grid-cols-2 gap-3 text-center">
                  <div className="rounded-lg border border-border bg-background p-3">
                    <dt className="text-xs uppercase tracking-widest text-muted">ISO 9001</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold">Q-2272</dd>
                  </div>
                  <div className="rounded-lg border border-border bg-background p-3">
                    <dt className="text-xs uppercase tracking-widest text-muted">ISO 14001</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold">E-645</dd>
                  </div>
                </dl>
                <p className="mt-2 text-center text-xs text-muted">{t.certificates.issuer}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CMM */}
      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow={t.cmm.eyebrow}
                title={t.cmm.title}
                intro={t.cmm.intro}
              />
              <ul className="mt-8 space-y-3 text-sm">
                {t.cmm.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-foreground" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-background">
              <Image
                src="/img/galerija/cmm-measurement.jpg"
                alt={t.cmm.title}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section>
        <Container className="py-20 sm:py-24">
          <SectionHeading
            eyebrow={t.process.eyebrow}
            title={t.process.title}
            intro={t.process.intro}
            center
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.items.map((step, i) => {
              const Icon = PROCESS_ICONS[i];
              return (
                <div
                  key={step.step}
                  className="rounded-xl border border-border bg-background p-6"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-foreground" />
                    <span className="font-mono text-xs text-muted">{step.step}</span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict.ctaSection} />
    </>
  );
}
