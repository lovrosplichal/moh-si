import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Globe2, Handshake, Sparkles } from "lucide-react";
import { Container, CTASection, PageHero, SectionHeading } from "../../components/ui";
import { getDictionary, getImageDictionary, hasLocale, imgAlt } from "../dictionaries";
import { alternatesFor, breadcrumbSchema } from "../seo";
import { Breadcrumbs } from "../../components/Breadcrumbs";

const PILLAR_ICONS = [Handshake, Sparkles, Globe2];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.onas.meta.title,
    description: dict.onas.meta.description,
    alternates: alternatesFor(lang, "about"),
    openGraph: {
      title: dict.onas.meta.title,
      description: dict.onas.meta.description,
      images: [{ url: "/img/team/ekipa.webp", width: 1600, height: 1067 }],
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
  const t = dict.onas;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: t.story.directorName,
    jobTitle: t.story.directorRole,
    image: "https://www.moh.si/img/team/direktor.webp",
    worksFor: {
      "@type": "Organization",
      name: "MOH",
      url: "https://www.moh.si",
    },
  };
  const crumbs = [
    { name: dict.nav.home, path: "" },
    { name: dict.nav.about, path: "/o-nas" },
  ];
  const breadcrumb = breadcrumbSchema(lang, crumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Breadcrumbs lang={lang} items={crumbs} />
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} />

      {/* STORY */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow={t.story.eyebrow} title={t.story.title} />
              <div className="mt-6 space-y-5 text-base leading-relaxed text-muted">
                {t.story.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="max-w-xs">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-surface">
                  <Image
                    src="/img/team/direktor.webp"
                    alt={`${t.story.directorName} — ${t.story.directorRole} MOH`}
                    fill
                    sizes="(min-width: 1024px) 320px, 80vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-5">
                  <p className="text-base font-semibold">{t.story.directorName}</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-muted">
                    {t.story.directorRole}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* TEAM */}
      <section className="border-t border-border bg-surface">
        <Container className="py-20 sm:py-24">
          <SectionHeading
            eyebrow={t.team.eyebrow}
            title={t.team.title}
            intro={t.team.intro}
            center
          />
          <div className="relative mx-auto mt-12 aspect-[3/2] max-w-2xl overflow-hidden rounded-2xl border border-border bg-background">
            <Image
              src="/img/team/ekipa.webp"
              alt={imgAlt("/img/team/ekipa.webp", imgDict)}
              fill
              sizes="(min-width: 768px) 672px, 90vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {/* PILLARS */}
      <section className="border-t border-border">
        <Container className="py-20 sm:py-24">
          <SectionHeading
            eyebrow={t.pillars.eyebrow}
            title={t.pillars.title}
            intro={t.pillars.intro}
            center
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.pillars.items.map((item, i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-background p-6"
                >
                  <Icon className="h-6 w-6 text-foreground" />
                  <h3 className="mt-5 text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* EXPERTISE */}
      <section className="border-t border-border bg-surface">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow={t.expertise.eyebrow}
            title={t.expertise.title}
            center
          />
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {t.expertise.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FACTS */}
      <section className="border-t border-border">
        <Container className="py-20 sm:py-24">
          <div className="grid gap-8 rounded-2xl border border-border bg-background p-8 sm:p-12 lg:grid-cols-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                {t.facts.presenceLabel}
              </p>
              <p className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                {t.facts.presenceValue}
              </p>
              <p className="mt-2 text-sm text-muted">{t.facts.presenceBody}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                {t.facts.positionLabel}
              </p>
              <p className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                {t.facts.positionValue}
              </p>
              <p className="mt-2 text-sm text-muted">{t.facts.positionBody}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                {t.facts.marketsLabel}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {t.facts.countries.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-border bg-surface px-3 py-1 text-sm"
                  >
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">{t.facts.marketsBody}</p>
            </div>
          </div>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict.ctaSection} />
    </>
  );
}
