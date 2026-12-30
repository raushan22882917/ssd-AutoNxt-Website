import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema
} from "@/lib/schema";
import FilmVideo from "@/components/home/FilmVideo";
import { MaskText } from "@/components/home/Cinematic";
import SectionHeading from "@/components/home/SectionHeading";
import IndustryClip, { isIndustry } from "@/components/IndustryClip";
import { ClosingScene, productFilm } from "@/components/product/ProductParts";
import { ArrowRight } from "lucide-react";

export default function Industry() {
  const { t, lang } = useLang();
  const texts = t.industryPage.texts;
  const heroTitle = `${texts.heroTitlePre}${texts.heroTitleHighlight}${texts.heroTitlePost}`.replace(/[.।]$/, "");

  const indMetaTitle = (t.industryPage as any).metaTitle || "Electric Tractors by Industry | AutoNxt Automation";
  const indMetaDesc = (t.industryPage as any).metaDescription || "Explore AutoNxt electric utility vehicles across different sectors: agriculture, construction, airports, biomass, metal, and defense.";

  const industrySchemas = [
    getOrgSchema(),
    getWebPageSchema("/industry", indMetaTitle, indMetaDesc, "WebPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema("/industry", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.industry || "Industry", path: "/industry" }
    ])
  ];

  return (
    <div className="w-full min-h-screen">
      <SEO 
        title={indMetaTitle} 
        description={indMetaDesc} 
        url="/industry"
        schema={industrySchemas}
      />

      {/* ── HERO ── */}
      <section className="bg-background pb-14 pt-24 md:pb-20 md:pt-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl lg:text-7xl">
              <MaskText key={heroTitle} text={heroTitle} />
            </h1>
            <div className="max-w-md shrink-0 lg:w-[380px]">
              <p className="text-base leading-relaxed text-muted-foreground">{texts.heroDesc}</p>
              <dl className="mt-6 flex gap-10">
                {[[texts.industriesLabel, "6+"], [texts.applicationsLabel, "250+"]].map(([label, value]) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-display text-3xl font-semibold tabular-nums text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="mt-8 md:mt-12">
            <IndustryClip slug="hero" eager control className="aspect-video md:aspect-[2/1]" />
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={texts.ourSolutions} title={texts.solHeading} desc={texts.solDesc} />
          <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
            {t.industryPage.industries.map((ind) => (
              <li key={ind.slug} className="group relative">
                {isIndustry(ind.slug) && <IndustryClip slug={ind.slug} />}
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{ind.title}</h3>
                <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-muted-foreground">{ind.detail}</p>
                <Link
                  href={`/industry/${ind.slug}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {texts.learnMore}<span className="sr-only">: {ind.title}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── TRACTORS ── */}
      <section className="border-t border-border bg-background py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={texts.ourTractors} title={texts.tractorsHeading} desc={texts.tractorsDesc} />
          <ul className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3">
            {t.industryPage.tractors.map((tractor) => (
              <li key={tractor.slug} className="group relative flex flex-col">
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted">
                  <FilmVideo name={productFilm(tractor.slug)} poster={productFilm(tractor.slug)} alt={tractor.name} />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-foreground">{tractor.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tractor.hp} · {tractor.statusLabel}</p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{tractor.desc}</p>
                <dl className="mt-auto grid grid-cols-3 gap-4 pt-5">
                  {tractor.specs.map((s) => (
                    <div key={s.label} className="border-t border-foreground/15 pt-3">
                      <dt className="text-sm text-muted-foreground">{s.label}</dt>
                      <dd className="mt-0.5 font-semibold tabular-nums text-foreground">{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={`/product/${tractor.slug}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {texts.viewDetails}<span className="sr-only">: {tractor.name}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingScene
        film="x55s2"
        title={texts.dontSeeSector}
        desc={texts.ctaDesc}
        action={
          <Button asChild size="lg" className="h-12 px-7 font-semibold">
            <Link href="/book">{texts.talkToUs} <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        }
      />
    </div>
  );
}
