import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/schema";
import {
  LEGACY_DETAIL_SLUGS, SPEC_CHAPTERS, SPEC_FOOTNOTES, SPEC_SHEET_PDF, STATUS_STYLE, TRACTOR_MODELS,
  type CertStatus,
} from "@/data/tractorModels";

const modelHref = (slug: string) => (LEGACY_DETAIL_SLUGS.includes(slug as any) ? `/product/specs/${slug}` : `/product/${slug}`);

const FILTERS: { id: "all" | CertStatus; label: string }[] = [
  { id: "all", label: "All models" },
  { id: "in-production", label: "In production" },
  { id: "certified", label: "Certified" },
  { id: "to-certify", label: "Pending certification" },
  { id: "to-develop", label: "Under development" },
  { id: "obsolete", label: "Obsolete" },
];

export default function SpecBrowser() {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [filter, setFilter] = useState<"all" | CertStatus>("all");

  const models = TRACTOR_MODELS.filter((m) => filter === "all" || m.status === filter);
  const chapter = SPEC_CHAPTERS[chapterIdx];

  const title = "AutoNxt Electric Tractor Spec Browser — Compare 8 Models";
  const description =
    "Browse and compare the full specification sheet for every AutoNxt electric tractor: X45H2, X45C2, X55C2, X55S2, X55S4, X27V4, X42C2 and X42V2.";

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO
        title={title}
        description={description}
        url="/product/specs"
        alternates={false}
        schema={[
          getWebPageSchema("/product/specs", title, description, "CollectionPage"),
          getBreadcrumbSchema("/product/specs", [
            { name: "Home", path: "/" },
            { name: "Products", path: "/product" },
            { name: "Spec Browser", path: "/product/specs" },
          ]),
        ]}
      />

      <section className="pt-28 pb-8">
        <div className="container mx-auto px-4 md:px-8">
          <Breadcrumb
            className="mb-6 pt-2"
            items={[{ label: "Home", href: "/" }, { label: "Products", href: "/product" }, { label: "Spec Browser" }]}
          />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl md:text-5xl font-extrabold text-foreground">Spec Browser</h1>
              <p className="text-muted-foreground mt-3 max-w-2xl">
                Compare all 8 AutoNxt electric tractors chapter by chapter. Pick a model name to open its own page.
              </p>
            </div>
            <Button asChild className="self-start bg-primary text-white hover:bg-primary/90 font-semibold">
              <a href={SPEC_SHEET_PDF} download="Autonxt-Tractor-Specs.pdf">
                Download full spec sheet <Download className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>

          {/* Status filter */}
          <div className="flex flex-wrap gap-2 mt-8" role="group" aria-label="Filter by status">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-full border transition-colors ${
                  filter === f.id
                    ? "bg-primary text-white border-primary"
                    : "bg-card border-border text-foreground/80 hover:border-primary/50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Chapter tabs */}
          <div className="flex gap-2 overflow-x-auto mt-4 pb-1" role="tablist" aria-label="Specification chapters">
            {SPEC_CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={i === chapterIdx}
                onClick={() => setChapterIdx(i)}
                className={`shrink-0 text-sm font-semibold px-4 py-2 rounded-xl border transition-colors ${
                  i === chapterIdx
                    ? "bg-primary/10 border-primary/40 text-primary"
                    : "bg-card border-border text-foreground/80 hover:border-primary/30"
                }`}
              >
                <span className="text-[11px] opacity-60 mr-1.5 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {c.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4 md:px-8">
          {models.length === 0 ? (
            <p className="text-muted-foreground py-12 text-center">No models match this filter.</p>
          ) : (
            <div className="bg-card border border-border rounded-2xl overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <caption className="sr-only">{chapter.title} — {chapter.blurb}</caption>
                <thead>
                  <tr className="bg-muted/50">
                    <th scope="col" className="sticky left-0 z-10 bg-muted text-left px-4 py-3 min-w-[170px] text-muted-foreground text-xs uppercase tracking-wider">
                      {chapter.title}
                    </th>
                    {models.map((m) => (
                      <th key={m.slug} scope="col" className="px-4 py-3 text-left min-w-[170px] align-top">
                        <Link href={modelHref(m.slug)} className={`font-display font-bold text-base hover:underline ${m.accentColor}`}>
                          {m.name}
                        </Link>
                        <span className={`block mt-1 w-fit text-[10px] font-bold px-2 py-0.5 rounded-full border ${STATUS_STYLE[m.status].cls}`}>
                          {STATUS_STYLE[m.status].label}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {chapter.rows.map((row) => (
                    <tr key={row.label} className="border-t border-border align-top">
                      <th scope="row" className="sticky left-0 bg-card text-left px-4 py-3 font-medium text-muted-foreground">
                        {row.label}
                      </th>
                      {models.map((m) => (
                        <td key={m.slug} className="px-4 py-3 text-foreground font-medium">
                          {row.values[m.col] || <span className="text-muted-foreground font-normal">—</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex justify-between mt-4">
            <Button variant="outline" size="sm" disabled={chapterIdx === 0} onClick={() => setChapterIdx((i) => i - 1)}>
              Previous chapter
            </Button>
            <Button variant="outline" size="sm" disabled={chapterIdx === SPEC_CHAPTERS.length - 1} onClick={() => setChapterIdx((i) => i + 1)}>
              Next chapter <ArrowRight className="ml-1.5 w-4 h-4" />
            </Button>
          </div>

          <ul className="mt-6 space-y-1 text-xs text-muted-foreground">
            {SPEC_FOOTNOTES.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
