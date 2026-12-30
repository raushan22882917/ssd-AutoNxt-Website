import { useEffect, useState } from "react";
import { Link } from "wouter";
import { BookOpen, Check, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/schema";
import { useLang } from "@/contexts/LanguageContext";
import { specText } from "@/i18n/specText";
import {
  LEGACY_DETAIL_SLUGS, SPEC_CHAPTERS, SPEC_FOOTNOTES, SPEC_SHEET_PDF, STATUS_STYLE, TRACTOR_MODELS, brochurePath,
  type ModelSlug, type TractorModel,
} from "@/data/tractorModels";

const modelHref = (slug: ModelSlug) => (LEGACY_DETAIL_SLUGS.includes(slug) ? `/product/specs/${slug}` : `/product/${slug}`);

const specOf = (m: TractorModel, chapter: string, label: string) =>
  SPEC_CHAPTERS.find((c) => c.id === chapter)?.rows.find((r) => r.label === label)?.values[m.col] ?? "";
const powerOf = (m: TractorModel) => parseFloat(specOf(m, "motor", "Motor power"));
const MAX_POWER = Math.max(...TRACTOR_MODELS.map(powerOf));

const COLUMNS = ["", "md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4"];
const PHONE_COLUMNS = ["", "grid-cols-1", "grid-cols-2"];

export default function SpecBrowser() {
  const { lang } = useLang();
  const tr = (text: string, vars?: Record<string, string>) => specText(text, lang, vars);
  /** Ticked tractors, the latest one last. */
  const [picked, setPicked] = useState<ModelSlug[]>(["x55s4", "x45c2", "x55c2"]);
  const [phone, setPhone] = useState(false);
  const [onlyDifferent, setOnlyDifferent] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const max = phone ? 2 : 4;
  const active = picked.slice(-max);
  const models = TRACTOR_MODELS.filter((m) => active.includes(m.slug));

  /** With all places taken, a new tractor replaces the one that was ticked first. */
  const toggle = (slug: ModelSlug) =>
    setPicked(active.includes(slug) ? active.filter((s) => s !== slug) : [...active, slug].slice(-max));

  const differs = (values: string[]) => new Set(models.map((m) => values[m.col])).size > 1;
  const filtering = onlyDifferent && models.length > 1;
  const chapters = SPEC_CHAPTERS
    .map((c) => ({ ...c, rows: filtering ? c.rows.filter((r) => differs(r.values)) : c.rows }))
    .filter((c) => c.rows.length > 0);
  const columns = `grid gap-x-4 md:gap-x-8 ${PHONE_COLUMNS[Math.min(models.length, 2)]} ${COLUMNS[models.length]}`;

  const title = tr("AutoNxt Electric Tractor Spec Browser — Compare 8 Models");
  const description = tr(
    "Browse and compare the full specification sheet for every AutoNxt electric tractor: X45H2, X45C2, X55C2, X55S2, X55S4, X27V4, X42C2 and X42V2.",
  );

  return (
    <div className="min-h-screen w-full bg-white">
      <SEO
        title={title}
        description={description}
        url="/product/specs"
        schema={[
          getWebPageSchema("/product/specs", title, description, "CollectionPage", undefined, lang),
          getBreadcrumbSchema("/product/specs", [
            { name: tr("Home"), path: "/" },
            { name: tr("Products"), path: "/product" },
            { name: tr("Spec Browser"), path: "/product/specs" },
          ]),
        ]}
      />

      {/* All tractors at a glance; ticking one adds it to the comparison */}
      <section className="pb-14 pt-24 md:pb-20">
        <div className="container mx-auto px-4 md:px-8">
          <Breadcrumb
            className="mb-8 pt-2"
            items={[{ label: tr("Home"), href: "/" }, { label: tr("Products"), href: "/product" }, { label: tr("Spec Browser") }]}
          />
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foreground md:text-6xl md:leading-[1.05]">{tr("Compare our electric tractors")}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {tr("Tick up to {n} tractors and see their full specifications side by side.", { n: String(max) })}
              </p>
            </div>
            <Button asChild size="lg" variant="outline" className="h-12 self-start bg-white px-6 font-semibold lg:self-auto">
              <a href={SPEC_SHEET_PDF} download="Autonxt-Tractor-Specs.pdf"><Download className="h-4 w-4" /> {tr("Download full spec sheet")}</a>
            </Button>
          </div>

          <div aria-hidden="true" className="mt-12 hidden grid-cols-[minmax(0,2.4fr)_minmax(0,1.5fr)_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1.1fr)] gap-x-8 px-4 pb-3 text-sm text-muted-foreground lg:grid">
            <span>{tr("Tractor")}</span><span>{tr("Status")}</span><span>{tr("Motor power")}</span><span>{tr("Range")}</span><span>{tr("Hydraulic lift")}</span>
          </div>
          <ul className="mt-10 border-t border-foreground/20 lg:mt-0">
            {TRACTOR_MODELS.map((m) => {
              const on = active.includes(m.slug);
              return (
                <li key={m.slug} className="border-b border-border">
                  <label className={`grid cursor-pointer grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 px-2 py-3 transition-colors focus-within:outline-2 focus-within:outline-primary sm:px-4 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1.5fr)_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-x-8 ${on ? "bg-muted/60" : "hover:bg-muted/40"}`}>
                    <span className="flex items-center gap-4">
                      <input type="checkbox" checked={on} onChange={() => toggle(m.slug)} className="peer sr-only" />
                      <span aria-hidden="true" className={`flex h-6 w-6 shrink-0 items-center justify-center rounded border-2 transition-colors ${on ? "border-primary bg-primary text-white" : "border-foreground/40 bg-white"}`}>
                        {on && <Check className="h-4 w-4" strokeWidth={3} />}
                      </span>
                      <img src={m.image} alt="" width={1200} height={820} loading="lazy" className="w-20 shrink-0 object-contain md:w-28" />
                      <span>
                        <span className="block font-display text-xl font-semibold leading-tight text-foreground md:text-2xl">{m.name}</span>
                        <span className="text-sm text-muted-foreground">{m.hp} HP, {m.drive}</span>
                      </span>
                    </span>
                    <span className="col-span-2 row-start-2 pl-10 text-sm text-muted-foreground lg:col-span-1 lg:row-start-auto lg:pl-0">{tr(STATUS_STYLE[m.status].label)}</span>
                    <span className="flex items-center justify-end gap-4 lg:justify-start">
                      <span aria-hidden="true" className="hidden h-2 flex-1 bg-border lg:block">
                        <span className={`block h-full transition-colors ${on ? "bg-primary" : "bg-foreground/45"}`} style={{ width: `${(powerOf(m) / MAX_POWER) * 100}%` }} />
                      </span>
                      <span className="font-display text-lg font-semibold tabular-nums text-foreground lg:w-14">{tr(specOf(m, "motor", "Motor power"))}</span>
                    </span>
                    <span className="hidden text-base tabular-nums text-foreground lg:block">{tr(specOf(m, "battery", "Single-charge range (continuous)"))}</span>
                    <span className="hidden text-base tabular-nums text-foreground lg:block">{tr(specOf(m, "hydraulics", "Hydraulic lift capacity"))}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Side by side */}
      <section id="compare" className="border-t border-border bg-background pb-16 md:pb-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col justify-between gap-4 pt-12 md:flex-row md:items-center md:pt-16">
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">{tr("Side by side")}</h2>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-base font-medium text-foreground">
              <input type="checkbox" checked={onlyDifferent} onChange={(e) => setOnlyDifferent(e.target.checked)} className="h-5 w-5 accent-primary" />
              {tr("Show only the differences")}
            </label>
          </div>

          {models.length === 0 ? (
            <p className="py-16 text-lg text-muted-foreground">{tr("Tick a tractor above to see its specifications.")}</p>
          ) : (
            <>
              {/* Names stay in view while the values scroll */}
              <div className="sticky top-16 z-20 -mx-4 mt-4 border-b border-foreground/20 bg-background px-4 py-3 md:-mx-8 md:px-8">
                <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,3.4fr)] md:gap-x-8">
                  <span className="hidden md:block" />
                  <div className={columns}>
                    {models.map((m) => (
                      <div key={m.slug} className="flex items-center gap-3">
                        <img src={m.image} alt="" width={1200} height={820} className="hidden w-20 object-contain sm:block" />
                        <div className="min-w-0">
                          <Link href={modelHref(m.slug)} className="inline-flex min-h-8 items-center font-display text-xl font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline">{m.name}</Link>
                          <Link href={brochurePath(m.slug)} aria-label={`${m.name}: ${tr("View brochure")}`} className="flex min-h-8 items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
                            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" /> {tr("Brochure")}
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {chapters.length === 0 && <p className="py-16 text-lg text-muted-foreground">{tr("These tractors have the same specifications.")}</p>}

              {chapters.map((c) => (
                <section key={c.id} aria-labelledby={`spec-${c.id}`} className="pt-12">
                  <h3 id={`spec-${c.id}`} className="border-b border-foreground/20 pb-4 font-display text-2xl font-semibold tracking-tight text-foreground">{tr(c.title)}</h3>
                  <dl>
                    {c.rows.map((row) => {
                      const strong = models.length === 1 || differs(row.values);
                      return (
                        <div key={row.label} className="grid gap-y-1.5 border-b border-border py-3.5 md:grid-cols-[minmax(0,1fr)_minmax(0,3.4fr)] md:gap-x-8">
                          <dt className="text-sm leading-6 text-muted-foreground">{tr(row.label)}</dt>
                          <div className={columns}>
                            {models.map((m) => (
                              <dd key={m.slug} className={`text-base leading-6 ${strong ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                                <span className="sr-only">{m.name}: </span>
                                {row.values[m.col]
                                  ? tr(row.values[m.col]).split(" · ").map((line) => <span key={line} className="block">{line}</span>)
                                  : <span className="font-normal text-muted-foreground">{tr("Not yet specified")}</span>}
                              </dd>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </dl>
                </section>
              ))}
            </>
          )}

          <ul className="mt-10 max-w-3xl space-y-1 text-sm leading-relaxed text-muted-foreground">
            {SPEC_FOOTNOTES.map((f) => <li key={f}>{tr(f)}</li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}
