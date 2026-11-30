import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OptimizedImg } from "@/components/ui/optimized-img";
import { Link } from "wouter";
import { Linkedin } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema,
  getPersonSchema
} from "@/lib/schema";
import { getLocalizedTeamMembers } from "@/data/teamData";

export default function Team() {
  const { t, lang } = useLang();
  const [mainTab, setMainTab] = useState<"team" | "advisors">("team");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const tp = t.teamPage;

  // Localized team members list
  const localizedMembers = useMemo(() => getLocalizedTeamMembers(lang), [lang]);

  // Localized tab labels
  const teamTabLabel = useMemo(() => {
    if (lang === "hi" || lang === "mr") return "AutoNxt टीम";
    if (lang === "te") return "AutoNxt బృందం";
    return "AutoNxt Team";
  }, [lang]);

  const advisorsTabLabel = useMemo(() => {
    if (lang === "hi") return "सलाहकार परिषद";
    if (lang === "mr") return "सल्लागार समिती";
    if (lang === "te") return "సలహా మండలి";
    return "Advisory Council";
  }, [lang]);

  const teamHeading = useMemo(() => {
    if (lang === "hi") return "हमारी टीम";
    if (lang === "mr") return "आमची टीम";
    if (lang === "te") return "మా బృందం";
    return "Our Team";
  }, [lang]);

  const advisorsHeading = useMemo(() => {
    if (lang === "hi") return "रणनीतिक सलाहकार बोर्ड";
    if (lang === "mr") return "स्ट्रॅटेजिक सल्लागार मंडळ";
    if (lang === "te") return "వ్యూహాత్మక సలహా మండలి";
    return "Strategic Advisory Board";
  }, [lang]);

  const teamCategoryTabs = useMemo(() => [
    { key: "all", label: (tp.categories?.all || "ALL").toUpperCase() },
    { key: "leadership", label: (tp.categories?.leadership || "LEADERSHIP").toUpperCase() },
    { key: "finance", label: (tp.categories?.finance || "FINANCE & STRATEGY").toUpperCase() },
    { key: "sales", label: (tp.categories?.sales || "SALES TEAM").toUpperCase() },
    { key: "service", label: (tp.categories?.service || "OFFICE OF THE CEO").toUpperCase() },
    { key: "powertrain", label: (tp.categories?.powertrain || "POWERTRAIN & BATTERY").toUpperCase() },
    { key: "robotics", label: (tp.categories?.robotics || "ROBOTICS & SOFTWARE").toUpperCase() },
    { key: "software", label: (tp.categories?.software || "SOFTWARE").toUpperCase() },
    { key: "manufacturing", label: (tp.categories?.manufacturing || "PLANT & MANUFACTURING").toUpperCase() },
  ], [tp]);

  const filteredMembers = useMemo(() => {
    if (mainTab === "advisors") {
      return localizedMembers.filter((m) => m.category === "advisors");
    }
    const coreTeam = localizedMembers.filter((m) => m.category !== "advisors");
    if (selectedCategory === "all") {
      return coreTeam;
    }
    return coreTeam.filter((m) => m.category === selectedCategory);
  }, [mainTab, selectedCategory, localizedMembers]);

  // SEO Schemas
  const teamSchemas = [
    getOrgSchema(),
    getWebPageSchema(
      "/team",
      tp.metaTitle,
      tp.metaDescription,
      "AboutPage",
      "https://www.autonxt.in/#organization",
      lang
    ),
    getBreadcrumbSchema("/team", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.team || "Team", path: "/team/" },
    ]),
    getPersonSchema("Kaustubh Dhonde", "Chief Executive Officer", "https://www.autonxt.in/images/team/team/kaustubh.png"),
    getPersonSchema("Pankaj Goyal", "Co-Founder & COO", "https://www.autonxt.in/images/team/team/pankaj.png"),
    getPersonSchema("Gaurav Borkar", "Chief Financial Officer", "https://www.autonxt.in/images/team/team/gaurav.png"),
  ];

  return (
    <div className="w-full min-h-screen bg-[#f8fafc] text-foreground font-sans selection:bg-primary/20">
      <SEO
        title={tp.metaTitle}
        description={tp.metaDescription}
        url="/team"
        image="/images/team/team/kaustubh.png"
        schema={teamSchemas}
      />

      {/* ── EMERALD VC STYLE TOP TABS & TEAM GRID ── */}
      <section className="pt-28 md:pt-36 pb-14 md:pb-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-7xl">

          {/* Top 2 Main Tabs: AutoNxt Team vs Advisory Council (Exact Emerald VC Layout & Styling) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto mb-12 sm:mb-16">
            <button
              type="button"
              onClick={() => {
                setMainTab("team");
                setSelectedCategory("all");
              }}
              className={`w-full py-4 sm:py-5 px-6 rounded-none text-lg sm:text-xl transition-all duration-200 cursor-pointer text-center ${
                mainTab === "team"
                  ? "bg-[#f0f4f8] text-[#163747] border-2 border-[#163747] shadow-xs font-medium"
                  : "bg-transparent hover:bg-slate-100/60 text-slate-400 hover:text-slate-600 border border-slate-200 font-light"
              }`}
            >
              {teamTabLabel}
            </button>
            <button
              type="button"
              onClick={() => {
                setMainTab("advisors");
                setSelectedCategory("all");
              }}
              className={`w-full py-4 sm:py-5 px-6 rounded-none text-lg sm:text-xl transition-all duration-200 cursor-pointer text-center ${
                mainTab === "advisors"
                  ? "bg-[#f0f4f8] text-[#163747] border-2 border-[#163747] shadow-xs font-medium"
                  : "bg-transparent hover:bg-slate-100/60 text-slate-400 hover:text-slate-600 border border-slate-200 font-light"
              }`}
            >
              {advisorsTabLabel}
            </button>
          </div>

          {/* Section Heading & Subtitle (Exact Emerald VC Typography) */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-[42px] font-normal text-[#163747] tracking-tight mb-3">
              {mainTab === "team" ? teamHeading : advisorsHeading}
            </h1>
            <p className="text-slate-600 text-xs sm:text-[14.5px] leading-relaxed max-w-2xl mx-auto font-light">
              {mainTab === "team"
                ? tp.teamSubtitle || "World-class talent designing, building, and perfecting high-torque electric tractors."
                : tp.advisorsSubtitle || "Distinguished automotive pioneers and strategic leaders guiding AutoNxt's technology roadmap, industrial scaling, and global governance."}
            </p>
          </div>

          {/* Sub-Filter Category Tabs (Emerald VC Style - directly below Heading) */}
          {mainTab === "team" && (
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-10 mb-12 sm:mb-14 border-b border-slate-200 pb-3">
              {teamCategoryTabs.map((tab) => {
                const isSelected = selectedCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setSelectedCategory(tab.key)}
                    className={`relative text-[11px] sm:text-xs tracking-[0.15em] uppercase transition-colors duration-200 cursor-pointer pb-2.5 ${
                      isSelected
                        ? "text-[#00A859] font-bold"
                        : "text-slate-500 font-medium hover:text-slate-900"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isSelected && (
                      <motion.div
                        layoutId="team-active-tab-underline"
                        className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#00A859]"
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Emerald VC 5-Column Grid */}
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-4.5 xl:gap-5"
          >
            <AnimatePresence>
              {filteredMembers.map((member, i) => (
                <motion.div
                  layout
                  key={member.slug}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: (i % 5) * 0.03 }}
                >
                  <Link
                    href={`/team/${member.slug}/`}
                    className="group bg-[#163747] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1 block h-full select-none"
                    data-testid={`team-card-${member.slug}`}
                  >
                    {/* Portrait Photo with Exact Emerald VC Slate-Blue Studio Backdrop */}
                    <div className="relative w-full aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#9cb0c7] via-[#8ea0b6] to-[#7f91a6]">
                      <OptimizedImg
                        src={member.img}
                        alt={member.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 relative z-10"
                        style={{ objectPosition: member.objectPosition ?? "50% 15%" }}
                        loading="lazy"
                        decoding="async"
                        disableWebp={true}
                      />
                      {/* Subtle studio gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#163747]/20 via-transparent to-white/10 z-10 pointer-events-none" />

                      {/* Quick LinkedIn Button */}
                      <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                          title={tp.connectLinkedIn}
                          aria-label={`${tp.connectLinkedIn} with ${member.name}`}
                        >
                          <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </a>
                      </div>
                    </div>

                    {/* Dark Petrol-Slate Name & Role Badge Box (Exact Emerald VC Match) */}
                    <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-start bg-[#163747] text-white group-hover:bg-[#1a4255] transition-colors">
                      <h3 className="font-bold text-[13.5px] sm:text-[14.5px] leading-snug tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-[11px] sm:text-[12px] text-[#a8c0cf] font-normal leading-snug mt-1 line-clamp-2">
                        {member.role}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

