import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import FilmVideo from "@/components/home/FilmVideo";
import { cinematic } from "@/components/home/Cinematic";

/** Real footage for each industry, cut by scripts/film/showcase.sh. The caption says what is really shown. */
const CLIPS = {
  hero: "industry",
  biomass: "ind-biomass",
  cement: "ind-cement",
  construction: "ind-construction",
  defence: "tow",
  airport: "container",
  metal: "ind-metal",
} as const;

export type IndustrySlug = keyof typeof CLIPS;
export const isIndustry = (slug: string): slug is IndustrySlug => slug in CLIPS && slug !== "hero";

export default function IndustryClip({ slug, eager, control, className = "" }: { slug: IndustrySlug; eager?: boolean; control?: boolean; className?: string }) {
  const { t } = useLang();
  const [paused, setPaused] = useState(false);
  const file = `real/${CLIPS[slug]}`;
  const caption = t.industryPage.clips[slug];

  return (
    <figure>
      <div className={`relative overflow-hidden rounded-2xl bg-muted md:rounded-3xl ${className || "aspect-video"}`}>
        <FilmVideo key={file} name={file} poster={file} eager={eager} paused={paused} alt={caption} />
        {control && cinematic && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? t.home.film.play : t.home.film.pause}
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-foreground transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-primary md:right-5 md:top-5"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
