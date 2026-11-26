// import FaqSection from "@/components/home/FaqSection";
// import SoftwareShowcase from "@/components/home/SoftwareShowcase";
// import TechShowcase from "@/components/home/TechShowcase";
import SectionSkeleton from "@/components/home/SectionSkeleton";
import LazyRender from "@/components/home/LazyRender";

import { lazy, Suspense, useState, useEffect } from "react";
import { motion } from "framer-motion";

const TechShowcase = lazy(
  () => import("@/components/home/TechShowcase")
);

const SoftwareShowcase = lazy(
  () => import("@/components/home/SoftwareShowcase")
);

const FaqSection = lazy(
  () => import("@/components/home/FaqSection")
);

const VideoShowcase = lazy(
  () => import("@/components/home/VideoShowcase")
);

import HeroAutomationSlide, { type HeroOverlayText } from "@/components/home/HeroAutomationSlide";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebSiteSchema,
  getLocalBusinessSchema,
  getWebPageSchema,
  getFAQSchema,
  getBreadcrumbSchema,
  getPersonSchema
} from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { PARTNERS, partnerPath } from "@/data/partners";
import { ArrowRight, ChevronRight, Zap, BatteryCharging, ShieldCheck, Activity, Hammer, Building2, Shield, PlaneTakeoff, Factory, Leaf, Smartphone, CheckCircle, Monitor, MapPin, Bell, Wrench, Package, Ticket, CalendarDays, QrCode, User, IndianRupee, TrendingUp } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
type HeroOverlaySlide = {
  key: string;
  backgroundSrc: string;
  content: HeroOverlayText;
  showFloatingCard?: boolean;
  layout?: "full" | "compact";
  variant?: "industry" | "loader" | "automation";
};
const HERO_ROTATE_MS = 8000;

const tractor1 = "/images/products/x45h2.webp";
const tractor2 = "/images/products/h55c2.webp";
const trailerImg = "/images/facility/left-wall.webp";
const baifLogo = "/images/partners/baif-sm.webp";
const dksmLogo = "/images/partners/dksm-sm.webp";
const noidaAirportLogo = "/images/partners/noida-sm.webp";
const jslLogo = "/images/partners/jsl-sm.webp";
const relianceLogo = "/images/partners/reliance-sm.webp";
const thermaxLogo = "/images/partners/thermax-sm.webp";



const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};


const PRODUCTS_META = [
  {
    img: tractor1,
    width: 600,
    height: 424,
    slug: "x45h2",
    tagColor: "bg-primary/10 text-primary border-primary/20",
    accentBar: "bg-primary",
    specs: [
      { icon: Zap },
      { icon: BatteryCharging },
      { icon: Activity },
    ],
  },
  {
    img: tractor1,
    width: 600,
    height: 424,
    slug: "x45c2",
    tagColor: "bg-accent/10 text-accent border-accent/20",
    accentBar: "bg-accent",
    specs: [
      { icon: Zap },
      { icon: BatteryCharging },
      { icon: Activity },
    ],
  },
  {
    img: tractor2,
    width: 900,
    height: 636,
    slug: "h55c2",
    tagColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    accentBar: "bg-emerald-500",
    specs: [
      { icon: Zap },
      { icon: BatteryCharging },
      { icon: Activity },
    ],
  },
];

const INDUSTRY_ICONS_MAP: Record<string, any> = {
  biomass: Leaf,
  cement: Building2,
  construction: Hammer,
  defence: Shield,
  airport: PlaneTakeoff,
  metal: Factory,
};

const INDUSTRY_COLORS_MAP: Record<string, { color: string; border: string }> = {
  biomass: { color: "text-lime-300", border: "hover:border-lime-300" },
  cement: { color: "text-orange-300", border: "hover:border-orange-300" },
  construction: { color: "text-yellow-300", border: "hover:border-yellow-300" },
  defence: { color: "text-red-300", border: "hover:border-primary/40" },
  airport: { color: "text-sky-300", border: "hover:border-accent/40" },
  metal: { color: "text-slate-300", border: "hover:border-slate-300" },
};

const BlurDivider = () => (
  <div className="relative w-full h-px my-0 pointer-events-none z-10">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border/50 to-transparent" />
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-[2px]" />
  </div>
);

export default function Home() {
  const { t, lang } = useLang();
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const checkIsDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkIsDesktop();
    window.addEventListener("resize", checkIsDesktop);
    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);
  const baseOverlayContent = t.home.heroAutomation;
  const heroSlides: HeroOverlaySlide[] = [
    {
      key: "image1",
      backgroundSrc: "/images/hero/image1.webp",
      variant: "automation",
      content: baseOverlayContent,
    },
    {
      key: "image2",
      backgroundSrc: "/images/hero/image2.webp",
      showFloatingCard: true,
      layout: "compact",
      variant: "industry",
      content: {
        ...baseOverlayContent,
        titlePart1: `${t.home.heroDescs[0].titlePart1} `,
        titleHighlight: t.home.heroDescs[0].titleHighlight,
        subtitle: t.home.heroDescs[0].normalText,
      },
    },
    {
      key: "image3",
      backgroundSrc: "/images/hero/image3.webp",
      layout: "compact",
      variant: "loader",
      content: {
        ...baseOverlayContent,
        titlePart1: `${t.home.heroDescs[2].titlePart1} `,
        titleHighlight: t.home.heroDescs[2].titleHighlight,
        subtitle: t.home.heroDescs[2].normalText,
      },
    },
  ];
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    setHeroIndex(0);
  }, [lang]);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, HERO_ROTATE_MS);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const teaserProducts = t.home.products.map((p, i) => ({
    ...p,
    ...PRODUCTS_META[i],
    specs: p.specs.map((spec, si) => ({
      ...spec,
      icon: PRODUCTS_META[i].specs[si].icon
    }))
  }));

  const PARTNERS_META = [
    { img: baifLogo, logoBg: "bg-transparent", blend: false, size: "h-14 w-14" },
    { img: dksmLogo, logoBg: "bg-transparent", blend: false, size: "h-14 w-14" },
    { img: noidaAirportLogo, logoBg: "bg-transparent", blend: false, size: "h-14 w-14" },
    { img: jslLogo, logoBg: "bg-transparent", blend: false, size: "h-14 w-14" },
    { img: relianceLogo, logoBg: "bg-transparent", blend: true, size: "h-14 w-14" },
    { img: thermaxLogo, logoBg: "bg-transparent", blend: false, size: "h-14 w-14" },
  ];

  const homeSchemas = [
    getOrgSchema(),
    getWebSiteSchema(),
    getWebPageSchema("/", t.home.metaTitle, t.home.heroDesc, "WebPage", "https://www.autonxt.in/#organization", lang),
    getLocalBusinessSchema(),
    getFAQSchema(t.home.faqs || [], lang),
    getPersonSchema("Kaustubh Dhonde", "Founder & CEO", undefined, ["https://www.linkedin.com/in/kaustubh-dhonde"]),
    getPersonSchema("Pankaj Goyal", "Co-Founder & COO", undefined, ["https://www.linkedin.com/in/pankaj-goyal"])
  ];

  return (
    <div className="w-full flex flex-col min-h-screen pt-16">
      <SEO
        title={t.home.metaTitle}
        description={t.home.heroDesc}
        schema={homeSchemas}
        url="/"
      />

      {/* ── HERO ── */}
      <section className="relative w-full overflow-hidden bg-background">
        <div className="relative w-full leading-[0]">
          {heroSlides.map((slide, i) => (
            <motion.div
              key={slide.key}
              className={`w-full ${i === 0 ? "relative" : "absolute inset-0"}`}
              animate={{ opacity: heroIndex === i ? 1 : 0 }}
              transition={{ duration: 0.6 }}
              aria-hidden={heroIndex !== i}
            >
              <HeroAutomationSlide
                backgroundSrc={slide.backgroundSrc}
                content={slide.content}
                showFloatingCard={slide.showFloatingCard}
                layout={slide.layout}
                variant={slide.variant}
                isFirstSlide={i === 0}
              />
            </motion.div>
          ))}
        </div>
      </section>

      <BlurDivider />

      {/* ── STATS BAR ── */}
      <section className="pt-3 pb-6 md:pt-5 md:pb-10 bg-muted/30">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 divide-x divide-border">
            {t.home.stats.map((stat, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center justify-center text-center px-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="font-display text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm font-semibold text-foreground mb-0.5">{stat.label}</p>
                <p className="text-xs text-muted-foreground leading-snug">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BlurDivider />

      {/* ── TRUSTED BY ── */}
      <section id="partners" className="pt-3 pb-6 md:pt-5 md:pb-10 bg-background scroll-mt-24">
        <div className="container mx-auto px-4 md:px-8">
          <motion.p
            className="text-center text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6 md:mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {t.home.trustedBy}
          </motion.p>
          {/* Infinite marquee: the list is rendered twice and the track slides by exactly one copy. */}
          <div
            className="relative overflow-hidden"
            style={{ maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)" }}
          >
            <div className="marquee-track partner-marquee flex w-max">
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1 ? true : undefined}>
                  {t.home.partners.map((partnerName, i) => {
                    const meta = PARTNERS_META[i];
                    return (
                      <li key={i} className="shrink-0" data-testid={copy === 0 ? `logo-partner-${i}` : undefined}>
                        <Link
                          href={partnerPath(PARTNERS[i].slug)}
                          tabIndex={copy === 1 ? -1 : undefined}
                          aria-label={copy === 0 ? `${partnerName} — how AutoNxt works with them` : undefined}
                          className="group flex w-64 items-center gap-2 bg-card border border-border hover:border-primary/40 hover:shadow-md hover:shadow-primary/5 hover:-translate-y-0.5 transition-all duration-200 rounded-xl pl-3 pr-3 py-3 cursor-pointer"
                        >
                        <div className={`${meta.size} rounded-lg ${meta.logoBg} flex items-center justify-center flex-shrink-0 overflow-hidden p-1.5 group-hover:scale-110 transition-transform duration-300`}>
                          <img
                            src={meta.img}
                            alt={copy === 0 ? partnerName : ""}
                            loading="lazy"
                            className="h-full w-full object-contain"
                            style={meta.blend ? { mixBlendMode: "multiply" } : undefined}
                          />
                        </div>
                        <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                          {partnerName}
                        </span>
                          <ArrowRight className="w-4 h-4 ml-auto shrink-0 text-muted-foreground opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-primary transition-all" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BlurDivider />

      {/* ── PRODUCT TEASER ── */}
      <section className="pt-4 pb-8 md:pt-8 md:pb-16 bg-background relative overflow-hidden">

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-row justify-between items-center gap-3 mb-8 md:mb-12">
            <div className="flex-1 min-w-0">
              <motion.div
                className="flex items-center gap-2 md:gap-3 mb-1.5 md:mb-3"
                initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              >
                <div className="h-px w-6 md:w-10 bg-primary rounded-full" />
                <p className="text-primary font-bold text-[10px] md:text-sm uppercase tracking-widest">{t.home.lineupTag}</p>
              </motion.div>
              <motion.h2
                className="font-display text-lg sm:text-2xl md:text-4xl lg:text-5xl font-bold text-foreground leading-[1.1]"
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              >
                {t.home.lineupTitle}
              </motion.h2>
            </div>
            <Link href="/electric-tractors/" className="shrink-0 mt-3 md:mt-0">
              <Button variant="outline" size="sm" className="text-[10px] md:text-sm h-7 md:h-10 px-2.5 md:px-4">
                Electric Tractors <ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4 ml-0.5 md:ml-1" />
              </Button>
            </Link>
          </div>

          {/* Product cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
            {teaserProducts.map((p, i) => (
              <motion.div
                key={i}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5, ease: "easeOut" }}
                whileHover={{ scale: 1.02, y: -8, transition: { type: "spring", stiffness: 280, damping: 22 } }}
                data-testid={`card-product-${i}`}
              >
                {/* Top accent bar */}
                <div className={`h-1 w-full ${p.accentBar}`} />

                {/* Image area */}
                <div className="relative bg-muted/30 flex items-center justify-center px-5 pt-3 pb-3 sm:px-8 sm:pt-8 sm:pb-4 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-muted/60 to-transparent pointer-events-none" />
                  <img
                    src={p.img}
                    alt={p.name}
                    width={p.width}
                    height={p.height}
                    className="h-[clamp(90px,22vw,130px)] sm:h-36 object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500 relative z-10"
                    loading="lazy"
                  />
                  {/* Tag badge */}
                  <span className={`absolute top-3 left-3 sm:top-4 sm:left-4 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border ${p.tagColor}`}>
                    {p.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-3 sm:p-4.5 space-y-3.5 sm:space-y-4">
                  <div>
                    <p className="text-[10px] sm:text-[11px] text-muted-foreground font-semibold uppercase tracking-widest mb-1">{p.type}</p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">{p.name}</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mt-1.5 sm:mt-2">{p.desc}</p>
                  </div>

                  {/* Specs row */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2 pt-0.5 sm:pt-1">
                    {p.specs.map((s, si) => {
                      const Icon = s.icon;
                      return (
                        <div key={si} className="bg-muted/50 rounded-lg sm:rounded-xl px-2 py-1.5 sm:px-2.5 sm:py-2 text-center border border-border/60">
                          <p className="text-[clamp(8px,2vw,10px)] sm:text-xs text-muted-foreground uppercase tracking-wide font-medium mb-0.5 sm:mb-1">{s.label}</p>
                          <p className="text-[clamp(10px,2.5vw,13px)] sm:text-sm text-foreground font-bold">{s.value}</p>
                        </div>
                      );
                    })}
                  </div>

                  <Button asChild size="sm" variant="outline" className="w-full h-8 sm:h-9 text-xs sm:text-sm mt-0.5 sm:mt-1 group-hover:border-primary group-hover:text-primary transition-colors">
                    <Link href={`/product/${p.slug}/`} aria-label={`${t.home.viewDetails} - ${p.name}`}>
                      {t.home.viewDetails} <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 ml-1 sm:ml-1.5" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BlurDivider />

      {/* ── FEATURES ── */}
      <section className="pt-4 pb-8 md:pt-8 md:pb-16 bg-background relative overflow-hidden">

        <div className="container mx-auto px-4 md:px-8">
          {/* Asymmetric header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div>
              <motion.div
                className="flex items-center gap-3 mb-4"
                initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              >
                <div className="h-px w-10 bg-primary rounded-full" />
                <p className="text-primary font-bold text-sm uppercase tracking-widest">{t.home.precisionTag}</p>
              </motion.div>
              <motion.h2
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.08]"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}
              >
                {t.home.precisionTitle}
              </motion.h2>
            </div>
            <motion.p
              className="text-muted-foreground text-lg max-w-sm lg:text-right"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
            >
              {t.home.precisionDesc}
            </motion.p>
          </div>

          {/* Feature image */}
          <motion.div
            className="w-full rounded-2xl overflow-hidden border border-border shadow-2xl"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            <img
              src={t.home.featureImage}
              alt={t.home.featureImageAlt}
              width={1200}
              height={800}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      <BlurDivider />

      {/* ── INDUSTRIAL SOLUTIONS ── */}
      <section className="pt-4 pb-8 md:pt-8 md:pb-16 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">{t.home.industryTag}</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">{t.home.industryHeading}</h2>
            <p className="text-muted-foreground mt-4 text-lg">
              {t.home.industryDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {t.industryPage.industries.map((sol, i) => {
              const IconComponent = INDUSTRY_ICONS_MAP[sol.slug] || Leaf;
              const styleMeta = INDUSTRY_COLORS_MAP[sol.slug] || { color: "text-lime-300", border: "hover:border-lime-300" };
              return (
                <motion.div
                  key={i}
                  className="group"
                  initial={{ opacity: 0, scale: 0.95, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.5, ease: "easeOut" }}
                  whileHover={{ scale: 1.04, y: -8, transition: { type: "spring", stiffness: 300, damping: 22 } }}
                  data-testid={`card-industry-${i}`}
                >
                  <Link href={`/industry/${sol.slug}/`} className="block h-full" aria-label={`${sol.title} - ${sol.short}`}>
                    <Card className={`bg-card border border-border ${styleMeta.border} hover:shadow-xl transition-all duration-300 h-full overflow-hidden cursor-pointer`}>
                      {/* Photo header */}
                      <div className="relative w-full aspect-[8/5] overflow-hidden">
                        {(() => {
                          const INDUSTRY_IMG_DIMENSIONS: Record<string, { w: number; h: number }> = {
                            biomass: { w: 1000, h: 881 },
                            cement: { w: 1000, h: 897 },
                            construction: { w: 1000, h: 750 },
                            defence: { w: 1000, h: 563 },
                            airport: { w: 1000, h: 667 },
                            metal: { w: 1000, h: 800 },
                          };
                          const dim = INDUSTRY_IMG_DIMENSIONS[sol.slug] || { w: 1000, h: 800 };
                          return (
                            <img
                              src={sol.img}
                              alt={sol.title}
                              width={dim.w}
                              height={dim.h}
                              className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-700"
                              loading="lazy"
                            />
                          );
                        })()}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
                        {/* Icon + label overlay */}
                        <div className="absolute bottom-3 left-3.5 sm:bottom-3.5 sm:left-4 flex items-center gap-2">
                          <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg ${sol.bg} flex items-center justify-center shrink-0`}>
                            <IconComponent className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${styleMeta.color}`} />
                          </div>
                          <span className="text-white text-[10.5px] sm:text-[12px] font-bold uppercase tracking-widest drop-shadow-sm">{sol.short}</span>
                        </div>
                        {/* Arrow hint on hover */}
                        <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <ArrowRight className="w-3.5 h-3.5 text-white" />
                        </div>
                      </div>
                      <CardContent className="p-4 sm:p-5">
                        <h3 className="text-base sm:text-lg font-bold text-foreground mb-1.5 sm:mb-2 group-hover:text-primary transition-colors">{sol.title}</h3>
                        <p className="text-muted-foreground text-[13px] sm:text-sm leading-relaxed">{sol.desc}</p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/industry/">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white font-semibold" data-testid="btn-all-industries">
                {t.home.exploreAllIndustries} <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <BlurDivider />

      {/* ── TECH SHOWCASE: Battery + Motor ── */}
      <section className="pt-4 pb-8 md:pt-8 md:pb-16 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <LazyRender minHeight="1200px">
            <Suspense fallback={<SectionSkeleton />}>
              <TechShowcase />
            </Suspense>
          </LazyRender>
        </div>
      </section>

      <BlurDivider />

      {/* ── FIELD PHOTO BANNER ── */}
      <section className="relative w-full h-[220px] sm:h-[300px] md:h-[400px] lg:h-[450px] overflow-hidden">
        <img
          src={t.home.fieldBannerImage}
          alt="From Sunrise to Sunset — Autonxt in the Fields of India"
          className="w-full h-full object-cover block"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/65 via-black/25 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 flex items-end pointer-events-none">
          <div className="container mx-auto px-4 md:px-6 pb-8 md:pb-12 lg:pb-14 pointer-events-auto">
            <motion.div
              className="max-w-xl text-left"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-primary font-bold text-sm uppercase tracking-widest mb-3">
                {t.home.fieldBannerTag}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4 leading-tight">
                {t.home.fieldBannerTitle}
              </h2>
              <p className="text-white/85 text-base md:text-lg mb-5 md:mb-6 max-w-lg">
                {t.home.fieldBannerDesc}
              </p>
              <Link href="/gallery/">
                <Button size="lg" className="bg-primary text-white hover:bg-primary/90" data-testid="btn-view-gallery">
                  {t.home.viewGallery} <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <BlurDivider />

      {/* ── VIDEOS ── */}
      <LazyRender minHeight="600px" placeholder={<SectionSkeleton />}>
        <Suspense fallback={<SectionSkeleton />}>
          <VideoShowcase />
        </Suspense>
      </LazyRender>

      <BlurDivider />

      {/* ── SOFTWARE WE DELIVER ── */}
      <section className="pt-4 pb-8 md:pt-8 md:pb-16 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-6 md:mb-12">
            <motion.p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>{t.home.softwareTag}</motion.p>
            <motion.h2 className="font-display text-4xl md:text-5xl font-bold text-foreground" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              {t.home.softwareHeading}
            </motion.h2>
            <motion.p className="text-muted-foreground mt-4 max-w-xl mx-auto" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              {t.home.softwareDesc}
            </motion.p>
          </div>
        </div>

        <LazyRender minHeight="520px">
          <Suspense fallback={<SectionSkeleton />}>
            <SoftwareShowcase />
          </Suspense>
        </LazyRender>
      </section>

      {/* ── VISITING PASS & MOBILE APP ── */}
      {/* <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <motion.p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>Visit & Connect</motion.p>
            <motion.h2 className="font-display text-4xl md:text-5xl font-bold text-foreground" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              Get a <span className="text-primary">Visiting Pass</span> or App
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">

            <motion.div
              className="bg-card border border-border rounded-3xl p-8 relative overflow-hidden"
              initial={isDesktop ? { opacity: 0, y: 40, rotateX: 12 } : { opacity: 0, y: 40 }} whileInView={isDesktop ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              whileHover={isDesktop ? { rotateY: 4, rotateX: -3, scale: 1.01, y: -8, transition: { type: "spring", stiffness: 280, damping: 22 } } : { scale: 1.01, y: -8, transition: { type: "spring", stiffness: 280, damping: 22 } }}
              style={isDesktop ? { transformPerspective: 1000, transformStyle: "preserve-3d" } : undefined}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Ticket className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-widest">Factory & Showroom</p>
                  <h3 className="font-display font-bold text-foreground text-xl">Book a Visiting Pass</h3>
                </div>
              </div>

              <div className="bg-surface-dark rounded-2xl p-5 mb-6 relative overflow-hidden border border-white/5">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-primary/10 rounded-full translate-x-1/2 translate-y-1/2 pointer-events-none" />
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-white/40 text-[9px] uppercase tracking-widest font-bold mb-0.5">AutoNxt Automation</p>
                    <p className="text-white font-display font-bold text-base">VISITOR PASS</p>
                    <p className="text-white/50 text-xs mt-1">Hinjewadi Phase 2, Pune</p>
                  </div>
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/20">
                    <Ticket className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                  {[{ l: "Name", v: "— — —" }, { l: "Date", v: "— — —" }, { l: "Purpose", v: "— — —" }].map((f, i) => (
                    <div key={i}>
                      <p className="text-white/30 text-[8px] uppercase tracking-wider">{f.l}</p>
                      <p className="text-white/60 text-[10px] font-mono">{f.v}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <User className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="flex-1 relative">
                    <CalendarDays className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <Link href="/book/">
                  <Button className="w-full bg-primary text-white hover:bg-primary/90 font-semibold gap-2">
                    <Ticket className="w-4 h-4" /> Generate Visiting Pass
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="bg-surface-dark rounded-3xl p-8 relative overflow-hidden text-white"
              initial={isDesktop ? { opacity: 0, y: 40, rotateX: 12 } : { opacity: 0, y: 40 }} whileInView={isDesktop ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={isDesktop ? { rotateY: -4, rotateX: -3, scale: 1.01, y: -8, transition: { type: "spring", stiffness: 280, damping: 22 } } : { scale: 1.01, y: -8, transition: { type: "spring", stiffness: 280, damping: 22 } }}
              style={isDesktop ? { transformPerspective: 1000, transformStyle: "preserve-3d" } : undefined}
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/8 rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/8 rounded-full translate-y-1/3 -translate-x-1/3 pointer-events-none" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 border border-primary/20">
                  <Smartphone className="w-7 h-7 text-primary" />
                </div>
                <p className="text-white/50 text-[11px] uppercase tracking-widest font-bold mb-2">Mobile Application</p>
                <h3 className="font-display font-bold text-3xl mb-3">AutoNxt<br /><span className="text-primary">on Your Phone</span></h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-xs">
                  Book service, track your tractor, manage fleet operations, and stay updated with alerts — all from your pocket.
                </p>

                <div className="space-y-3 mb-8">
                  {[{ icon: Bell, text: "Real-time alerts & notifications" }, { icon: MapPin, text: "Live tractor GPS tracking" }, { icon: Wrench, text: "Service booking & history" }].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-white/70 text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl px-4 py-3 transition-colors group">
                    <svg className="w-6 h-6 text-white shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                    <div>
                      <p className="text-white/50 text-[9px] uppercase tracking-wider">Download on the</p>
                      <p className="text-white font-semibold text-sm">App Store</p>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl px-4 py-3 transition-colors group">
                    <svg className="w-6 h-6 text-white shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.3.17.64.22.98.15l12.87-7.43-2.76-2.76-11.09 10.04zm-1.9-20.1a1.98 1.98 0 0 0-.28 1.04v18.6c0 .37.1.7.28 1.04l.06.06 10.42-10.42v-.24L1.34 3.6l-.06.06zm21.37 8.24-2.97-1.71-3.1 3.1 3.1 3.1 3-1.73c.85-.49.85-1.29-.03-1.76zm-19.22 9.72 11.58-11.57-2.76-2.76L1.43 19.6l.08.08.08-.06z"/></svg>
                    <div>
                      <p className="text-white/50 text-[9px] uppercase tracking-wider">Get it on</p>
                      <p className="text-white font-semibold text-sm">Google Play</p>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section> */}

      <BlurDivider />

      {/* ── WHY AUTONXT? ── */}
      <section className="py-12 md:py-20 bg-neutral-50 relative overflow-hidden" id="why-autonxt">
        {/* Decorative background gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Why Switching Makes Sense
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t.home.whyAutoNXT.title}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Explore the educational reasons why electric tractors are replacing conventional diesel powertrains across Indian fields.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto justify-center">
            {t.home.whyAutoNXT.bullets.map((bullet, idx) => {
              const icons = [
                <IndianRupee className="w-8 h-8 text-primary" />,
                <Wrench className="w-8 h-8 text-primary" />,
                <Shield className="w-8 h-8 text-primary" />,
                <Activity className="w-8 h-8 text-primary" />,
                <Zap className="w-8 h-8 text-primary" />
              ];
              const colors = [
                "from-red-500/10 to-transparent",
                "from-blue-500/10 to-transparent",
                "from-green-500/10 to-transparent",
                "from-amber-500/10 to-transparent",
                "from-purple-500/10 to-transparent"
              ];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className={`bg-white border border-border/80 hover:border-primary/30 rounded-2xl p-6 md:p-8 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between relative overflow-hidden`}
                >
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${colors[idx]} rounded-bl-full opacity-50 group-hover:scale-110 transition-transform duration-300 pointer-events-none`} />
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative">
                      <div className="absolute inset-0 bg-primary/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity" />
                      {icons[idx]}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3 font-display">{bullet.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{bullet.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <BlurDivider />

      {/* ── FAQ ── */}
      <LazyRender minHeight="1200px">
        <Suspense fallback={<SectionSkeleton />}>
          <FaqSection />
        </Suspense>
      </LazyRender>

      <BlurDivider />

      {/* ── CTA ── */}
      <section className="pt-5 pb-10 md:pt-7 md:pb-14 bg-surface-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto"
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3">{t.home.ctaTitle}</h2>
            <p className="text-white/65 text-sm md:text-base lg:text-lg mb-6 md:mb-8 leading-relaxed">
              {t.home.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link href="/book/">
                <Button size="lg" className="h-11 md:h-13 px-8 md:px-10 text-sm md:text-base bg-primary text-white hover:bg-primary/90 font-semibold w-full sm:w-auto" data-testid="btn-cta-book">
                  {t.home.bookNow}
                </Button>
              </Link>
              <Link href="/about/">
                <Button size="lg" variant="outline" className="h-11 md:h-13 px-8 md:px-10 text-sm md:text-base border-white/30 text-white hover:bg-white/10 font-semibold w-full sm:w-auto" data-testid="btn-cta-story">
                  {t.home.ourStory}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
