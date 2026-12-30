import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { ArticleHero, ArticleList, GuideGrid, articleListSchema, line } from "@/components/ArticleIndex";
import { ClosingScene } from "@/components/product/ProductParts";
import { BLOG } from "@/data/articles";
import { GUIDES } from "@/data/knowledgeBase";
import { localizeGuide } from "@/data/guides";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema } from "@/lib/schema";

const GUIDE_IMAGES: Record<string, string> = {
  "electric-vs-diesel-tractor": "/images/film/real/film-x55c2.webp",
  "electric-tractor-price-india": "/images/linkedin/consignment-transit.jpg",
  "what-is-autonomous-tractor": "/images/gallery/self-driving.webp",
  "autonxt-electric-tractor-comparison": "/images/film/real/film-h55c2.webp",
};

export default function Blog() {
  const { t, lang } = useLang();
  const b = t.blog;
  const guides = GUIDES.map((g) => ({ ...localizeGuide(g, lang), image: GUIDE_IMAGES[g.slug] ?? "/images/film/real/hero.webp" }));
  return (
    <div className="min-h-screen w-full bg-background">
      <SEO
        title={b.metaTitle}
        description={b.metaDescription}
        url="/blog"
        schema={[
          getOrgSchema(),
          getWebPageSchema("/blog", b.metaTitle, b.metaDescription, "CollectionPage", "https://www.autonxt.in/blog#article-list", lang),
          getBreadcrumbSchema("/blog", [{ name: t.nav.home, path: "/" }, { name: t.nav.blog || "Blog", path: "/blog" }]),
          articleListSchema("/blog", b.metaTitle, BLOG, lang),
        ]}
      />
      <ArticleHero title={line(`${b.title} ${b.titleHighlight}`)} desc={b.desc} />
      <GuideGrid heading={t.articles.guides} guides={guides} />
      <ArticleList heading={t.articles.stories} items={BLOG} />
      <ClosingScene
        film="x55s2"
        title={b.writeFor}
        desc={line(b.writeDesc)}
        action={<Button asChild size="lg" className="h-12 px-7 font-semibold"><a href="mailto:info@autonxt.in?subject=Writing%20for%20the%20AutoNxt%20blog">{t.articles.write}</a></Button>}
      />
    </div>
  );
}
