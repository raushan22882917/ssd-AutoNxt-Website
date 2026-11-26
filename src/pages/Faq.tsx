import { Link } from "wouter";
import { ArrowRight, ChevronDown } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema,
  getFAQSchema
} from "@/lib/schema";
import { FAQ_CATEGORIES, ALL_FAQS, GUIDES } from "@/data/knowledgeBase";

const META_TITLE = "Electric Tractor FAQ – Answers from AutoNxt";
const META_DESC = "Answers to 30 common questions about electric tractors, LFP batteries, charging, autonomous tractors and AutoNxt's X45H2, X45C2 and H55C2 models.";

export default function Faq() {
  const schemas = [
    getOrgSchema(),
    getWebPageSchema("/faq", META_TITLE, META_DESC, "WebPage", undefined, "en", undefined, "2026-11-04"),
    getBreadcrumbSchema("/faq", [
      { name: "Home", path: "/" },
      { name: "FAQ", path: "/faq" }
    ]),
    { "@id": "https://www.autonxt.in/faq/#faq", ...getFAQSchema(ALL_FAQS, "en") }
  ];

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO
        title={META_TITLE}
        description={META_DESC}
        keywords="electric tractor FAQ, electric tractor questions, LFP battery tractor, autonomous tractor India, AutoNxt"
        url="/faq"
        schema={schemas}
        alternates={false}
      />

      <section className="pt-24 pb-10 md:pt-32 md:pb-14">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <Breadcrumb className="mb-6" items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
          <h1 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            Electric Tractor &amp; AutoNxt FAQ
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Clear answers about electric tractors, batteries and charging, autonomous technology and the AutoNxt
            X45H2, X45C2 and H55C2 — the Indian electric tractor range built by AutoNxt Automation in Thane, Maharashtra.
          </p>
          <nav aria-label="FAQ sections" className="mt-6 flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="text-sm px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
              >
                {c.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="pb-16">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl space-y-12">
          {FAQ_CATEGORIES.map((category) => (
            <div key={category.id} id={category.id} className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-foreground mb-4">{category.title}</h2>
              <div className="divide-y divide-border border-y border-border">
                {category.items.map((item) => (
                  // Native <details> keeps every answer in the prerendered HTML for crawlers
                  <details key={item.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                      <h3 className="text-base md:text-lg">{item.q}</h3>
                      <ChevronDown className="w-5 h-5 mt-1 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground mb-4">Electric tractor guides</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/blog/${g.slug}/`}
                  className="flex h-full items-start justify-between gap-3 rounded-xl border border-border p-4 hover:border-primary transition-colors"
                >
                  <span className="font-medium text-foreground">{g.title}</span>
                  <ArrowRight className="w-4 h-4 mt-1 shrink-0 text-primary" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-muted-foreground">
            Still have a question? Email <a className="text-primary hover:underline" href="mailto:sales@autonxt.in">sales@autonxt.in</a>,
            call <a className="text-primary hover:underline" href="tel:+919067404606">+91 9067404606</a> or{" "}
            <Link href="/book/" className="text-primary hover:underline">book a demo</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
