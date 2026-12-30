// import FaqSection from "@/components/home/FaqSection";
// import SoftwareShowcase from "@/components/home/SoftwareShowcase";
// import TechShowcase from "@/components/home/TechShowcase";
import SectionSkeleton from "@/components/home/SectionSkeleton";
import LazyRender from "@/components/home/LazyRender";

import { lazy, Suspense } from "react";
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

import HeroFilm from "@/components/home/HeroFilm";
import HowItWorks from "@/components/home/HowItWorks";
import FilmVideo from "@/components/home/FilmVideo";
import RealFootage from "@/components/product/RealFootage";
import SectionHeading from "@/components/home/SectionHeading";
import { CountUp, DriveIn, EASE, MaskText, Reel, ScrollExpand, Unfold, cinematic } from "@/components/home/Cinematic";
import Tilt3D from "@/components/ui/tilt-3d";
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
import { Link } from "wouter";
import { PARTNERS, partnerPath } from "@/data/partners";
import { ArrowRight, ChevronRight, Zap, BatteryCharging, ShieldCheck, Activity, Hammer, Building2, Shield, PlaneTakeoff, Factory, Leaf, Smartphone, CheckCircle, Monitor, MapPin, Bell, Wrench, Package, Ticket, CalendarDays, QrCode, User, IndianRupee, TrendingUp } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
const tractor1 = "/images/products/x45h2.webp";
const tractorLarge = "/images/products/models/x45h2.webp";
const tractor2 = "/images/products/models/h55c2.webp";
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

const WHY_ICONS = [IndianRupee, Wrench, Shield, Activity, Zap];

export default function Home() {
  const { t, lang } = useLang();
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
    <div className="w-full flex flex-col min-h-screen">
      <SEO
        title={t.home.metaTitle}
        description={t.home.heroDesc}
        schema={homeSchemas}
        url="/"
      />

      <HeroFilm />

      {/* ── STATS BAR ── */}
      <section className="relative z-10 bg-background py-14 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-x-8">
            {t.home.stats.map((stat, i) => (
              <motion.div
                key={i}
                className="relative pt-6"
                initial={cinematic ? { opacity: 0, y: 32 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
              >
                <span className="absolute inset-x-0 top-0 h-px bg-foreground/15" />
                <motion.span
                  className="absolute left-0 top-0 h-px w-full origin-left bg-primary"
                  initial={cinematic ? { scaleX: 0 } : false}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: EASE, delay: 0.2 + i * 0.15 }}
                />
                <p className="font-display text-4xl font-semibold leading-none tracking-tight tabular-nums sm:text-5xl lg:text-6xl">
                  <CountUp value={stat.value} />
                </p>
                <p className="mt-4 text-base font-semibold">{stat.label}</p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT DEMO ── */}
      <HowItWorks />

      {/* ── REAL FOOTAGE ── */}
      <RealFootage clips={["bales", "container", "briquettes", "grabber", "tow"]} />

      {/* ── TRUSTED BY ── */}
      <section id="partners" className="bg-background pt-12 pb-4 md:pt-16 scroll-mt-24">
        <div className="container mx-auto px-4 md:px-8">
          <motion.p
            className="mb-6 text-sm font-medium text-muted-foreground"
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
                          className="group flex w-72 items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-muted cursor-pointer"
                        >
                        <div className={`${meta.size} rounded-lg ${meta.logoBg} flex items-center justify-center flex-shrink-0 overflow-hidden p-1.5`}>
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
                          <ArrowRight className="w-4 h-4 ml-auto shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-opacity" />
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

      {/* ── PRODUCT TEASER ── */}
      <section className="bg-background py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            tag={t.home.lineupTag}
            title={t.home.lineupTitle}
            action={
              <Button asChild variant="outline" size="lg" className="lg:ml-auto">
                <Link href="/electric-tractors/">
                  Electric Tractors <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            }
          />

          {/* The first tractor leads with its film; the other two sit beside it */}
          <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-12 lg:grid-rows-2">
            {teaserProducts.map((p, i) => {
              const lead = i === 0;
              return (
                <Tilt3D
                  key={i}
                  max={lead ? 0 : 5}
                  className={lead ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5"}
                >
                  <motion.article
                    className={`tilt-3d group relative flex h-full flex-col rounded-2xl ${
                      lead ? "border border-border bg-card" : "border border-border bg-card sm:flex-row"
                    }`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.45, ease: "easeOut" }}
                    data-testid={`card-product-${i}`}
                  >
                    {lead && (
                      <div className="relative flex-1">
                        <span className="absolute left-4 top-4 z-10 rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-white">{p.tag}</span>
                        <div className="relative aspect-[3/2] h-full w-full overflow-hidden rounded-t-2xl bg-muted"><FilmVideo name="real/film-x45h2" poster="real/film-x45h2" alt={p.name} /></div>
                      </div>
                    )}
                    {!lead && (
                    <div
                      className={`tilt-3d relative flex items-center justify-center ${
                        lead
                          ? "flex-1 rounded-t-2xl bg-[radial-gradient(closest-side,hsl(214_40%_32%),transparent)] px-6 pb-2 pt-14"
                          : "shrink-0 rounded-t-2xl bg-muted px-2 pb-4 pt-12 sm:w-[44%] sm:rounded-l-2xl sm:rounded-tr-none"
                      }`}
                    >
                      <span
                        style={{ "--z": "30px" } as React.CSSProperties}
                        className={`tilt-layer absolute left-4 top-4 rounded-md px-2.5 py-1 text-xs font-semibold ${
                          lead ? "bg-primary text-white" : p.tagColor
                        }`}
                      >
                        {p.tag}
                      </span>
                      <div className="tilt-layer w-full" style={{ "--z": "70px", "--pop": 1.04 } as React.CSSProperties}>
                        <img
                          src={lead ? tractorLarge : p.img}
                          alt={p.name}
                          width={lead ? 1200 : p.width}
                          height={lead ? 820 : p.height}
                          className={`mx-auto h-auto object-contain ${lead ? "w-full max-w-[560px]" : "w-full max-w-[280px] sm:scale-110"}`}
                          loading="lazy"
                        />
                      </div>
                    </div>

                    )}
                    <div className={`flex min-w-0 flex-col ${lead ? "p-6 md:p-8" : "flex-1 p-5 md:p-6"}`}>
                      <p className={`text-sm text-muted-foreground`}>{p.type}</p>
                      <h3 className={`mt-1 font-display font-semibold tracking-tight ${lead ? "text-3xl md:text-4xl" : "text-2xl"}`}>{p.name}</h3>
                      <p className={`mt-2 text-sm leading-relaxed ${lead ? "max-w-[52ch] text-muted-foreground md:text-base" : "text-muted-foreground"}`}>{p.desc}</p>

                      <dl className={`mt-5 grid grid-cols-3 border-y divide-x divide-border border-border`}>
                        {p.specs.map((spec, si) => (
                          <div key={si} className="px-3 py-3 first:pl-0">
                            <dt className={`text-xs text-muted-foreground`}>{spec.label}</dt>
                            <dd className={`mt-0.5 font-semibold tabular-nums ${lead ? "text-lg md:text-xl" : "text-sm"}`}>{spec.value}</dd>
                          </div>
                        ))}
                      </dl>

                      <div className="mt-auto pt-5">
                        <Button asChild variant={lead ? "default" : "outline"} size="lg" className={lead ? "" : "w-full"}>
                          <Link href={`/product/${p.slug}/`} aria-label={`${t.home.viewDetails} - ${p.name}`}>
                            {t.home.viewDetails} <ArrowRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </motion.article>
                </Tilt3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="bg-muted/60 py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={t.home.precisionTag} title={t.home.precisionTitle} desc={t.home.precisionDesc} />
          <Unfold>
            <img
              src={t.home.featureImage}
              alt={t.home.featureImageAlt}
              width={1200}
              height={800}
              className="h-auto w-full rounded-2xl border border-border shadow-xl"
              loading="lazy"
            />
          </Unfold>
        </div>
      </section>

      {/* ── INDUSTRIAL SOLUTIONS ── */}
      <Reel
        header={<SectionHeading tag={t.home.industryTag} title={t.home.industryHeading} desc={t.home.industryDesc} />}
        footer={
          <Button asChild size="lg" variant="outline" data-testid="btn-all-industries">
            <Link href="/industry/">
              {t.home.exploreAllIndustries} <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        }
      >
            {t.industryPage.industries.map((sol, i) => {
              const IconComponent = INDUSTRY_ICONS_MAP[sol.slug] || Leaf;
              return (
                <Tilt3D key={i} max={6}>
                  <motion.div
                    className="group h-full"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i % 3) * 0.08, duration: 0.45, ease: "easeOut" }}
                    data-testid={`card-industry-${i}`}
                  >
                    <Link
                      href={`/industry/${sol.slug}/`}
                      className="relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl bg-muted text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      aria-label={`${sol.title} - ${sol.short}`}
                    >
                      <img
                        src={sol.img}
                        alt={sol.title}
                        width={1000}
                        height={800}
                        className="tilt-photo absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 via-45% to-transparent" />
                      <div className="relative p-5 md:p-6">
                        <p className="mb-2 flex items-center gap-2 text-sm font-medium text-white/85">
                          <IconComponent className="h-4 w-4" strokeWidth={1.75} />
                          {sol.short}
                        </p>
                        <h3 className="flex items-start justify-between gap-3 font-display text-xl font-semibold md:text-2xl">
                          {sol.title}
                          <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-white/70 transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-white" />
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/80">{sol.desc}</p>
                      </div>
                    </Link>
                  </motion.div>
                </Tilt3D>
              );
            })}
      </Reel>

      {/* ── TECH SHOWCASE: Battery + Motor ── */}
      <section className="overflow-x-clip bg-muted/60 py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <LazyRender minHeight="1200px">
            <Suspense fallback={<SectionSkeleton />}>
              <TechShowcase />
            </Suspense>
          </LazyRender>
        </div>
      </section>

      {/* ── FIELD PHOTO BANNER ── */}
      <ScrollExpand
        className="h-[520px] bg-background md:h-[clamp(560px,92svh,900px)]"
        media={
          <div className="relative h-full w-full">
            <FilmVideo name="real/sugarcane" poster="real/sugarcane" alt={t.home.real.clips.sugarcane} />
          </div>
        }
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/30 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 flex items-end pointer-events-none">
          <div className="container mx-auto px-4 md:px-8 pb-8 md:pb-12 lg:pb-14 pointer-events-auto">
            <motion.div
              className="max-w-xl text-left"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-white/85 font-medium text-sm mb-3">
                {t.home.fieldBannerTag}
              </p>
              <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-white mb-3 md:mb-4 leading-tight">
                <MaskText text={t.home.fieldBannerTitle} />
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
      </ScrollExpand>

      {/* ── VIDEOS ── */}
      <LazyRender minHeight="600px" placeholder={<SectionSkeleton />}>
        <Suspense fallback={<SectionSkeleton />}>
          <VideoShowcase />
        </Suspense>
      </LazyRender>

      {/* ── SOFTWARE WE DELIVER ── */}
      <section className="bg-background pt-6 pb-14 md:pt-8 md:pb-20">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={t.home.softwareTag} title={t.home.softwareHeading} desc={t.home.softwareDesc} />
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

      {/* ── WHY AUTONXT? ── */}
      <section className="bg-muted/60 py-14 md:py-24" id="why-autonxt">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            tag={t.home.whyAutoNXT.tag}
            title={t.home.whyAutoNXT.title}
            desc={t.home.whyAutoNXT.desc}
          />
          <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
            {t.home.whyAutoNXT.bullets.map((bullet, idx) => {
              const Icon = WHY_ICONS[idx] ?? Zap;
              return (
                <motion.li
                  key={idx}
                  className="relative flex gap-4 border-t border-foreground/15 py-6 lg:flex-col lg:gap-0 lg:py-8"
                  initial={cinematic ? { opacity: 0, y: 40 } : false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 0.7, ease: EASE, delay: idx * 0.12 }}
                >
                  <motion.span
                    className="absolute -top-px left-0 h-px w-full origin-left bg-primary"
                    initial={cinematic ? { scaleX: 0 } : false}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.3 + idx * 0.25 }}
                  />
                  <Icon className="h-7 w-7 shrink-0 text-primary lg:mb-10" strokeWidth={1.5} />
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug text-foreground">{bullet.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{bullet.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <LazyRender minHeight="1200px">
        <Suspense fallback={<SectionSkeleton />}>
          <FaqSection />
        </Suspense>
      </LazyRender>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden bg-background">
        <div className="container mx-auto grid items-center gap-4 px-4 pt-14 md:px-8 lg:grid-cols-2 lg:gap-12 lg:py-16">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl"><MaskText text={t.home.ctaTitle} /></h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{t.home.ctaDesc}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="min-h-12 text-base" data-testid="btn-cta-book">
                <Link href="/book/">{t.home.bookNow}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="min-h-12 text-base" data-testid="btn-cta-story">
                <Link href="/about/">{t.home.ourStory}</Link>
              </Button>
            </div>
          </div>
          <DriveIn className="bg-[radial-gradient(closest-side,hsl(214_70%_90%),transparent)]">
            <img
              src={tractorLarge}
              alt=""
              width={1200}
              height={820}
              loading="lazy"
              className="mx-auto h-auto w-full max-w-[620px]"
            />
          </DriveIn>
        </div>
      </section>
    </div>
  );
}
