import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useLang } from "@/contexts/LanguageContext";
import { Leaf, Wind, TreePine, ArrowRight, ArrowLeft, Award, Handshake, Target } from "lucide-react";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema
} from "@/lib/schema";
import { BlurDivider } from "@/components/ui/blur-divider";

export default function Contribution() {
  const { t, lang } = useLang();

  const impactIcons = [Leaf, Wind, TreePine];
  const impacts = t.contributionPage.impacts.map((imp, i) => ({
    ...imp,
    icon: impactIcons[i] || Leaf,
  }));

  const initiativeIcons = [Target, Handshake, Award];
  const initiatives = t.contributionPage.initiatives.map((init, i) => ({
    ...init,
    icon: initiativeIcons[i] || Target,
  }));

  const texts = t.contributionPage.texts;

  const statIcons = [Leaf, TreePine, Target];
  const stats = t.contributionPage.stats.map((s, i) => ({
    ...s,
    icon: statIcons[i] || Leaf,
  }));


  const contribMetaTitle = (t.contributionPage as any).metaTitle || "Environmental & ESG Contribution | AutoNxt Electric Tractors";
  const contribMetaDesc = (t.contributionPage as any).metaDescription || "Discover the ESG impact, carbon footprint reduction, and environmental contributions of AutoNxt electric tractors.";

  const contributionSchemas = [
    getOrgSchema(),
    getWebPageSchema("/contribution", contribMetaTitle, contribMetaDesc, "WebPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema("/contribution", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.contribution || "Contribution", path: "/contribution" }
    ])
  ];

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO 
        title={contribMetaTitle} 
        description={contribMetaDesc} 
        url="/contribution"
        schema={contributionSchemas}
      />

      {/* ── HERO ── */}
      <section className="bg-background relative overflow-hidden pt-10 pb-0 md:pt-14 lg:pt-[18px] lg:h-[93.75vh] flex items-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,hsl(134,72%,30%,0.10),transparent_50%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_40%,hsl(214,65%,32%,0.09),transparent_50%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: "linear-gradient(hsl(0,0%,0%) 1px,transparent 1px),linear-gradient(90deg,hsl(0,0%,0%) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[0.5cm] lg:gap-9 items-end lg:items-start">
            <div className="pt-8 lg:pt-0 pb-0 lg:pb-0">
              <motion.div
                className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/25 rounded-full px-4 py-1.5 mb-6"
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">{texts.contribBadge}</span>
              </motion.div>
              <motion.h1
                className="font-display text-[1.55rem] sm:text-[2.1rem] md:text-[2.5rem] lg:text-[2.9rem] xl:text-[3.2rem] font-bold text-foreground mb-6 leading-[1.08] tracking-tight"
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
              >
                {texts.heroTitlePre}<span className="text-primary">{texts.heroTitleHighlight}</span>{texts.heroTitlePost}
              </motion.h1>
              <motion.p
                className="text-muted-foreground text-[12px] sm:text-sm md:text-base font-bold max-w-lg leading-relaxed mb-0"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.18 }}
              >
                {texts.heroDesc}
              </motion.p>
              {/* Fact cards — horizontal row below description (visible only on desktop) */}
              <motion.div 
                className="hidden lg:flex flex-row gap-2 mt-8 w-full"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24 }}
              >
                {stats.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 flex-1 py-1">
                    <f.icon className="w-4 h-4 text-neutral-500 flex-shrink-0" strokeWidth={2} />
                    <div className="min-w-0">
                      <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider leading-none truncate">{f.label}</p>
                      <p className="text-sm sm:text-base font-bold text-black mt-1 leading-tight truncate">{f.value}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
            <motion.div
              className="relative pb-0 w-full z-10"
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
            >
              {/* Collage grid with merge gradients */}
              <div className="relative w-full aspect-[1675/939] lg:aspect-auto lg:h-[420px]">
                <div className="grid grid-cols-3 gap-2 h-full lg:h-[420px] w-full">
                  <div className="col-span-2 row-span-2 rounded-xl lg:rounded-tl-2xl overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&h=500&fit=crop&q=80&auto=format" alt="Green fields" className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-tr-xl lg:rounded-tr-2xl overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&h=250&fit=crop&q=80&auto=format" alt="Forest" className="w-full h-full object-cover" />
                  </div>
                  <div className="overflow-hidden relative rounded-br-xl lg:rounded-none">
                    <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=400&h=250&fit=crop&q=80&auto=format" alt="Nature" className="w-full h-full object-cover" />
                  </div>
                </div>
                {/* Top gradient — blends image top edge into background */}
                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-background to-transparent pointer-events-none z-10" />
              </div>
              {/* Fact cards — horizontal row below image (hidden on desktop) */}
              <div className="flex lg:hidden flex-row gap-2 mt-3 w-full">
                {stats.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 flex-1 py-1">
                    <f.icon className="w-4 h-4 text-neutral-500 flex-shrink-0" strokeWidth={2} />
                    <div className="min-w-0">
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider leading-none truncate">{f.label}</p>
                      <p className="text-xs sm:text-sm font-bold text-foreground mt-1 leading-tight truncate">{f.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <BlurDivider />

      <div className="pb-10 md:pb-20">
        <div className="container mx-auto px-4 md:px-6 pt-5 md:pt-8">

          {/* Impact Numbers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-24">
            {impacts.map((impact, i) => {
              const ImpactIcon = impact.icon;
              return (
                <motion.div
                  key={i}
                  className="bg-card border border-border rounded-2xl p-4 md:p-6 text-center hover:border-primary/40 transition-colors"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <ImpactIcon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  </div>
                  <p className="font-display text-3xl md:text-4xl font-bold text-foreground mb-1.5">{impact.value}</p>
                  <p className="font-semibold text-foreground mb-2 text-sm">{impact.label}</p>
                  <p className="text-muted-foreground text-xs leading-relaxed">{impact.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Key Initiatives */}
          <div className="mb-10 md:mb-24">
            <motion.h2
              className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-8 md:mb-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {texts.keyInitiatives}
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
              {initiatives.map((item, i) => {
                const InitIcon = item.icon;
                return (
                  <motion.div
                    key={i}
                    className="bg-card border border-border rounded-2xl p-4 md:p-6 hover:border-primary/40 transition-colors group"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-start justify-between mb-4 md:mb-6">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <InitIcon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                      </div>
                      <span className="text-xs font-bold bg-primary/10 text-primary px-2.5 py-1 rounded-full border border-primary/20">{item.badge}</span>
                    </div>
                    <h3 className="font-display text-lg md:text-xl font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      <BlurDivider />

      {/* ── CTA ── */}
      <section className="pt-6 pb-12 md:pt-10 md:pb-20 bg-neutral-100 border-t border-neutral-200 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10 max-w-2xl">
          <motion.div
            className="max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl md:text-3xl lg:text-5xl font-bold text-neutral-900 mb-3">{texts.joinMovement}</h2>
            <p className="text-neutral-500 text-sm md:text-lg max-w-xl mx-auto mb-6 md:mb-8">
              {texts.joinDesc}
            </p>
            <Button asChild size="lg" className="bg-[#8B1A1A] hover:bg-[#7a1616] text-white font-semibold h-11 md:h-12 px-7 md:px-8 shadow-md">
              <Link href="/book">
                {texts.partnerBtn} <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
