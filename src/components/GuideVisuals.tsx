import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

/** What each photo shows. The files are /images/film/real/<name>.webp, all real AutoNxt photos and film stills. */
const CAPTIONS = {
  "film-x45h2": { en: "X45H2 hauling sugarcane", hi: "गन्ना ढोता X45H2", mr: "ऊस वाहून नेणारा X45H2", te: "చెరకును మోస్తున్న X45H2" },
  "film-x45c2": { en: "The X45C2", hi: "X45C2", mr: "X45C2", te: "X45C2" },
  "film-h55c2": { en: "The H55C2", hi: "H55C2", mr: "H55C2", te: "H55C2" },
  handover: { en: "X45H2 decorated for its delivery", hi: "डिलीवरी के लिए सजा X45H2", mr: "डिलिव्हरीसाठी सजवलेला X45H2", te: "డెలివరీ కోసం అలంకరించిన X45H2" },
  "ind-metal": { en: "AutoNxt tractor with a loader, carrying bags through a yard", hi: "यार्ड में बोरियां ले जाता लोडर वाला AutoNxt ट्रैक्टर", mr: "यार्डमध्ये पोती नेणारा लोडरसह AutoNxt ट्रॅक्टर", te: "యార్డ్‌లో బస్తాలను తీసుకెళ్తున్న లోడర్ ఉన్న AutoNxt ట్రాక్టర్" },
  "ind-biomass": { en: "Moving straw at a biomass site, with a driver", hi: "बायोमास साइट पर पुआल उठाता ट्रैक्टर, ड्राइवर के साथ", mr: "बायोमास साइटवर पेंढा उचलणारा ट्रॅक्टर, चालकासह", te: "బయోమాస్ సైట్‌లో గడ్డిని తరలిస్తున్న ట్రాక్టర్, డ్రైవర్‌తో" },
  fleet: { en: "The AutoNxt fleet dashboard", hi: "AutoNxt का फ्लीट डैशबोर्ड", mr: "AutoNxt चा फ्लीट डॅशबोर्ड", te: "AutoNxt ఫ్లీట్ డాష్‌బోర్డ్" },
};
type ClipKey = "bales" | "container" | "sugarcane" | "tow" | "charging" | "lights";
type AboutKey = "about-2018" | "about-2018-demo" | "about-2023";
type PhotoName = keyof typeof CAPTIONS | ClipKey | AboutKey;

export interface GuideLook {
  hero: PhotoName;
  /** Photos by the number of the "## " section they stand beside */
  photos: Record<number, PhotoName>;
  cost?: boolean;
  /** Section whose table has the electric column marked */
  table?: number;
  models?: number;
}

export const GUIDE_LOOK: Record<string, GuideLook> = {
  "electric-vs-diesel-tractor": {
    hero: "film-x45h2",
    photos: { 1: "charging", 2: "container", 3: "tow", 4: "lights", 7: "bales" },
    cost: true,
    table: 5,
    models: 8,
  },
  "electric-tractor-price-india": {
    hero: "handover",
    photos: { 1: "ind-metal", 3: "charging", 5: "container", 6: "sugarcane" },
  },
  "what-is-autonomous-tractor": {
    hero: "about-2023",
    photos: { 1: "about-2018-demo", 4: "fleet", 5: "ind-biomass", 7: "about-2018" },
  },
  "autonxt-electric-tractor-comparison": {
    hero: "container",
    photos: { 2: "film-x45h2", 3: "film-x45c2", 4: "film-h55c2", 5: "bales" },
  },
};

export function GuidePhoto({ name, eager = false, caption = false, className = "" }: { name: PhotoName; eager?: boolean; caption?: boolean; className?: string }) {
  const { t, lang } = useLang();
  const about = { "about-2018": t.about.film.then, "about-2018-demo": t.about.film.demo, "about-2023": t.about.film.selfDriving };
  const text = name in CAPTIONS ? CAPTIONS[name as keyof typeof CAPTIONS][lang] : name in about ? about[name as AboutKey] : t.home.real.clips[name as ClipKey];
  const fit = name === "tow" || name === "fleet" ? "object-left" : "";
  return (
    <figure>
      <picture>
        <source media="(max-width: 767px)" srcSet={`/images/film/real/${name}-mobile.webp`} />
        <img src={`/images/film/real/${name}.webp`} alt={text} loading={eager ? "eager" : "lazy"} className={`w-full rounded-lg object-cover ${fit} ${className}`} />
      </picture>
      {caption && <figcaption className="mt-3 text-sm text-muted-foreground">{text}</figcaption>}
    </figure>
  );
}

const COST = {
  en: { title: "Energy for one hour of work", electric: "Electric", diesel: "Diesel", unit: "kWh × ₹8", litre: "litres × ₹100", note: "Estimate for a 45 HP tractor. Your cost depends on the load, the work and your local prices." },
  hi: { title: "एक घंटे के काम की ऊर्जा का खर्च", electric: "इलेक्ट्रिक", diesel: "डीजल", unit: "kWh × ₹8", litre: "लीटर × ₹100", note: "45 HP ट्रैक्टर का अनुमान। आपका खर्च भार, काम और स्थानीय दाम पर निर्भर करता है।" },
  mr: { title: "एका तासाच्या कामाचा ऊर्जा खर्च", electric: "इलेक्ट्रिक", diesel: "डिझेल", unit: "kWh × ₹8", litre: "लिटर × ₹100", note: "45 HP ट्रॅक्टरचा अंदाज. तुमचा खर्च भार, काम आणि स्थानिक दरांवर अवलंबून असतो." },
  te: { title: "ఒక గంట పనికి శక్తి ఖర్చు", electric: "ఎలక్ట్రిక్", diesel: "డీజిల్", unit: "kWh × ₹8", litre: "లీటర్లు × ₹100", note: "45 HP ట్రాక్టర్‌కు అంచనా. మీ ఖర్చు బరువు, పని, స్థానిక ధరలపై ఆధారపడి ఉంటుంది." },
};

/** ₹44 against ₹350 an hour: the same estimate as on the home page. Bar lengths are to scale. */
export function CostBars() {
  const { lang } = useLang();
  const c = COST[lang];
  const rows = [
    { name: c.electric, rupees: 44, how: `5.5 ${c.unit}`, bar: "bg-primary", text: "text-primary" },
    { name: c.diesel, rupees: 350, how: `3.5 ${c.litre}`, bar: "bg-foreground/25", text: "text-foreground" },
  ];
  return (
    <figure className="mt-12 border-y border-foreground/20 py-8 md:mt-16 md:py-10">
      <figcaption className="font-display text-lg font-semibold text-foreground md:text-xl">{c.title}</figcaption>
      <dl className="mt-6 space-y-6">
        {rows.map((r) => (
          <div key={r.name} className="grid gap-x-8 gap-y-2 md:grid-cols-[12rem_minmax(0,1fr)] md:items-center">
            <dt className="flex items-baseline justify-between gap-3 md:block">
              <span className="font-semibold text-foreground">{r.name}</span>
              <span className="text-sm text-muted-foreground md:mt-0.5 md:block">{r.how}</span>
            </dt>
            <dd className="flex items-center gap-4">
              <span aria-hidden="true" className="min-w-0 flex-1">
                <span className={`block h-10 rounded-r md:h-14 ${r.bar}`} style={{ width: `${(r.rupees / 350) * 100}%` }} />
              </span>
              <span className={`w-20 shrink-0 text-right font-display text-3xl font-semibold tabular-nums md:w-36 md:text-5xl ${r.text}`}>₹{r.rupees}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-sm text-muted-foreground">{c.note}</p>
    </figure>
  );
}

const MODEL_PHOTO: Record<string, PhotoName> = { x45h2: "handover", x45c2: "film-x45c2", h55c2: "film-h55c2" };

/** The article's model list ("- [name](/product/slug/) – text") as three photo cards. */
export function ModelCards({ list }: { list: string }) {
  const models = [...list.matchAll(/^- \[(.+?)\]\(\/product\/(.+?)\/\) – (.+)$/gm)];
  return (
    <ul className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-3">
      {models.map(([, name, slug, text]) => (
        <li key={slug}>
          <Link href={`/product/${slug}/`} className="group block">
            <GuidePhoto name={MODEL_PHOTO[slug]} className="aspect-[4/3]" />
            <span className="mt-4 flex items-center gap-2 font-display text-xl font-semibold text-foreground group-hover:text-primary">{name} <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
            <span className="mt-1.5 block text-base leading-relaxed text-muted-foreground">{text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
