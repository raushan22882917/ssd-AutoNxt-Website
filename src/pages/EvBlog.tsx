import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { ArticleHero, ArticleList, articleListSchema, line } from "@/components/ArticleIndex";
import { ClosingScene } from "@/components/product/ProductParts";
import { EV_BLOG, NEWS } from "@/data/articles";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema } from "@/lib/schema";

const [LEAD, ...REST] = EV_BLOG;
const market = NEWS.find((a) => a.url.includes("business-standard.com"))!;
const policy = EV_BLOG.find((a) => a.url.includes("maharashtra-electric-vehicle-policy"))!;

export default function EvBlog() {
  const { t, lang } = useLang();
  const e = t.evBlog;
  /** Every figure links to the report it comes from. */
  const facts = [
    { value: "248", label: t.articles.facts.registered, source: market },
    { value: "10%", label: t.articles.facts.target, source: policy },
    { value: "10–15%", label: t.articles.facts.incentive, source: policy },
  ];
  return (
    <div className="min-h-screen w-full bg-background">
      <SEO
        title={e.metaTitle}
        description={e.metaDescription}
        url="/ev-blog"
        schema={[
          getOrgSchema(),
          getWebPageSchema("/ev-blog", e.metaTitle, e.metaDescription, "CollectionPage", "https://www.autonxt.in/ev-blog#article-list", lang),
          getBreadcrumbSchema("/ev-blog", [{ name: t.nav.home, path: "/" }, { name: t.nav.evBlog || "EV Blog", path: "/ev-blog" }]),
          articleListSchema("/ev-blog", e.metaTitle, EV_BLOG, lang),
        ]}
      />
      <ArticleHero title={line(`${e.title} ${e.titleHighlight}`)} desc={e.desc} items={[LEAD]} />
      <section className="border-t border-border py-12 md:py-16">
        <dl className="container mx-auto grid gap-8 px-4 md:grid-cols-3 md:gap-12 md:px-8">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col">
              <dt className="order-2 mt-2 max-w-[34ch] text-base leading-relaxed text-muted-foreground">
                {f.label}{" "}
                <a href={f.source.url} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-foreground underline decoration-foreground/30 underline-offset-4 hover:text-primary">{f.source.publisher}</a>
              </dt>
              <dd className="font-display text-5xl font-semibold leading-none tracking-tight tabular-nums text-foreground md:text-6xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <ArticleList heading={t.articles.evAll} items={REST} />
      <ClosingScene
        film="x55s2"
        title={t.about.bookDemo}
        desc={t.articles.demo}
        action={<Button asChild size="lg" className="h-12 px-7 font-semibold"><Link href="/book">{t.about.bookDemo} <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>}
      />
    </div>
  );
}
