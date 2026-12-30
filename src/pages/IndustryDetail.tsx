import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema
} from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import FilmVideo from "@/components/home/FilmVideo";
import { MaskText } from "@/components/home/Cinematic";
import IndustryClip, { isIndustry } from "@/components/IndustryClip";
import { ClosingScene, productFilm } from "@/components/product/ProductParts";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const getFirstSentence = (text: string) => {
  if (!text) return "";
  const match = text.match(/^[^.!?।]+[.!?।]/);
  return match ? match[0] : text;
};

export default function IndustryDetail({ params }: { params: { slug: string } }) {
  const { t, lang } = useLang();
  const slug = params?.slug ?? "biomass";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  
  const industryFromT = t.industryDetailPage.industries[slug as "biomass"] || t.industryDetailPage.industries.biomass;
  const texts = t.industryDetailPage.texts;

  if (!industryFromT) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">{texts.industryNotFound}</h2>
          <Button asChild>
            <Link href="/industry">
              {texts.backToIndustries}
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const industry = industryFromT;
  // Hindi, Marathi and Telugu put the industry before "ready to go electric in"
  const ready = texts.readyToGoElectric.trim().replace(/\?$/, "");
  const ctaTitle = lang === "en" ? `${ready} ${industry.title}?` : `${industry.title} ${ready}?`;
  const clip = isIndustry(slug) ? slug : "biomass";

  const breadcrumbSchema = getBreadcrumbSchema(`/industry/${slug}`, [
    { name: t.nav.home || "Home", path: "/" },
    { name: t.nav.industry || "Industry", path: "/industry" },
    { name: industry.title, path: `/industry/${slug}` }
  ]);

  const industryDetailPageSchemas = [
    getOrgSchema(),
    getWebPageSchema(`/industry/${slug}`, `${industry.title} — Electric Tractor Applications | AutoNxt`, industry.desc, "WebPage", "https://www.autonxt.in/#organization", lang),
    breadcrumbSchema
  ];

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO 
        title={`${industry.title} — Electric Tractor Applications | AutoNxt`} 
        description={industry.desc} 
        url={`/industry/${slug}`}
        schema={industryDetailPageSchemas}
        image={industry.image}
      />

      {/* ── HEADER ── */}
      <section className="bg-background pb-14 pt-24 md:pb-20 md:pt-28">
        <div className="container mx-auto px-4 md:px-8">
          <Breadcrumb
            items={[
              { label: t.nav.home || "Home", href: "/" },
              { label: t.nav.industry || "Industry", href: "/industry" },
              { label: industry.title },
            ]}
          />
          <div className="mt-6 flex flex-col gap-5 md:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl lg:text-7xl">
              <MaskText key={industry.title} text={industry.title} />
            </h1>
            <div className="max-w-md shrink-0 lg:w-[400px]">
              <p className="text-lg font-medium leading-snug text-primary">{industry.tagline}</p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{getFirstSentence(industry.desc)}</p>
            </div>
          </div>
          <div className="mt-8 md:mt-12">
            <IndustryClip slug={clip} eager control className="aspect-video md:aspect-[2/1]" />
          </div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <div className="space-y-10">
            {[[texts.overview, industry.desc], [texts.challenge, industry.challenges], [texts.theAutoNxtSolution, industry.solution]].map(([title, text]) => (
              <div key={title}>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{title}</h2>
                <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">{text}</p>
              </div>
            ))}
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">{texts.whyAutoNxt}</h2>
            <ul className="mt-4">
              {industry.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 border-t border-border py-4 text-base leading-snug text-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── APPLICATIONS ── */}
      <section className="border-t border-border bg-background py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl">{texts.keyApplications}</h2>
          <ul className={`mt-8 grid grid-cols-1 gap-x-10 md:mt-12 ${industry.applications.length > 1 ? "md:grid-cols-2" : ""}`}>
            {industry.applications.map((app) => (
              <li key={app.title} className="border-t border-foreground/15 py-6">
                <h3 className="font-display text-xl font-semibold text-foreground md:text-2xl">{app.title}</h3>
                <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-muted-foreground">{app.desc}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
            {[
              [texts.electricMotor, texts.torque0Rpm],
              [texts.batteryRange, texts.perChargeDuty],
              [texts.chargeTime, texts.acChargingStandard],
              [texts.fleetSupport, texts.remoteDiagnostics],
            ].map(([title, desc]) => (
              <div key={title} className="border-t border-foreground/15 pt-4">
                <dt className="font-semibold text-foreground">{title}</dt>
                <dd className="mt-1 text-sm leading-snug text-muted-foreground">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── MODELS ── */}
      <section className="border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl">{texts.recommendedModels}</h2>
          <ul className="mt-8 space-y-12 md:mt-12">
            {industry.models.map((model) => (
              <li key={model.slug} className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12">
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
                  <FilmVideo name={productFilm(model.slug)} poster={productFilm(model.slug)} alt={model.name} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">{model.hp}</p>
                  <h3 className="mt-1 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{model.name}</h3>
                  <p className="mt-3 max-w-[45ch] text-base leading-relaxed text-muted-foreground">{model.note}</p>
                  <Button asChild size="lg" variant="outline" className="mt-6 h-12 px-6 font-semibold">
                    <Link href={`/product/${model.slug}`}>{texts.viewFullSpecs} <ArrowRight className="ml-1 h-4 w-4" /></Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingScene
        film="x55s2"
        title={ctaTitle}
        desc={texts.ctaDesc}
        action={
          <Button asChild size="lg" className="h-12 px-7 font-semibold">
            <Link href="/book">{texts.bookConsultation} <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        }
      />
    </div>
  );
}
