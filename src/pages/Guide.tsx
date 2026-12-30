import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link } from "wouter";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import NotFound from "@/pages/not-found";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema,
  getArticleSchema,
  getFAQSchema
} from "@/lib/schema";
import { useLang } from "@/contexts/LanguageContext";
import { GUIDES, getGuide } from "@/data/knowledgeBase";
import { GUIDE_PAGE, localizeGuide } from "@/data/guides";
import { CostBars, GUIDE_LOOK, GuidePhoto, ModelCards } from "@/components/GuideVisuals";

const PROSE =
  "prose prose-neutral md:prose-lg prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-0 prose-h2:text-3xl md:prose-h2:text-4xl prose-a:text-primary prose-li:my-1 prose-table:text-base prose-th:text-left";

function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ href = "", children }) =>
          href.startsWith("/") ? (
            <Link href={href}>{children}</Link>
          ) : (
            <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{children}</a>
          ),
        table: ({ children }) => (
          <div className="overflow-x-auto"><table>{children}</table></div>
        )
      }}
    >
      {children}
    </ReactMarkdown>
  );
}

export default function Guide({ params }: { params: { slug: string } }) {
  const { t, lang } = useLang();
  const source = getGuide(params?.slug ?? "");
  if (!source) return <NotFound />;
  const guide = localizeGuide(source, lang);
  const page = GUIDE_PAGE[lang] ?? GUIDE_PAGE.en;
  const blog = t.nav.blog || "Blog";

  const look = GUIDE_LOOK[guide.slug];
  // The text before the first heading, then one part per "## " heading
  const sections = guide.body.split(/\n(?=## )/);
  const shareImage = look ? `/images/film/real/${look.hero}.webp` : "/opengraph.jpg";

  const path = `/blog/${guide.slug}/`;
  const article = getArticleSchema(
    path,
    "BlogPosting",
    guide.title,
    guide.description,
    guide.datePublished,
    shareImage,
    guide.slug,
    undefined,
    undefined,
    lang
  );
  const schemas = [
    getOrgSchema(),
    getWebPageSchema(path, guide.metaTitle, guide.description, "WebPage", article["@id"], lang, shareImage, guide.dateModified),
    getBreadcrumbSchema(path, [
      { name: t.nav.home, path: "/" },
      { name: blog, path: "/blog" },
      { name: guide.title, path }
    ]),
    { ...article, dateModified: guide.dateModified, keywords: guide.keywords },
    ...(guide.faqs?.length ? [{ "@id": `https://www.autonxt.in${path}#faq`, ...getFAQSchema(guide.faqs, lang) }] : [])
  ];

  const related = GUIDES.filter((g) => g.slug !== guide.slug).map((g) => localizeGuide(g, lang));

  return (
    <div className="w-full min-h-screen bg-white">
      <SEO
        title={guide.metaTitle}
        description={guide.description}
        keywords={guide.keywords}
        url={path}
        image={look ? shareImage : undefined}
        type="article"
        schema={schemas}
      />

      <article className="pb-16 pt-24 md:pb-24">
        <header className="container mx-auto px-4 md:px-8">
          <Breadcrumb
            className="mb-8 pt-2"
            items={[{ label: t.nav.home, href: "/" }, { label: blog, href: "/blog" }, { label: guide.title }]}
          />
          <h1 className="max-w-[22ch] font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-6xl [&:lang(hi)]:leading-[1.25] [&:lang(mr)]:leading-[1.25] [&:lang(te)]:leading-[1.3]">{guide.title}</h1>
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-foreground/80">{guide.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span>{page.by}</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <time dateTime={guide.dateModified}>{page.updated} {guide.dateModified}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {guide.readMinutes} {page.read}
            </span>
          </div>
          {look && <div className="mt-10"><GuidePhoto eager caption name={look.hero} className="aspect-[4/3] md:aspect-[21/9]" /></div>}
        </header>

        {look ? (
          <div className="container mx-auto px-4 md:px-8">
            <div className={`${PROSE} max-w-none mt-10 [&>p]:max-w-[60ch] md:mt-14 md:[&>p]:text-2xl md:[&>p]:leading-normal`}>
              <Markdown>{sections[0]}</Markdown>
            </div>
            {look.cost && <CostBars />}
            {sections.slice(1).map((text, n) => {
              const i = n + 1;
              const photo = look.photos[i];
              if (photo) {
                return (
                  <section key={i} className="mt-14 grid items-center gap-8 md:mt-24 lg:grid-cols-2 lg:gap-16">
                    <div className={i % 2 ? "" : "lg:order-2"}><GuidePhoto caption name={photo} className="aspect-[4/3]" /></div>
                    <div className={`${PROSE} max-w-none`}><Markdown>{text}</Markdown></div>
                  </section>
                );
              }
              if (i === look.models) {
                return (
                  <section key={i} className="mt-14 md:mt-24">
                    <div className={`${PROSE} max-w-none`}><Markdown>{text.split("\n")[0]}</Markdown></div>
                    <ModelCards list={text} />
                  </section>
                );
              }
              return (
                <section
                  key={i}
                  className={`${PROSE} max-w-none mt-14 md:mt-24 ${i === look.table ? "[&_td:first-child]:text-muted-foreground [&_td:nth-child(2)]:bg-primary/5 [&_td:nth-child(2)]:font-semibold [&_td:nth-child(2)]:text-foreground [&_td]:px-3 [&_td]:py-4 md:[&_td]:px-5 [&_th:nth-child(2)]:bg-primary/5 [&_th:nth-child(2)]:text-primary [&_th]:px-3 [&_th]:py-4 md:[&_th]:px-5" : "[&>p]:max-w-[62ch]"}`}
                >
                  <Markdown>{text}</Markdown>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="container mx-auto mt-10 px-4 md:mt-14 md:px-8">
            <div className={`${PROSE} max-w-3xl space-y-12`}>
              {sections.map((text, i) => <section key={i}><Markdown>{text}</Markdown></section>)}
            </div>
          </div>
        )}

        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
          {guide.faqs?.length ? (
            <section className="mt-14 md:mt-24">
              <h2 className="mb-6 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{page.faq}</h2>
              <dl className="divide-y divide-border border-y border-border">
                {guide.faqs.map((f) => (
                  <div key={f.q} className="py-4">
                    <dt className="font-semibold text-foreground">{f.q}</dt>
                    <dd className="mt-2 text-muted-foreground leading-relaxed">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <nav aria-label={page.more} className="mt-14">
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-tight text-foreground">{page.more}</h2>
            <ul className="space-y-2">
              {related.map((g) => (
                <li key={g.slug}>
                  <Link href={`/blog/${g.slug}/`} className="inline-flex items-center gap-2 text-primary hover:underline">
                    {g.title} <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/faq/" className="inline-flex items-center gap-2 text-primary hover:underline">
                  {page.allFaq} <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>
          </div>
        </div>
      </article>
    </div>
  );
}
