import {
  Cpu,
  Leaf,
  ShieldCheck,
  Zap,
} from "lucide-react";
import DepthImage from "@/components/home/DepthImage";

const HERO_WIDTH = 1675;
const HERO_HEIGHT = 939;

const FEATURE_ICONS = [Leaf, Zap, ShieldCheck] as const;

export type HeroOverlayText = {
  titlePart1: string;
  titleHighlight: string;
  subtitle: string;
  featureCards: Array<{ title: string; desc: string }>;
  taglineBold: string;
  taglineNormal: string;
  bottomFeatures: Array<{ title: string; desc: string }>;
};

type HeroAutomationSlideProps = {
  backgroundSrc: string;
  content: HeroOverlayText;
  showFloatingCard?: boolean;
  layout?: "full" | "compact";
  isFirstSlide?: boolean;
  /** Extra layers that give the background photo real depth */
  depth?: { bgSrc: string; mapSrc: string };
  active?: boolean;
};

export default function HeroAutomationSlide({
  backgroundSrc,
  content,
  showFloatingCard = false,
  layout = "full",
  isFirstSlide = false,
  depth,
  active = true,
}: HeroAutomationSlideProps) {
  const HeadingTag = isFirstSlide ? "h1" : "h2";
  const features = [
    ...content.featureCards.slice(0, 3).map((card, i) => ({ ...card, Icon: FEATURE_ICONS[i] })),
    ...(showFloatingCard && content.bottomFeatures[0] ? [{ ...content.bottomFeatures[0], Icon: Cpu }] : []),
  ];

  return (
    <div className="relative flex h-full flex-col bg-background lg:block lg:h-[clamp(560px,56.25vw,calc(100svh-4rem))]">
      {/* Text sits on the empty left side of the photo */}
      <div className="relative z-20 lg:absolute lg:inset-x-0 lg:top-0 lg:pt-[clamp(2rem,5vw,5rem)]">
        <div className="container mx-auto px-4 pb-6 pt-8 md:px-8 lg:py-0">
          <div className={`lg:max-w-[min(44%,560px)] ${active ? "hero-rise" : ""}`}>
            <HeadingTag className="font-display text-[2.125rem] sm:text-5xl font-semibold leading-[1.1] [&:lang(hi)]:leading-[1.3] [&:lang(mr)]:leading-[1.3] [&:lang(te)]:leading-[1.35] tracking-tight text-foreground lg:text-[clamp(1.75rem,3.6vw,3.5rem)]">
              {content.titlePart1}
              <span className="text-[#0056D2]">{content.titleHighlight}</span>
            </HeadingTag>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-foreground/80 lg:mt-5 lg:max-w-[min(38ch,36vw)] lg:text-[clamp(0.875rem,1.25vw,1.125rem)]">
              {content.subtitle}
            </p>
            {layout === "full" && (
              <div className="mt-5 border-l-2 border-[#0056D2] pl-4 lg:mt-6">
                <p className="text-base font-semibold leading-snug text-[#0056D2]">{content.taglineBold}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/70">{content.taglineNormal}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Photo: full bleed, with 3D depth on top of the original image */}
      <div className="relative z-10 aspect-[1675/939] w-full shrink-0 overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
        <div className={`absolute inset-0 ${active ? "hero-push" : ""}`}>
        <img
          src={backgroundSrc}
          alt=""
          width={HERO_WIDTH}
          height={HERO_HEIGHT}
          className="h-full w-full object-cover object-center"
          {...(isFirstSlide ? { fetchpriority: "high" } : {})}
          loading={isFirstSlide ? "eager" : "lazy"}
          decoding="async"
          aria-hidden
        />
        {depth && (
          <DepthImage src={backgroundSrc} bgSrc={depth.bgSrc} mapSrc={depth.mapSrc} active={active} />
        )}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-background to-transparent lg:hidden" />
        <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_48%_70%_at_0%_20%,rgb(255_255_255/0.85),transparent)] lg:block" />
      </div>

      {/* Feature strip */}
      <div className="relative z-20 lg:absolute lg:inset-x-0 lg:bottom-6">
        <div className="container mx-auto px-4 py-6 md:px-8 lg:py-0">
          <ul
            className={`${active ? "hero-rise-strip" : ""} grid divide-y divide-border rounded-2xl border border-border bg-card sm:divide-x sm:divide-y-0 lg:bg-white/95 lg:shadow-lg ${
              features.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"
            }`}
          >
            {features.map(({ title, desc, Icon }) => (
              <li key={title} className="flex items-start gap-3 px-4 py-4 lg:px-6">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-black">{title}</p>
                  <p className="mt-0.5 text-[13px] leading-snug text-foreground/70">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
