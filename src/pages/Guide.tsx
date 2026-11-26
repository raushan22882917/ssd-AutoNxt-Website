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
import { GUIDES, getGuide } from "@/data/knowledgeBase";

export default function Guide({ params }: { params: { slug: string } }) {
  const guide = getGuide(params?.slug ?? "");
  if (!guide) return <NotFound />;

  const path = `/blog/${guide.slug}/`;
  const article = getArticleSchema(
    path,
    "BlogPosting",
    guide.title,
    guide.description,
    guide.datePublished,
    "/opengraph.jpg",
    guide.slug,
    undefined,
    undefined,
    "en"
  );
  const schemas = [
    getOrgSchema(),
    getWebPageSchema(path, guide.metaTitle, guide.description, "WebPage", article["@id"], "en", "/opengraph.jpg", guide.dateModified),
    getBreadcrumbSchema(path, [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: guide.title, path }
    ]),
    { ...article, dateModified: guide.dateModified, keywords: guide.keywords },
    ...(guide.faqs?.length ? [{ "@id": `https://www.autonxt.in${path}#faq`, ...getFAQSchema(guide.faqs, "en") }] : [])
  ];

  const related = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO
        title={guide.metaTitle}
        description={guide.description}
        keywords={guide.keywords}
        url={path}
        type="article"
        schema={schemas}
        alternates={false}
      />

      <article className="pt-24 pb-16 md:pt-32">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <Breadcrumb
            className="mb-6"
            items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: guide.title }]}
          />
          <h1 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4">{guide.title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-4">{guide.description}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-10">
            <span>By AutoNxt Automation</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <time dateTime={guide.dateModified}>Updated {guide.dateModified}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" aria-hidden="true" />
              {guide.readMinutes} min read
            </span>
          </div>

          <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:scroll-mt-24 prose-a:text-primary prose-table:text-sm prose-th:text-left">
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
              {guide.body}
            </ReactMarkdown>
          </div>

          {guide.faqs?.length ? (
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Frequently asked questions</h2>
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

          <nav aria-label="Related guides" className="mt-12">
            <h2 className="text-xl font-bold text-foreground mb-4">More guides</h2>
            <ul className="space-y-2">
              {related.map((g) => (
                <li key={g.slug}>
                  <Link href={`/blog/${g.slug}/`} className="inline-flex items-center gap-2 text-primary hover:underline">
                    {g.title} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/faq/" className="inline-flex items-center gap-2 text-primary hover:underline">
                  Electric tractor FAQ (30 answers) <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </article>
    </div>
  );
}
