import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { MaskText, cinematic } from "@/components/home/Cinematic";
import FilmVideo from "@/components/home/FilmVideo";

/** The real clip behind each step (scripts/film/showcase.sh). */
const CLIPS = ["charging", "tow", "container", "fleet"];

/** How the tractor works in four steps, each on real footage. */
export default function HowItWorks() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  const seen = useInView(section, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [motor, battery] = t.home.techTabs;
  const fleet = t.home.softwareTabs[0];
  const steps = [
    { title: battery.title, desc: battery.desc },
    { title: motor.title, desc: motor.desc },
    { title: t.home.film.driveTitle, desc: t.home.film.driveDesc },
    { title: fleet.title, desc: fleet.desc },
  ];

  return (
    <section ref={section} id="how-it-works" className="relative scroll-mt-16 overflow-hidden bg-background text-foreground">
      <div className="relative mx-auto max-w-[1920px] w-full">
        <div className="relative aspect-square w-full md:absolute md:inset-0 md:aspect-auto">
          <FilmVideo key={CLIPS[active]} name={`real/${CLIPS[active]}`} poster={`real/${CLIPS[active]}`} paused={paused} alt={steps[active].title} />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-background via-background/75 via-35% to-transparent to-55% md:block" />
        </div>

        <div className="container relative mx-auto flex flex-col justify-center px-4 pb-14 pt-6 md:min-h-[max(640px,min(56.25vw,calc(100svh-4rem)))] md:px-8 md:py-10">
          <div className="md:max-w-[min(42%,480px)]">
            <p className="text-sm font-semibold text-primary">{t.home.film.tag}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-4xl lg:text-5xl">
              <MaskText key={t.home.film.title} text={t.home.film.title} />
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{t.home.film.desc}</p>

            <ol className="mt-8">
              {steps.map((step, i) => {
                const open = active === i || !cinematic;
                return (
                  <li key={step.title}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-current={active === i ? "step" : undefined}
                      className="group block w-full py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <span className="mb-4 block h-px w-full bg-foreground/15">
                        <span
                          onAnimationEnd={() => setActive((i + 1) % steps.length)}
                          className={`block h-px origin-left bg-primary ${active === i ? (cinematic ? "tour-progress" : "") : "scale-x-0"}`}
                          style={{ animationPlayState: seen && !paused ? "running" : "paused" }}
                        />
                      </span>
                      <span className={`block font-display text-lg font-semibold transition-colors duration-300 md:text-xl ${open ? "text-foreground" : "text-foreground/60 group-hover:text-foreground"}`}>
                        {step.title}
                      </span>
                      <span className={`grid transition-[grid-template-rows,opacity] duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <span className="overflow-hidden">
                          <span className="block pt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-4 flex items-center gap-4">
              {cinematic && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? t.home.film.play : t.home.film.pause}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/20 transition-colors hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>
              )}
              <p className="text-xs text-muted-foreground">{t.home.film.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
