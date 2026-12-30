import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import FilmVideo from "@/components/home/FilmVideo";
import { MaskText } from "@/components/home/Cinematic";
import { ClosingScene } from "@/components/product/ProductParts";
import FaqItem from "@/components/FaqItem";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema, getFAQSchema } from "@/lib/schema";
import { FAQ_CATEGORIES, GUIDES } from "@/data/knowledgeBase";
import { localizeGuide } from "@/data/guides";
import { FAQ_TEXT, faqCategories } from "@/data/faqTranslations";

const PHONE = "+91 9067404606";

export default function Faq() {
  const { t, lang } = useLang();
  const f = FAQ_TEXT[lang] ?? FAQ_TEXT.en;
  const categories = useMemo(() => faqCategories(lang), [lang]);
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return categories
      .map((c, ci) => ({
        ...c,
        // The English text is searched too, so "battery" works in every language
        items: c.items.filter((item, i) => {
          const en = FAQ_CATEGORIES[ci].items[i];
          const text = `${item.q} ${item.a} ${en.q} ${en.a}`.toLowerCase();
          return words.every((w) => text.includes(w));
        }),
      }))
      .filter((c) => c.items.length > 0);
  }, [categories, query]);

  return (
    <div className="min-h-screen w-full bg-background">
      <SEO
        title={f.metaTitle}
        description={f.metaDesc}
        keywords="electric tractor FAQ, electric tractor questions, LFP battery tractor, autonomous tractor India, AutoNxt"
        url="/faq"
        schema={[
          getOrgSchema(),
          getWebPageSchema("/faq", f.metaTitle, f.metaDesc, "WebPage", undefined, lang, undefined, "2026-12-30"),
          getBreadcrumbSchema("/faq", [{ name: t.nav.home, path: "/" }, { name: "FAQ", path: "/faq" }]),
          { "@id": "https://www.autonxt.in/faq/#faq", ...getFAQSchema(categories.flatMap((c) => c.items), lang) },
        ]}
      />

      {/* ── HERO ── */}
      <section className="pb-12 pt-24 md:pb-20 md:pt-32">
        <div className="container mx-auto grid grid-cols-1 items-center gap-10 px-4 md:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl">
              <MaskText key={f.title} text={f.title} />
            </h1>
            <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-muted-foreground md:text-lg">{f.desc}</p>
            <label className="relative mt-7 block max-w-lg">
              <span className="sr-only">{f.search}</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && document.getElementById("questions")?.scrollIntoView({ behavior: "smooth" })}
                placeholder={f.search}
                className="h-14 w-full rounded-lg border border-input bg-white pl-12 pr-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-primary/30"
              />
            </label>
          </div>
          <figure>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
              <FilmVideo eager name="real/briquettes" poster="real/briquettes" alt={t.home.real.clips.briquettes} />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">{t.home.real.clips.briquettes}</figcaption>
          </figure>
        </div>
      </section>

      {/* ── QUESTIONS ── */}
      <section id="questions" className="scroll-mt-16 border-t border-border bg-white py-12 md:py-20">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 md:px-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
          <nav aria-label={f.topics} className="lg:sticky lg:top-28 lg:self-start">
            <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 lg:flex-col lg:gap-0">
              {shown.map((c) => (
                <li key={c.id} className="shrink-0">
                  <a href={`#${c.id}`} className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-4 text-sm font-semibold text-foreground transition-colors hover:text-primary max-lg:bg-muted lg:px-0 lg:text-base">
                    {c.title}
                    <span className="font-normal tabular-nums text-muted-foreground">{c.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div aria-live="polite" className="space-y-14 md:space-y-20">
            {shown.length === 0 && (
              <div>
                <p className="text-lg text-foreground">{f.none}</p>
                <Button variant="outline" size="lg" className="mt-5 h-12" onClick={() => setQuery("")}>{f.reset}</Button>
              </div>
            )}
            {shown.map((c) => (
              <div key={c.id} id={c.id} className="scroll-mt-24">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-4xl">{c.title}</h2>
                <div className="mt-5 border-b border-foreground/15 md:mt-7">
                  {c.items.map((item) => (
                    <FaqItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GUIDES ── */}
      <section className="border-t border-border bg-background py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-4xl">{t.articles.guides}</h2>
          <ul className="mt-6 grid gap-x-12 md:mt-8 md:grid-cols-2">
            {GUIDES.map((g) => localizeGuide(g, lang)).map((g) => (
              <li key={g.slug} className="border-t border-foreground/15">
                <Link href={`/blog/${g.slug}/`} className="group flex items-start justify-between gap-6 py-6 text-foreground transition-colors hover:text-primary">
                  <span className="font-display text-lg font-semibold leading-snug tracking-tight md:text-xl">{g.title}</span>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingScene
        film="x55s2"
        title={f.closing}
        desc={f.closingDesc}
        action={
          <>
            <Button asChild size="lg" className="h-12 px-7 font-semibold"><Link href="/book">{t.about.bookDemo} <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="h-12 bg-white/90 px-7 font-semibold tabular-nums"><a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a></Button>
          </>
        }
      />
    </div>
  );
}
