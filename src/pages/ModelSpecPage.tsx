import { useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/schema";
import {
  LEGACY_DETAIL_SLUGS, MODEL_UPDATES, SPEC_CHAPTERS, SPEC_FOOTNOTES, brochurePath, brochurePdf,
 TRACTOR_MODELS, getModel,
} from "@/data/tractorModels";
import { useLang } from "@/contexts/LanguageContext";
import { specText } from "@/i18n/specText";
import SectionHeading from "@/components/home/SectionHeading";
import { EASE, cinematic } from "@/components/home/Cinematic";
import { ClosingScene, ProductHero, ScrollStory, SpecTour } from "@/components/product/ProductParts";
import NotFound from "@/pages/not-found";

const cell = (slug: string, chapterId: string, label: string) => {
  const model = getModel(slug);
  const row = SPEC_CHAPTERS.find((c) => c.id === chapterId)?.rows.find((x) => x.label === label);
  return model && row ? row.values[model.col] : "";
};

export default function ModelSpecPage({ params }: { params: { slug: string } }) {
  const model = getModel(params?.slug ?? "");
  const [chapterIdx, setChapterIdx] = useState(0);
  const { lang } = useLang();
  const tr = (text: string, vars?: Record<string, string>) => specText(text, lang, vars);

  const highlights = useMemo(() => {
    if (!model) return [];
    const s = model.slug;
    const say = (text: string, value?: string) => specText(text, lang, value ? { value: specText(value, lang) } : undefined);
    return [
      { label: "Motor power", value: say(cell(s, "motor", "Motor power")), desc: say("Peak {value}", cell(s, "motor", "Peak power")) },
      { label: "Max torque", value: say(cell(s, "motor", "Max motor torque")), desc: say("PMSM, water cooled") },
      { label: "Battery", value: say(cell(s, "battery", "Battery voltage / capacity").replace(" (approx.)", "")), desc: say(cell(s, "battery", "Battery cooling")) },
      { label: "Range", value: say(cell(s, "battery", "Single-charge range (continuous)")), desc: say("Charge {value}", cell(s, "battery", "Charging time (fast / slow)")) },
      { label: "Hydraulic lift", value: say(cell(s, "hydraulics", "Hydraulic lift capacity")), desc: say(cell(s, "hydraulics", "Hydraulic distribution valve block")) },
      { label: "PTO", value: say(cell(s, "pto", "PTO power (HP)")), desc: say(cell(s, "pto", "PTO speed")) },
    ];
  }, [model, lang]);

  if (!model) return <NotFound />;

  const spec = (chapterId: string, label: string) => tr(cell(model.slug, chapterId, label).replace(" (approx.)", ""));
  const figure = (label: string) => highlights.find((h) => h.label === label)?.value ?? "";
  // Each point sits beside real footage of AutoNxt tractors at work
  const story = [
    {
      title: tr("{value} battery", { value: figure("Battery") }),
      desc: tr("{cooling}. Range {range}, charging {time} (fast / slow).", { cooling: spec("battery", "Battery cooling"), range: figure("Range"), time: spec("battery", "Charging time (fast / slow)") }),
    },
    {
      title: tr("{value} hydraulic lift", { value: figure("Hydraulic lift") }),
      desc: tr("{valve}. PTO {pto} at {speed}.", { valve: spec("hydraulics", "Hydraulic distribution valve block"), pto: figure("PTO"), speed: spec("pto", "PTO speed") }),
    },
    { title: tr("{value} of torque", { value: figure("Max torque") }), desc: tr("{drive}, water-cooled PMSM motor.", { drive: model.drive }) },
    { title: tr("{value} motor", { value: figure("Motor power") }), desc: tr("Peak power {value}.", { value: spec("motor", "Peak power") }) },
  ];

  // In the order the tour visits them: whole tractor, battery, motor, front wheel, rear wheel, load, driving off
  const group = (...rows: [string, string, string][]) => ({ specs: rows.map(([label, chapterId, row]) => ({ label: tr(label), value: spec(chapterId, row) })) });
  const stops = [
    group(["Motor power", "motor", "Motor power"], ["Wheel drive", "overview", "Wheel drive"], ["Gross vehicle weight", "transmission", "GVW (gross vehicle weight)"]),
    group(["Battery", "battery", "Battery voltage / capacity"], ["Type", "battery", "Battery type"], ["Charging (fast / slow)", "battery", "Charging time (fast / slow)"]),
    group(["Max torque", "motor", "Max motor torque"], ["Peak power", "motor", "Peak power"], ["Cooling", "motor", "Cooling type"]),
    group(["Front tyre", "wheels", "Tyre size — front"], ["Wheel base", "wheels", "Wheel base"], ["Turning radius", "wheels", "Turning radius"]),
    group(["Rear tyre", "wheels", "Tyre size — rear"], ["Transmission", "transmission", "Transmission"], ["Brakes", "transmission", "Brakes"]),
    group(["Haulage", "transmission", "Load pulling / haulage capacity"], ["Hydraulic lift", "hydraulics", "Hydraulic lift capacity"], ["PTO power", "pto", "PTO power (HP)"]),
    group(["Range", "battery", "Single-charge range (continuous)"], ["Speed", "transmission", "Speed"], ["GPS", "control", "GPS enabled"]),
  ];

  const chapter = SPEC_CHAPTERS[chapterIdx];
  const path = `/product/${LEGACY_DETAIL_SLUGS.includes(model.slug) ? "specs/" : ""}${model.slug}`;
  const title = tr("{name} Electric Tractor — {hp} HP Specifications", { name: model.fullName, hp: String(model.hp) });
  const description = tr("{name}: {tagline} Full specification sheet — motor, battery, PTO, hydraulics, dimensions and telematics.", { name: model.fullName, tagline: tr(model.tagline) });
  const detailPage = LEGACY_DETAIL_SLUGS.includes(model.slug);
  const updates = MODEL_UPDATES[model.slug];

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO
        title={title}
        description={description}
        url={path}
        image={model.image}
        schema={[
          getWebPageSchema(path, title, description, "WebPage", undefined, lang, model.image),
          getBreadcrumbSchema(path, [
            { name: tr("Home"), path: "/" },
            { name: tr("Products"), path: "/product" },
            { name: tr("Spec Browser"), path: "/product/specs" },
            { name: model.name, path },
          ]),
        ]}
      />

      <ProductHero
        crumbs={[
          { label: tr("Home"), href: "/" },
          { label: tr("Products"), href: "/product" },
          { label: tr("Spec Browser"), href: "/product/specs" },
          { label: model.name },
        ]}
        brand="AutoNxt"
        name={model.name}
        facts={[model.badge, model.drive, model.statusLabel].filter((x, i, all) => x && !all.slice(0, i).some((y) => y.includes(x))).map((x) => tr(x))}
        tagline={tr(model.tagline)}
        film={model.slug}
        figures={highlights.map((h) => ({ ...h, label: tr(h.label) }))}
        actions={
          <>
            <Button asChild size="lg" className="h-12 px-6 font-semibold">
              <Link href={`/book?model=${model.slug}`}>{tr("Book a demo")} <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 bg-white px-6 font-semibold">
              <Link href={brochurePath(model.slug)}>{tr("View brochure")} <BookOpen className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="h-12 px-4 font-semibold">
              <a href={brochurePdf(model.slug, lang)} download>PDF <Download className="ml-1 h-4 w-4" /></a>
            </Button>
            {detailPage && (
              <Button asChild size="lg" variant="ghost" className="h-12 px-4 font-semibold">
                <Link href={`/product/${model.slug}`}>{tr("Product page")} <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            )}
          </>
        }
      />

      <ScrollStory clips={["container", "grabber", "bales", "compost"]} title={tr("Inside the {name}", { name: model.name })} items={story} />

      <SpecTour slug={model.slug} name={model.name} stops={stops} />

      {/* MODEL SWITCHER */}
      <section className="border-y border-border bg-white">
        <div className="container mx-auto px-4 md:px-8 py-4 flex items-center gap-2 overflow-x-auto">
          <span className="text-sm font-semibold text-muted-foreground shrink-0 mr-1">{tr("Browse models")}</span>
          {TRACTOR_MODELS.map((m) => (
            <Link
              key={m.slug}
              href={LEGACY_DETAIL_SLUGS.includes(m.slug) ? `/product/specs/${m.slug}` : `/product/${m.slug}`}
              aria-current={m.slug === model.slug ? "page" : undefined}
              className={`shrink-0 flex min-h-11 items-center px-4 text-sm font-semibold rounded-full border transition-colors ${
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
      <section className="py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={model.fullName} title={tr("Full specification")} />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label={tr("Specification chapters")} className="self-start lg:sticky lg:top-24">
              <ol className="flex gap-2 overflow-x-auto pb-1 lg:flex-col">
                {SPEC_CHAPTERS.map((c, i) => (
                  <li key={c.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setChapterIdx(i)}
                      aria-current={i === chapterIdx ? "true" : undefined}
                      className={`min-h-11 w-full whitespace-nowrap rounded-xl px-4 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary lg:whitespace-normal ${
                        i === chapterIdx ? "bg-primary text-white" : "bg-white text-foreground/80 hover:text-primary lg:bg-transparent"
                      }`}
                    >
                      {tr(c.title)}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="min-w-0">
              <h3 className="font-display text-2xl font-semibold text-foreground md:text-3xl">{tr(chapter.title)}</h3>
              <p className="mt-2 text-base text-muted-foreground">{tr(chapter.blurb)}</p>
              <motion.dl
                key={chapter.id}
                initial={cinematic ? { opacity: 0, y: 12 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="mt-6 border-t border-foreground/15"
              >
                {chapter.rows.map((row) => (
                  <div key={row.label} className="grid grid-cols-1 gap-1 border-b border-border py-4 sm:grid-cols-[minmax(180px,2fr)_3fr] sm:gap-6">
                    <dt className="text-base text-muted-foreground">{tr(row.label)}</dt>
                    <dd className="text-base font-semibold text-foreground">
                      {tr(row.values[model.col]) || <span className="font-normal text-muted-foreground">{tr("Not yet specified")}</span>}
                    </dd>
                  </div>
                ))}
              </motion.dl>

              <div className="mt-6 flex justify-between">
                <Button variant="outline" className="min-h-11 bg-white" disabled={chapterIdx === 0} onClick={() => setChapterIdx((i) => i - 1)}>
                  <ArrowLeft className="mr-1 h-4 w-4" /> {tr("Previous")}
                </Button>
                <Button variant="outline" className="min-h-11 bg-white" disabled={chapterIdx === SPEC_CHAPTERS.length - 1} onClick={() => setChapterIdx((i) => i + 1)}>
                  {tr("Next")} <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>

              <ul className="mt-8 space-y-1 text-sm text-muted-foreground">
                {SPEC_FOOTNOTES.map((f) => <li key={f}>{tr(f)}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* UPDATES + COMPARE */}
      <section className="border-t border-border bg-white py-14 md:py-20">
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:grid-cols-2 md:px-8 lg:gap-20">
          <div>
            <h2 className="font-display text-2xl font-semibold text-foreground md:text-3xl">{tr("Updates")}</h2>
            <ul className="mt-6 border-t border-foreground/15">
              {updates.map((u) => (
                <li key={u.text} className="border-b border-border py-4">
                  <p className="text-sm text-muted-foreground">{tr(u.date)}</p>
                  <p className="mt-1 text-base text-foreground">{tr(u.text)}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-foreground md:text-3xl">{tr("Compare all 8 models")}</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              {tr("See motor, battery, hydraulics and telematics for every AutoNxt tractor side by side.")}
            </p>
            <Button asChild size="lg" variant="outline" className="mt-6 h-12 bg-white px-6 font-semibold">
              <Link href="/product/specs">{tr("Open spec browser")} <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <ClosingScene
        film={model.slug}
        title={tr("See the {name} for yourself", { name: model.name })}
        action={
          <Button asChild size="lg" className="h-12 px-8 font-semibold">
            <Link href={`/book?model=${model.slug}`}>{tr("Book a demo")} <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        }
      />
    </div>
  );
}
