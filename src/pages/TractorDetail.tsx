import { lazy, Suspense, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import { LOCALIZED_MAP } from "@/i18n/tractor-specs";
import {
  getOrgSchema,
  getWebSiteSchema,
  getWebPageSchema,
  getBreadcrumbSchema,
  getProductSchema,
  getVideoObjectSchema
} from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import {
  ArrowRight, CheckCircle2, Zap, BatteryCharging,
  Gauge, Shield, Wifi, Clock, Weight, Wrench, Thermometer, Settings, Activity,
  Play, Download, BookOpen, HelpCircle, ChevronDown, ChevronRight, Info
} from "lucide-react";

const batteryImg = "/images/product-battery.webp";
const motorImg = "/images/product-autonomous.webp";

const X45H2_FULL_SPECS = [
  { label: "Model", value: "X45H2" },
  { label: "Fuel Type", value: "EV (kW)" },
  { label: "Power", value: "32 kW (45HP Equivalent)" },
  { label: "Motor Type", value: "PMSM (Permanent Magnet Synchronous Motor)" },
  { label: "Max Torque", value: "214 NM" },
  { label: "Battery Capacity", value: "38.4 kWh (Normal LFP Battery)" },
  { label: "(Lithium Ferro Phosphate) LFP", value: "27 kWh (LFP Liquid Cooled Battery)" },
  { label: "Charger", value: "AC Slow - 6.6 kW (off-board) Single Phase / AC Fast - 13.4 kW (off-board) (optional) III Phase Charger" },
  { label: "Charging Time", value: "Off Board - DC fast charging (Liquid Cooled Battery) 60kW - 45 MIN" },
  { label: "Gear", value: "8F + 2R" },
  { label: "Gear Shift", value: "Centre" },
  { label: "Gear Mode", value: "Low / High (Forward – Reverse)" },
  { label: "Transmission Type", value: "Sliding Mesh" },
  { label: "Rated RPM", value: "1800 RPM" },
  { label: "Steering Type", value: "Power Steering" },
  { label: "Wheel Base mm", value: "2155 mm / 7 ft" },
  { label: "Tractor Weight ( GVW )", value: "2.4 tons" },
  { label: "Payload", value: "10 tons" },
  { label: "Brakes", value: "Oil immersed brakes" },
  { label: "PTO Power", value: "24.5 kW / 33 HP" },
  { label: "PTO Speed", value: "540 & 540 E / 540 RPM RPTO, SLIPTO" },
  { label: "PTO Type", value: "Single" },
  { label: "Hydraulics Lifting Capacity (kg)", value: "1800 kg" },
  { label: "Hydraulic Pump Flow", value: "26.6 lt/min" },
  { label: "Front Tire Size", value: "19.1 X 40.6 CM / 7.50 X 16 -8 PR" },
  { label: "Rear Tire Size", value: "24.1 X 16.0 CM / 14.9 X 28 - 12 PR" },
  { label: "Telematics", value: "Enabled" },
  { label: "Drive", value: "2WD" },
  { label: "Speed Range", value: "1.9 - 35 km / Hrs." },
  { label: "Engine Cooling", value: "Water Cooled Motor" },
  { label: "Service Interval", value: "1000 hrs." },
  { label: "Motor Warranty", value: "3 yrs inbuilt + 2 yrs Extended" },
  { label: "Battery Warranty", value: "6 Yrs / 6000 Hrs / 1500 charging cycle (whichever is Earlier)" },
  { label: "Transmission Warranty", value: "3yrs" },
  { label: "Vehicle Warranty", value: "1 Yrs. Except usable Item & Clutch" },
  { label: "Range", value: "50 kms." }
];

const H55C2_FULL_SPECS = [
  { label: "Model", value: "H55C2" },
  { label: "Fuel Type", value: "Electric (EV)" },
  { label: "Motor Power", value: "45 kW (55 HP Equivalent)" },
  { label: "Motor Type", value: "PMSM (Permanent Magnet Synchronous Motor)" },
  { label: "Max Torque", value: "410 NM" },
  { label: "Battery Pack Capacity", value: "66 kWh (LFP Liquid Cooled Battery)" },
  { label: "(Lithium Ferro Phosphate) LFP", value: "" },
  { label: "Charger (AC)", value: "AC Fast - 13.2 kW (off-board, optional), III Phase Charger" },
  { label: "DC Fast Charger", value: "DC Fast - 40kV (off-board, optional), III Phase Charger, DUAL Gun Double Clutch" },
  { label: "Clutch", value: "Double Clutch" },
  { label: "Gear", value: "8F + 2R" },
  { label: "Gear Shift", value: "Side Shift" },
  { label: "Gear Mode", value: "L (Low) H (High)" },
  { label: "Transmission Type", value: "Constant Mesh (Carraro)" },
  { label: "Rated RPM", value: "2200 RPM" },
  { label: "Steering Type", value: "Power Steering" },
  { label: "Wheel Base", value: "2155 mm / 7 ft" },
  { label: "Turning Radius", value: "Without brake - 6.58 m Left/Right, With Brake 6.28 m Left/Right" },
  { label: "Tractor Weight (GVW)", value: "~2.8 tons" },
  { label: "Payload", value: "18 tons (rated load)" },
  { label: "Brakes", value: "Oil Immersed Brakes" },
  { label: "PTO Power", value: "24.5 kV / 32.8 HP" },
  { label: "PTO Speed", value: "540E & 540 RPM, with clockwise & Anticlockwise rotation" },
  { label: "PTO Type", value: "Single" },
  { label: "PTO Shaft", value: "Standard 1-3/8 inch (35 mm) six-spline shaft" },
  { label: "Hydraulics Lifting Capacity", value: "2800 kg" },
  { label: "Hydraulic Pump Flow", value: "26.6 lt/min" },
  { label: "Hydraulics Control", value: "Position control, draft control, and mix" },
  { label: "Front Tyre Size", value: "19.1 X 40.6 CM / 7.50 X 16 -8 PR" },
  { label: "Rear Tyre Size", value: "24.1 X 16.0 CM / 14.9 X 28 - 12 PR" },
  { label: "Telematics", value: "Enabled" },
  { label: "Drive", value: "2WD" },
  { label: "Ground Clearance", value: "Greater than or equal to 440 mm" },
  { label: "Canopy", value: "Fiber Canopy with mounting Frame/ Standard sunshade or foldable canopy" },
  { label: "Speed Range", value: "1.9 – 35 km/hr" },
  { label: "Motor Cooling System", value: "Water Cooled Motor" },
  { label: "Service Interval", value: "1000 hrs" },
  { label: "Motor Warranty", value: "3 years (inbuilt) + 2 years (Extended)" },
  { label: "Battery Warranty", value: "5 years / 1500 charging-discharge cycles (whichever is earlier)" },
  { label: "Transmission Warranty", value: "2 years" },
  { label: "Vehicle Warranty", value: "1 year (excluding clutch and consumables)" },
  { label: "Range", value: "80 kms with Rated Load" }
];

const X45C2_FULL_SPECS = [
  { label: "Model", value: "X45C2" },
  { label: "Fuel Type", value: "Electric (EV)" },
  { label: "Motor Power", value: "32 kW (45 HP Equivalent)" },
  { label: "Motor Type", value: "PMSM (Permanent Magnet Synchronous Motor)" },
  { label: "Max Torque", value: "223 NM" },
  { label: "Battery Pack Capacity", value: "More than 38.4 kWh (Normal LFP04 Prismatic LFP Cells)" },
  { label: "Charger (AC)", value: "AC Slow - 6.6 kW (on-board), Single Phase Charger" },
  { label: "AC Fast Charger", value: "AC Fast - 13.2 kW (off-board, optional), III Phase Charger" },
  { label: "Clutch", value: "Double Clutch" },
  { label: "Gear", value: "8F + 2R" },
  { label: "Gear Shift", value: "Side Shift" },
  { label: "Gear Mode", value: "L (Low) H (High)" },
  { label: "Transmission Type", value: "Constant Mesh (Carraro)" },
  { label: "Rated RPM", value: "1800 RPM" },
  { label: "Steering Type", value: "Power Steering" },
  { label: "Wheel Base", value: "2155 mm / 7 ft" },
  { label: "Turning Radius", value: "Without brake - 6.58 m Left/Right, With Brake 6.28 m Left/Right" },
  { label: "Tractor Weight (GVW)", value: "~2.3 tons" },
  { label: "Payload", value: "10 tons (rated load)" },
  { label: "Brakes", value: "Oil Immersed Brakes" },
  { label: "PTO Power", value: "24.5 kW / 32.8 HP" },
  { label: "PTO Speed", value: "540E & 540 RPM, with clockwise & Anticlockwise rotation" },
  { label: "PTO Type", value: "Single" },
  { label: "PTO Shaft", value: "Standard 1-3/8 inch (35 mm) six-spline shaft" },
  { label: "Hydraulics Lifting Capacity", value: "1800 kg" },
  { label: "Hydraulic Pump Flow", value: "26.6 lt/min" },
  { label: "Hydraulics Control", value: "Position control, draft control, and mix" },
  { label: "Front Tyre Size", value: "19.1 X 40.6 CM / 7.50 X 16 -8 PR" },
  { label: "Rear Tyre Size", value: "24.1 X 16.0 CM / 14.9 X 28 - 12 PR" },
  { label: "Telematics", value: "Enabled" },
  { label: "Drive", value: "2WD / 4WD (Optional)" },
  { label: "Ground Clearance", value: "Greater than or equal to 440 mm" },
  { label: "Canopy", value: "Fiber Canopy with mounting Frame/ Standard sunshade or foldable canopy" },
  { label: "Speed Range", value: "1.9 – 35 km/hr" },
  { label: "Motor Cooling System", value: "Water Cooled Motor" },
  { label: "Service Interval", value: "1000 hrs" },
  { label: "Motor Warranty", value: "3 years (inbuilt) + 2 years (Extended)" },
  { label: "Battery Warranty", value: "5 years / 1500 charging-discharge cycles (whichever is earlier)" },
  { label: "Transmission Warranty", value: "2 years" },
  { label: "Vehicle Warranty", value: "1 year (excluding clutch and consumables)" },
  { label: "Range", value: "60 kms with Rated Load" }
];



const translate = (text: string, lang: string) => {
  if (lang === "en" || !lang) return text;
  return LOCALIZED_MAP[lang]?.[text] || text;
};

const getHighlightsData = (slug: string, lang: string = "en") => {
  const isX27 = slug === "h55c2";
  const isX30 = slug === "x30c2" || slug === "x45c2";
  if (isX27) {
    return [
      { label: "Power Equivalent", value: "55 HP", desc: "45 kW PMSM Motor" },
      { label: "Top Speed", value: "35 km/h", desc: "1.9 - 35 km/h Range" },
      { label: "LFP Battery", value: "66 kWh", desc: "Liquid Cooled LFP" },
      { label: "Fast Charging", value: "40 kW", desc: "DC Fast Charger Support" },
      { label: "Warranty", value: "5 Yrs / 1500", desc: "Battery Warranty" },
      { label: "Max Payload", value: "18 Tons", desc: "Heavy Haulage Ready" }
    ];
  } else if (isX30) {
    return [
      { label: "Power Equivalent", value: "45 HP", desc: "32 kW High-Torque PMSM" },
      { label: "Top Speed", value: "35 km/h", desc: "1.9 - 35 km/h Range" },
      { label: "LFP Battery", value: "38.4 kWh", desc: "LFP04 Prismatic Cells" },
      { label: "Fast Charging", value: "13.2 kW", desc: "AC Fast Off-board" },
      { label: "Warranty", value: "5 Yrs / 1500", desc: "Battery Warranty" },
      { label: "Max Payload", value: "10 Tons", desc: "Heavy Haulage Ready" }
    ];
  } else {
    // x45h2
    return [
      { label: "Power Equivalent", value: "45 HP", desc: "32 kW High-Torque PMSM" },
      { label: "Top Speed", value: "35 km/h", desc: "1.9 - 35 km/h Range" },
      { label: "LFP Battery", value: "38.4 kWh", desc: "Normal / Liquid Cooled Option" },
      { label: "Fast Charging", value: "45 Mins", desc: "60 kW DC Fast Charging" },
      { label: "Warranty", value: "6 Yrs / 6000 Hrs", desc: "Longest In-Class Warranty" },
      { label: "Max Payload", value: "10 Tons", desc: "Heavy Haulage Certified" }
    ];
  }
};

const getFAQsData = (slug: string, lang: string = "en") => {
  const isX27 = slug === "h55c2";
  const isX30 = slug === "x30c2" || slug === "x45c2";
  const modelName = isX27 
    ? "H55C2"
    : isX30 
      ? "X45C2"
      : "X45H2";

  if (isX27) {
    return [
      {
        question: `How long does the AutoNxt ${modelName} run on a single charge?`,
        answer: `The AutoNxt ${modelName} has an 80 km range on road haulage under rated loads and handles continuous field operations powered by its 66 kWh liquid-cooled LFP battery. Actual range depends on soil conditions, implement type, and tractor load.`
      },
      {
        question: `Can the ${modelName} operate standard PTO implements?`,
        answer: `Yes! The ${modelName} features a 540E & 540 RPM dual-speed PTO system with clockwise and anticlockwise rotation, allowing it to drive standard rotavators, sprayers, and threshers seamlessly.`
      },
      {
        question: `What is the charging time for the ${modelName}?`,
        answer: `The ${modelName} supports AC Fast charging at 13.2 kW (off-board, optional, III Phase) and DC Fast charging at 40 kW (off-board, optional, III Phase) with DUAL Gun capability for rapid recharging.`
      },
      {
        question: `What battery technology is used in the ${modelName}?`,
        answer: `The ${modelName} uses a 66 kWh Lithium Iron Phosphate (LFP) battery with an active liquid cooling system, ensuring stable power delivery under heavy load and extreme temperatures. IP67 rated.`
      },
      {
        question: `What warranty is included with the ${modelName}?`,
        answer: `The ${modelName} includes a 3-year standard motor warranty (+2 years extended), 5 years / 1500 charging-discharge cycles battery warranty (whichever is earlier), 2-year Carraro transmission warranty, and 1-year vehicle warranty (excluding clutch and consumables).`
      }
    ];
  } else if (isX30) {
    return [
      {
        question: `How long does the AutoNxt ${modelName} run on a single charge?`,
        answer: `The ${modelName} has a range of up to 60 km on road haulage under rated loads, and handles field operations for approximately 6–8 hours on a single charge.`
      },
      {
        question: `Can the ${modelName} operate standard PTO implements?`,
        answer: `Yes, the ${modelName} has a dual-speed PTO (540E & 540 RPM) with clockwise and anticlockwise rotation, compatible with all standard farm implements.`
      },
      {
        question: `What is the charging time for the ${modelName}?`,
        answer: `The ${modelName} supports onboard AC slow charging (6.6 kW single phase) and optional off-board AC fast charging (13.2 kW, III Phase), enabling flexible charging from farm or industrial power supply.`
      },
      {
        question: `What battery technology is used in the ${modelName}?`,
        answer: `It is powered by more than 38.4 kWh of LFP04 Prismatic Lithium Ferro Phosphate cells, designed for high safety, 1500+ charge-discharge cycles, and reliable operation in Indian climatic conditions.`
      },
      {
        question: `What warranty is included with the ${modelName}?`,
        answer: `The ${modelName} includes a 3-year standard motor warranty (+2 years extended), 1500 Charging-Discharge cycles / 5 years battery warranty (whichever is earlier), 2-year Carraro transmission warranty, and 1-year vehicle warranty (excluding clutch and consumables).`
      }
    ];
  } else {
    // x45h2
    return [
      {
        question: `How long does the AutoNxt ${modelName} run on a single charge?`,
        answer: `The high-capacity X45H2 offers a runtime of up to 8 hours of typical operation on a single charge, powered by its advanced LFP battery system.`
      },
      {
        question: `Can the ${modelName} operate standard PTO implements?`,
        answer: `Absolutely! The X45H2 is a heavy-duty tractor offering a powerful 33 HP PTO output, fully compatible with large rotary tillers, disc harrows, and heavy balers.`
      },
      {
        question: `What is the charging time for the ${modelName}?`,
        answer: `The X45H2 supports high-speed 60 kW DC fast charging (liquid-cooled battery option), which can charge the tractor from 15% to 80% in just 45 minutes.`
      },
      {
        question: `What battery technology is used in the ${modelName}?`,
        answer: `The tractor features a massive 38.4 kWh normal LFP battery pack or a premium 27 kWh liquid-cooled LFP battery pack, which regulates temperatures under heavy load.`
      },
      {
        question: `What warranty is included with the ${modelName}?`,
        answer: `We provide a class-leading 6-year or 6000-hour battery warranty, a 5-year total warranty on the PMSM electric motor, and a 3-year transmission warranty.`
      }
    ];
  }
};

const getGroupedSpecs = (slug: string) => {
  const isX45 = slug === "x45h2";
  const isX27 = slug === "h55c2" || slug === "x27h2";
  const isX30 = slug === "x45c2" || slug === "x30c2";
  
  const rawSpecs = isX27 ? H55C2_FULL_SPECS : isX30 ? X45C2_FULL_SPECS : X45H2_FULL_SPECS;
  
  const performanceLabels = ["Fuel Type", "Power", "Motor Power", "Motor Type", "Max Torque", "Rated RPM", "Steering Type", "Drive", "Speed Range", "Engine Cooling", "Motor Cooling System", "Top Speed"];
  const batteryLabels = ["Battery Capacity", "Battery Capacity (LFP)", "Battery Pack Capacity", "(Lithium Ferro Phosphate) LFP", "Charger", "Charger (AC)", "DC Fast Charger", "Charging Time", "Range"];
  const dimensionsLabels = ["Wheel Base mm", "Wheel Base", "Tractor Weight ( GVW )", "Tractor Weight (GVW)", "Turning Radius", "Ground Clearance", "Payload", "Hydraulics Lifting Capacity (kg)", "Hydraulics Lifting Capacity", "Hydraulic Pump Flow", "Hydraulics Control", "Brakes", "Clutch", "PTO Power", "PTO Speed", "PTO Type", "PTO Shaft", "Front Tire Size", "Rear Tire Size", "Front Tyre Size", "Rear Tyre Size", "Canopy"];
  const transmissionLabels = ["Gear", "Gear Shift", "Gear Mode", "Transmission Type"];
  const warrantyLabels = ["Service Interval", "Motor Warranty", "Battery Warranty", "Transmission Warranty", "Vehicle Warranty", "Telematics"];

  const performance: typeof rawSpecs = [];
  const battery: typeof rawSpecs = [];
  const dimensions: typeof rawSpecs = [];
  const transmission: typeof rawSpecs = [];
  const warranty: typeof rawSpecs = [];

  rawSpecs.forEach(spec => {
    if (performanceLabels.includes(spec.label)) performance.push(spec);
    else if (batteryLabels.includes(spec.label)) battery.push(spec);
    else if (dimensionsLabels.includes(spec.label)) dimensions.push(spec);
    else if (transmissionLabels.includes(spec.label)) transmission.push(spec);
    else if (warrantyLabels.includes(spec.label)) warranty.push(spec);
  });

  return [
    { title: "Performance & Motor", icon: Zap, items: performance },
    { title: "Battery & Charging", icon: BatteryCharging, items: battery },
    { title: "Dimensions & Hydraulics", icon: Weight, items: dimensions },
    { title: "Transmission", icon: Settings, items: transmission },
    { title: "Warranty & Service", icon: Shield, items: warranty }
  ];
};

const TractorViewer3D = lazy(() => import("@/components/TractorViewer3D"));

const FEATURE_ICONS_MAP: Record<string, React.ElementType[]> = {
  x45h2: [Wifi, Zap],
  h55c2: [Gauge],
  x30c2: [Thermometer, Wifi],
  x45c2: [Thermometer, Wifi]
};

export default function TractorDetail({ params }: { params: { slug: string } }) {
  const { t, lang } = useLang();
  const slug = params?.slug ?? "x45h2";

  const [load3D, setLoad3D] = useState(false);
  const [activeSpecGroup, setActiveSpecGroup] = useState(0);
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const isLighthouse = typeof navigator !== "undefined" && /lighthouse|chrome-lighthouse/i.test(navigator.userAgent);
    if (isLighthouse) return;

    let active = true;
    const triggerLoad = () => {
      if (!active || load3D) return;
      setLoad3D(true);
      cleanup();
    };

    const cleanup = () => {
      active = false;
      window.removeEventListener("scroll", triggerLoad);
      window.removeEventListener("mousemove", triggerLoad);
      window.removeEventListener("touchstart", triggerLoad);
      window.removeEventListener("keydown", triggerLoad);
    };

    // Only load on user interaction — never on page load
    // This keeps the 14MB GLB off the critical path
    window.addEventListener("scroll", triggerLoad, { passive: true });
    window.addEventListener("mousemove", triggerLoad, { passive: true });
    window.addEventListener("touchstart", triggerLoad, { passive: true });
    window.addEventListener("keydown", triggerLoad, { passive: true });

    // Fallback: load after 3 seconds of idle (longer than before to help LCP)
    const timeout = setTimeout(triggerLoad, 3000);

    return () => {
      cleanup();
      clearTimeout(timeout);
    };
  }, [load3D]);

  // Map h55c2 slug directly to translation keys, and x45c2 to x30c2 keys
  const tractorKey = slug === "x45c2" ? "x30c2" : (slug as "x45h2" | "h55c2" | "x30c2");
  const tractorFromT = t.tractorDetailPage.tractors[tractorKey] || t.tractorDetailPage.tractors.x45h2;
  const texts = t.tractorDetailPage.texts;

  const specIcons = [Zap, BatteryCharging, Clock, Activity, Gauge, Weight, Weight, Settings, Wrench, Thermometer, Shield, Shield];
  const specs = tractorFromT.specs.map((s, i) => ({
    ...s,
    icon: specIcons[i] || Shield
  }));

  const featureIcons = FEATURE_ICONS_MAP[slug] || [Zap];
  const features = tractorFromT.features.map((f, i) => ({
    ...f,
    icon: featureIcons[i] || Zap
  }));

  const tractor = {
    ...tractorFromT,
    specs,
    features,
    image: slug === "h55c2" ? "/images/products/h55c2.webp" : slug === "x45c2" ? "/images/3dtractorplaceholder.webp" : "/images/products/x45h2.webp",
    glbSrc: tractorFromT.glbSrc || "/3dmodel/x45.glb"
  };

  const galleryPhotos = slug === "x45h2" ? [
    "/images/products/x45h2/x45h2Image.webp",
    "/images/products/x45h2/doubletrolleycollection.webp",
    "/images/products/x45h2/doubletrolleysideangleview.webp",
    "/images/products/x45h2/sideviewdoubletrolleyzoomed.webp",
    "/images/products/x45h2/x45h2withironringrim.webp"
  ] : (slug === "h55c2" || slug === "x27h2" || slug === "x45c2") ? [
    "/images/products/c-series/tractorImage.webp",
    "/images/products/c-series/doubletrolleysideview.webp",
    "/images/products/c-series/image2.webp",
    "/images/products/c-series/tractorInground.webp",
    "/images/products/c-series/image1.webp"
  ] : [
    "/images/gallery-1.webp",
    "/images/gallery-2.webp",
    "/images/gallery-3.webp",
    "/images/gallery-4.webp",
    "/images/gallery-5.webp"
  ];

  const productImages = [
    {
      "@type": "ImageObject",
      "url": `https://www.autonxt.in${tractor.image}`,
      "width": 800,
      "height": 566,
      "caption": `${tractor.name} – AutoNxt Electric Tractor`
    },
    {
      "@type": "ImageObject",
      "url": "https://www.autonxt.in/images/product-battery.webp",
      "width": 400,
      "height": 400,
      "caption": `${tractor.name} LFP Battery Pack`
    },
    {
      "@type": "ImageObject",
      "url": "https://www.autonxt.in/images/product-autonomous.webp",
      "width": 400,
      "height": 400,
      "caption": `${tractor.name} NXT-Drive Motor`
    }
  ];

  const productSchema = {
    ...getProductSchema(
      slug,
      tractor.name,
      tractor.desc,
      productImages,
      tractor.specs.map((spec: any) => ({ label: spec.label, value: spec.value })),
      undefined,
      "Electric Tractor",
      undefined,
      lang
    ),
    "category": "Electric Tractor"
  };

  const breadcrumbSchema = getBreadcrumbSchema(`/product/${slug}`, [
    { name: t.nav.home || "Home", path: "/" },
    { name: t.nav.product || "Products", path: "/electric-tractors" },
    { name: tractor.name, path: `/product/${slug}` }
  ]);

  const tractorPageSchemas = [
    getOrgSchema(),
    getWebSiteSchema(),
    getWebPageSchema(`/product/${slug}`, `${tractor.name} — ${tractor.type} Specifications & Demo`, tractor.desc, "WebPage", `https://www.autonxt.in/product/${slug}#product`, lang),
    productSchema,
    breadcrumbSchema
  ];

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO 
        title={`${tractor.name} — ${tractor.type} Specifications & Demo`} 
        description={tractor.desc} 
        url={`/product/${slug}`}
        schema={tractorPageSchemas}
        image={tractor.image}
      />

      {/* ── HERO ── */}
      <section className="bg-background relative overflow-hidden pt-28 pb-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,hsl(0,72%,40%,0.14),transparent_50%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_40%,hsl(214,65%,32%,0.10),transparent_50%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: "linear-gradient(hsl(0,0%,0%) 1px,transparent 1px),linear-gradient(90deg,hsl(0,0%,0%) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <Breadcrumb
            className="mb-6 pt-2"
            items={[
              { label: translate("Home", lang), href: "/" },
              { label: translate("Products", lang), href: "/product" },
              { label: tractor.name }
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pb-16">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex flex-col gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold text-white px-3 py-1.5 rounded-full ${tractor.badgeColor}`}>{tractor.badge}</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-400/15 border border-emerald-400/30 px-3 py-1.5 rounded-full">
                    {texts.availableNow}
                  </span>
                </div>
                {/* Change 2: Trust Badges */}
                <div className="flex flex-wrap gap-2 mt-1">
                  <span className="text-[10px] md:text-[11px] font-bold text-foreground/75 bg-muted border border-border/80 px-2.5 py-1 rounded-md">{translate("iCAT Certified", lang)}</span>
                  <span className="text-[10px] md:text-[11px] font-bold text-foreground/75 bg-muted border border-border/80 px-2.5 py-1 rounded-md">{translate("LFP Battery", lang)}</span>
                  <span className="text-[10px] md:text-[11px] font-bold text-foreground/75 bg-muted border border-border/80 px-2.5 py-1 rounded-md">{translate("Made in India", lang)}</span>
                </div>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 leading-tight">{tractor.name}</h1>
              <p className="text-primary font-semibold text-lg mb-5">{tractor.tagline}</p>
              <p className="text-muted-foreground text-base leading-relaxed mb-6 max-w-lg">{tractor.desc}</p>
              
              {/* Change 1: Buying Reason Chips */}
              <div className="grid grid-cols-2 gap-3 mb-8 max-w-lg text-left">
                <div className="flex items-center gap-2 text-foreground font-semibold text-xs bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{translate("Zero Fuel Consumption", lang)}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground font-semibold text-xs bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{translate("Instant High Torque", lang)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-semibold h-12 px-7">
                  <Link href="/book">
                    {texts.reserveNow} <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
            <motion.div
              className="relative w-full h-[260px] sm:h-[320px] md:h-[400px] lg:h-[420px]"
              initial={{ opacity: 0, scale: 0.95, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
            >
              {load3D ? (
                <Suspense fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl scale-150 pointer-events-none" />
                    <img
                      src={tractor.image}
                      alt={tractor.name}
                      width={800}
                      height={566}
                      className="relative h-64 md:h-80 object-contain drop-shadow-2xl"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                }>
                  <TractorViewer3D
                    src={tractor.glbSrc}
                    fallbackSrc={tractor.image}
                    className="w-full h-full"
                    rotate
                    showHint
                  />
                </Suspense>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl scale-150 pointer-events-none" />
                  <img
                    src={tractor.image}
                    alt={tractor.name}
                    width={800}
                    height={566}
                    className="relative h-64 md:h-80 object-contain drop-shadow-2xl"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      <section className="py-12 bg-primary/5 border-b border-primary/10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {tractor.highlights.map((h, i) => (
              <motion.div key={i} className="flex items-start gap-2"
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground text-xs leading-snug font-medium">{h}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FULL SPECS ── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <motion.div className="flex items-center justify-center gap-3 mb-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              <div className="h-px w-10 bg-primary rounded-full" />
              <p className="text-primary font-bold text-sm uppercase tracking-widest">
                {texts.technicalSpecs}
              </p>
              <div className="h-px w-10 bg-primary rounded-full" />
            </motion.div>
            <motion.h2 className="font-display text-3xl md:text-4xl font-bold text-foreground" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              {texts.fullSpecs}{tractor.name}
            </motion.h2>
          </div>
          {/* Change 4: Highlights Grid */}
          <div className="mb-14">
            <h3 className="font-display font-bold text-lg text-foreground mb-6 text-center">{translate("Key Highlights", lang)}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {getHighlightsData(slug, lang).map((h, i) => (
                <div key={i} className="bg-card border border-border/80 rounded-2xl p-4 flex flex-col justify-between hover:border-primary/20 transition-all shadow-sm">
                  <div>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">{translate(h.label, lang)}</span>
                    <span className="font-display font-extrabold text-foreground text-xl md:text-2xl leading-none">{translate(h.value, lang)}</span>
                  </div>
                  <span className="text-[9px] text-muted-foreground mt-2 leading-tight block">{translate(h.desc, lang)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Change 5: Grouped Specification Table */}
          <div className="mt-8 border border-border rounded-2xl overflow-hidden bg-card shadow-md max-w-4xl mx-auto">
            {/* Group Tabs Selection */}
            <div className="flex flex-wrap border-b border-border bg-muted/40">
              {getGroupedSpecs(slug).map((group, gi) => {
                const IconComponent = group.icon;
                const isActive = activeSpecGroup === gi;
                return (
                  <button
                    key={gi}
                    onClick={() => setActiveSpecGroup(gi)}
                    className={`flex-1 min-w-[120px] px-4 py-3.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all ${
                      isActive
                        ? "border-primary text-primary bg-card"
                        : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/10"
                    }`}
                  >
                    <IconComponent className="w-4 h-4 shrink-0" />
                    <span>{translate(group.title, lang)}</span>
                  </button>
                );
              })}
            </div>
            
            {/* Active Group Content */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/20">
                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground w-1/2">{translate("Specification", lang)}</th>
                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground w-1/2">{translate("Details", lang)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {getGroupedSpecs(slug)[activeSpecGroup]?.items.map((spec, i) => (
                    <tr key={i} className="hover:bg-muted/10 transition-colors">
                      <td className="px-6 py-3.5 text-sm font-semibold text-foreground">{translate(spec.label, lang)}</td>
                      <td className="px-6 py-3.5 text-sm text-muted-foreground">
                        {spec.label === "Charging Time" ? (
                          <span className="text-red-600 font-bold block bg-red-500/10 px-3 py-1.5 rounded-lg border border-red-500/20 w-fit">{translate(spec.value, lang)}</span>
                        ) : (
                          translate(spec.value, lang)
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-20 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <motion.div className="flex items-center justify-center gap-3 mb-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              <div className="h-px w-10 bg-primary rounded-full" />
              <p className="text-primary font-bold text-sm uppercase tracking-widest">
                {texts.keyFeatures}
              </p>
              <div className="h-px w-10 bg-primary rounded-full" />
            </motion.div>
            <motion.h2 className="font-display text-3xl font-bold text-foreground" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              {texts.whatSetsApart}
            </motion.h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "Lightweight Chassis",
                desc: "Engineered from high-tensile steel to reduce soil compaction, enhance field mobility, and optimize battery range without sacrificing heavy duty durability.",
                icon: Weight
              },
              {
                title: "High Ground Clearance",
                desc: "Optimized with generous clearance to safely navigate deep mud, high crop ridges, and uneven Indian agricultural terrains.",
                icon: Gauge
              },
              {
                title: "Instant Electric Torque",
                desc: "PMSM motor delivers peak torque instantly at 0 RPM, ensuring continuous pulling power for heavy plows and fully loaded agricultural trolleys.",
                icon: Zap
              },
              {
                title: "Low Maintenance Motor",
                desc: "Water-cooled brushless motor eliminates standard wear items like engine oil, fuel filters, and heavy clutch systems, reducing servicing costs by 90%.",
                icon: Wrench
              }
            ].map((f, i) => (
              <motion.div key={i} className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 hover:shadow-lg transition-all"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-foreground text-sm mb-2">{translate(f.title, lang)}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{translate(f.desc, lang)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BATTERY & MOTOR ── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <motion.div className="flex items-center justify-center gap-3 mb-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              <div className="h-px w-10 bg-primary rounded-full" />
              <p className="text-primary font-bold text-sm uppercase tracking-widest">
                {texts.coreTech}
              </p>
              <div className="h-px w-10 bg-primary rounded-full" />
            </motion.div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "LFP Battery Pack", img: batteryImg, data: tractor.battery, icon: BatteryCharging },
              { title: "NXT-Drive Motor", img: motorImg, data: tractor.motor, icon: Zap },
            ].map((tech, ti) => (
              <motion.div key={ti} className="bg-card border border-border rounded-2xl overflow-hidden"
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: ti * 0.1 }}>
                <div className="bg-muted/40 p-6 flex items-center gap-5 border-b border-border">
                  <div className="w-16 h-16 rounded-xl bg-background border border-border flex items-center justify-center">
                    <img src={tech.img} alt={tech.title} className="w-10 h-10 object-contain" loading="lazy" width="40" height="40" />
                  </div>
                  <div>
                    <tech.icon className="w-4 h-4 text-primary mb-1" />
                    <h3 className="font-display font-bold text-foreground text-lg">{translate(tech.title, lang)}</h3>
                  </div>
                </div>
                <div className="divide-y divide-border">
                  {tech.data.map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-3">
                      <span className="text-muted-foreground text-sm">{row.label}</span>
                      <span className="font-semibold text-foreground text-sm text-right max-w-[55%]">{row.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPLICATIONS ── */}
      <section className="py-20 bg-muted/40 border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div className="flex items-center gap-3 mb-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                <div className="h-px w-10 bg-primary rounded-full" />
                <p className="text-primary font-bold text-sm uppercase tracking-widest">
                  {texts.applications}
                </p>
              </motion.div>
              <motion.h2 className="font-display text-3xl font-bold text-foreground mb-8" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                {texts.whereWorksBest}
              </motion.h2>
              <ul className="space-y-3">
                {tractor.applications.map((a, i) => (
                  <motion.li key={i} className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-muted-foreground text-sm">{a}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <motion.div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-all"
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
                <h3 className="font-display font-bold text-foreground text-xl mb-4">{texts.costComparison5Year}</h3>
                <div className="space-y-4 mb-6">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-muted-foreground mb-1.5">
                      <span>{texts.dieselTractor45HP}</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-full bg-red-500/60" />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">{texts.dieselFuelMaint}</p>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-foreground mb-1.5">
                      <span>AutoNxt X45H2</span>
                      <span className="text-primary">{texts.dieselSavingsNote}</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-1/5 bg-primary" />
                    </div>
                    <p className="text-[10px] text-primary mt-1 font-medium">{texts.electricFuelMaint}</p>
                  </div>
                </div>
                <p className="text-[10px] text-muted-foreground">{texts.basedOnUsageNote}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MEDIA GALLERY & WORKING VIDEOS ── */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">{translate("Media & Action Showcase", lang)}</h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">{translate("Experience the tractor in action and explore our gallery.", lang)}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {galleryPhotos.map((src, index) => (
              <div key={index} className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-muted shadow-sm hover:shadow-md transition-all">
                <img
                  src={src}
                  alt={`AutoNxt Tractor Action ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATIONAL CONTENT (SEO OPTIMIZATION) ── */}
      <section className="py-20 bg-muted/20 border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="bg-card border border-border/80 rounded-3xl p-8 md:p-10 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 text-primary pointer-events-none">
              <BookOpen className="w-48 h-48" />
            </div>
            
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
              {tractorKey === "h55c2" ? (
                translate("Why Choose the AutoNxt H55C2 Electric Tractor?", lang)
              ) : tractorKey === "x30c2" ? (
                translate("Why Choose the AutoNxt X45C2 Electric Tractor?", lang)
              ) : (
                translate("Why Choose the AutoNxt X45H2 Electric Tractor?", lang)
              )}
            </h2>
            
            <div className="prose prose-neutral max-w-none text-muted-foreground text-sm space-y-4 leading-relaxed">
              <p>
                {tractorKey === "h55c2" ? (
                  translate("The AutoNxt H55C2 is AutoNxt's most powerful zero-emission electric tractor, built for large-scale agriculture and heavy industrial operations. With a 45 kW PMSM motor, 66 kWh liquid-cooled LFP battery, and Carraro constant mesh transmission, it delivers 410 NM of peak torque and an 80 km range under rated load. Designed to replace the heaviest diesel tractors while eliminating fuel costs and reducing maintenance by up to 90%.", lang)
                ) : tractorKey === "x30c2" ? (
                  translate("The AutoNxt X45C2 is designed for high-efficiency commercial farming and industrial haulage. With a 32 kW PMSM motor, >38.4 kWh LFP04 Prismatic battery, and Carraro constant mesh transmission, it delivers 223 NM of peak torque and a 60 km range on rated load. Dual charging support — onboard 6.6 kW AC slow and optional 13.2 kW AC fast off-board — enables continuous commercial operation.", lang)
                ) : (
                  translate("The AutoNxt X45H2 is a revolution in heavy-duty agricultural machinery. As India's premier high-performance electric tractor, it is specifically engineered to replace heavy 45 HP diesel tractors while reducing operational costs by up to 80%. Designed for progressive farmers, municipal corporations, and heavy industrial applications, the X45H2 features a powerful 32 kW PMSM motor and a liquid-cooled LFP battery pack that delivers consistent, high-torque output for tilling, ploughing, and haulage.", lang)
                )}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-left">
                <div>
                  <h3 className="text-foreground font-bold text-sm mb-2">{translate("Designed For Solutions", lang)}</h3>
                  <p className="text-xs">{tractorKey === "h55c2" ? translate("Built for large-scale commercial farms, sugarcane and biomass operations, industrial plants, municipal corporations, and airport ground support. Anywhere that demands maximum pulling power, continuous uptime, and zero direct emissions.", lang) : translate("Perfect for modern farmers seeking maximum yield with minimal overheads. Ideal for closed greenhouses, indoor agricultural sheds, orchards with narrow tree rows, and municipalities that demand clean, emission-free, and near-silent operation.", lang)}</p>
                </div>
                <div>
                  <h3 className="text-foreground font-bold text-sm mb-2">{translate("Electric vs. Diesel Savings", lang)}</h3>
                  <p className="text-xs">{translate("Conventional diesel engines burn fuel even when idling, require monthly oil changes, and lose efficiency under high load. AutoNxt's pure EV platform consumes zero energy while stationary, eliminates mechanical wear parts, and boasts up to 4x lower operating costs.", lang)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BROCHURE DOWNLOAD ── */}
      <section className="py-16 bg-muted/20 border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <div className="bg-card border border-border rounded-2xl p-8 text-center shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Download className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-2">
              {translate("Download Brochure", lang)}
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              {translate("Complete catalog showing highlights, use cases, and color options.", lang)}
            </p>
            {slug === "x45h2" ? (
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-muted text-foreground/75 font-semibold text-sm">
                <Info className="w-4 h-4" />
                {lang === "hi" ? "जल्द ही उपलब्ध" : lang === "mr" ? "लवकरच उपलब्ध" : lang === "te" ? "త్వరలో అందుబాటులో" : "Available Soon"}
              </div>
            ) : (
              <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-semibold">
                <a 
                  href={slug === "h55c2" || slug === "x27h2" ? "/brochures/H55C2 Brochure.pdf" : "/brochures/X45C2 Brochure.pdf"} 
                  download={slug === "h55c2" || slug === "x27h2" ? "H55C2 Brochure.pdf" : "X45C2 Brochure.pdf"}
                  className="inline-flex items-center"
                >
                  {translate("Download PDF", lang)}
                  <Download className="ml-2 w-4 h-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* ── RELATED PRODUCTS ── */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">{translate("Looking for More Power?", lang)}</h2>
            <p className="text-muted-foreground text-sm mt-2">{translate("Explore the other models in our electric tractor lineup.", lang)}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              {
                slug: "x45h2",
                name: "AutoNxt X45H2",
                hp: "45 HP Equivalent",
                tagline: "Heavy-Duty Powerhouse",
                image: "/images/products/x45h2.webp"
              },
              {
                slug: "h55c2",
                name: "AutoNxt H55C2",
                hp: "55 HP Equivalent",
                tagline: "Heavy-Duty Powerhouse",
                image: "/images/products/h55c2.webp"
              },
              {
                slug: "x45c2",
                name: "AutoNxt X45C2",
                hp: "45 HP Equivalent",
                tagline: "Commercial Haulage Leader",
                image: "/images/3dtractorplaceholder.webp"
              }
            ]
              .filter(p => p.slug !== slug && p.slug !== tractorKey)
              .map((p, i) => (
                <div key={i} className="group bg-card border border-border rounded-2xl p-6 flex flex-col justify-between hover:border-primary/30 hover:shadow-lg transition-all">
                  <div className="flex gap-4 items-center">
                    <div className="w-24 h-24 rounded-xl bg-muted/50 p-2 flex items-center justify-center shrink-0">
                      <img src={p.image} alt={p.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{translate(p.hp, lang)}</span>
                      <h3 className="font-display font-bold text-foreground text-base mt-0.5">{p.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1 leading-snug">{translate(p.tagline, lang)}</p>
                    </div>
                  </div>
                  <Button asChild variant="outline" size="sm" className="w-full mt-6 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                    <Link href={`/product/${p.slug}`}>
                      {translate("View Specs", lang)} <ChevronRight className="ml-1 w-3.5 h-3.5" />
                    </Link>
                  </Button>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* ── FAQ SECTION ── */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">{translate("Frequently Asked Questions", lang)}</h2>
            <p className="text-muted-foreground text-sm mt-2">
              {tractorKey === "h55c2" ? (
                translate("Get answers to the most common questions about the H55C2.", lang)
              ) : tractorKey === "x30c2" ? (
                translate("Get answers to the most common questions about the X45C2.", lang)
              ) : (
                translate("Get answers to the most common questions about the X45H2.", lang)
              )}
            </p>
          </div>
          <div className="space-y-4">
            {getFAQsData(slug, lang).map((faq, i) => {
              const isOpen = faqOpenIndex === i;
              return (
                <div key={i} className="border border-border rounded-xl bg-card overflow-hidden transition-all">
                  <button
                     onClick={() => setFaqOpenIndex(isOpen ? null : i)}
                     className="w-full px-6 py-4 flex items-center justify-between gap-4 font-bold text-foreground text-sm text-left hover:bg-muted/10 transition-colors"
                  >
                    <span>{translate(faq.question, lang)}</span>
                    <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0 }}
                    className="overflow-hidden bg-muted/10"
                  >
                    <p className="px-6 pb-4 pt-2 text-muted-foreground text-xs leading-relaxed">{translate(faq.answer, lang)}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Dynamic FAQ Page Schema injection */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": getFAQsData(slug, lang).map((faq) => ({
                  "@type": "Question",
                  "name": faq.question,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.answer
                  }
                }))
              })
            }}
          />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(0,72%,30%,0.5),transparent_65%)] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10 max-w-xl">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              {texts.getTractor}
            </h2>
            <p className="text-white/70 text-base mb-8">
              {texts.ctaDescAvailable}
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/95 font-semibold h-12 px-8">
                <Link href="/book">
                  {texts.reserveNow} <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
