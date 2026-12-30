import { lazy, Suspense, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import { specText } from "@/i18n/specText";
import { LOCALIZED_MAP } from "@/i18n/tractor-specs";
import {
  getOrgSchema,
  getWebSiteSchema,
  getWebPageSchema,
  getBreadcrumbSchema,
  getProductSchema,
  getFAQSchema
} from "@/lib/schema";
import { ArrowRight, BatteryCharging, BookOpen, CheckCircle2, ChevronDown, Download, Settings, Shield, Weight, Zap } from "lucide-react";

import { brochurePath, brochurePdf } from "@/data/tractorModels";
const NotFound = lazy(() => import("@/pages/not-found"));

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
  { label: "Battery Pack Capacity", value: "63.89 kwh (LFP Liquid Cooled Battery)" },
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
  const isH55C2 = slug === "h55c2";
  const isX45C2 = slug === "x45c2";
  if (isH55C2) {
    return [
      { label: "Power Equivalent", value: "55 HP", desc: "45 kW PMSM Motor" },
      { label: "Top Speed", value: "35 km/h", desc: "1.9 - 35 km/h Range" },
      { label: "LFP Battery", value: "63.89 kwh", desc: "Liquid Cooled LFP" },
      { label: "Fast Charging", value: "40 kW", desc: "DC Fast Charger Support" },
      { label: "Warranty", value: "5 Yrs / 1500", desc: "Battery Warranty" },
      { label: "Max Payload", value: "18 Tons", desc: "Heavy Haulage Ready" }
    ];
  } else if (isX45C2) {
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
  const isH55C2 = slug === "h55c2";
  const isX45C2 = slug === "x45c2";
  const modelName = isH55C2
    ? "H55C2"
    : isX45C2
      ? "X45C2"
      : "X45H2";

  if (isH55C2) {
    return [
      {
        question: `How long does the AutoNxt ${modelName} run on a single charge?`,
        answer: `The AutoNxt ${modelName} has an 80 km range on road haulage under rated loads and handles continuous field operations powered by its 63.89 kwh liquid-cooled LFP battery. Actual range depends on soil conditions, implement type, and tractor load.`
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
        answer: `The ${modelName} uses a 63.89 kwh Lithium Iron Phosphate (LFP) battery with an active liquid cooling system, ensuring stable power delivery under heavy load and extreme temperatures. IP67 rated.`
      },
      {
        question: `What warranty is included with the ${modelName}?`,
        answer: `The ${modelName} includes a 3-year standard motor warranty (+2 years extended), 5 years / 1500 charging-discharge cycles battery warranty (whichever is earlier), 2-year Carraro transmission warranty, and 1-year vehicle warranty (excluding clutch and consumables).`
      }
    ];
  } else if (isX45C2) {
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
  const isX45H2 = slug === "x45h2";
  const isH55C2 = slug === "h55c2";
  const isX45C2 = slug === "x45c2";

  const rawSpecs = isH55C2 ? H55C2_FULL_SPECS : isX45C2 ? X45C2_FULL_SPECS : X45H2_FULL_SPECS;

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

import { ClosingScene, ProductHero, ScrollStory, SpecTour, productFilm } from "@/components/product/ProductParts";
import SectionHeading from "@/components/home/SectionHeading";
import { EASE, MaskText, Reel, Unfold, cinematic } from "@/components/home/Cinematic";
import { modelImg } from "@/data/tractorModels";

/** Specifications in the order the tour visits them: whole tractor, battery, motor, front wheel, rear wheel, load, driving off. */
const getFilmStops = (slug: string, lang: string) => {
  const all = getGroupedSpecs(slug).flatMap((g) => g.items);
  const group = (...labels: string[]) => ({
    specs: all.filter((s) => s.value && labels.includes(s.label))
      .sort((a, b) => labels.indexOf(a.label) - labels.indexOf(b.label))
      .map((s) => ({ label: translate(s.label, lang), value: translate(s.value, lang) })),
  });
  return [
    group("Power", "Motor Power", "Drive", "Tractor Weight ( GVW )", "Tractor Weight (GVW)"),
    group("Battery Capacity", "Battery Pack Capacity", "Battery Warranty"),
    group("Max Torque", "Rated RPM", "Engine Cooling", "Motor Cooling System"),
    group("Steering Type", "Front Tire Size", "Front Tyre Size", "Wheel Base mm", "Wheel Base"),
    group("Transmission Type", "Gear", "Brakes", "Rear Tire Size", "Rear Tyre Size"),
    group("Payload", "Hydraulics Lifting Capacity (kg)", "Hydraulics Lifting Capacity", "PTO Power"),
    group("Range", "Speed Range", "Service Interval"),
  ];
};

const STORY = [
  { title: "Lightweight Chassis", desc: "Engineered from high-tensile steel to reduce soil compaction, enhance field mobility, and optimize battery range without sacrificing heavy duty durability." },
  { title: "High Ground Clearance", desc: "Optimized with generous clearance to safely navigate deep mud, high crop ridges, and uneven Indian agricultural terrains." },
  { title: "Instant Electric Torque", desc: "PMSM motor delivers peak torque instantly at 0 RPM, ensuring continuous pulling power for heavy plows and fully loaded agricultural trolleys." },
  { title: "Low Maintenance Motor", desc: "Water-cooled brushless motor eliminates standard wear items like engine oil, fuel filters, and heavy clutch systems, reducing servicing costs by 90%." },
];

export default function TractorDetail({ params }: { params: { slug: string } }) {
  const { t, lang } = useLang();
  const slug = params?.slug ?? "x45h2";

  const validSlugs = ["x45h2", "h55c2", "x45c2"];
  if (!validSlugs.includes(slug)) {
    return (
      <Suspense fallback={null}>
        <NotFound />
      </Suspense>
    );
  }

  const [activeSpecGroup, setActiveSpecGroup] = useState(0);
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  // Map slug directly to translation keys
  const tractorKey = slug as "x45h2" | "h55c2" | "x45c2";
  const tractorFromT = t.tractorDetailPage.tractors[tractorKey] || t.tractorDetailPage.tractors.x45h2;
  const texts = t.tractorDetailPage.texts;

  const modelSlug = slug in t.tractorDetailPage.tractors ? slug : "x45h2";
  const tractor = {
    ...tractorFromT,
    image: modelImg(modelSlug),
  };

  const galleryPhotos = slug === "x45h2" ? [
    "/images/products/x45h2/x45h2Image.webp",
    "/images/products/x45h2/doubletrolleycollection.webp",
    "/images/products/x45h2/doubletrolleysideangleview.webp",
    "/images/products/x45h2/sideviewdoubletrolleyzoomed.webp",
    "/images/products/x45h2/x45h2withironringrim.webp"
  ] : (slug === "h55c2" || slug === "x45c2") ? [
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
    breadcrumbSchema,
    {
      "@id": `https://www.autonxt.in/product/${slug}/#faq`,
      ...getFAQSchema(
        getFAQsData(slug, lang).map((faq) => ({ q: translate(faq.question, lang), a: translate(faq.answer, lang) })),
        lang
      )
    }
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

      <ProductHero
        crumbs={[
          { label: translate("Home", lang), href: "/" },
          { label: translate("Products", lang), href: "/product" },
          { label: tractor.name },
        ]}
        brand="AutoNxt"
        name={tractor.name.replace(/^\S+\s/, "")}
        facts={[texts.availableNow, translate("iCAT Certified", lang), translate("Made in India", lang)]}
        tagline={tractor.tagline}
        desc={tractor.desc}
        film={modelSlug}
        figures={getHighlightsData(slug, lang).map((h) => ({ label: translate(h.label, lang), value: translate(h.value, lang), desc: translate(h.desc, lang) }))}
        actions={
          <Button asChild size="lg" className="h-12 px-7 font-semibold">
            <Link href={`/book?model=${modelSlug}`}>
              {texts.reserveNow} <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <ScrollStory
        clips={["container", "compost", "bales", "grabber"]}
        title={texts.whatSetsApart}
        items={STORY.map((f) => ({ title: translate(f.title, lang), desc: translate(f.desc, lang) }))}
      />

      <SpecTour slug={modelSlug} name={tractor.name.replace(/^\S+\s/, "")} stops={getFilmStops(slug, lang)} />

      {/* ── HIGHLIGHTS ── */}
      <section className="border-y border-border bg-white">
        <ul className="container mx-auto grid grid-cols-1 gap-x-10 gap-y-4 px-4 py-10 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
          {tractor.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-base text-foreground">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> {h}
            </li>
          ))}
        </ul>
      </section>

      {/* ── FULL SPECS ── */}
      <section className="bg-background py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={texts.technicalSpecs} title={`${texts.fullSpecs}${tractor.name}`} />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
            <div role="tablist" aria-label={texts.technicalSpecs} className="flex gap-2 overflow-x-auto pb-1 lg:sticky lg:top-24 lg:flex-col lg:self-start">
              {getGroupedSpecs(slug).map((group, gi) => (
                <button
                  key={group.title}
                  type="button"
                  role="tab"
                  id={`spec-tab-${gi}`}
                  aria-selected={activeSpecGroup === gi}
                  aria-controls="spec-panel"
                  onClick={() => setActiveSpecGroup(gi)}
                  className={`flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-4 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                    activeSpecGroup === gi ? "bg-primary text-white" : "bg-white text-foreground/80 hover:text-primary lg:bg-transparent"
                  }`}
                >
                  <group.icon className="h-4 w-4 shrink-0" /> {translate(group.title, lang)}
                </button>
              ))}
            </div>
            <motion.dl
              key={activeSpecGroup}
              id="spec-panel"
              role="tabpanel"
              aria-labelledby={`spec-tab-${activeSpecGroup}`}
              initial={cinematic ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="border-t border-foreground/15"
            >
              {getGroupedSpecs(slug)[activeSpecGroup]?.items.filter((spec) => spec.value).map((spec) => (
                <div key={spec.label} className="grid grid-cols-1 gap-1 border-b border-border py-4 sm:grid-cols-[minmax(180px,2fr)_3fr] sm:gap-6">
                  <dt className="text-base text-muted-foreground">{translate(spec.label, lang)}</dt>
                  <dd className="text-base font-semibold text-foreground">{translate(spec.value, lang)}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </section>

      {/* ── BATTERY & MOTOR ── */}
      <section className="border-y border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={tractor.name} title={texts.coreTech} />
          <div className="space-y-16 md:space-y-24">
            {[
              { title: "LFP Battery Pack", img: "/images/products/battery.webp", w: 800, h: 695, data: tractor.battery },
              { title: "NXT-Drive Motor", img: "/images/products/motor.webp", w: 500, h: 386, data: tractor.motor },
            ].map((tech, ti) => (
              <div key={tech.title} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <Unfold>
                  <img src={tech.img} alt={translate(tech.title, lang)} width={tech.w} height={tech.h} loading="lazy" className="mx-auto max-h-[420px] w-full object-contain" />
                </Unfold>
                <div className={ti % 2 ? "lg:order-first" : ""}>
                  <h3 className="font-display text-2xl font-semibold text-foreground md:text-4xl">{translate(tech.title, lang)}</h3>
                  <dl className="mt-6 border-t border-foreground/15">
                    {tech.data.map((row) => (
                      <div key={row.label} className="flex items-baseline justify-between gap-6 border-b border-border py-3.5">
                        <dt className="text-base text-muted-foreground">{row.label}</dt>
                        <dd className="text-right text-base font-semibold text-foreground">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPLICATIONS ── */}
      <section className="bg-background py-14 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-3 text-sm font-semibold text-primary">{texts.applications}</p>
            <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl">
              <MaskText key={texts.whereWorksBest} text={texts.whereWorksBest} />
            </h2>
            <ul className="mt-8 border-t border-foreground/15">
              {tractor.applications.map((a) => (
                <li key={a} className="border-b border-border py-3.5 text-lg text-foreground">{a}</li>
              ))}
            </ul>
          </div>
          <div className="self-center rounded-3xl border border-border bg-white p-6 md:p-10">
            <h3 className="font-display text-2xl font-semibold text-foreground">{texts.costComparison5Year}</h3>
            {[
              { name: texts.dieselTractor45HP, note: texts.dieselFuelMaint, share: 1, bar: "bg-foreground/30" },
              { name: "AutoNxt X45H2", note: texts.electricFuelMaint, share: 0.2, bar: "bg-primary" },
            ].map((row) => (
              <div key={row.name} className="mt-8">
                <p className="text-base font-semibold text-foreground">{row.name}</p>
                <div className="mt-3 h-4 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className={`h-full origin-left rounded-full ${row.bar}`}
                    style={{ width: `${row.share * 100}%` }}
                    initial={cinematic ? { scaleX: 0 } : false}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: EASE }}
                  />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{row.note}</p>
              </div>
            ))}
            <p className="mt-8 font-display text-xl font-semibold text-primary">{texts.dieselSavingsNote}</p>
            <p className="mt-2 text-sm text-muted-foreground">{texts.basedOnUsageNote}</p>
          </div>
        </div>
      </section>

      {/* ── PHOTOS ── */}
      <Reel
        header={<SectionHeading tag={tractor.name} title={translate("Media & Action Showcase", lang)} desc={translate("Experience the tractor in action and explore our gallery.", lang)} />}
        footer={null}
      >
        {galleryPhotos.map((src, index) => (
          <div key={src} className={`aspect-[4/3] overflow-hidden rounded-2xl bg-muted ${cinematic ? "lg:aspect-auto lg:min-w-[560px]" : ""}`}>
            <img src={src} alt={`AutoNxt Tractor Action ${index + 1}`} width={1140} height={643} loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </Reel>

      {/* ── WHY THIS MODEL ── */}
      <section className="border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 md:px-8 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance md:text-4xl">
              {tractorKey === "h55c2" ? (
                translate("Why Choose the AutoNxt H55C2 Electric Tractor?", lang)
              ) : tractorKey === "x45c2" ? (
                translate("Why Choose the AutoNxt X45C2 Electric Tractor?", lang)
              ) : (
                translate("Why Choose the AutoNxt X45H2 Electric Tractor?", lang)
              )}
          </h2>
          <div className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            <p className="text-lg text-foreground">
                {tractorKey === "h55c2" ? (
                  translate("The AutoNxt H55C2 is AutoNxt's most powerful zero-emission electric tractor, built for large-scale agriculture and heavy industrial operations. With a 45 kW PMSM motor, 63.89 kwh liquid-cooled LFP battery, and Carraro constant mesh transmission, it delivers 410 NM of peak torque and an 80 km range under rated load. Designed to replace the heaviest diesel tractors while eliminating fuel costs and reducing maintenance by up to 90%.", lang)
                ) : tractorKey === "x45c2" ? (
                  translate("The AutoNxt X45C2 is designed for high-efficiency commercial farming and industrial haulage. With a 32 kW PMSM motor, 38.4 kWh LFP04 Prismatic battery, and Carraro constant mesh transmission, it delivers 223 NM of peak torque and a 60 km range on rated load. Dual charging support — onboard 6.6 kW AC slow and optional 13.2 kW AC fast off-board — enables continuous commercial operation.", lang)
                ) : (
                  translate("The AutoNxt X45H2 is a revolution in heavy-duty agricultural machinery. As India's premier high-performance electric tractor, it is specifically engineered to replace heavy 45 HP diesel tractors while reducing operational costs by up to 80%. Designed for progressive farmers, municipal corporations, and heavy industrial applications, the X45H2 features a powerful 32 kW PMSM motor and a liquid-cooled LFP battery pack that delivers consistent, high-torque output for tilling, ploughing, and haulage.", lang)
                )}
            </p>
            <h3 className="mt-8 font-display text-xl font-semibold text-foreground">{translate("Designed For Solutions", lang)}</h3>
            <p className="mt-2">{tractorKey === "h55c2" ? translate("Built for large-scale commercial farms, sugarcane and biomass operations, industrial plants, municipal corporations, and airport ground support. Anywhere that demands maximum pulling power, continuous uptime, and zero direct emissions.", lang) : translate("Perfect for modern farmers seeking maximum yield with minimal overheads. Ideal for closed greenhouses, indoor agricultural sheds, orchards with narrow tree rows, and municipalities that demand clean, emission-free, and near-silent operation.", lang)}</p>
            <h3 className="mt-6 font-display text-xl font-semibold text-foreground">{translate("Electric vs. Diesel Savings", lang)}</h3>
            <p className="mt-2">{translate("Conventional diesel engines burn fuel even when idling, require monthly oil changes, and lose efficiency under high load. AutoNxt's pure EV platform consumes zero energy while stationary, eliminates mechanical wear parts, and boasts up to 4x lower operating costs.", lang)}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-foreground/15 pt-6">
              {slug !== "h55c2" && (
                <Button asChild size="lg" className="h-12 px-6 font-semibold">
                  <Link href={brochurePath(slug)}>{specText("View brochure", lang)} <BookOpen className="ml-1 h-4 w-4" /></Link>
                </Button>
              )}
              <Button asChild size="lg" variant="outline" className="h-12 bg-white px-6 font-semibold">
                <a href={slug === "x45h2" ? brochurePdf(slug, lang) : `/brochures/${slug.toUpperCase()} Brochure.pdf`} download>
                  {translate("Download Brochure", lang)} <Download className="ml-1 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-background py-14 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 md:px-8 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-4xl">{translate("Frequently Asked Questions", lang)}</h2>
          <div className="border-t border-foreground/15">
            {getFAQsData(slug, lang).map((faq, i) => {
              const isOpen = faqOpenIndex === i;
              return (
                <div key={faq.question} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setFaqOpenIndex(isOpen ? null : i)}
                    className="flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left text-lg font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {translate(faq.question, lang)}
                    <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <motion.div initial={false} animate={{ height: isOpen ? "auto" : 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden">
                    <p className="max-w-2xl pb-5 text-base leading-relaxed text-muted-foreground">{translate(faq.answer, lang)}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── OTHER MODELS ── */}
      <section className="border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={translate("Explore the other models in our electric tractor lineup.", lang)} title={translate("Looking for More Power?", lang)} />
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              { slug: "x45h2", hp: "45 HP Equivalent", tagline: "Heavy-Duty Powerhouse" },
              { slug: "h55c2", hp: "55 HP Equivalent", tagline: "Heavy-Duty Powerhouse" },
              { slug: "x45c2", hp: "45 HP Equivalent", tagline: "Commercial Haulage Leader" },
            ].filter((p) => p.slug !== slug).map((p) => (
              <li key={p.slug}>
                <Link href={`/product/${p.slug}`} className="group block overflow-hidden rounded-3xl bg-background focus-visible:outline-2 focus-visible:outline-primary">
                  <img src={`/images/film/${productFilm(p.slug)}.webp`} alt="" width={1600} height={900} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  <div className="flex items-end justify-between gap-4 p-6">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-foreground group-hover:text-primary">AutoNxt {p.slug.toUpperCase()}</h3>
                      <p className="mt-1 text-base text-muted-foreground">{translate(p.hp, lang)}, {translate(p.tagline, lang)}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-primary" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingScene
        film={modelSlug}
        title={texts.getTractor}
        desc={texts.ctaDescAvailable}
        action={
          <Button asChild size="lg" className="h-12 px-8 font-semibold">
            <Link href={`/book?model=${modelSlug}`}>
              {texts.reserveNow} <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        }
      />
    </div>
  );
}
