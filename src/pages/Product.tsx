import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { specText } from "@/i18n/specText";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema
} from "@/lib/schema";
import { OptimizedImg } from "@/components/ui/optimized-img";
import { EASE, MaskText, cinematic } from "@/components/home/Cinematic";
import FilmVideo from "@/components/home/FilmVideo";
import SectionHeading from "@/components/home/SectionHeading";
import { productFilm } from "@/components/product/ProductParts";
import RealFootage from "@/components/product/RealFootage";
import { TRACTOR_MODELS, SPEC_CHAPTERS, brochurePath } from "@/data/tractorModels";

const batteryImg = "/images/products/battery.webp";
const motorImg = "/images/products/motor.webp";

type Category = "all" | "tractors" | "attachments";

/** Specification sheet value, without the "(approx.)" remarks. */
const sheet = (col: number, chapterId: string, label: string) =>
  (SPEC_CHAPTERS.find((c) => c.id === chapterId)?.rows.find((r) => r.label === label)?.values[col] ?? "").replace(" (approx.)", "");

export default function Product() {
  const { t, lang } = useLang();
  const p = t.productPage;
  const [filter, setFilter] = useState<Category>("all");

  // Models with a detail page of their own come first, each with its film running.
  const featured = (["x45h2", "h55c2", "x45c2"] as const).map((slug) => {
    const m = p.tractorsList[slug];
    return {
      slug, name: slug.toUpperCase(), type: m.type, desc: m.desc,
      specs: [
        { label: p.specs.power, value: m.specs.power },
        { label: p.specs.battery, value: m.specs.battery },
        { label: p.specs.range, value: m.specs.range },
        { label: p.specs.charging, value: m.specs.charging },
      ],
    };
  });
  const others = TRACTOR_MODELS.filter((m) => !featured.some((f) => f.slug === m.slug));
  const implementTypes = (["bucket", "catcher", "loader"] as const).map((slug) => ({ slug, ...p.implementsList[slug] }));

  const techSpecs = [
    { img: batteryImg, title: t.productPage.techSpecsList.battery.title, desc: t.productPage.techSpecsList.battery.desc, stat: t.productPage.techSpecsList.battery.stat, statLabel: t.productPage.techSpecsList.battery.statLabel, w: 800, h: 695 },
    { img: motorImg, title: t.productPage.techSpecsList.motor.title, desc: t.productPage.techSpecsList.motor.desc, stat: t.productPage.techSpecsList.motor.stat, statLabel: t.productPage.techSpecsList.motor.statLabel, w: 500, h: 386 },
  ];

  const FILTER_TABS: { id: Category; label: string }[] = [
    { id: "all", label: p.filterTabs.all },
    { id: "tractors", label: p.filterTabs.tractors },
    { id: "attachments", label: p.filterTabs.attachments },
  ];

  const links = [
    { href: "/electric-tractors", title: lang === "hi" ? "इलेक्ट्रिक ट्रैक्टर" : lang === "mr" ? "इलेक्ट्रिक ट्रॅक्टर" : lang === "te" ? "ఎలక్ట్రిక్ ట్రాక్టర్లు" : "Electric Tractors", desc: lang === "hi" ? "प्रमाणीकरण, रनटाइम और परिचालन लागत बचत सहित हमारे पूर्ण इलेक्ट्रिक ट्रैक्टरों का अन्वेषण करें।" : lang === "mr" ? "प्रमाणपत्रे, रनटाइम आणि ऑपरेटिंग खर्च बचतीसह आमचे संपूर्ण इलेक्ट्रिक ट्रॅक्टर तपासा." : lang === "te" ? "ధృవపత్రాలు, రన్‌టైమ్ మరియు ఆపరేటింగ్ ఖర్చు పొదుపులతో సహా మా పూర్తి ఎలక్ట్రిక్ ట్రాక్టర్లను అన్వేషించండి." : "Explore our dedicated electric tractors platform, featuring certifications, runtime metrics, and cost savings.", label: lang === "hi" ? "प्लेटफ़ॉर्म देखें" : lang === "mr" ? "प्लॅटफॉर्म पहा" : lang === "te" ? "ప్లాట్‌ఫారమ్‌ను చూడండి" : "Explore Platform" },
    { href: "/electric-tractors#technology", title: lang === "hi" ? "मुख्य तकनीक" : lang === "mr" ? "मुख्य तंत्रज्ञान" : lang === "te" ? "కోర్ టెక్నాలజీ" : "Core Technology", desc: lang === "hi" ? "लिक्विड-कूल्ड एलएफपी बैटरी और एनएक्सटी-ड्राइव इलेक्ट्रिक मोटर्स जैसी हमारी स्वदेशी तकनीक के बारे में जानें।" : lang === "mr" ? "लिक्विड-कूल्ड एलएफपी बॅटरी आणि एनएक्सटी-ड्राईव्ह इलेक्ट्रिक मोटर्स सारख्या आमच्या स्वदेशी तंत्रज्ञानाबद्दल जाणून घ्या." : lang === "te" ? "లిక్విడ్-కూల్డ్ LFP బ్యాటరీలు మరియు NXT-డ్రైవ్ ఎలక్ట్రిక్ మోటార్ల వంటి మా స్వదేశీ సాంకేతికత గురించి తెలుసుకోండి." : "Discover our high-voltage engineering: liquid-cooled LFP battery packs and NXT-Drive PMSM motors.", label: lang === "hi" ? "इंजीनियरिंग देखें" : lang === "mr" ? "इंजिनिअरिंग पहा" : lang === "te" ? "ఇంజనీరింగ్ చూడండి" : "Discover Technology" },
    { href: "/industry", title: lang === "hi" ? "औद्योगिक अनुप्रयोग" : lang === "mr" ? "औद्योगिक अनुप्रयोग" : lang === "te" ? "పారిశ్రామిక అప్లికేషన్లు" : "Industries Served", desc: lang === "hi" ? "देखें कि हमारे ट्रैक्टर कृषि, हवाई अड्डों, निर्माण और भारी उद्योगों में दक्षता कैसे बढ़ाते हैं।" : lang === "mr" ? "आमचे ट्रॅक्टर कृषी, विमानतळ, बांधकाम आणि अवजड उद्योगांमध्ये कार्यक्षमता कशी वाढवतात ते पहा." : lang === "te" ? "వ్యవసాయం, విమానాశ్రయాలు, నిర్మాణం మరియు భారీ పరిశ్రమలలో మా ట్రాక్టర్లు సామర్థ్యాన్ని ఎలా పెంచుతాయో చూడండి." : "See how AutoNxt tractors perform across agriculture, airport logistics, construction, and heavy machinery.", label: lang === "hi" ? "सभी उद्योग देखें" : lang === "mr" ? "सर्व उद्योग पहा" : lang === "te" ? "అన్ని పరిశ్రమలను చూడండి" : "View Industries" },
  ];
  const bookDemo = lang === "hi" ? "डेमो बुक करें" : lang === "mr" ? "डेमो बुक करा" : lang === "te" ? "డెమో బుక్ చేయండి" : "Book Demo";
  const brochure = lang === "hi" ? "ब्रोशर देखें" : lang === "mr" ? "माहितीपुस्तिका" : lang === "te" ? "బ్రోచర్" : "Brochure";
  const compare = lang === "hi" ? "सभी मॉडल की तुलना करें" : lang === "mr" ? "सर्व मॉडेलची तुलना करा" : lang === "te" ? "అన్ని మోడళ్లను పోల్చండి" : "Compare specifications";

  const prodMetaTitle = t.productPage.metaTitle || "AutoNxt Electric Tractors Lineup | High-Performance EV Tractors";
  const prodMetaDesc = t.productPage.metaDescription || t.productPage.desc;

  const productPageSchemas = [
    getOrgSchema(),
    getWebPageSchema("/product", prodMetaTitle, prodMetaDesc, "WebPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema("/product", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.product || "Products", path: "/product" }
    ])
  ];

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO
        title={prodMetaTitle}
        description={prodMetaDesc}
        url="/product"
        schema={productPageSchemas}
      />

      {/* ── HERO ── */}
      <section className="pt-24 md:pt-32">
        <div className="container mx-auto grid grid-cols-1 gap-6 px-4 md:px-8 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
          <h1 className="font-display text-5xl font-semibold leading-none tracking-tight text-foreground md:text-7xl lg:text-8xl">
            <MaskText key={p.title} text={`${p.title} ${p.titleHighlight}`.replace(/[.।]$/, "")} />
          </h1>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">{p.desc}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-7 font-semibold">
                <Link href="/book">{bookDemo}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 bg-white px-7 font-semibold">
                <Link href="/product/specs">{compare}</Link>
              </Button>
            </div>
          </div>
        </div>
        <figure className="mt-10 md:container md:mx-auto md:px-8">
          <div className="relative aspect-video overflow-hidden bg-muted md:rounded-3xl lg:aspect-[2/1]">
            <FilmVideo name="real/compost" poster="real/compost" eager alt={t.home.real.clips.compost} />
          </div>
          <figcaption className="px-4 pt-3 text-sm text-muted-foreground md:px-0">{t.home.real.clips.compost}</figcaption>
        </figure>
      </section>

      {/* ── RANGE ── */}
      <section className="py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={p.ourProducts} title={p.exploreAll} desc={p.exploreDesc} />
          <div className="mb-10 flex gap-2 overflow-x-auto pb-1" role="group" aria-label={p.ourProducts}>
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                  filter === tab.id ? "border-primary bg-primary text-white" : "border-border bg-white text-foreground hover:border-primary/50 hover:text-primary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filter !== "attachments" && (
            <>
              <ul className="space-y-14 md:space-y-20">
                {featured.map((m, i) => (
                  <motion.li
                    key={m.slug}
                    initial={cinematic ? { opacity: 0, y: 32 } : false}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12"
                  >
                    <Link href={`/product/${m.slug}`} aria-label={`AutoNxt ${m.name}`} className={`relative block aspect-video overflow-hidden rounded-2xl bg-muted focus-visible:outline-2 focus-visible:outline-primary md:rounded-3xl lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                      <FilmVideo name={productFilm(m.slug)} poster={productFilm(m.slug)} alt={t.home.film.inMotion.replace("{name}", m.name)} />
                    </Link>
                    <div className="lg:col-span-5">
                      <p className="text-sm font-semibold text-primary">{m.type}</p>
                      <h3 className="mt-2 font-display text-4xl font-semibold leading-none tracking-tight text-foreground md:text-5xl">{m.name}</h3>
                      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{m.desc}</p>
                      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-foreground/15 pt-5">
                        {m.specs.map((s) => (
                          <div key={s.label}>
                            <dt className="text-sm text-muted-foreground">{s.label}</dt>
                            <dd className="mt-1 text-base font-semibold leading-snug text-foreground">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <Button asChild size="lg" className="h-12 px-6 font-semibold">
                          <Link href={`/product/${m.slug}`}>{p.viewDetails} <ArrowRight className="ml-1 h-4 w-4" /></Link>
                        </Button>
                        <Link href={brochurePath(m.slug)} className="inline-flex min-h-11 items-center font-semibold text-foreground underline underline-offset-4 hover:text-primary">{brochure}</Link>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>

              <ul className="mt-16 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((m) => (
                  <li key={m.slug}>
                    <Link href={`/product/${m.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-primary">
                      <div className="overflow-hidden rounded-2xl bg-muted">
                        <img src={`/images/film/${productFilm(m.slug)}.webp`} alt="" width={1600} height={900} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                      </div>
                      <div className="mt-4 flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl font-semibold text-foreground group-hover:text-primary">{m.name}</h3>
                        <span className="text-sm text-muted-foreground">{specText(m.statusLabel, lang)}</span>
                      </div>
                      <p className="mt-1 text-base text-muted-foreground">
                        {m.hp} HP, {sheet(m.col, "battery", "Battery voltage / capacity")}, {sheet(m.col, "battery", "Single-charge range (continuous)")}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-xs text-muted-foreground">{t.home.film.notes.range}</p>
            </>
          )}

          {filter !== "tractors" && (
            <div className={filter === "all" ? "mt-16 border-t border-foreground/15 pt-12 md:mt-24" : ""}>
              <h2 className="mb-8 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{p.implementsTitle}</h2>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3">
                {implementTypes.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/product/attachment/${a.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-primary">
                      <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted">
                        <FilmVideo name={productFilm(a.slug)} poster={productFilm(a.slug)} alt={t.home.film.inMotion.replace("{name}", a.name)} />
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-semibold text-foreground group-hover:text-primary">{a.name}</h3>
                      <p className="mt-2 text-base leading-relaxed text-muted-foreground">{a.desc}</p>
                      <span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary">{p.viewDetails} <ArrowRight className="h-4 w-4" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <RealFootage clips={["bales", "container", "briquettes"]} />

      {/* ── TECH COMPONENTS ── */}
      <section className="border-t border-border py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={p.coreTech} title={p.builtDifferent.replace(/[.।]$/, "")} />
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {techSpecs.map((tech) => (
              <li key={tech.title} className="rounded-3xl bg-white p-6 md:p-8">
                <OptimizedImg src={tech.img} alt={tech.title} loading="lazy" decoding="async" className="mx-auto h-48 w-auto object-contain md:h-64" width={tech.w} height={tech.h} />
                <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">{tech.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{tech.desc}</p>
                <p className="mt-5 flex items-baseline gap-2 border-t border-foreground/15 pt-5">
                  <span className="font-display text-3xl font-semibold tabular-nums text-foreground">{tech.stat}</span>
                  <span className="text-sm text-muted-foreground">{tech.statLabel}</span>
                </p>
              </li>
            ))}
          </ul>
          <dl className="mt-12 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [p.features.zeroEmissions, p.features.zeroEmissionsDesc],
              [p.features.instantTorque, p.features.instantTorqueDesc],
              [p.features.fastCharging, p.features.fastChargingDesc],
              [p.features.warranty, p.features.warrantyDesc],
            ].map(([title, desc]) => (
              <div key={title} className="border-t border-foreground/15 pt-4">
                <dt className="text-lg font-semibold text-foreground">{title}</dt>
                <dd className="mt-1 text-base text-muted-foreground">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── DISCOVER ── */}
      <section className="border-t border-border bg-white py-14 md:py-20">
        <ul className="container mx-auto grid grid-cols-1 gap-10 px-4 md:grid-cols-3 md:px-8">
          {links.map((l) => (
            <li key={l.href}>
              <h2 className="font-display text-2xl font-semibold text-foreground">{l.title}</h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{l.desc}</p>
              <Link href={l.href} className="mt-3 inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">
                {l.label} <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
