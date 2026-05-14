import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, CircleDot, Cog, Layers, Ruler, Wrench } from "lucide-react";
import { Container, CTASection, PageHero, SectionHeading } from "../../components/ui";
import { getDictionary, hasLocale } from "../dictionaries";

const CAPABILITY_ICONS = [CircleDot, Cog, Layers, Wrench, Ruler];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.storitve.meta.title, description: dict.storitve.meta.description };
}

export default async function StoritvePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.storitve;

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} />

      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid gap-6 lg:grid-cols-3">
            {t.capabilities.map((cap, i) => {
              const Icon = CAPABILITY_ICONS[i];
              return (
                <article
                  key={cap.title}
                  className="flex h-full flex-col rounded-xl border border-border bg-background p-6"
                >
                  <Icon className="h-6 w-6 text-foreground" />
                  <h2 className="mt-5 text-lg font-semibold">{cap.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{cap.body}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {cap.points.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow={t.machinePark.eyebrow}
                title={t.machinePark.title}
                intro={t.machinePark.intro}
              />
              <dl className="mt-10 grid gap-6 sm:grid-cols-2">
                {t.machinePark.specs.map((s) => (
                  <div key={s.label}>
                    <dt className="text-xs uppercase tracking-widest text-muted">{s.label}</dt>
                    <dd className="mt-1 text-2xl font-semibold">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-background">
              <Image
                src="/img/galerija/cnc-cutting.jpg"
                alt={t.machinePark.title}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-6 bg-brand" /> {t.specs.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.specs.title}</h2>
            <p className="mt-4 text-base text-muted">{t.specs.intro}</p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-xl border border-border bg-background">
            <dl className="divide-y divide-border">
              {t.specs.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-2 px-6 py-4 sm:grid-cols-[1fr_2fr] sm:items-center sm:gap-6 sm:py-5"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {row.label}
                  </dt>
                  <dd className="text-base font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-muted">{t.specs.footnote}</p>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict.ctaSection} />
    </>
  );
}
