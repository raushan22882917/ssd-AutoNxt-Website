import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import FilmVideo from "@/components/home/FilmVideo";
import SectionHeading from "@/components/home/SectionHeading";
import { cinematic } from "@/components/home/Cinematic";

/** Loops cut from AutoNxt's own YouTube videos by scripts/film/footage.sh and showcase.sh. */
export type RealClip = "bales" | "compost" | "container" | "loader" | "briquettes" | "grabber" | "sugarcane" | "tow" | "charging" | "lights" | "wheel";

const CHANNEL = "https://www.youtube.com/channel/UC2Pj-uXkybWD9xQIBTg8Pqw";

/** Real machines at real sites: the first clip across the full width, the others below it. */
export default function RealFootage({ clips }: { clips: RealClip[] }) {
  const { t } = useLang();
  const r = t.home.real;
  const [paused, setPaused] = useState(false);

  return (
    <section className="border-t border-border bg-white py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading
          tag={r.tag}
          title={r.title}
          desc={r.desc}
          action={
            <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
              {r.channel}
            </a>
          }
        />
        <div className="relative">
          {cinematic && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? t.home.film.play : t.home.film.pause}
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-foreground transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-primary"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          )}
          <ul className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2">
            {clips.map((clip, i) => (
              <li key={clip} className={i === 0 ? "md:col-span-2" : ""}>
                <figure>
                  <div className={`relative overflow-hidden rounded-2xl bg-muted md:rounded-3xl ${i === 0 ? "aspect-video md:aspect-[2/1]" : "aspect-video"}`}>
                    <FilmVideo name={`real/${clip}`} poster={`real/${clip}`} paused={paused} alt={r.clips[clip]} />
                  </div>
                  <figcaption className="mt-3 text-base font-medium text-foreground">{r.clips[clip]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
