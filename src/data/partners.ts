/**
 * Partner / customer organisations shown in the Home page "Trusted by" marquee.
 *
 * Only facts already published on the site are used for the partnership itself
 * (see `story`). Everything else is sector-level information about AutoNxt.
 * To add a real case study for a partner, fill in its `story` block — the detail
 * page renders that section automatically when it exists.
 */

export interface PartnerStory {
  headline: string;
  points: string[];
  /** Local thumbnail + Google Drive file id, same source as the Gallery page. */
  video?: { title: string; thumbnail: string; driveFileId: string };
}

export interface Partner {
  slug: string;
  name: string;
  shortName: string;
  logo: string;
  sector: string;
  /** One or two factual sentences about the organisation. */
  about: string;
  /** Slug in t.industryDetailPage.industries to reuse the site's own sector copy (optional). */
  industry?: "biomass" | "airport" | "cement" | "construction" | "metal" | "defence";
  /** What the electric tractor is used for at this kind of organisation. */
  useCases: string[];
  /** Suggested models, by slug, for these use cases. */
  models: string[];
  story?: PartnerStory;
}

export const PARTNERS: Partner[] = [
  {
    slug: "baif",
    name: "BAIF Development Research Foundation",
    shortName: "BAIF",
    logo: "/images/partners/baif-sm.webp",
    sector: "Rural development & agriculture",
    about:
      "BAIF is a Pune-based non-profit working on sustainable rural livelihoods, agriculture and natural-resource development across India.",
    useCases: [
      "Field preparation, tilling and puddling on demonstration farms",
      "Hauling produce, inputs and feed between farms and collection points",
      "Showcasing low-cost, low-emission mechanisation to smallholder farmers",
    ],
    models: ["x45c2", "x27v4"],
  },
  {
    slug: "dksm",
    name: "DKSM",
    shortName: "DKSM",
    logo: "/images/partners/dksm-sm.webp",
    sector: "Agri & industrial operations",
    about: "DKSM is one of the organisations that trust AutoNxt electric tractors for their day-to-day operations.",
    useCases: [
      "Daily haulage and material movement",
      "Farm and yard operations with predictable, low running cost",
      "Fleet monitoring through the AutoNxt Logger",
    ],
    models: ["x45c2", "x55c2"],
  },
  {
    slug: "noida-international-airport",
    name: "Noida International Airport",
    shortName: "Noida Airport",
    logo: "/images/partners/noida-sm.webp",
    sector: "Aviation & airport operations",
    about:
      "Noida International Airport is a greenfield airport at Jewar in Uttar Pradesh, planned as a modern, sustainability-focused airport for the Delhi-NCR region.",
    industry: "airport",
    useCases: [
      "Baggage and cargo towing between terminals, aircraft and cargo bays",
      "Airside and perimeter maintenance with near-silent, zero-fume operation",
      "Ground-support duties close to fuel stores, where exhaust fumes are a risk",
    ],
    models: ["x55c2", "x45c2"],
  },
  {
    slug: "jaywant-sugars",
    name: "Jaywant Sugars Ltd.",
    shortName: "Jaywant Sugars",
    logo: "/images/partners/jsl-sm.webp",
    sector: "Sugar & agri-processing",
    about:
      "Jaywant Sugars Ltd. runs a sugar mill at Karad in Satara district, Maharashtra — and was the first commercial customer of the AutoNxt electric tractor.",
    industry: "biomass",
    useCases: [
      "Sugarcane haulage from field and weighbridge to the mill",
      "Bagasse and biomass movement inside the plant, where diesel fumes are a hazard",
      "Heavy trolley towing on long shifts with predictable energy cost",
    ],
    models: ["x45c2", "x55c2"],
    story: {
      headline: "AutoNxt's first commercial delivery",
      points: [
        "First commercial AutoNxt X45H2 delivery was made to Jaywant Sugars Ltd., Karad (March 2024).",
        "Described as the first electric tractor of Maharashtra delivered to a sugar mill.",
        "In field demonstration, the electric tractor hauled 25 tonnes of sugarcane payload with operational savings of ₹40 per km.",
      ],
      video: {
        title: "Sugarcane Transport at Jaywant Sugar Mill",
        thumbnail: "/images/videos/jaywant-thumbnail.webp",
        driveFileId: "1-igS6bThfp5QkyQazySNAT5cFiTBcNq9",
      },
    },
  },
  {
    slug: "reliance-new-energy",
    name: "Reliance New Energy",
    shortName: "Reliance New Energy",
    logo: "/images/partners/reliance-sm.webp",
    sector: "Clean energy",
    about:
      "Reliance New Energy is the clean-energy business of Reliance Industries, focused on solar, batteries, green hydrogen and related technologies.",
    useCases: [
      "Site logistics and material movement at large energy and industrial campuses",
      "Zero-emission haulage that fits sustainability targets",
      "Battery-electric fleet operation with charging planned around shifts",
    ],
    models: ["x55c2", "x42c2"],
  },
  {
    slug: "thermax",
    name: "Thermax",
    shortName: "Thermax",
    logo: "/images/partners/thermax-sm.webp",
    sector: "Energy & environment engineering",
    about:
      "Thermax is a Pune-headquartered energy and environment engineering company known for boilers, heating and cooling, water treatment and air-pollution control.",
    industry: "biomass",
    useCases: [
      "Biomass fuel handling and in-plant transport where fumes must be avoided",
      "Yard and works logistics with zero exhaust emissions",
      "Low-maintenance towing for long, repetitive duty cycles",
    ],
    models: ["x55c2", "x55s2"],
  },
];

export const getPartner = (slug: string) => PARTNERS.find((p) => p.slug === slug);
export const partnerPath = (slug: string) => `/partners/${slug}`;

/**
 * Why a partner is better off with AutoNxt. Figures are the ones already published on the
 * AutoNxt product pages and spec sheet.
 */
export const WHY_AUTONXT = [
  { icon: "cost", title: "Up to 80% lower running cost", text: "Electricity replaces diesel as the energy source — the AutoNxt product page cites up to 80% lower operating cost than a comparable diesel tractor." },
  { icon: "zero", title: "Zero exhaust emissions", text: "No tailpipe fumes, so the tractor is safe in sheds, plants and airside areas and supports sustainability targets." },
  { icon: "torque", title: "Instant PMSM torque", text: "Permanent-magnet motors deliver 276–300 Nm from standstill, so heavy trolleys move off smoothly." },
  { icon: "maintenance", title: "Far less maintenance", text: "No engine oil, filters or fuel system. The H55C2 page cites up to 90% lower maintenance than a diesel tractor." },
  { icon: "connected", title: "Connected fleet", text: "AutoNxt Logger with GPS, 4G/3G/2G, battery and fault alerts gives live visibility of every tractor." },
  { icon: "warranty", title: "Backed by warranty", text: "5-year battery warranty (1,500–3,000 charge cycles depending on model), 3-year motor warranty and 1-year vehicle warranty." },
] as const;

export const COMPARISON = [
  { label: "Energy cost", diesel: "Exposed to diesel price swings", autonxt: "Electricity — up to 80% lower operating cost" },
  { label: "Tailpipe emissions", diesel: "Exhaust fumes and CO₂", autonxt: "Zero" },
  { label: "Maintenance", diesel: "Engine oil, filters, fuel system, frequent servicing", autonxt: "No engine servicing; 1000-hr service interval" },
  { label: "Noise", diesel: "Loud engine noise", autonxt: "Near-silent electric drive" },
  { label: "Torque delivery", diesel: "Builds with engine revs", autonxt: "Instant torque from standstill" },
  { label: "Fleet visibility", diesel: "Manual logs", autonxt: "GPS, live alerts and data logging" },
  { label: "Refuelling", diesel: "Fuel runs and storage", autonxt: "Charge at the site — 1 hr fast / 6 hrs slow (X55 series)" },
];

export const PARTNER_FAQS = [
  { q: "How does an electric tractor lower our operating cost?", a: "Electricity costs far less per hour of work than diesel, and the drivetrain has no engine oil, filters or fuel system to service. AutoNxt cites up to 80% lower operating cost against a comparable diesel tractor." },
  { q: "How is the tractor charged on our site?", a: "Models carry a 6.6 kW AC onboard charger (6 hours for a full charge). The X55 series also supports CCS-II fast charging in about 1 hour, so charging can be planned around shifts." },
  { q: "What range and haulage can we expect?", a: "The spec sheet lists 90 km continuous range on the X45 series and 120 km on the X55 series, with rated haulage of 10 tonnes (X45) and 18 tonnes (X55) under ARAI norms." },
  { q: "What support and warranty do we get?", a: "A 5-year battery warranty, 3-year motor warranty and 1-year vehicle warranty, plus the AutoNxt Logger for remote monitoring, alerts and data logging." },
  { q: "Can we see it working before we commit?", a: "Yes. Book a demo and the AutoNxt team will arrange a demonstration for your use case." },
];
