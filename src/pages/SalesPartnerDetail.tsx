import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  Mail,
  Phone,
  Building2,
  MapPin,
  Shield,
  Award,
  FileText,
  Landmark,
  TrendingUp,
  Users,
  CheckCircle,
  Send,
  Loader2,
  AlertCircle,
  ChevronRight,
  Handshake,
  Sparkles,
  ExternalLink,
  HelpCircle,
} from "lucide-react";
import { submitBooking } from "@/api/bookings";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema,
} from "@/lib/schema";
import { BlurDivider } from "@/components/ui/blur-divider";

export default function SalesPartnerDetail() {
  const { t, lang } = useLang();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Contact form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    district: "",
    inquiryType: "Dealership Onboarding",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await submitBooking({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `[Maharashtra Sales Partner - One AK Next] ${formData.inquiryType} — ${formData.city}`,
        message: `Inquiry Type: ${formData.inquiryType}\nCity/Town: ${formData.city}\nDistrict: ${formData.district}\n\nMessage:\n${formData.message}`,
        preferredDate: "",
        location: `${formData.city}, Maharashtra`,
        type: "DEALER",
      });
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        city: "",
        district: "",
        inquiryType: "Dealership Onboarding",
        message: "",
      });
    } catch {
      setError("Failed to send your inquiry. Please email directly at oneaknext@gmail.com");
    } finally {
      setLoading(false);
    }
  };

  const keyResponsibilities = [
    {
      title: "Dealer Development & Onboarding",
      shortDesc: "Expanding the authorized retail footprint across Maharashtra.",
      fullDesc:
        "Actively identifying, vetting, and onboarding forward-looking automotive and agricultural equipment dealers to represent AutoNxt in high-potential rural and peri-urban districts.",
      icon: Building2,
      points: [
        "Regional dealer prospect screening & site evaluation",
        "Commercial structuring & franchise agreement facilitation",
        "Dealer team training & showroom launch coordination",
      ],
    },
    {
      title: "Subsidy Facilitation",
      shortDesc: "Navigating state & central electric farm vehicle incentives.",
      fullDesc:
        "Providing specialized guidance to customers and channel partners to streamline government agricultural EV subsidy documentation, submission, and follow-up.",
      icon: FileText,
      points: [
        "Central & Maharashtra state EV subsidy navigation",
        "Document preparation and compliance verification",
        "Expedited liaison with designated regulatory portals",
      ],
    },
    {
      title: "B2G & Institutional Sales",
      shortDesc: "Public sector, municipal & corporate fleet adoption.",
      fullDesc:
        "Engaging directly with Maharashtra government bodies, agricultural universities, sugar cooperatives, APMCs, and industrial parks for sustainable fleet transition.",
      icon: Landmark,
      points: [
        "Government procurement & tender participation support",
        "Sugar mills, agro-estates & industrial haulage solutions",
        "Structured green mobility proposals for institutions",
      ],
    },
    {
      title: "Market Development",
      shortDesc: "Accelerating clean mobility awareness and adoption.",
      fullDesc:
        "Driving high-impact regional outreach campaigns, live farm field trials, village demonstrations, and local agri-expo showcases to introduce EV tractor technology.",
      icon: TrendingUp,
      points: [
        "On-ground live tractor trials in agricultural belts",
        "Farmer workshops and cost-saving ROI demonstrations",
        "Strategic regional marketing across Maharashtra",
      ],
    },
    {
      title: "Customer & Channel Support",
      shortDesc: "End-to-end partner success and customer delight.",
      fullDesc:
        "Serving as the responsive local bridge between AutoNxt headquarters and Maharashtra stakeholders, ensuring quick resolution of queries and strong ecosystem collaboration.",
      icon: Users,
      points: [
        "Dedicated point of contact for Maharashtra channel partners",
        "After-sales coordination & parts escalation liaison",
        "Customer satisfaction monitoring & feedback loops",
      ],
    },
  ];

  const schemas = [
    getOrgSchema(),
    getWebPageSchema(
      "/dealer/one-ak",
      "One AK Next – Authorized Sales Partner, Maharashtra | AutoNxt Automation",
      "Official profile of One AK Next, authorized Sales Partner of AutoNxt Automation for Maharashtra. Supporting dealer onboarding, subsidy facilitation, B2G and clean tractor adoption.",
      "AboutPage",
      "https://www.autonxt.in/#organization",
      lang
    ),
    getBreadcrumbSchema("/dealer/one-ak", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.dealer || "Become a Dealer", path: "/dealer" },
      { name: "One AK Next (Maharashtra)", path: "/dealer/one-ak" },
    ]),
  ];

  return (
    <div className="w-full min-h-screen bg-background text-foreground selection:bg-primary/20">
      <SEO
        title="One AK Next – Authorized Sales Partner, Maharashtra | AutoNxt Electric Tractors"
        description="Official profile of One AK Next, authorized Sales Partner of AutoNxt Automation for Maharashtra. Expanding dealer onboarding, subsidy facilitation, B2G & electric tractor adoption."
        url="/dealer/one-ak"
        image="/images/team/dealer/sindhe.png"
        schema={schemas}
      />

      {/* ── BREADCRUMB HEADER ── */}
      <section className="pt-28 pb-6 bg-muted/20 border-b border-border/40">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/dealer"
              className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-muted-foreground hover:text-primary transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-primary" />
              <span>Back to Authorized Network</span>
            </Link>

            <nav className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
              <Link href="/" className="hover:text-foreground transition-colors">
                {t.nav.home}
              </Link>
              <ChevronRight className="w-3 h-3 text-muted-foreground/50" />
              <Link href="/dealer" className="hover:text-foreground transition-colors">
                Authorized Network
              </Link>
              <ChevronRight className="w-3 h-3 text-muted-foreground/50" />
              <span className="text-foreground font-semibold">
                One AK Next (Maharashtra)
              </span>
            </nav>
          </div>
        </div>
      </section>

      {/* ── HERO PROFILE SECTION (MATCHING DEALER HERO SECTION EXACTLY) ── */}
      <section className="py-4 md:py-6 relative overflow-hidden bg-background">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-primary/5 rounded-full blur-2xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
          {/* Top subtle bar matching Dealer.tsx hero */}
          <div className="flex items-center justify-between gap-4 mb-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Authorized Channel Spotlight</span>
            </div>
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Maharashtra Regional Partner
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white dark:bg-card border border-slate-200 dark:border-border rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">

              {/* LEFT SIDE: DEALER IMAGE + QUOTE OVERLAY */}
              <div className="lg:col-span-5 relative flex flex-col bg-slate-100 dark:bg-muted/20 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-border overflow-hidden">
                <div className="relative w-full h-full min-h-[320px] sm:min-h-[380px] lg:min-h-0 flex-1 overflow-hidden group">
                  <img
                    src="/images/team/dealer/sindhe.png"
                    alt="Abhishek Pramod Shinde – One AK Next"
                    className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-700"
                  />

                  {/* Overlaid Translucent Quote Box (Bottom-Left) */}
                  <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-[310px] bg-black/70 backdrop-blur-md text-white rounded-xl p-3 sm:p-3.5 border border-white/15 shadow-lg">
                    <div className="text-2xl font-serif text-white/80 leading-none mb-0.5 select-none">“</div>
                    <p className="text-xs sm:text-[13px] text-white/95 leading-snug font-medium">
                      AutoNxt Automation is not just building electric tractors, it is building a cleaner, smarter, and more sustainable tomorrow.
                    </p>
                    <div className="text-[10px] sm:text-[11px] text-white/75 mt-1.5 font-medium tracking-wide">
                      — Abhishek Pramod Shinde, One AK Next
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE: DEALER DETAILS, CONTACT & ACTIONS */}
              <div className="lg:col-span-7 p-5 sm:p-6 lg:py-5 lg:px-7 flex flex-col justify-between">
                <div>
                  {/* Top Status Row */}
                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 dark:border-border/60">
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Active Partner</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs font-medium">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      <span>Maharashtra, India</span>
                    </div>
                  </div>

                  {/* Partner Name & Subtitle */}
                  <div className="mt-2.5">
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                      Abhishek Pramod Shinde
                    </h1>
                    <p className="text-primary font-bold text-sm sm:text-base mt-0.5">
                      One AK Next – Sales Partner, Maharashtra
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5 mt-1.5">
                      <span className="text-slate-500 dark:text-slate-400 font-medium text-xs">
                        Authorised AutoNxt Sales Partner
                      </span>
                      <span className="inline-flex items-center gap-1 bg-red-50 dark:bg-red-950/40 text-primary dark:text-red-400 border border-red-200/80 dark:border-red-900/60 px-2 py-0.5 rounded-md text-[11px] font-bold">
                        <CheckCircle className="w-3 h-3 fill-primary text-white" />
                        Verified Partner
                      </span>
                    </div>
                  </div>

                  {/* Comprehensive Narrative Text */}
                  <div className="space-y-2 text-slate-600 dark:text-slate-300 text-xs sm:text-[13px] leading-relaxed mt-3">
                    <p>
                      One AK Next is an authorized Sales Partner of AutoNxt Automation for the state of Maharashtra, supporting the expansion and adoption of AutoNxt’s electric tractor solutions across the region.
                    </p>
                    <p>
                      One AK Next works closely with AutoNxt to develop the Maharashtra market through dealer identification and onboarding, sales network development, customer engagement, and institutional and B2G sales. The team also supports eligible customers and channel partners in navigating applicable government subsidy schemes, documentation, and coordination required for subsidy-related processes.
                    </p>
                    <p>
                      With a focus on building a strong local ecosystem for electric tractors, One AK Next helps connect AutoNxt with dealers, government departments, institutions, enterprises, and end customers across Maharashtra, enabling wider adoption of clean, cost-efficient and intelligent electric mobility solutions.
                    </p>
                  </div>

                  {/* Key Responsibilities */}
                  <div className="pt-2.5 mt-2.5 border-t border-slate-200/70 dark:border-border/70">
                    <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>Key Responsibilities:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Dealer Development & Onboarding",
                        "Subsidy Facilitation",
                        "B2G & Institutional Sales",
                        "Market Development",
                        "Customer & Channel Support",
                      ].map((resp, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-red-50/70 dark:bg-red-950/30 border border-red-200/60 dark:border-red-900/50 text-[11px] font-medium text-slate-800 dark:text-slate-200"
                        >
                          {resp}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contact Details (Right Side - 2 Rows) */}
                  <div className="pt-2.5 mt-2.5 border-t border-slate-200/70 dark:border-border/70 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                      <a
                        href="tel:+919867084149"
                        className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="font-semibold">+91 98670 84149</span>
                      </a>
                      <a
                        href="mailto:oneaknext@gmail.com"
                        className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-primary transition-colors truncate"
                      >
                        <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="truncate">oneaknext@gmail.com</span>
                      </a>
                      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                        <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>Maharashtra, India</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                        <Globe className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="font-medium truncate">www.autonxt.in/dealer/one-ak</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom 2 CTA Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 mt-3 border-t border-slate-200/80 dark:border-border/80">
                    <button
                      onClick={() => {
                        const inquiryEl = document.getElementById("partner-inquiry");
                        if (inquiryEl) {
                          inquiryEl.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-2.5 sm:py-3 px-5 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-primary/20 transition-all cursor-pointer text-sm group"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Inquiry to One AK Next</span>
                    </button>

                    <a
                      href="tel:+919867084149"
                      className="w-full bg-white dark:bg-card hover:bg-red-50 dark:hover:bg-red-950/20 text-primary border-2 border-primary font-bold py-2.5 sm:py-3 px-5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      <BlurDivider />

      {/* ── KEY RESPONSIBILITIES SECTION ── */}
      <section className="py-16 md:py-24 bg-muted/20 relative">
        <div className="container mx-auto px-4 md:px-8 relative z-10">

          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-3.5 py-1 text-primary text-xs font-bold uppercase tracking-wider mb-4">
              <Award className="w-3.5 h-3.5" />
              <span>Core Mandate & Operations</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Key Responsibilities & Capabilities
            </h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              How One AK Next empowers dealership networks, institutional buyers, and farmers across Maharashtra.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyResponsibilities.map((resp, idx) => {
              const Icon = resp.icon;
              return (
                <motion.div
                  key={idx}
                  className="bg-card rounded-2xl border border-border p-6 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all flex flex-col justify-between group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>

                    <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {resp.title}
                    </h3>

                    <p className="text-xs text-primary font-semibold mb-3">
                      {resp.shortDesc}
                    </p>

                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                      {resp.fullDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/60">
                    <ul className="space-y-2">
                      {resp.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      <BlurDivider />

      {/* ── MAHARASHTRA DISTRICTS & ECOSYSTEM ── */}
      <section className="py-16 bg-background relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="bg-gradient-to-br from-card via-card to-primary/5 rounded-3xl border border-border p-8 md:p-12 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Statewide Network Development</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                  Building Maharashtra's Clean Agricultural Future
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  From Western Maharashtra’s sugarcane belt to the cotton & soybean farming hubs of Marathwada and Vidarbha, One AK Next is actively establishing authorized dealerships, service points, and institutional partnerships.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    "Pune", "Nashik", "Satara", "Kolhapur", "Sangli", "Solapur",
                    "Ahmednagar", "Aurangabad (Chhatrapati Sambhajinagar)",
                    "Nagpur", "Amravati", "Jalgaon", "Latur", "Nanded"
                  ].map((district, dIdx) => (
                    <span
                      key={dIdx}
                      className="text-xs font-semibold px-3 py-1 rounded-lg bg-muted/60 text-foreground border border-border"
                    >
                      {district}
                    </span>
                  ))}
                  <span className="text-xs font-bold text-primary px-3 py-1 rounded-lg bg-primary/10 border border-primary/20">
                    + All 36 Districts
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 bg-card/90 rounded-2xl border border-primary/20 p-6 space-y-4 shadow-sm">
                <h4 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span>Maharashtra Sales & Network Operations</span>
                </h4>
                <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-2 text-xs">
                  <div className="font-bold text-sm text-foreground">One AK Next</div>
                  <div className="text-muted-foreground">
                    Regional Sales Partner for Maharashtra • Expanding network across 36 Districts
                  </div>
                  <div className="pt-2 flex flex-wrap gap-4 text-foreground/80 font-medium">
                    <span>📞 +91 98670 84149</span>
                    <span>DAC: MH-SP-ONE-AK</span>
                  </div>
                </div>
                <Link
                  href="/dealer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                >
                  <span>Explore Dealer Network</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      <BlurDivider />

      {/* ── PARTNER INQUIRY FORM ── */}
      <section id="partner-inquiry" className="py-20 bg-muted/20 relative">
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-4xl">

          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
              <Mail className="w-3.5 h-3.5" />
              <span>Connect with One AK Next</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Inquire for Maharashtra Operations
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              Submit your inquiry below or email directly to{" "}
              <a href="mailto:oneaknext@gmail.com" className="text-primary font-bold hover:underline">
                oneaknext@gmail.com
              </a>
            </p>
          </div>

          <div className="bg-card rounded-3xl border border-border p-8 md:p-12 shadow-lg">
            {success ? (
              <motion.div
                className="text-center py-8"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                  Inquiry Received!
                </h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8 leading-relaxed">
                  Thank you for reaching out to One AK Next and AutoNxt Automation. Our Maharashtra partner representative will contact you within 24–48 hours.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer text-sm"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Patil"
                      className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-2">
                      Phone / WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-2">
                      Inquiry Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
                    >
                      <option value="Dealership Onboarding">Dealership Onboarding in Maharashtra</option>
                      <option value="Subsidy Assistance">Subsidy & Documentation Assistance</option>
                      <option value="B2G & Institutional Sales">B2G & Institutional Fleet Procurement</option>
                      <option value="Customer Purchase">Farmer / Commercial Purchase</option>
                      <option value="Other Partnership">Other Partnership Opportunity</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-2">
                      City / Taluka <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Baramati, Satara, Niphad"
                      className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-2">
                      District (Maharashtra) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="district"
                      required
                      value={formData.district}
                      onChange={handleChange}
                      placeholder="e.g. Pune, Nashik, Kolhapur"
                      className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-2">
                    Message / Business Details
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your requirement, existing dealership experience, or institutional tractor demand..."
                    className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 resize-none"
                  />
                </div>

                {error && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all cursor-pointer disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry to One AK Next</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
