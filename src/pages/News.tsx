import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { ArticleHero, ArticleList, articleListSchema, line } from "@/components/ArticleIndex";
import { ClosingScene } from "@/components/product/ProductParts";
import { NEWS } from "@/data/articles";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema } from "@/lib/schema";

/** The stories that open the page, the first one large. */
const TOP = ["business-standard.com", "linkedin.com", "newsonair.gov.in"].map((site) => NEWS.find((a) => a.url.includes(site))!);
const REST = NEWS.filter((a) => !TOP.includes(a));

export default function News() {
  const { t, lang } = useLang();
  const n = t.news;
  return (
    <div className="min-h-screen w-full bg-background">
      <SEO
        title={n.metaTitle}
        description={n.metaDescription}
        url="/news"
        schema={[
          getOrgSchema(),
          getWebPageSchema("/news", n.metaTitle, n.metaDescription, "CollectionPage", "https://www.autonxt.in/news#article-list", lang),
          getBreadcrumbSchema("/news", [{ name: t.nav.home, path: "/" }, { name: t.nav.news || "News", path: "/news" }]),
          articleListSchema("/news", n.metaTitle, NEWS, lang),
        ]}
      />
      <ArticleHero title={line(`${n.title} ${n.titleHighlight}`)} desc={n.desc} items={TOP} />
      <ArticleList heading={n.allNews} items={REST} />
      <ClosingScene
        film="x55s2"
        title={n.ctaTitle}
        desc={line(n.ctaDesc)}
        action={<Button asChild size="lg" className="h-12 px-7 font-semibold"><a href="mailto:press@autonxt.in">{n.contactPress}</a></Button>}
      />
    </div>
  );
}
