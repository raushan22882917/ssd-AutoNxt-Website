import { useMemo, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Search } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { MaskText } from "@/components/home/Cinematic";
import { pick } from "@/components/mediaHelpers";
import type { Article, Topic } from "@/data/articles";

const SITE = "https://www.autonxt.in";
/** Headlines carry no closing full stop, in any script. */
export const line = (text: string) => text.replace(/[.।]\s*$/, "");

function useDate() {
  const { lang } = useLang();
  return (iso: string) =>
    new Intl.DateTimeFormat(`${lang}-IN`, { ...(iso.length > 7 && { day: "numeric" }), month: "long", year: "numeric", timeZone: "UTC" }).format(
      new Date(iso.length > 7 ? iso : `${iso}-01`),
    );
}

/** The stories as a plain list of links: they belong to their publishers, not to us. */
export const articleListSchema = (path: string, name: string, items: Article[], lang: string) => ({
  "@type": "ItemList",
  "@id": `${SITE}${path}#article-list`,
  name,
  url: `${SITE}${path}`,
  itemListElement: items.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: a.url, name: pick(a.title, lang) })),
});

function Meta({ article, className = "" }: { article: Article; className?: string }) {
  const { t, lang } = useLang();
  const date = useDate();
  return (
    <p className={`flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground ${className}`}>
      <span className="font-semibold text-foreground">{article.publisher}</span>
      <time dateTime={article.date}>{date(article.date)}</time>
      {article.by && <span>{lang === "en" ? `${t.articles.by} ${article.by}` : article.by}</span>}
    </p>
  );
}

/** A headline whose link covers the whole card. */
function Title({ article, className }: { article: Article; className: string }) {
  const { t, lang } = useLang();
  const words = pick(article.title, lang).split(" ");
  const last = words.pop();
  return (
    <a href={article.url} target="_blank" rel="noopener noreferrer" className={`text-foreground transition-colors after:absolute after:inset-0 group-hover:text-primary focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-primary ${className}`}>
      {words.length > 0 && `${words.join(" ")} `}
      {/* Kept with the last word, so the arrow never sits on a line of its own */}
      <span className="whitespace-nowrap">{last}<ArrowUpRight className="ml-1 inline h-[0.8em] w-[0.8em] text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" /></span>
      <span className="sr-only"> ({t.articles.opens})</span>
    </a>
  );
}

function Picture({ src, className, eager }: { src: string; className: string; eager?: boolean }) {
  return (
    <div className={`overflow-hidden bg-muted ${className}`}>
      <img src={src} alt="" loading={eager ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]" />
    </div>
  );
}

/** Page opening: headline and up to three stories, the first one large. */
export function ArticleHero({ title, desc, items = [] }: { title: string; desc: string; items?: Article[] }) {
  const { lang } = useLang();
  const [lead, ...side] = items;
  return (
    <section className="pb-12 pt-24 md:pb-20 md:pt-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl xl:text-7xl"><MaskText key={title} text={title} /></h1>
          <p className="max-w-[52ch] text-base leading-relaxed text-muted-foreground md:text-lg">{desc}</p>
        </div>
        {lead && (
          <div className={`mt-10 grid gap-10 md:mt-14 ${side.length ? "lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]" : ""}`}>
            <article className={`group relative ${side.length ? "" : "grid items-center gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14"}`}>
              {lead.image && <Picture eager src={lead.image} className="aspect-video rounded-2xl md:rounded-3xl" />}
              <div className={side.length ? "mt-5" : ""}>
                <Meta article={lead} />
                <h2 className="mt-2 max-w-[24ch] font-display text-2xl font-semibold leading-[1.15] tracking-tight text-balance md:text-4xl"><Title article={lead} className="" /></h2>
                <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-muted-foreground md:text-lg">{pick(lead.summary, lang)}</p>
              </div>
            </article>
            {side.length > 0 && (
              <div className="grid content-start gap-8 sm:grid-cols-2 lg:grid-cols-1">
                {side.map((a) => (
                  <article key={a.url} className="group relative">
                    {a.image && <Picture eager src={a.image} className="aspect-video rounded-2xl" />}
                    <Meta article={a} className="mt-4" />
                    <h2 className="mt-1.5 font-display text-lg font-semibold leading-snug tracking-tight md:text-xl"><Title article={a} className="" /></h2>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/** Every story, newest first and grouped by year, with topic filters and search. */
export function ArticleList({ heading, items }: { heading: string; items: Article[] }) {
  const { t, lang } = useLang();
  const [topic, setTopic] = useState<Topic | "all">("all");
  const [query, setQuery] = useState("");
  const topics = useMemo(() => Array.from(new Set(items.map((a) => a.topic))), [items]);

  const years = useMemo(() => {
    const q = query.trim().toLowerCase();
    const groups = new Map<string, Article[]>();
    for (const a of items) {
      if (topic !== "all" && a.topic !== topic) continue;
      if (q && ![pick(a.title, lang), a.title[0], pick(a.summary, lang), a.publisher, a.by ?? ""].some((s) => s.toLowerCase().includes(q))) continue;
      const year = a.date.slice(0, 4);
      groups.set(year, [...(groups.get(year) ?? []), a]);
    }
    return Array.from(groups);
  }, [items, topic, query, lang]);

  const reset = () => { setTopic("all"); setQuery(""); };

  return (
    <section className="border-t border-border bg-white py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl"><MaskText key={heading} text={heading} /></h2>
          <label className="relative block w-full md:w-80">
            <span className="sr-only">{t.articles.search}</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.articles.search} className="h-12 w-full rounded-lg border border-input bg-background pl-11 pr-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary" />
          </label>
        </div>
        <div role="group" aria-label={t.articles.filter} className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {(["all", ...topics] as const).map((k) => (
            <button key={k} type="button" aria-pressed={topic === k} onClick={() => setTopic(k)} className={`h-11 shrink-0 rounded-lg px-4 text-sm font-semibold transition-colors ${topic === k ? "bg-foreground text-background" : "bg-muted text-foreground hover:bg-foreground/10"}`}>
              {t.articles.topics[k]}
            </button>
          ))}
        </div>

        <div aria-live="polite">
          {years.map(([year, list]) => (
            <div key={year} className="mt-10 grid gap-x-12 md:mt-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,10fr)]">
              <h3 className="mb-4 font-display text-3xl font-semibold tabular-nums tracking-tight text-foreground lg:sticky lg:top-28 lg:mb-0 lg:self-start lg:pt-7">{year}</h3>
              <ul>
                {list.map((a) => (
                  <li key={a.url} className="group relative flex items-start gap-4 border-t border-foreground/15 py-6 md:gap-10 md:py-8">
                    <div className="min-w-0 flex-1">
                      <Meta article={a} />
                      <h4 className="mt-2 max-w-[46ch] font-display text-lg font-semibold leading-snug tracking-tight md:text-2xl"><Title article={a} className="" /></h4>
                      <p className="mt-2 max-w-[68ch] text-base leading-relaxed text-muted-foreground max-md:line-clamp-3">{pick(a.summary, lang)}</p>
                    </div>
                    {a.image && <Picture src={a.image} className="aspect-square w-20 shrink-0 rounded-xl md:aspect-[3/2] md:w-56 md:rounded-2xl" />}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {years.length === 0 && (
            <div className="mt-14 border-t border-foreground/15 pt-10">
              <p className="font-display text-2xl font-semibold text-foreground">{t.articles.none}</p>
              <button type="button" onClick={reset} className="mt-3 h-11 font-semibold text-primary hover:underline">{t.articles.reset}</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Our own guides, which open on this site. */
export function GuideGrid({ heading, guides }: { heading: string; guides: { slug: string; title: string; description: string; image: string }[] }): ReactNode {
  return (
    <section className="pb-14 md:pb-24">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{heading}</h2>
        <div className="mt-6 grid gap-x-8 gap-y-10 md:mt-8 md:grid-cols-2">
          {guides.map((g, i) => (
            <article key={g.slug} className="group relative">
              <Picture eager={i < 2} src={g.image} className="aspect-video rounded-2xl md:rounded-3xl" />
              <h3 className="mt-5 max-w-[34ch] font-display text-xl font-semibold leading-snug tracking-tight text-balance md:text-2xl">
                <Link href={`/blog/${g.slug}/`} className="text-foreground transition-colors after:absolute after:inset-0 group-hover:text-primary focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-primary">{g.title}</Link>
              </h3>
              <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-muted-foreground">{g.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
