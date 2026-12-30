import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { EASE, MaskText, cinematic } from "@/components/home/Cinematic";
import { ClosingScene } from "@/components/product/ProductParts";
import TeamCard, { Portrait } from "@/components/TeamCard";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema, getPersonSchema } from "@/lib/schema";
import { getLocalizedTeamMembers } from "@/data/teamData";

const DEPARTMENTS = ["finance", "sales", "service", "powertrain", "robotics", "software", "manufacturing"] as const;
type Department = (typeof DEPARTMENTS)[number];
const H2 = "font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance md:text-5xl";

export default function Team() {
  const { t, lang } = useLang();
  const tp = t.teamPage;
  const [filter, setFilter] = useState<"all" | Department>("all");
  const members = useMemo(() => getLocalizedTeamMembers(lang), [lang]);

  const leaders = members.filter((m) => m.category === "leadership");
  const advisors = members.filter((m) => m.category === "advisors");
  const staff = members.filter((m) => m.category !== "leadership" && m.category !== "advisors" && (filter === "all" || m.category === filter));
  const title = `${tp.title} ${tp.titleHighlight}`;

  const schema = [
    getOrgSchema(),
    getWebPageSchema("/team", tp.metaTitle, tp.metaDescription, "AboutPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema("/team", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.team || "Team", path: "/team/" },
    ]),
    getPersonSchema("Kaustubh Dhonde", "Chief Executive Officer", "https://www.autonxt.in/images/team/team/kaustubh.png"),
    getPersonSchema("Pankaj Goyal", "Co-Founder & COO", "https://www.autonxt.in/images/team/team/pankaj.png"),
    getPersonSchema("Gaurav Borkar", "Chief Financial Officer", "https://www.autonxt.in/images/team/team/gaurav.png"),
  ];

  return (
    <div className="min-h-screen w-full bg-background">
      <SEO title={tp.metaTitle} description={tp.metaDescription} url="/team" image="/images/team/team/kaustubh.png" schema={schema} />

      {/* ── HERO: the two leaders beside the title ── */}
      <section className="pb-14 pt-24 md:pb-24 md:pt-32">
        <div className="container mx-auto grid grid-cols-1 items-center gap-10 px-4 md:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl xl:text-7xl">
              <MaskText key={title} text={title} />
            </h1>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted-foreground md:text-lg">{tp.subtitle}</p>
            <Button asChild size="lg" className="mt-7 h-12 px-6 font-semibold"><a href="#team">{tp.seeTeam}</a></Button>
          </div>
          <ul className="grid grid-cols-2 gap-4 md:gap-6">
            {leaders.map((m, i) => (
              <motion.li
                key={m.slug}
                className={i % 2 ? "lg:mt-14" : ""}
                initial={cinematic ? { opacity: 0, y: 32 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.12 }}
              >
                <TeamCard member={m} large eager as="h2" />
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section id="team" className="scroll-mt-16 border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className={H2}><MaskText key={tp.ourTeam} text={tp.ourTeam} /></h2>
          <div role="group" aria-label={tp.filter} className="-mx-4 mb-8 mt-6 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:mx-0 md:mb-12 md:mt-8 md:flex-wrap md:px-0">
            {(["all", ...DEPARTMENTS] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
                className={`min-h-11 shrink-0 rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${filter === key ? "bg-foreground text-background" : "bg-muted text-foreground hover:bg-border"}`}
              >
                {tp.categories[key]}
              </button>
            ))}
          </div>
          <ul className="relative grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {staff.map((m) => (
                <motion.li
                  key={m.slug}
                  layout={cinematic ? "position" : false}
                  initial={cinematic ? { opacity: 0 } : false}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <TeamCard member={m} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </section>

      {/* ── ADVISORS ── */}
      <section className="border-t border-border bg-background py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className={H2}><MaskText key={tp.advisorsTitle} text={tp.advisorsTitle} /></h2>
          <ul className="mt-8 md:mt-12">
            {advisors.map((m) => (
              <li key={m.slug} className="group relative grid grid-cols-[96px_minmax(0,1fr)] gap-x-5 border-t border-foreground/15 py-6 md:grid-cols-[180px_minmax(0,4fr)_minmax(0,6fr)] md:items-center md:gap-x-10 md:py-8">
                <div className="aspect-[4/5] overflow-hidden rounded-xl bg-muted md:rounded-2xl"><Portrait member={m} /></div>
                <div className="self-center">
                  <h3 className="font-display text-xl font-semibold leading-tight tracking-tight text-foreground md:text-3xl">
                    <Link href={`/team/${m.slug}/`} className="transition-colors after:absolute after:inset-0 group-hover:text-primary focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-primary">{m.name}</Link>
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground md:text-base">{m.role}</p>
                </div>
                <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground max-md:col-span-2 max-md:mt-4">{m.shortBio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingScene
        film="x55s2"
        title={tp.ctaTitle}
        action={<Button asChild size="lg" className="h-12 px-7 font-semibold"><Link href="/careers">{tp.ctaButton} <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>}
      />
    </div>
  );
}
