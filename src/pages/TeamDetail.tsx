import { useEffect, useMemo } from "react";
import { Link } from "wouter";
import { OptimizedImg } from "@/components/ui/optimized-img";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Linkedin,
  Mail,
  Phone,
  Users,
  ChevronRight
} from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema,
  getPersonSchema
} from "@/lib/schema";
import {
  getLocalizedTeamMember,
  getLocalizedTeamMembers,
  getMemberEmail,
  TeamMemberProfile
} from "@/data/teamData";

export default function TeamDetail({ params }: { params: { slug: string } }) {
  const { t, lang } = useLang();
  const slug = params?.slug ?? "kaustubh-dhonde";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  // Localized current member
  const member: TeamMemberProfile | undefined = useMemo(() => {
    return getLocalizedTeamMember(slug, lang);
  }, [slug, lang]);

  // Localized related other members (5 items for Emerald 5-col grid)
  const otherMembers = useMemo(() => {
    return getLocalizedTeamMembers(lang).filter((m) => m.slug !== slug).slice(0, 5);
  }, [slug, lang]);

  // Member email
  const memberEmail = useMemo(() => {
    if (!member) return "contact@autonxt.in";
    return getMemberEmail(member);
  }, [member]);

  // UI Localized Strings
  const backText = useMemo(() => {
    if (lang === "hi") return "सभी टीम सदस्यों पर वापस जाएं";
    if (lang === "mr") return "सर्व टीम सदस्यांकडे परत जा";
    if (lang === "te") return "అన్ని బృంద సభ్యుల వద్దకు తిరిగి వెళ్ళు";
    return "Back to All Team Members";
  }, [lang]);

  const locationLabel = useMemo(() => {
    if (lang === "hi" || lang === "mr") return "स्थान";
    if (lang === "te") return "ప్రాంతం";
    return "LOCATION";
  }, [lang]);

  const languagesLabel = useMemo(() => {
    if (lang === "hi") return "भाषाएं";
    if (lang === "mr") return "भाषा";
    if (lang === "te") return "భాషలు";
    return "LANGUAGES";
  }, [lang]);

  const languagesVal = useMemo(() => {
    if (member?.languages) return member.languages;
    if (lang === "hi") return "अंग्रेजी, हिंदी, मराठी";
    if (lang === "mr") return "इंग्रजी, हिंदी, मराठी";
    if (lang === "te") return "ఇంగ్లీష్, హిందీ, మరాఠీ";
    return "English, Hindi, Marathi";
  }, [lang, member?.languages]);

  const departmentLabel = useMemo(() => {
    if (lang === "hi" || lang === "mr") return "विभाग";
    if (lang === "te") return "విభాగం";
    return "DEPARTMENT";
  }, [lang]);

  const qualificationLabel = useMemo(() => {
    if (lang === "hi") return "योग्यता";
    if (lang === "mr") return "पात्रता";
    if (lang === "te") return "అర్హత";
    return "QUALIFICATION";
  }, [lang]);

  const contactLabel = useMemo(() => {
    if (!member) return "";
    if (lang === "hi") return `${member.name.toUpperCase()} से संपर्क करें`;
    if (lang === "mr") return `${member.name.toUpperCase()} यांच्याशी संपर्क साधा`;
    if (lang === "te") return `${member.name.toUpperCase()} తో సంప్రదించండి`;
    return `CONTACT ${member.name.toUpperCase()}`;
  }, [member, lang]);

  const exploreTitle = useMemo(() => {
    if (lang === "hi") return "अधिक टीम प्रोफाइल देखें";
    if (lang === "mr") return "इतर टीम प्रोफाईल पहा";
    if (lang === "te") return "మరిన్ని బృంద ప్రొఫైల్స్ చూడండి";
    return "Explore More Team Profiles";
  }, [lang]);

  const viewDirectoryText = useMemo(() => {
    if (lang === "hi") return "पूरी टीम डायरेक्टरी देखें";
    if (lang === "mr") return "संपूर्ण टीम सूची पहा";
    if (lang === "te") return "పూర్తి బృంద జాబితా చూడండి";
    return "View Full Team Directory";
  }, [lang]);

  const autoNxtTeamBadge = useMemo(() => {
    if (lang === "hi" || lang === "mr") return "AutoNxt टीम";
    if (lang === "te") return "AutoNxt బృందం";
    return "AutoNxt Team";
  }, [lang]);

  // If member not found, render fallback
  if (!member) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#f4f5f7] px-4">
        <div className="text-center max-w-md bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2 font-display">Team Profile Not Found</h2>
          <p className="text-slate-600 mb-6 text-sm">
            The team member profile you are looking for is unavailable or has been relocated.
          </p>
          <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-primary/20">
            <Link href="/team/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              <span>Back to Team Directory</span>
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  // SEO Schemas
  const schemas = [
    getOrgSchema(),
    getWebPageSchema(
      `/team/${member.slug}`,
      `${member.name} - ${member.role} | AutoNxt`,
      member.shortBio,
      "AboutPage",
      "https://www.autonxt.in/#organization",
      lang
    ),
    getBreadcrumbSchema(`/team/${member.slug}`, [
      { name: t.nav.home, path: "/" },
      { name: t.nav.team || "Team", path: "/team/" },
      { name: member.name, path: `/team/${member.slug}/` },
    ]),
    getPersonSchema(member.name, member.role, `https://www.autonxt.in${member.img}`, [member.linkedinUrl]),
  ];

  return (
    <div className="w-full min-h-screen bg-[#f4f5f7] text-foreground font-sans selection:bg-primary/20">
      <SEO
        title={`${member.name} - ${member.role} | AutoNxt Innovation Team`}
        description={member.shortBio}
        url={`/team/${member.slug}`}
        image={member.img}
        schema={schemas}
      />

      {/* ── EXECUTIVE PROFILE HERO SECTION (100% SCREEN-FIT FOR ALL MEMBERS) ── */}
      <section className="pt-20 sm:pt-20 pb-6 md:pb-8 bg-transparent">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-6xl">
          {/* Compact Top Navigation Bar */}
          <div className="flex items-center justify-between pb-2 text-xs">
            <Link
              href="/team/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-primary transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform text-slate-500 group-hover:text-primary" />
              <span>{backText}</span>
            </Link>

            <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-400 font-medium">
              <Link href="/" className="hover:text-slate-700 transition-colors">{t.nav.home}</Link>
              <span>/</span>
              <Link href="/team/" className="hover:text-slate-700 transition-colors">{t.nav.team || "Team"}</Link>
              <span>/</span>
              <span className="text-slate-900 font-semibold">{member.name}</span>
            </div>
          </div>

          {/* Emerald VC Style Executive Profile Card */}
          <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-slate-200/90 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">

              {/* Left Column: Clean Typography & Narrative Profile (8 cols) */}
              <div className="lg:col-span-8 p-5 sm:p-6 md:p-7 flex flex-col justify-start relative">

                {/* Emerald Signature Curved Accent Graphic */}
                <div className="absolute top-5 -left-3 hidden sm:block pointer-events-none">
                  <svg width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M10 32C10 18.7452 20.7452 8 34 8H36V16C26.0589 16 18 24.0589 18 34V36H10V32Z"
                      fill="#163747"
                    />
                  </svg>
                </div>

                <div className="space-y-3 lg:space-y-3.5">
                  {/* Name & Title Header */}
                  <div>
                    <h1 className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold font-sans text-slate-900 tracking-tight leading-tight mb-0.5">
                      {member.name}
                    </h1>
                    <p className="text-sm sm:text-base lg:text-lg font-semibold text-[#163747] leading-snug">
                      {member.role}
                    </p>
                  </div>

                  {/* Clean Narrative Biography (Compact 3-paragraph format) */}
                  <div className="space-y-1.5 text-slate-600 text-[12px] sm:text-[12.5px] lg:text-[13px] leading-relaxed max-w-2xl">
                    {member.fullBio.map((paragraph, idx) => (
                      <p key={idx}>
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Metadata Grid (Location, Languages, Department, Qualification in 1 row) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 pt-2.5 border-t border-slate-100 max-w-2xl">
                    <div>
                      <span className="block text-[9.5px] font-extrabold uppercase tracking-wider text-slate-900 mb-0.5">
                        {locationLabel}
                      </span>
                      <span className="text-xs text-slate-600 font-medium leading-tight block">
                        {member.location}
                      </span>
                    </div>

                    <div>
                      <span className="block text-[9.5px] font-extrabold uppercase tracking-wider text-slate-900 mb-0.5">
                        {languagesLabel}
                      </span>
                      <span className="text-xs text-slate-600 font-medium leading-tight block">
                        {languagesVal}
                      </span>
                    </div>

                    <div>
                      <span className="block text-[9.5px] font-extrabold uppercase tracking-wider text-slate-900 mb-0.5">
                        {departmentLabel}
                      </span>
                      <span className="text-xs text-slate-600 font-medium leading-tight block">
                        {member.categoryLabel}
                      </span>
                    </div>

                    {member.qualification && (
                      <div>
                        <span className="block text-[9.5px] font-extrabold uppercase tracking-wider text-slate-900 mb-0.5">
                          {qualificationLabel}
                        </span>
                        <span className="text-xs text-slate-600 font-medium leading-tight block">
                          {member.qualification}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Contact Section */}
                <div className="pt-2.5 mt-2.5 border-t border-slate-100">
                  <span className="block text-[9.5px] font-extrabold uppercase tracking-wider text-slate-900 mb-1.5">
                    {contactLabel}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* LinkedIn Button */}
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#163747] hover:bg-[#0A66C2] text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-all shadow-xs hover:scale-105"
                      title={`Connect with ${member.name} on LinkedIn`}
                    >
                      <div className="w-3.5 h-3.5 rounded-full bg-white/20 flex items-center justify-center">
                        <Linkedin className="w-2 text-white" />
                      </div>
                      <span>LinkedIn</span>
                    </a>

                    {/* Email Button */}
                    <a
                      href={`mailto:${memberEmail}`}
                      className="inline-flex items-center gap-1.5 bg-[#163747] hover:bg-[#1f4b61] text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-all shadow-xs hover:scale-105"
                      title={`Send message to ${member.name}`}
                    >
                      <div className="w-3.5 h-3.5 rounded-full bg-white/20 flex items-center justify-center">
                        <Mail className="w-2 text-white" />
                      </div>
                      <span>{memberEmail}</span>
                    </a>

                    {/* Office Phone Button */}
                    <a
                      href="tel:+912225430000"
                      className="inline-flex items-center gap-1.5 bg-[#163747] hover:bg-[#1f4b61] text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-all shadow-xs hover:scale-105"
                      title="Call AutoNxt Office"
                    >
                      <div className="w-3.5 h-3.5 rounded-full bg-white/20 flex items-center justify-center">
                        <Phone className="w-2 text-white" />
                      </div>
                      <span>Thane HQ</span>
                    </a>
                  </div>
                </div>

              </div>

              {/* Right Column: Edge-to-Edge Portrait Photo (4 cols) */}
              <div className="lg:col-span-4 relative w-full min-h-[260px] sm:min-h-[300px] lg:min-h-0 overflow-hidden bg-gradient-to-b from-[#9cb0c7] via-[#8ea0b6] to-[#7f91a6]">
                <OptimizedImg
                  src={member.img}
                  alt={member.name}
                  className="absolute inset-0 w-full h-full object-cover z-10"
                  style={{ objectPosition: member.objectPosition ?? "50% 15%" }}
                  loading="eager"
                  decoding="async"
                  disableWebp={true}
                />
                {/* Subtle studio gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#163747]/20 via-transparent to-white/10 pointer-events-none z-10" />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── EXPLORE MORE TEAM PROFILES (EMERALD VC 5-COLUMN GRID) ── */}
      <section className="py-14 md:py-20 bg-[#f4f5f7]">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                <Users className="w-3.5 h-3.5" />
                <span>{autoNxtTeamBadge}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {exploreTitle}
              </h2>
            </div>

            <Button asChild variant="ghost" className="text-primary hover:text-primary/90 font-bold text-sm p-0 h-auto self-start sm:self-auto">
              <Link href="/team/">
                <span>{viewDirectoryText}</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-4.5 xl:gap-5">
            {otherMembers.map((other) => (
              <Link
                key={other.slug}
                href={`/team/${other.slug}/`}
                className="group bg-[#163747] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1 block h-full select-none"
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#9cb0c7] via-[#8ea0b6] to-[#7f91a6]">
                  <OptimizedImg
                    src={other.img}
                    alt={other.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 relative z-10"
                    style={{ objectPosition: other.objectPosition ?? "50% 15%" }}
                    loading="lazy"
                    decoding="async"
                    disableWebp={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#163747]/20 via-transparent to-white/10 pointer-events-none z-10" />

                  {/* Quick LinkedIn Button */}
                  <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
                    <a
                      href={other.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      title={`Connect with ${other.name}`}
                      aria-label={`Connect with ${other.name}`}
                    >
                      <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-start bg-[#163747] text-white group-hover:bg-[#1a4255] transition-colors">
                  <h3 className="font-bold text-[13.5px] sm:text-[14.5px] leading-snug tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                    {other.name}
                  </h3>
                  <p className="text-[11px] sm:text-[12px] text-[#a8c0cf] font-normal leading-snug mt-1 line-clamp-2">
                    {other.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
