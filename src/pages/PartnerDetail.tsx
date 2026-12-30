import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight, Wallet, Leaf, Gauge, Wrench, Wifi, ShieldCheck, Check, X, Play, ChevronDown,
  Phone, Handshake, Building2, CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import { useLang } from "@/contexts/LanguageContext";
import { getBreadcrumbSchema, getFAQSchema, getWebPageSchema } from "@/lib/schema";
import {
  COMPARISON, PARTNERS, PARTNER_FAQS, WHY_AUTONXT, getPartner, partnerPath,
} from "@/data/partners";
import { brochurePath, getModel } from "@/data/tractorModels";
import { partnerText } from "@/i18n/partnerText";
import { specText } from "@/i18n/specText";
import NotFound from "@/pages/not-found";

const ICONS = { cost: Wallet, zero: Leaf, torque: Gauge, maintenance: Wrench, connected: Wifi, warranty: ShieldCheck };

export default function PartnerDetail({ params }: { params: { slug: string } }) {
  const partner = getPartner(params?.slug ?? "");
  const { t, lang } = useLang();
  const tr = (text: string, vars?: Record<string, string>) => partnerText(text, lang, vars);
  const [playing, setPlaying] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  if (!partner) return <NotFound />;

  const industry = partner.industry
    ? (t.industryDetailPage.industries as Record<string, any>)[partner.industry]
    : undefined;
  const models = partner.models.map((s) => getModel(s)).filter(Boolean) as NonNullable<ReturnType<typeof getModel>>[];
  const path = partnerPath(partner.slug);
  const title = tr("{name} & AutoNxt — Electric Tractor Partnership", { name: partner.shortName });
  const description = tr("How {name} benefits from AutoNxt electric tractors: lower running cost, zero emissions, instant torque, connected fleet monitoring and warranty.", { name: partner.name });
  const name = partner.shortName;
  const [headlineStart, headlineEnd] = tr("{name} is better with AutoNxt", { name }).split("AutoNxt");
  const others = PARTNERS.filter((p) => p.slug !== partner.slug);

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO
        title={title}
        description={description}
        url={path}
        image={partner.logo}
        schema={[
          getWebPageSchema(path, title, description, "WebPage", undefined, lang, partner.logo),
          getBreadcrumbSchema(path, [
            { name: tr("Home"), path: "/" },
            { name: tr("Partners"), path: "/#partners" },
            { name: partner.shortName, path },
          ]),
          getFAQSchema(PARTNER_FAQS.map((f) => ({ q: tr(f.q), a: tr(f.a) })), lang),
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden pt-28 pb-14">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_85%_30%,hsl(214,65%,32%,0.14),transparent_55%),radial-gradient(ellipse_at_10%_70%,hsl(0,72%,40%,0.10),transparent_50%)]" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <Breadcrumb
            className="mb-8 pt-2"
            items={[{ label: tr("Home"), href: "/" }, { label: tr("Partners"), href: "/#partners" }, { label: partner.shortName }]}
          />
          <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 rounded-full px-3 py-1.5">
                <Handshake className="w-3.5 h-3.5" /> {tr("AutoNxt partner")} · {tr(partner.sector)}
              </span>
              <h1 className="font-display text-3xl md:text-5xl font-extrabold text-foreground mt-5 leading-tight max-w-3xl">
                {headlineStart}<span className="text-primary">AutoNxt</span>{headlineEnd}
              </h1>
              <p className="text-muted-foreground text-base md:text-lg mt-4 max-w-2xl leading-relaxed">{tr(partner.about)}</p>
              <div className="flex flex-wrap gap-3 mt-7">
                <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-semibold">
                  <Link href="/book">{tr("Book a demo")} <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="font-semibold">
                  <a href="tel:+919067404606"><Phone className="mr-2 w-4 h-4" /> {tr("Talk to sales")}</a>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="mx-auto w-44 h-44 md:w-56 md:h-56 rounded-3xl bg-card border border-border shadow-xl flex items-center justify-center p-6"
            >
              <img src={partner.logo} alt={`${partner.name} logo`} className="w-full h-full object-contain" style={partner.slug === "reliance-new-energy" ? { mixBlendMode: "multiply" } : undefined} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* STORY (only when real, published details exist) */}
      {partner.story && (
        <section className="py-12 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-primary font-bold text-xs uppercase tracking-widest">{tr("Our work together")}</p>
              <h2 className="font-display text-2xl md:text-4xl font-extrabold text-foreground mt-2">{tr(partner.story.headline)}</h2>
              <ul className="mt-6 space-y-3">
                {partner.story.points.map((p) => (
                  <li key={p} className="flex gap-3 text-foreground/90">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> {tr(p)}
                  </li>
                ))}
              </ul>
            </div>
            {partner.story.video && (
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-border bg-black shadow-lg">
                {playing ? (
                  <iframe
                    src={`https://drive.google.com/file/d/${partner.story.video.driveFileId}/preview`}
                    title={tr(partner.story.video.title)}
                    allow="autoplay; fullscreen"
                    className="absolute inset-0 w-full h-full"
                  />
                ) : (
                  <button onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label={tr("Play: {name}", { name: tr(partner.story.video.title) })}>
                    <img src={partner.story.video.thumbnail} alt={tr(partner.story.video.title)} loading="lazy" className="w-full h-full object-cover" />
                    <span className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play className="w-7 h-7 ml-1" />
                      </span>
                    </span>
                    <span className="absolute bottom-3 left-4 right-4 text-left text-white text-sm font-semibold drop-shadow">{tr(partner.story.video.title)}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* WHY BETTER */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <p className="text-primary font-bold text-xs uppercase tracking-widest">{tr("Why AutoNxt")}</p>
          <h2 className="font-display text-2xl md:text-4xl font-extrabold text-foreground mt-2 max-w-3xl">
            {tr("What {name} gains over a diesel tractor", { name })}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {WHY_AUTONXT.map((w, i) => {
              const Icon = ICONS[w.icon];
              return (
                <motion.div
                  key={w.title}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center"><Icon className="w-5 h-5 text-primary" /></div>
                  <h3 className="font-display font-bold text-lg text-foreground mt-4">{tr(w.title)}</h3>
                  <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{tr(w.text)}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Comparison */}
          <div className="mt-14 bg-card border border-border rounded-2xl overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <caption className="sr-only">{tr("Diesel tractor versus AutoNxt electric tractor")}</caption>
              <thead>
                <tr className="bg-muted/60 text-left">
                  <th scope="col" className="px-5 py-3.5 w-1/4" />
                  <th scope="col" className="px-5 py-3.5 text-muted-foreground font-semibold">{tr("Diesel tractor")}</th>
                  <th scope="col" className="px-5 py-3.5 text-primary font-bold">{tr("AutoNxt electric")}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((r) => (
                  <tr key={r.label} className="border-t border-border">
                    <th scope="row" className="px-5 py-3.5 text-left font-semibold text-foreground">{tr(r.label)}</th>
                    <td className="px-5 py-3.5 text-muted-foreground"><span className="inline-flex gap-2"><X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />{tr(r.diesel)}</span></td>
                    <td className="px-5 py-3.5 text-foreground font-medium"><span className="inline-flex gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />{tr(r.autonxt)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-16 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-10">
          <div>
            <p className="text-primary font-bold text-xs uppercase tracking-widest">{tr("Where it fits")}</p>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-foreground mt-2">{tr("Use cases at {name}", { name })}</h2>
            <ul className="mt-6 space-y-3">
              {partner.useCases.map((u) => (
                <li key={u} className="flex gap-3 bg-card border border-border rounded-xl p-4 text-foreground/90 text-sm">
                  <Building2 className="w-5 h-5 text-primary shrink-0" /> {tr(u)}
                </li>
              ))}
            </ul>
          </div>
          {industry && (
            <div>
              <p className="text-primary font-bold text-xs uppercase tracking-widest">{tr("{name} sector", { name: industry.title })}</p>
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-foreground mt-2">{industry.tagline}</h2>
              <p className="text-muted-foreground text-sm mt-4 leading-relaxed"><span className="font-semibold text-foreground">{tr("The challenge:")} </span>{industry.challenges}</p>
              <div className="grid sm:grid-cols-2 gap-3 mt-5">
                {industry.applications?.slice(0, 4).map((a: { title: string; desc: string }) => (
                  <div key={a.title} className="bg-card border border-border rounded-xl p-4">
                    <p className="font-bold text-sm text-foreground">{a.title}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{a.desc}</p>
                  </div>
                ))}
              </div>
              <Link href={`/industry/${partner.industry}`} className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm mt-4 hover:underline">
                {tr("More on {name}", { name: industry.title })} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* MODELS */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <p className="text-primary font-bold text-xs uppercase tracking-widest">{tr("Suggested models")}</p>
          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-foreground mt-2">{tr("Tractors for {name}", { name })}</h2>
          <div className="grid sm:grid-cols-2 gap-6 mt-8 max-w-4xl">
            {models.map((m) => (
              <div key={m.slug} className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col">
                <div className={`h-1 bg-gradient-to-r ${m.badgeGrad}`} />
                <img src={m.image} alt={m.fullName} loading="lazy" className="h-44 w-full object-contain p-4 bg-muted/30" />
                <div className="p-5 flex-1 flex flex-col">
                  <p className={`text-[11px] font-bold uppercase tracking-widest ${m.accentColor}`}>{specText(m.badge, lang)}</p>
                  <h3 className="font-display font-bold text-xl text-foreground">{m.fullName}</h3>
                  <p className="text-muted-foreground text-sm mt-1.5 flex-1">{specText(m.tagline, lang)}</p>
                  <div className="flex gap-2 mt-4">
                    <Button asChild size="sm" variant="outline" className="flex-1"><Link href={`/product/${m.slug}`}>{tr("Details")}</Link></Button>
                    <Button asChild size="sm" className="flex-1 bg-primary text-white hover:bg-primary/90"><Link href={brochurePath(m.slug)}>{tr("Brochure")}</Link></Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-foreground text-center">{tr("Common questions")}</h2>
          <div className="mt-8 space-y-3">
            {PARTNER_FAQS.map((f, i) => (
              <div key={f.q} className="bg-card border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  aria-expanded={faqOpen === i}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-semibold text-foreground"
                >
                  {tr(f.q)}
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${faqOpen === i ? "rotate-180" : ""}`} />
                </button>
                {faqOpen === i && <p className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">{tr(f.a)}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + other partners */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="rounded-3xl border border-border bg-muted/60 text-foreground p-8 md:p-12 text-center">
            <h2 className="font-display text-2xl md:text-4xl font-extrabold">{tr("Ready to put an AutoNxt to work?")}</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">{tr("Book a demo and we will plan it around your site, duty cycle and charging.")}</p>
            <div className="flex flex-wrap justify-center gap-3 mt-7">
              <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-semibold"><Link href="/book">{tr("Book a demo")}</Link></Button>
              <Button asChild size="lg" variant="outline" className="bg-white font-semibold"><Link href="/product/specs">{tr("Compare models")}</Link></Button>
            </div>
          </div>

          <h3 className="font-display font-bold text-lg text-foreground mt-14 mb-4">{tr("Other organisations that trust AutoNxt")}</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {others.map((p) => (
              <Link key={p.slug} href={partnerPath(p.slug)} className="group flex items-center gap-3 bg-card border border-border hover:border-primary/40 hover:shadow-md rounded-xl p-3 transition-all">
                <img src={p.logo} alt="" loading="lazy" className="w-10 h-10 object-contain shrink-0" style={p.slug === "reliance-new-energy" ? { mixBlendMode: "multiply" } : undefined} />
                <span className="text-xs font-semibold text-foreground group-hover:text-primary leading-tight">{p.shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
