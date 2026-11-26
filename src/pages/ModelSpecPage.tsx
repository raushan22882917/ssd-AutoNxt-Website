import { useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Download, GitCompareArrows, History, Zap, Gauge, BatteryCharging,
  Activity, Weight, Settings, ChevronRight, BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/schema";
import {
  LEGACY_DETAIL_SLUGS, MODEL_UPDATES, SPEC_CHAPTERS, SPEC_FOOTNOTES, brochurePath, brochurePdf,
  STATUS_STYLE, TRACTOR_MODELS, getModel,
} from "@/data/tractorModels";
import NotFound from "@/pages/not-found";

const cell = (slug: string, chapterId: string, label: string) => {
  const model = getModel(slug);
  const row = SPEC_CHAPTERS.find((c) => c.id === chapterId)?.rows.find((x) => x.label === label);
  return model && row ? row.values[model.col] : "";
};

export default function ModelSpecPage({ params }: { params: { slug: string } }) {
  const model = getModel(params?.slug ?? "");
  const [chapterIdx, setChapterIdx] = useState(0);

  const highlights = useMemo(() => {
    if (!model) return [];
    const s = model.slug;
    return [
      { icon: Zap, label: "Motor power", value: cell(s, "motor", "Motor power"), desc: `Peak ${cell(s, "motor", "Peak power")}` },
      { icon: Gauge, label: "Max torque", value: cell(s, "motor", "Max motor torque"), desc: "PMSM, water cooled" },
      { icon: BatteryCharging, label: "Battery", value: cell(s, "battery", "Battery voltage / capacity").replace(" (approx.)", ""), desc: cell(s, "battery", "Battery cooling") },
      { icon: Activity, label: "Range", value: cell(s, "battery", "Single-charge range (continuous)"), desc: `Charge ${cell(s, "battery", "Charging time (fast / slow)")}` },
      { icon: Weight, label: "Hydraulic lift", value: cell(s, "hydraulics", "Hydraulic lift capacity"), desc: cell(s, "hydraulics", "Hydraulic distribution valve block") },
      { icon: Settings, label: "PTO", value: cell(s, "pto", "PTO power (HP)"), desc: cell(s, "pto", "PTO speed") },
    ];
  }, [model]);

  if (!model) return <NotFound />;

  const chapter = SPEC_CHAPTERS[chapterIdx];
  const status = STATUS_STYLE[model.status];
  const path = `/product/${LEGACY_DETAIL_SLUGS.includes(model.slug) ? "specs/" : ""}${model.slug}`;
  const title = `${model.fullName} Electric Tractor — ${model.hp} HP Specifications`;
  const description = `${model.fullName}: ${model.tagline} Full specification sheet — motor, battery, PTO, hydraulics, dimensions and telematics.`;
  const detailPage = LEGACY_DETAIL_SLUGS.includes(model.slug);
  const updates = MODEL_UPDATES[model.slug];

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO
        title={title}
        description={description}
        url={path}
        image={model.image}
        alternates={false}
        schema={[
          getWebPageSchema(path, title, description, "WebPage", undefined, "en", model.image),
          getBreadcrumbSchema(path, [
            { name: "Home", path: "/" },
            { name: "Products", path: "/product" },
            { name: "Spec Browser", path: "/product/specs" },
            { name: model.name, path },
          ]),
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden pt-28 pb-10">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 80% 40%, ${model.glowColor}, transparent 60%)` }}
        />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <Breadcrumb
            className="mb-6 pt-2"
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/product" },
              { label: "Spec Browser", href: "/product/specs" },
              { label: model.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={`text-xs font-bold text-white px-3 py-1.5 rounded-full bg-gradient-to-r ${model.badgeGrad}`}>
                  {model.badge}
                </span>
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full border ${status.cls}`}>
                  {model.statusLabel}
                </span>
                <span className="text-xs font-bold px-3 py-1.5 rounded-full border border-border bg-muted text-foreground/75">
                  {model.drive}
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-extrabold text-foreground leading-tight">
                {model.fullName}
              </h1>
              <p className="text-muted-foreground text-base md:text-lg mt-4 max-w-xl leading-relaxed">{model.tagline}</p>

              <div className="flex flex-wrap gap-3 mt-7">
                <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-semibold">
                  <Link href={brochurePath(model.slug)}>
                    View brochure <BookOpen className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="font-semibold">
                  <a href={brochurePdf(model.slug)} download>
                    Brochure PDF <Download className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="ghost" className="font-semibold">
                  <Link href="/book">Book a demo</Link>
                </Button>
                {detailPage && (
                  <Button asChild size="lg" variant="ghost" className="font-semibold">
                    <Link href={`/product/${model.slug}`}>
                      Product page <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex justify-center"
            >
              <img
                src={model.image}
                alt={`${model.fullName} electric tractor`}
                width={800}
                height={566}
                className="w-full max-w-md object-contain drop-shadow-2xl"
              />
            </motion.div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-10">
            {highlights.map((h) => (
              <div key={h.label} className="bg-card border border-border rounded-xl p-3.5">
                <h.icon className={`w-4 h-4 ${model.accentColor} mb-2`} />
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{h.label}</p>
                <p className="text-foreground font-bold text-sm mt-0.5 leading-snug">{h.value || "—"}</p>
                <p className="text-muted-foreground text-[11px] mt-0.5 leading-snug">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODEL SWITCHER */}
      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 md:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-semibold text-muted-foreground shrink-0 mr-1">Browse models</span>
          {TRACTOR_MODELS.map((m) => (
            <Link
              key={m.slug}
              href={LEGACY_DETAIL_SLUGS.includes(m.slug) ? `/product/specs/${m.slug}` : `/product/${m.slug}`}
              aria-current={m.slug === model.slug ? "page" : undefined}
              className={`shrink-0 text-xs font-bold px-3.5 py-1.5 rounded-full border transition-colors ${
                m.slug === model.slug
                  ? "bg-primary text-white border-primary"
                  : "bg-card border-border text-foreground/80 hover:border-primary/50 hover:text-primary"
              }`}
            >
              {m.name}
            </Link>
          ))}
        </div>
      </section>

      {/* CHAPTER BROWSER */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
            Specification chapters
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
            {/* Chapter nav */}
            <nav aria-label="Specification chapters" className="lg:sticky lg:top-24 self-start">
              <ol className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
                {SPEC_CHAPTERS.map((c, i) => (
                  <li key={c.id} className="shrink-0">
                    <button
                      onClick={() => setChapterIdx(i)}
                      aria-current={i === chapterIdx ? "true" : undefined}
                      className={`w-full text-left flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-colors whitespace-nowrap lg:whitespace-normal ${
                        i === chapterIdx
                          ? "bg-primary/10 border-primary/40 text-primary"
                          : "bg-card border-border text-foreground/80 hover:border-primary/30"
                      }`}
                    >
                      <span className="text-[11px] font-bold opacity-60 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      {c.title}
                      <ChevronRight className="w-3.5 h-3.5 ml-auto hidden lg:block opacity-50" />
                    </button>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Chapter content */}
            <div className="min-w-0">
              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-border">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                    Chapter {chapterIdx + 1} of {SPEC_CHAPTERS.length}
                  </p>
                  <h3 className="font-display text-xl font-bold text-foreground">{chapter.title}</h3>
                  <p className="text-muted-foreground text-sm mt-0.5">{chapter.blurb}</p>
                </div>
                <dl className="divide-y divide-border">
                  {chapter.rows.map((row) => {
                    const value = row.values[model.col];
                    return (
                      <div key={row.label} className="grid grid-cols-1 sm:grid-cols-[minmax(160px,35%)_1fr] gap-1 sm:gap-4 px-5 py-3 text-sm">
                        <dt className="text-muted-foreground font-medium">{row.label}</dt>
                        <dd className="text-foreground font-semibold">
                          {value || <span className="text-muted-foreground font-normal">Not yet specified</span>}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>

              <div className="flex justify-between mt-4">
                <Button variant="outline" size="sm" disabled={chapterIdx === 0} onClick={() => setChapterIdx((i) => i - 1)}>
                  <ArrowLeft className="mr-1.5 w-4 h-4" /> Previous
                </Button>
                <Button variant="outline" size="sm" disabled={chapterIdx === SPEC_CHAPTERS.length - 1} onClick={() => setChapterIdx((i) => i + 1)}>
                  Next <ArrowRight className="ml-1.5 w-4 h-4" />
                </Button>
              </div>

              <ul className="mt-6 space-y-1 text-xs text-muted-foreground">
                {SPEC_FOOTNOTES.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* UPDATES + COMPARE */}
      <section className="pb-20">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
              <History className="w-5 h-5 text-primary" /> Updates
            </h3>
            <ul className="mt-4 space-y-3">
              {updates.map((u) => (
                <li key={u.text} className="flex gap-3 text-sm">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">{u.date}</p>
                    <p className="text-foreground">{u.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 flex flex-col">
            <h3 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
              <GitCompareArrows className="w-5 h-5 text-primary" /> Compare all 8 models
            </h3>
            <p className="text-muted-foreground text-sm mt-2 flex-1">
              See motor, battery, hydraulics and telematics for every AutoNxt tractor side by side.
            </p>
            <Button asChild className="mt-4 self-start bg-primary text-white hover:bg-primary/90 font-semibold">
              <Link href="/product/specs">
                Open spec browser <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
