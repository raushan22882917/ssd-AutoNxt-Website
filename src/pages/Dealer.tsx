import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import {
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  User,
  Mail,
  Phone,
  Building2,
  MapPin,
  Briefcase,
  MessageSquare,
  Map,
  Shield,
  GraduationCap,
  Megaphone,
  TrendingUp,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Handshake,
  Award,
  FileText,
  Landmark,
  Users,
  Tractor,
  Wrench,
  Settings,
  Headphones,
  MessageCircle,
  Quote,
  Star,
  Globe,
} from "lucide-react";
import { submitBooking } from "../api/bookings";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema,
} from "@/lib/schema";
import { BlurDivider } from "@/components/ui/blur-divider";

interface AuthorizedDealer {
  id: string;
  dacNumber: string;
  dealerName: string;
  email: string;
  mobile: string;
  gstNo: string;
  pan: string;
  address: string;
  state: string;
  lat: number;
  lng: number;
  image?: string;
  role?: string;
  description?: string;
}

interface PartnerSpotlightInfo {
  personName: string;
  entityName: string;
  designation: string;
  subtitle: string;
  location: string;
  quote: string;
  quoteAuthor: string;
  image: string;
  phone: string;
  rawPhone: string;
  email: string;
  websiteText: string;
  websiteHref: string;
  paragraphs: string[];
  responsibilities: string[];
  ctaLink: string;
  ctaText: string;
}

const AUTHORIZED_DEALERS: AuthorizedDealer[] = [
  {
    id: "8",
    dacNumber: "MH-SP-ONE-AK",
    dealerName: "One AK Next – Sales Partner, Maharashtra",
    email: "oneaknext@gmail.com",
    mobile: "9867084149",
    gstNo: "",
    pan: "",
    address: "Maharashtra, India",
    state: "Maharashtra",
    lat: 18.5204,
    lng: 73.8567,
    image: "/images/team/dealer/sindhe.png",
    role: "Authorized Sales Partner • Maharashtra",
    description: "One AK Next is the authorized Sales Partner of AutoNxt Automation for Maharashtra, driving regional dealer network development, government subsidy facilitation, institutional & B2G sales, and clean electric tractor adoption.",
  },
  {
    id: "5",
    dacNumber: "BR1DAC12160C20250007",
    dealerName: "KISAN KALYAN ENTERPRISES",
    email: "KISANKALYANENTERPRISES1@GMAIL.COM",
    mobile: "9296541529",
    gstNo: "10AAYFK4933A1ZJ",
    pan: "AAYFK4933A",
    address: "SHOP 02, MORE HOUSE GROUND FLOOR, COURT AREA, OPP RAYMOND, BARH, PATNA, Bihar, Patna, 803213",
    state: "Bihar",
    lat: 25.4804,
    lng: 85.7145,
    image: "/images/dealer_partnership.jpg",
    role: "Authorized Dealership Partner • Bihar",
    description: "Kisan Kalyan Enterprises is an authorized AutoNxt dealership partner providing electric tractor sales, service support, customer demonstrations, and genuine spare parts across Bihar.",
  },
];

const PARTNER_SPOTLIGHTS: Record<string, PartnerSpotlightInfo> = {
  "8": {
    personName: "Abhishek Pramod Shinde",
    entityName: "One AK Next",
    designation: "One AK Next – Sales Partner, Maharashtra",
    subtitle: "Authorised AutoNxt Sales Partner",
    location: "Maharashtra, India",
    quote:
      "AutoNxt Automation is not just building electric tractors, it is building a cleaner, smarter, and more sustainable tomorrow.",
    quoteAuthor: "— Abhishek Pramod Shinde, One AK Next",
    image: "/images/team/dealer/sindhe.png",
    phone: "+91 98670 84149",
    rawPhone: "+919867084149",
    email: "oneaknext@gmail.com",
    websiteText: "www.autonxt.in/dealer/one-ak",
    websiteHref: "/dealer/one-ak",
    paragraphs: [
      "One AK Next is an authorized Sales Partner of AutoNxt Automation for the state of Maharashtra, supporting the expansion and adoption of AutoNxt’s electric tractor solutions across the region.",
      "One AK Next works closely with AutoNxt to develop the Maharashtra market through dealer identification and onboarding, sales network development, customer engagement, and institutional and B2G sales. The team also supports eligible customers and channel partners in navigating applicable government subsidy schemes, documentation, and coordination required for subsidy-related processes.",
      "With a focus on building a strong local ecosystem for electric tractors, One AK Next helps connect AutoNxt with dealers, government departments, institutions, enterprises, and end customers across Maharashtra, enabling wider adoption of clean, cost-efficient and intelligent electric mobility solutions.",
    ],
    responsibilities: [
      "Dealer Development & Onboarding",
      "Subsidy Facilitation",
      "B2G & Institutional Sales",
      "Market Development",
      "Customer & Channel Support",
    ],
    ctaLink: "/dealer/one-ak",
    ctaText: "View Partner Profile",
  },
  "5": {
    personName: "Kisan Kalyan Enterprises",
    entityName: "Kisan Kalyan Enterprises",
    designation: "Authorized Dealership Partner – Bihar",
    subtitle: "Authorised AutoNxt Dealership Partner",
    location: "Barh, Patna, Bihar, India",
    quote:
      "Empowering farmers across Bihar with high-torque electric mobility, zero fuel expenses, and dependable local service support.",
    quoteAuthor: "— Kisan Kalyan Enterprises, Bihar",
    image: "/images/dealer_partnership.jpg",
    phone: "+91 92965 41529",
    rawPhone: "+919296541529",
    email: "KISANKALYANENTERPRISES1@GMAIL.COM",
    websiteText: "Barh, Patna, Bihar",
    websiteHref: "#dealer-directory-section",
    paragraphs: [
      "Kisan Kalyan Enterprises is an authorized AutoNxt Dealership Partner for Bihar, spearheading the regional rollout and adoption of high-performance electric tractors for modern farmers.",
      "The dealership center provides complete sales and after-sales support including customized farmer demonstrations, live haulage trials, fast charging guidance, and genuine AutoNxt parts supply.",
      "Dedicated to improving farm profitability, Kisan Kalyan Enterprises assists agricultural businesses and rural cooperatives with subsidy navigation, flexible tractor financing, and rapid maintenance service.",
    ],
    responsibilities: [
      "Tractor Sales & Demonstrations",
      "On-Field Service & Maintenance",
      "Genuine Spare Parts Supply",
      "Farmer Financing Assistance",
      "EV Charging Infrastructure",
    ],
    ctaLink: "#dealer-directory-section",
    ctaText: "View Dealership Hub",
  },
};

export default function Dealer() {
  const { t, lang } = useLang();
  const dp = t.dealerPage;
  const dir = dp.directory || {};

  const activeDealers: AuthorizedDealer[] = useMemo(() => {
    const localizedList = dir.dealers || [];
    return AUTHORIZED_DEALERS.map((base) => {
      const loc = localizedList.find((item: any) => item.id === base.id);
      return {
        ...base,
        dealerName: loc?.dealerName || base.dealerName,
        address: loc?.address || base.address,
        state: loc?.state || base.state,
      };
    });
  }, [dir.dealers]);

  const [selectedHeroDealerId, setSelectedHeroDealerId] = useState<string>("8");
  const [isPaused, setIsPaused] = useState(false);

  // 5-second automatic rotation between partners
  useEffect(() => {
    if (activeDealers.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setSelectedHeroDealerId((currentId) => {
        const currentIndex = activeDealers.findIndex((d) => d.id === currentId);
        const nextIndex = (currentIndex + 1) % activeDealers.length;
        return activeDealers[nextIndex].id;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, [activeDealers, isPaused]);

  const currentHeroDealer = useMemo(() => {
    return activeDealers.find((d) => d.id === selectedHeroDealerId) || activeDealers[0];
  }, [activeDealers, selectedHeroDealerId]);

  const currentSpotlight = useMemo(() => {
    return PARTNER_SPOTLIGHTS[currentHeroDealer?.id] || PARTNER_SPOTLIGHTS["8"];
  }, [currentHeroDealer]);

  const handleNextPartner = () => {
    const currentIndex = activeDealers.findIndex((d) => d.id === selectedHeroDealerId);
    const nextIndex = (currentIndex + 1) % activeDealers.length;
    setSelectedHeroDealerId(activeDealers[nextIndex].id);
  };

  const handlePrevPartner = () => {
    const currentIndex = activeDealers.findIndex((d) => d.id === selectedHeroDealerId);
    const prevIndex = (currentIndex - 1 + activeDealers.length) % activeDealers.length;
    setSelectedHeroDealerId(activeDealers[prevIndex].id);
  };

  const [, setLocation] = useLocation();

  const handleDealerRowClick = (dealer: AuthorizedDealer) => {
    if (dealer.id === "8") {
      setLocation("/dealer/one-ak");
    } else {
      setSelectedHeroDealerId(dealer.id);
      focusDealerOnMap(dealer);
    }
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("ALL");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uniqueStates = useMemo(() => {
    const states = activeDealers.map((d) => d.state).filter(Boolean);
    return Array.from(new Set(states)).sort();
  }, [activeDealers]);

  const filteredDealers = useMemo(() => {
    return activeDealers.filter((dealer) => {
      const matchState =
        selectedState === "ALL" ||
        dealer.state.toLowerCase() === selectedState.toLowerCase();

      const term = searchTerm.toLowerCase().trim();
      if (!term) return matchState;

      const matchText =
        dealer.dacNumber.toLowerCase().includes(term) ||
        dealer.dealerName.toLowerCase().includes(term) ||
        dealer.email.toLowerCase().includes(term) ||
        dealer.mobile.includes(term) ||
        dealer.gstNo.toLowerCase().includes(term) ||
        dealer.pan.toLowerCase().includes(term) ||
        dealer.address.toLowerCase().includes(term);

      return matchState && matchText;
    });
  }, [activeDealers, searchTerm, selectedState]);
  // Map initialization & dynamic content update effect
  useEffect(() => {
    const L = (window as any).L;
    const container = document.getElementById("india-dealer-map") as any;
    if (!container) return;

    const setupMapAndMarkers = () => {
      const Leaflet = (window as any).L;
      if (!Leaflet) return;

      // 1. Initialize map instance if not existing yet
      if (!container._leaflet_map) {
        const indiaBounds = Leaflet.latLngBounds(
          Leaflet.latLng(6.0, 68.0),
          Leaflet.latLng(37.5, 97.5)
        );

        const mapInstance = Leaflet.map("india-dealer-map", {
          zoomControl: true,
          scrollWheelZoom: false,
          minZoom: 4,
          maxZoom: 14,
        });

        mapInstance.fitBounds(indiaBounds, { padding: [10, 10] });

        Leaflet.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 14,
          minZoom: 3,
        }).addTo(mapInstance);

        container._leaflet_map = mapInstance;
        container._dealer_markers = {};
      }

      const map = container._leaflet_map;

      // 2. Clear previous markers from map
      if (container._dealer_markers) {
        Object.values(container._dealer_markers).forEach((marker: any) => {
          map.removeLayer(marker);
        });
      }
      container._dealer_markers = {};

      // 3. Custom Red Pin Icon
      const redPinIcon = Leaflet.divIcon({
        className: "custom-red-pin",
        html: `<div style="
          background-color: #b91c1c;
          width: 28px;
          height: 28px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 3px solid #ffffff;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="
            width: 8px;
            height: 8px;
            background: #ffffff;
            border-radius: 50%;
            transform: rotate(45deg);
          "></div>
        </div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 28],
        popupAnchor: [0, -28],
      });

      // 4. Add updated localized markers
      filteredDealers.forEach((dealer) => {
        if (!dealer.lat || !dealer.lng) return;

        const popupContent = `
          <div style="font-family: inherit; padding: 2px;">
            <div style="color: #b91c1c; font-weight: 700; font-size: 13px; margin-bottom: 4px;">
              ${dealer.dealerName}
            </div>
            <div style="font-size: 11px; color: #475569; margin-bottom: 4px;">
              📍 ${dealer.address || dealer.state}
            </div>
            ${dealer.mobile ? `<div style="font-size: 11px; color: #0f172a; font-weight: 600;">📞 <a href="tel:${dealer.mobile}" style="color: #b91c1c; text-decoration: none;">${dealer.mobile}</a></div>` : ''}
            ${dealer.email ? `<div style="font-size: 11px; color: #0f172a; margin-top: 2px;">✉️ <a href="mailto:${dealer.email}" style="color: #b91c1c; text-decoration: none;">${dealer.email}</a></div>` : ''}
          </div>
        `;

        const marker = Leaflet.marker([dealer.lat, dealer.lng], { icon: redPinIcon })
          .addTo(map)
          .bindPopup(popupContent);

        container._dealer_markers[dealer.id] = marker;
      });
    };

    if (L) {
      setupMapAndMarkers();
    } else {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
      script.crossOrigin = "";
      script.onload = setupMapAndMarkers;
      document.body.appendChild(script);
    }
  }, [filteredDealers]);

  const focusDealerOnMap = (dealer: AuthorizedDealer) => {
    const dirEl = document.getElementById("dealer-directory-section");
    if (dirEl) {
      dirEl.scrollIntoView({ behavior: "smooth" });
    }
    const mapEl = document.getElementById("india-dealer-map") as any;
    if (mapEl && (window as any).L && mapEl._leaflet_map) {
      mapEl._leaflet_map.flyTo([dealer.lat, dealer.lng], 9);
      if (mapEl._dealer_markers && mapEl._dealer_markers[dealer.id]) {
        setTimeout(() => {
          mapEl._dealer_markers[dealer.id].openPopup();
        }, 500);
      }
    }
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    city: "",
    state: "",
    experience: "",
    message: "",
  });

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
        subject: `[Dealer Inquiry] ${formData.company} — ${formData.city}, ${formData.state}`,
        message: `Company: ${formData.company}\nCity: ${formData.city}\nState: ${formData.state}\nExperience: ${formData.experience}\n\n${formData.message}`,
        preferredDate: "",
        location: `${formData.city}, ${formData.state}`,
        type: "DEALER",
      });
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        city: "",
        state: "",
        experience: "",
        message: "",
      });
    } catch {
      setError(dp.form.errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const benefitIcons = [Shield, GraduationCap, Megaphone, TrendingUp];

  const dealerSchemas = [
    getOrgSchema(),
    getWebPageSchema(
      "/dealer",
      dp.metaTitle,
      dp.metaDescription,
      "WebPage",
      "https://www.autonxt.in/#organization",
      lang
    ),
    getBreadcrumbSchema("/dealer", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.dealer || "Become a Dealer", path: "/dealer" },
    ]),
  ];

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO
        title={dp.metaTitle}
        description={dp.metaDescription}
        url="/dealer"
        image="/images/hero/image1.webp"
        schema={dealerSchemas}
      />

      {/* ── HERO ── */}
      <section className="bg-background relative overflow-hidden pt-20 lg:pt-22 pb-6 lg:pb-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,hsl(0,72%,40%,0.10),transparent_55%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,hsl(214,65%,32%,0.07),transparent_50%)] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(hsl(0,0%,0%) 1px,transparent 1px),linear-gradient(90deg,hsl(0,0%,0%) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
          <h1 className="sr-only">{dp.metaTitle.split("|")[0].trim()}</h1>

          {/* Top Bar: Partner Selector Tabs & 5-Second Rotation Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 px-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Featured Partners:
              </span>
              <div className="flex items-center gap-1.5">
                {activeDealers.map((d) => {
                  const isActive = d.id === selectedHeroDealerId;
                  const spot = PARTNER_SPOTLIGHTS[d.id] || PARTNER_SPOTLIGHTS["8"];
                  return (
                    <button
                      key={d.id}
                      onClick={() => setSelectedHeroDealerId(d.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                        isActive
                          ? "bg-primary text-white shadow-sm"
                          : "bg-white dark:bg-card border border-slate-200 dark:border-border text-slate-700 dark:text-slate-300 hover:border-primary/50"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-white" : "bg-primary"}`} />
                      <span>{d.state}: {spot.entityName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Rotation Controls: Prev, Pause/Play, Next */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">

              <button
                onClick={() => setIsPaused(!isPaused)}
                title={isPaused ? "Resume auto-rotation" : "Pause auto-rotation"}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-muted text-slate-600 dark:text-slate-300 cursor-pointer transition-colors"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={handlePrevPartner}
                title="Previous Partner"
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-muted text-slate-600 dark:text-slate-300 cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleNextPartner}
                title="Next Partner"
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-muted text-slate-600 dark:text-slate-300 cursor-pointer transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* ── THE SPLIT HERO SPOTLIGHT CARD (5-SECOND ROTATION & COMPACT VIEWPORT FIT) ── */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="bg-white dark:bg-card border border-slate-200 dark:border-border rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHeroDealer.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* LEFT SIDE: DEALER IMAGE + QUOTE OVERLAY */}
                <div className="lg:col-span-5 relative flex flex-col bg-slate-100 dark:bg-muted/20 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-border overflow-hidden">
                  {/* Photo with Overlaid Quote */}
                  <div className="relative w-full h-full min-h-[320px] sm:min-h-[380px] lg:min-h-0 flex-1 overflow-hidden group">
                    <img
                      src={currentSpotlight.image || currentHeroDealer.image || "/images/team/dealer/sindhe.png"}
                      alt={currentSpotlight.personName}
                      className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-700"
                    />

                    {/* Overlaid Translucent Quote Box (Bottom-Left) */}
                    <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-[310px] bg-black/70 backdrop-blur-md text-white rounded-xl p-3 sm:p-3.5 border border-white/15 shadow-lg">
                      <div className="text-2xl font-serif text-white/80 leading-none mb-0.5 select-none">“</div>
                      <p className="text-xs sm:text-[13px] text-white/95 leading-snug font-medium">
                        {currentSpotlight.quote}
                      </p>
                      <div className="text-[10px] sm:text-[11px] text-white/75 mt-1.5 font-medium tracking-wide">
                        {currentSpotlight.quoteAuthor}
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
                        <span>{currentSpotlight.location}</span>
                      </div>
                    </div>

                    {/* Partner Name & Subtitle */}
                    <div className="mt-2.5">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                        {currentSpotlight.personName}
                      </h2>
                      <p className="text-primary font-bold text-sm sm:text-base mt-0.5">
                        {currentSpotlight.designation}
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5 mt-1.5">
                        <span className="text-slate-500 dark:text-slate-400 font-medium text-xs">
                          {currentSpotlight.subtitle}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-red-50 dark:bg-red-950/40 text-primary dark:text-red-400 border border-red-200/80 dark:border-red-900/60 px-2 py-0.5 rounded-md text-[11px] font-bold">
                          <CheckCircle className="w-3 h-3 fill-primary text-white" />
                          Verified Partner
                        </span>
                      </div>
                    </div>

                    {/* Comprehensive Narrative Text */}
                    <div className="space-y-2 text-slate-600 dark:text-slate-300 text-xs sm:text-[13px] leading-relaxed mt-3">
                      {currentSpotlight.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    {/* Key Responsibilities */}
                    <div className="pt-2.5 mt-2.5 border-t border-slate-200/70 dark:border-border/70">
                      <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>Key Responsibilities:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {currentSpotlight.responsibilities.map((resp, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-red-50/70 dark:bg-red-950/30 border border-red-200/60 dark:border-red-900/50 text-[11px] font-medium text-slate-800 dark:text-slate-200"
                          >
                            {resp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Contact Details (Adjusted to Right Side - 2 Rows) */}
                    <div className="pt-2.5 mt-2.5 border-t border-slate-200/70 dark:border-border/70 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                        <a
                          href={`tel:${currentSpotlight.rawPhone}`}
                          className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="font-semibold">{currentSpotlight.phone}</span>
                        </a>
                        <a
                          href={`mailto:${currentSpotlight.email}`}
                          className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-primary transition-colors truncate"
                        >
                          <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="truncate">{currentSpotlight.email}</span>
                        </a>
                        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                          <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{currentSpotlight.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                          <Globe className="w-3.5 h-3.5 text-primary shrink-0" />
                          {currentSpotlight.websiteHref.startsWith("#") ? (
                            <a
                              href={currentSpotlight.websiteHref}
                              className="hover:text-primary transition-colors font-medium truncate"
                            >
                              {currentSpotlight.websiteText}
                            </a>
                          ) : (
                            <Link
                              href={currentSpotlight.websiteHref}
                              className="hover:text-primary transition-colors font-medium truncate"
                            >
                              {currentSpotlight.websiteText}
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Bottom 2 CTA Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 mt-3 border-t border-slate-200/80 dark:border-border/80">
                      {currentSpotlight.ctaLink.startsWith("#") ? (
                        <a
                          href={currentSpotlight.ctaLink}
                          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-2.5 sm:py-3 px-5 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-primary/20 transition-all cursor-pointer text-sm group"
                        >
                          <span>{currentSpotlight.ctaText}</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                      ) : (
                        <Link
                          href={currentSpotlight.ctaLink}
                          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-2.5 sm:py-3 px-5 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-primary/20 transition-all cursor-pointer text-sm group"
                        >
                          <span>{currentSpotlight.ctaText}</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      )}

                      <a
                        href={`tel:${currentSpotlight.rawPhone}`}
                        className="w-full bg-white dark:bg-card hover:bg-red-50 dark:hover:bg-red-950/20 text-primary border-2 border-primary font-bold py-2.5 sm:py-3 px-5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call Now</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <BlurDivider />

      {/* ── AUTHORIZED DEALERS DIRECTORY ── */}
      <section id="dealer-directory-section" className="py-20 bg-muted/20 relative">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.div
              className="flex items-center justify-center gap-3 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="h-px w-10 bg-primary rounded-full" />
              <p className="text-primary font-bold text-sm uppercase tracking-widest">
                {dir.tag || "Authorized Network"}
              </p>
              <div className="h-px w-10 bg-primary rounded-full" />
            </motion.div>
            <motion.h2
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {dir.title || "Authorized Dealers & Locations"}
            </motion.h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              {dir.subtitle || "Explore our verified network of AutoNxt authorized dealership centers, sales partners, and service hubs across India."}
            </p>
          </div>

          {/* Dealer Table + Real India Map Split Section */}
          {filteredDealers.length === 0 ? (
            <div className="bg-card rounded-2xl border border-border p-12 text-center max-w-lg mx-auto shadow-sm">
              <Building2 className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
              <h3 className="font-display text-lg font-bold text-foreground mb-2">
                {dir.noResults || "No authorized dealers found matching your search."}
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Try searching for a different keyword or selecting "All States".
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedState("ALL");
                }}
                className="inline-flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
              >
                {dir.resetSearch || "Reset Filters"}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Side: Dealer List (Mobile Card Layout + Desktop Table) */}
              <div className="lg:col-span-7 bg-card rounded-2xl border border-border shadow-lg overflow-hidden">
                {/* 📱 MOBILE VIEW: Clean 2-Column Table (Col 1: Dealer Name + Email + Mobile | Col 2: Location/Address) */}
                <div className="block md:hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-primary text-primary-foreground text-[11px] uppercase tracking-wider font-bold">
                        <th className="py-3 px-3 w-1/2">{dir.dealerName || "Dealer Name"}</th>
                        <th className="py-3 px-3 w-1/2">{dir.address || "Location"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {filteredDealers.map((dealer) => (
                        <tr
                          key={`mob-${dealer.id}`}
                          className="hover:bg-red-50/50 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
                          onClick={() => handleDealerRowClick(dealer)}
                          title={dealer.id === "8" ? "Click row to view full partner profile" : `Click row to view ${dealer.dealerName} on map`}
                        >
                          {/* Column 1: Dealer Name + Email + Mobile */}
                          <td className="py-3.5 px-3 align-top space-y-2">
                            <div className="font-bold text-foreground text-xs leading-snug mb-1">
                              {dealer.dealerName}
                            </div>
                            {dealer.id === "8" && (
                              <div className="mb-1">
                                <Link
                                  href="/dealer/one-ak"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1 text-[11px] text-primary hover:underline font-semibold"
                                >
                                  <span>View Full Profile</span>
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                              </div>
                            )}
                            {dealer.email && (
                              <div className="pt-0.5">
                                <a
                                  href={`mailto:${dealer.email}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-primary transition-colors font-medium break-all"
                                >
                                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                                  <span>{dealer.email}</span>
                                </a>
                              </div>
                            )}
                            {dealer.mobile && (
                              <div className="pt-0.5">
                                <a
                                  href={`tel:${dealer.mobile}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-primary transition-colors font-medium whitespace-nowrap"
                                >
                                  <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                                  <span>{dealer.mobile}</span>
                                </a>
                              </div>
                            )}
                          </td>

                          {/* Column 2: Location / Address */}
                          <td className="py-3 px-3 text-muted-foreground text-[11px] align-top leading-relaxed">
                            {dealer.address ? (
                              <div className="flex items-start gap-1">
                                <MapPin className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                                <span>{dealer.address}</span>
                              </div>
                            ) : (
                              <span className="text-muted-foreground/40">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 💻 DESKTOP VIEW: Full Multi-Column Table (No scroll view) */}
                <div className="hidden md:block w-full">
                  <table className="w-full text-left text-sm border-collapse table-auto">
                    <thead>
                      <tr className="bg-primary text-primary-foreground text-xs uppercase tracking-wider font-bold">
                        <th className="py-4 px-3">{dir.dealerName || "Dealer Name"}</th>
                        <th className="py-4 px-3">{dir.email || "Dealer E-Mail"}</th>
                        <th className="py-4 px-3">{dir.mobile || "Dealer Mobile"}</th>
                        <th className="py-4 px-3">{dir.address || "Address"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {filteredDealers.map((dealer) => (
                        <tr
                          key={`dt-${dealer.id}`}
                          className="hover:bg-red-50/50 dark:hover:bg-red-950/20 transition-colors group cursor-pointer"
                          onClick={() => handleDealerRowClick(dealer)}
                          title={dealer.id === "8" ? "Click row to view full partner profile" : `Click row to view ${dealer.dealerName} on map`}
                        >
                          {/* Dealer Name */}
                          <td className="py-4 px-3 font-bold text-foreground align-top text-xs">
                            <div>{dealer.dealerName}</div>
                            {dealer.id === "8" && (
                              <div className="mt-1">
                                <Link
                                  href="/dealer/one-ak"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1 text-[11px] text-primary hover:underline font-semibold"
                                >
                                  <span>View Full Profile</span>
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                              </div>
                            )}
                          </td>

                          {/* Email */}
                          <td className="py-4 px-3 text-muted-foreground align-top text-xs">
                            {dealer.email ? (
                              <a
                                href={`mailto:${dealer.email}`}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 hover:text-primary transition-colors text-xs font-medium break-all"
                              >
                                <Mail className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                                <span>{dealer.email}</span>
                              </a>
                            ) : (
                              <span className="text-muted-foreground/40">—</span>
                            )}
                          </td>

                          {/* Mobile */}
                          <td className="py-4 px-3 text-muted-foreground align-top text-xs">
                            {dealer.mobile ? (
                              <a
                                href={`tel:${dealer.mobile}`}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 hover:text-primary transition-colors text-xs font-medium whitespace-nowrap"
                              >
                                <Phone className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                                <span>{dealer.mobile}</span>
                              </a>
                            ) : (
                              <span className="text-muted-foreground/40">—</span>
                            )}
                          </td>

                          {/* Address */}
                          <td className="py-4 px-3 text-muted-foreground text-xs align-top leading-relaxed">
                            {dealer.address ? (
                              <div className="flex items-start gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                                <span>{dealer.address}</span>
                              </div>
                            ) : (
                              <span className="text-muted-foreground/40">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Side: Frameless Clean Map of India matched to table height */}
              <div className="lg:col-span-5 w-full h-full min-h-[450px]">
                <div className="sticky top-28 h-full">
                  <div
                    id="india-dealer-map"
                    className="w-full h-full min-h-[450px] rounded-2xl overflow-hidden shadow-lg z-10 relative bg-muted"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <BlurDivider />

      {/* ── DEALER SECTION (SPLIT LAYOUT FORM) ── */}
      <section id="dealer-form-section" className="py-20 bg-background relative">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          {/* Centered Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.div
              className="flex items-center justify-center gap-3 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="h-px w-10 bg-primary rounded-full" />
              <p className="text-primary font-bold text-sm uppercase tracking-widest">
                {dp.badge}
              </p>
              <div className="h-px w-10 bg-primary rounded-full" />
            </motion.div>
            <motion.h2
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {dp.benefits.title}
            </motion.h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              {dp.benefits.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* Left Column: 4 Advantages */}
            <div className="lg:col-span-5 space-y-5">
              {dp.benefits.items.map((item, idx) => {
                const Icon = benefitIcons[idx] || Shield;
                return (
                  <motion.div
                    key={idx}
                    className="group flex gap-4 bg-card rounded-2xl border border-border p-6 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Right Column: Application Form Container */}
            <div className="lg:col-span-7">
              <div className="bg-card rounded-3xl border border-border p-8 md:p-10 shadow-md">
                <div className="mb-8">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                    {dp.form.title}
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    {dp.form.subtitle}
                  </p>
                </div>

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
                      {dp.form.successTitle}
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8 leading-relaxed">
                      {dp.form.successMessage}
                    </p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer"
                    >
                      {dp.form.submitAnother}
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name & Email row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="dealer-name" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                          <User className="w-4 h-4 text-primary" />
                          <span>
                            {dp.form.name}
                            <span className="text-red-600 ml-1">*</span>
                          </span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          id="dealer-name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={dp.form.namePlaceholder}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="dealer-email" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                          <Mail className="w-4 h-4 text-primary" />
                          <span>
                            {dp.form.email}
                            <span className="text-red-600 ml-1">*</span>
                          </span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          id="dealer-email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={dp.form.emailPlaceholder}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone & Company row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="dealer-phone" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                          <Phone className="w-4 h-4 text-primary" />
                          <span>
                            {dp.form.phone}
                            <span className="text-red-600 ml-1">*</span>
                          </span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          id="dealer-phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder={dp.form.phonePlaceholder}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="dealer-company" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                          <Building2 className="w-4 h-4 text-primary" />
                          <span>
                            {dp.form.company}
                            <span className="text-red-600 ml-1">*</span>
                          </span>
                        </label>
                        <input
                          type="text"
                          name="company"
                          id="dealer-company"
                          required
                          value={formData.company}
                          onChange={handleChange}
                          placeholder={dp.form.companyPlaceholder}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                        />
                      </div>
                    </div>

                    {/* City & State row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="dealer-city" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span>
                            {dp.form.city}
                            <span className="text-red-600 ml-1">*</span>
                          </span>
                        </label>
                        <input
                          type="text"
                          name="city"
                          id="dealer-city"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          placeholder={dp.form.cityPlaceholder}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="dealer-state" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                          <Map className="w-4 h-4 text-primary" />
                          <span>
                            {dp.form.state}
                            <span className="text-red-600 ml-1">*</span>
                          </span>
                        </label>
                        <select
                          name="state"
                          id="dealer-state"
                          required
                          value={formData.state}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all appearance-none cursor-pointer"
                        >
                          <option value="" disabled>
                            {dp.form.statePlaceholder}
                          </option>
                          {dp.states.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Experience */}
                    <div>
                      <label htmlFor="dealer-experience" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                        <Briefcase className="w-4 h-4 text-primary" />
                        {dp.form.experience}
                      </label>
                      <input
                        type="text"
                        name="experience"
                        id="dealer-experience"
                        value={formData.experience}
                        onChange={handleChange}
                        placeholder={dp.form.experiencePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="dealer-message" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                        <MessageSquare className="w-4 h-4 text-primary" />
                        {dp.form.message}
                      </label>
                      <textarea
                        name="message"
                        id="dealer-message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={dp.form.messagePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all resize-none"
                      />
                    </div>

                    {/* Error */}
                    {error && (
                      <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                        <p className="text-red-400 text-sm">{error}</p>
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl transition-all duration-200 cursor-pointer text-sm"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          {dp.form.submitting}
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          {dp.form.submit}
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
