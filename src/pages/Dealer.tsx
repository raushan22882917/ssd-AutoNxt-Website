import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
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
  Handshake,
  Landmark,
  FileText,
  Users,
  Award,
  ArrowRight,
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
}

const AUTHORIZED_DEALERS: AuthorizedDealer[] = [
  {
    id: "8",
    dacNumber: "MH-SP-ONE-AK",
    dealerName: "One AK – Sales Partner, Maharashtra",
    email: "oneaknext@gmail.com",
    mobile: "",
    gstNo: "",
    pan: "",
    address: "Maharashtra, India",
    state: "Maharashtra",
    lat: 18.5204,
    lng: 73.8567,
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
  },
  {
    id: "7",
    dacNumber: "MH15DAC12160C20260009",
    dealerName: "SAI SEEMA AUTOMOTIVE",
    email: "SAISEEMAAUTOMOTIVE@GMAIL.COM",
    mobile: "9867084149",
    gstNo: "27AXRPS5192B1Z0",
    pan: "AXRPS5192B",
    address: "GAT NO 579/580 SAI SEEMA AUTOMOTIVE, KOKANGAON NIPHAD, PIMPALGAON BASWANT, Maharashtra, Nashik, 422209",
    state: "Maharashtra",
    lat: 20.1741,
    lng: 73.9844,
  },
];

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
      <section className="bg-background relative overflow-hidden pt-28 pb-20">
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
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left lg:pr-6">
              <motion.div
                className="inline-flex items-center gap-2 bg-primary/15 border border-primary/25 rounded-full px-4 py-1.5 mb-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-primary text-xs font-bold uppercase tracking-widest">
                  {dp.badge}
                </span>
              </motion.div>
              <motion.h1
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-[1.06]"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
              >
                {dp.title}{" "}
                <span className="text-primary">{dp.titleHighlight}</span>
              </motion.h1>
              <motion.p
                className="text-muted-foreground text-lg leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.18 }}
              >
                {dp.subtitle}
              </motion.p>
            </div>

            <motion.div
              className="flex justify-center lg:justify-end w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.6 }}
            >
              <div className="relative group w-full max-w-full lg:max-w-[640px]">
                <div className="relative overflow-hidden rounded-3xl transform group-hover:scale-[1.02] transition-all duration-500">
                  <img
                    src="/images/dealer_partnership.jpg"
                    alt="AutoNxt Dealer Partnership"
                    className="w-full h-auto object-cover rounded-3xl"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <BlurDivider />

      {/* ── AUTHORIZED DEALERS DIRECTORY ── */}
      <section className="py-20 bg-muted/20 relative">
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
                          className="hover:bg-muted/30 transition-colors cursor-pointer"
                          onClick={() => {
                            const mapEl = document.getElementById("india-dealer-map") as any;
                            if (mapEl && (window as any).L && mapEl._leaflet_map) {
                              mapEl._leaflet_map.flyTo([dealer.lat, dealer.lng], 9);
                              if (mapEl._dealer_markers && mapEl._dealer_markers[dealer.id]) {
                                setTimeout(() => {
                                  mapEl._dealer_markers[dealer.id].openPopup();
                                }, 300);
                              }
                            }
                          }}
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
                          className="hover:bg-muted/30 transition-colors group cursor-pointer"
                          onClick={() => {
                            const mapEl = document.getElementById("india-dealer-map") as any;
                            if (mapEl && (window as any).L && mapEl._leaflet_map) {
                              mapEl._leaflet_map.flyTo([dealer.lat, dealer.lng], 9);
                              if (mapEl._dealer_markers && mapEl._dealer_markers[dealer.id]) {
                                setTimeout(() => {
                                  mapEl._dealer_markers[dealer.id].openPopup();
                                }, 300);
                              }
                            }
                          }}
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

          {/* ── AUTHORIZED SALES PARTNER (ONE AK) ── */}
          <motion.div
            className="mt-14 bg-gradient-to-br from-card via-card to-primary/5 rounded-3xl border border-primary/25 p-6 md:p-10 shadow-xl relative overflow-hidden"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Background decorative glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-2xl -ml-20 -mb-20 pointer-events-none" />

            <div className="relative z-10">
              {/* Top Row: Partner Badge & Quick Contact Badges */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div className="inline-flex items-center gap-2.5 bg-primary/10 border border-primary/25 rounded-full px-4 py-1.5 text-primary text-xs font-bold uppercase tracking-widest">
                  <Handshake className="w-4 h-4 text-primary" />
                  <span>Authorized Sales Partner • Maharashtra</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="mailto:oneaknext@gmail.com"
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors bg-muted/60 hover:bg-primary/10 px-3.5 py-1 rounded-full border border-border hover:border-primary/40 font-medium"
                  >
                    <Mail className="w-3.5 h-3.5 text-primary" />
                    <span>oneaknext@gmail.com</span>
                  </a>
                  <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-semibold bg-muted/60 px-3.5 py-1 rounded-full border border-border">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>Maharashtra, India</span>
                  </div>
                </div>
              </div>

              {/* Main Split: Photo Column (Left) + Detailed Content (Right) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                
                {/* Photo & Quick Profile Card (4 cols) */}
                <div className="lg:col-span-4 flex flex-col items-center sm:items-start">
                  <div className="relative w-full max-w-[280px] sm:max-w-none rounded-2xl overflow-hidden border-2 border-primary/30 shadow-lg group">
                    <img
                      src="/images/team/dealer/sindhe.png"
                      alt="One AK – Sales Partner, Maharashtra"
                      className="w-full h-auto aspect-[4/5] object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-primary text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                      <CheckCircle className="w-3 h-3" />
                      <span>Verified Partner</span>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 text-white">
                      <div className="font-bold text-sm">One AK</div>
                      <div className="text-xs text-white/80">Sales Partner, Maharashtra</div>
                    </div>
                  </div>

                  <div className="mt-4 w-full p-3.5 rounded-xl bg-muted/40 border border-border text-xs flex items-center justify-between">
                    <span className="text-muted-foreground font-medium">Direct Email:</span>
                    <a
                      href="mailto:oneaknext@gmail.com"
                      className="text-primary hover:underline font-semibold"
                    >
                      oneaknext@gmail.com
                    </a>
                  </div>
                </div>

                {/* Right: Content & Responsibilities (8 cols) */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground tracking-tight mb-2">
                      One AK – Sales Partner, Maharashtra
                    </h3>
                    <div className="h-1 w-20 bg-primary rounded-full mt-3" />
                  </div>

                  {/* Description Paragraphs */}
                  <div className="space-y-4 text-muted-foreground text-sm md:text-base leading-relaxed">
                    <p>
                      One AK is an authorized Sales Partner of AutoNxt Automation for the state of Maharashtra, supporting the expansion and adoption of AutoNxt’s electric tractor solutions across the region.
                    </p>
                    <p>
                      One AK works closely with AutoNxt to develop the Maharashtra market through dealer identification and onboarding, sales network development, customer engagement, and institutional and B2G sales. The team also supports eligible customers and channel partners in navigating applicable government subsidy schemes, documentation, and coordination required for subsidy-related processes.
                    </p>
                    <p>
                      With a focus on building a strong local ecosystem for electric tractors, One AK helps connect AutoNxt with dealers, government departments, institutions, enterprises, and end customers across Maharashtra, enabling wider adoption of clean, cost-efficient and intelligent electric mobility solutions.
                    </p>
                  </div>

                  {/* Key Responsibilities Block */}
                  <div className="pt-4 border-t border-border/70">
                    <div className="flex items-center gap-2 mb-3">
                      <Award className="w-4 h-4 text-primary" />
                      <h4 className="font-display text-xs md:text-sm font-bold text-foreground uppercase tracking-wider">
                        Key Responsibilities
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {[
                        { label: "Dealer Development & Onboarding", icon: Building2 },
                        { label: "Subsidy Facilitation", icon: FileText },
                        { label: "B2G & Institutional Sales", icon: Landmark },
                        { label: "Market Development", icon: TrendingUp },
                        { label: "Customer & Channel Support", icon: Users },
                      ].map((resp, idx) => {
                        const Icon = resp.icon;
                        return (
                          <div
                            key={idx}
                            className="flex items-center gap-2.5 p-2.5 rounded-xl bg-background/80 border border-border hover:border-primary/40 transition-all text-xs"
                          >
                            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                              <Icon className="w-3.5 h-3.5 text-primary" />
                            </div>
                            <span className="font-semibold text-foreground/90 leading-tight">
                              {resp.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action CTA Buttons */}
                  <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-border/50">
                    <Link
                      href="/dealer/one-ak"
                      className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold text-xs md:text-sm px-5 py-2.5 rounded-xl shadow-md shadow-primary/20 transition-all cursor-pointer group"
                    >
                      <span>View Full Partner Details</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button
                      onClick={() => {
                        const formSection = document.getElementById("dealer-form-section");
                        if (formSection) {
                          formSection.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="inline-flex items-center gap-2 bg-card hover:bg-muted/60 text-foreground border border-border font-semibold text-xs md:text-sm px-5 py-2.5 rounded-xl transition-all cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 text-primary" />
                      <span>Inquire for Maharashtra</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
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
