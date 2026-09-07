import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowLeft,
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
        subject: `[Maharashtra Sales Partner - One AK] ${formData.inquiryType} — ${formData.city}`,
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
      "One AK – Authorized Sales Partner, Maharashtra | AutoNxt Automation",
      "Official profile of One AK, authorized Sales Partner of AutoNxt Automation for Maharashtra. Supporting dealer onboarding, subsidy facilitation, B2G and clean tractor adoption.",
      "AboutPage",
      "https://www.autonxt.in/#organization",
      lang
    ),
    getBreadcrumbSchema("/dealer/one-ak", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.dealer || "Become a Dealer", path: "/dealer" },
      { name: "One AK (Maharashtra)", path: "/dealer/one-ak" },
    ]),
  ];

  return (
    <div className="w-full min-h-screen bg-background text-foreground selection:bg-primary/20">
      <SEO
        title="One AK – Authorized Sales Partner, Maharashtra | AutoNxt Electric Tractors"
        description="Official profile of One AK, authorized Sales Partner of AutoNxt Automation for Maharashtra. Expanding dealer onboarding, subsidy facilitation, B2G & electric tractor adoption."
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
                One AK (Maharashtra)
              </span>
            </nav>
          </div>
        </div>
      </section>

      {/* ── HERO PROFILE SECTION ── */}
      <section className="py-12 md:py-20 relative overflow-hidden bg-background">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-primary/5 rounded-full blur-2xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="bg-card rounded-3xl border border-border/80 shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              
              {/* Left: Professional Portrait Column (4 cols) */}
              <div className="lg:col-span-4 bg-muted/30 p-6 md:p-8 flex flex-col justify-between items-center border-b lg:border-b-0 lg:border-r border-border/60">
                <div className="w-full flex flex-col items-center">
                  <div className="relative w-full max-w-[280px] rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl group">
                    <img
                      src="/images/team/dealer/sindhe.png"
                      alt="One AK – Sales Partner, Maharashtra"
                      className="w-full h-auto aspect-[4/5] object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-primary/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                      <CheckCircle className="w-3 h-3" />
                      <span>Verified Partner</span>
                    </div>
                  </div>

                  <div className="mt-5 text-center">
                    <h2 className="font-display text-xl font-bold text-foreground">
                      One AK
                    </h2>
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider mt-1">
                      Sales Partner, Maharashtra
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mt-2 bg-background px-3 py-1 rounded-full border border-border">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>Maharashtra, India</span>
                    </div>
                  </div>
                </div>

                {/* Direct Contact Card */}
                <div className="w-full mt-6 pt-6 border-t border-border/70 space-y-3">
                  <div className="text-xs font-bold text-foreground/80 uppercase tracking-wider mb-2">
                    Official Communication
                  </div>
                  <a
                    href="mailto:oneaknext@gmail.com"
                    className="flex items-center gap-3 p-3 rounded-xl bg-background hover:bg-primary/10 border border-border hover:border-primary/40 transition-all text-xs group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Mail className="w-4 h-4 text-primary group-hover:text-white" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-muted-foreground text-[10px]">Email Address</div>
                      <div className="font-bold text-foreground group-hover:text-primary transition-colors truncate">
                        oneaknext@gmail.com
                      </div>
                    </div>
                  </a>

                  <button
                    onClick={() => {
                      const inquiryEl = document.getElementById("partner-inquiry");
                      if (inquiryEl) {
                        inquiryEl.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold text-xs py-3 rounded-xl shadow-md shadow-primary/20 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Inquiry to One AK</span>
                  </button>
                </div>
              </div>

              {/* Right: Detailed Narrative & Mission (8 cols) */}
              <div className="lg:col-span-8 p-6 md:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  {/* Partner Badge */}
                  <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/25 rounded-full px-3.5 py-1 text-primary text-xs font-bold uppercase tracking-widest mb-4">
                    <Handshake className="w-3.5 h-3.5" />
                    <span>Authorized Regional Partner</span>
                  </div>

                  <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
                    One AK – Sales Partner, Maharashtra
                  </h1>

                  <p className="text-sm md:text-base font-semibold text-primary mb-6">
                    Driving the Expansion and Adoption of Clean Electric Tractor Technology Across Maharashtra
                  </p>

                  {/* Core Narrative Paragraphs */}
                  <div className="space-y-4 text-muted-foreground text-sm md:text-base leading-relaxed">
                    <p className="p-4 rounded-2xl bg-muted/30 border border-border/60 text-foreground font-medium">
                      One AK is an authorized Sales Partner of AutoNxt Automation for the state of Maharashtra, supporting the expansion and adoption of AutoNxt’s electric tractor solutions across the region.
                    </p>
                    <p>
                      One AK works closely with AutoNxt to develop the Maharashtra market through dealer identification and onboarding, sales network development, customer engagement, and institutional and B2G sales. The team also supports eligible customers and channel partners in navigating applicable government subsidy schemes, documentation, and coordination required for subsidy-related processes.
                    </p>
                    <p>
                      With a focus on building a strong local ecosystem for electric tractors, One AK helps connect AutoNxt with dealers, government departments, institutions, enterprises, and end customers across Maharashtra, enabling wider adoption of clean, cost-efficient and intelligent electric mobility solutions.
                    </p>
                  </div>
                </div>

                {/* Quick Highlights Ribbon */}
                <div className="mt-8 pt-6 border-t border-border/60 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div className="p-3 rounded-xl bg-muted/40 border border-border">
                    <div className="text-lg md:text-xl font-bold text-foreground">36</div>
                    <div className="text-[11px] text-muted-foreground font-medium">Districts Covered</div>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/40 border border-border">
                    <div className="text-lg md:text-xl font-bold text-foreground">EV Subsidies</div>
                    <div className="text-[11px] text-muted-foreground font-medium">Govt Facilitation</div>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/40 border border-border">
                    <div className="text-lg md:text-xl font-bold text-foreground">B2G & Fleet</div>
                    <div className="text-[11px] text-muted-foreground font-medium">Institutional Sales</div>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/40 border border-border">
                    <div className="text-lg md:text-xl font-bold text-foreground">Local Support</div>
                    <div className="text-[11px] text-muted-foreground font-medium">Dealer Ecosystem</div>
                  </div>
                </div>

              </div>

            </div>
          </div>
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
              How One AK empowers dealership networks, institutional buyers, and farmers across Maharashtra.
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
                  From Western Maharashtra’s sugarcane belt to the cotton & soybean farming hubs of Marathwada and Vidarbha, One AK is actively establishing authorized dealerships, service points, and institutional partnerships.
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
                  <span>Verified Dealership in Maharashtra</span>
                </h4>
                <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-2 text-xs">
                  <div className="font-bold text-sm text-foreground">SAI SEEMA AUTOMOTIVE</div>
                  <div className="text-muted-foreground">
                    Gat No 579/580, Kokangaon Niphad, Pimpalgaon Baswant, Nashik, Maharashtra 422209
                  </div>
                  <div className="pt-2 flex flex-wrap gap-4 text-foreground/80 font-medium">
                    <span>📞 9867084149</span>
                    <span>DAC: MH15DAC12160C20260009</span>
                  </div>
                </div>
                <Link
                  href="/dealer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                >
                  <span>Explore Dealer Directory Map</span>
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
              <span>Connect with One AK</span>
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
                  Thank you for reaching out to One AK and AutoNxt Automation. Our Maharashtra partner representative will contact you within 24–48 hours.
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
                      <span>Submit Inquiry to One AK</span>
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
