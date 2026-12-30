import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import Breadcrumb, { type BreadcrumbItem } from "@/components/Breadcrumb";
import { CountUp, EASE, MaskText, cinematic } from "@/components/home/Cinematic";
import FilmVideo from "@/components/home/FilmVideo";
import type { RealClip } from "@/components/product/RealFootage";

/** Showcase film of a product, cut from AutoNxt's own videos and photos by scripts/film/showcase.sh. */
export const productFilm = (slug: string) => `real/film-${slug}`;

/** What the showcase film of a product really shows. */
const FILM_NOTE: Record<string, "own" | "photo" | "catcher"> = { x45h2: "own", x45c2: "own", bucket: "own", loader: "own", h55c2: "photo", catcher: "catcher" };
export const useFilmNote = () => {
  const { t } = useLang();
  return (slug: string, name: string) => t.home.film.notes[FILM_NOTE[slug] ?? "other"].replace("{name}", name);
};

export type Figure = { label: string; value: string; desc?: string };

/** First screen of a product page: the name, what it is, and its own film on the page's own white. */
export function ProductHero({ crumbs, brand, name, facts, tagline, desc, actions, film, figures }: {
  crumbs: BreadcrumbItem[];
  brand?: string;
  name: string;
  /** Short facts shown in one quiet line, e.g. status and certification. */
  facts: string[];
  tagline: string;
  desc?: string;
  actions: ReactNode;
  /** Product slug, see productFilm. */
  film: string;
  figures: Figure[];
}) {
  const { t } = useLang();
  const filmNote = useFilmNote();
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const long = name.length > 8;
  const file = productFilm(film);

  return (
    <section ref={ref} className="relative overflow-hidden bg-background pt-24 md:pt-28">
      <div className="container mx-auto px-4 md:px-8">
        <Breadcrumb items={crumbs} />
      </div>
      <div className="grid grid-cols-1 items-center lg:min-h-[calc(100svh-17rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div className="px-4 pt-6 md:px-8 lg:py-8 lg:pl-[calc((100vw-1024px)/2+2rem)] xl:pl-[calc((100vw-1280px)/2+2rem)] 2xl:pl-[calc((100vw-1536px)/2+2rem)] lg:pr-4">
          <h1 className="font-display font-semibold tracking-tight text-foreground">
            {brand && <span className="mb-1 block text-xl text-muted-foreground md:text-2xl">{brand} </span>}
            <span className={`block text-balance ${long ? "text-4xl leading-[1.05] md:text-6xl" : "text-[clamp(4rem,18vw,6.5rem)] leading-[0.95] lg:text-[clamp(5rem,8.4vw,8.5rem)]"}`}>
              <MaskText key={name} text={name} />
            </span>
          </h1>
          <p className="mt-4 text-lg font-medium leading-snug text-primary md:text-xl">{tagline}</p>
          {desc && <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">{desc}</p>}
          <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/80">
            {facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden /> {fact}
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          className="relative mt-6 aspect-video overflow-hidden lg:mt-0 lg:[mask-image:linear-gradient(to_right,transparent,black_9%)]"
          style={cinematic ? { y } : undefined}
        >
          <FilmVideo key={film} eager name={file} poster={file} paused={paused} alt={t.home.film.inMotion.replace("{name}", name)} />
          {cinematic && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? t.home.film.play : t.home.film.pause}
              className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-white/85 text-foreground transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-primary lg:right-8"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          )}
        </motion.div>
      </div>

      <div className="container mx-auto px-4 pb-14 pt-8 md:px-8 md:pb-20">
        <dl className={`grid grid-cols-2 gap-x-6 gap-y-6 ${figures.length > 4 ? "md:grid-cols-3 lg:grid-cols-6" : "md:grid-cols-4"}`}>
          {figures.filter((f) => f.value).map((f) => (
            <div key={f.label} className="flex flex-col border-t border-foreground/15 pt-4">
              <dt className="text-sm text-muted-foreground">{f.label}</dt>
              <dd className="mt-1 font-display text-xl font-semibold leading-tight tabular-nums text-foreground md:text-2xl"><CountUp key={f.value} value={f.value} /></dd>
              {f.desc && <dd className="mt-1 text-sm leading-snug text-muted-foreground">{f.desc}</dd>}
            </div>
          ))}
        </dl>
        <p className="mt-6 text-xs text-muted-foreground">{filmNote(film, name)}</p>
      </div>
    </section>
  );
}

/** Points told one by one: the picture stays put and changes as each point scrolls into the middle. */
export function ScrollStory({ clips, title, items }: { clips: RealClip[]; title: string; items: { title: string; desc: string }[] }) {
  const [active, setActive] = useState(0);
  const points = useRef<(HTMLLIElement | null)[]>([]);
  const { t } = useLang();
  const captions = t.home.real.clips;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.index))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    points.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [items.length]);

  return (
    <section className="border-t border-border bg-white py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance md:text-5xl">
          <MaskText key={title} text={title} />
        </h2>
        <div className="mt-8 grid grid-cols-1 lg:mt-0 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <ol className="space-y-12 lg:space-y-0 lg:py-[12vh]">
            {items.map((item, i) => (
              <li
                key={item.title}
                ref={(el) => { points.current[i] = el; }}
                data-index={i}
                className={`transition-opacity duration-500 lg:flex lg:min-h-[52vh] lg:flex-col lg:justify-center ${cinematic && i !== active ? "lg:opacity-35" : ""}`}
              >
                <figure className="mb-5 lg:hidden">
                  <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted">
                    <FilmVideo name={`real/${clips[i]}`} poster={`real/${clips[i]}`} alt={captions[clips[i]]} />
                  </div>
                  <figcaption className="mt-2 text-sm text-muted-foreground">{captions[clips[i]]}</figcaption>
                </figure>
                <h3 className="font-display text-2xl font-semibold leading-tight text-foreground md:text-3xl">{item.title}</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">{item.desc}</p>
              </li>
            ))}
          </ol>
          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-15rem)]">
              <div className="relative aspect-[4/3] max-h-[34rem] w-full overflow-hidden rounded-3xl bg-muted">
                {items.map((item, i) => (
                  <motion.div
                    key={item.title}
                    className="absolute inset-0"
                    initial={false}
                    animate={{ opacity: i === active ? 1 : 0, scale: i === active || !cinematic ? 1 : 1.06 }}
                    transition={{ duration: 0.8, ease: EASE }}
                    aria-hidden={i !== active}
                  >
                    <FilmVideo name={`real/${clips[i]}`} poster={`real/${clips[i]}`} paused={i !== active} alt={captions[clips[i]]} />
                  </motion.div>
                ))}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{captions[clips[active]]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export type SpecStop = { specs: { label: string; value: string }[] };

/** The real clip behind each stop; the first stop plays the product's own film. */
const TOUR: (RealClip | null)[] = [null, "charging", "tow", "lights", "wheel", "grabber", "container"];

/** The specifications one group at a time, each beside a real clip. */
export function SpecTour({ slug, name, stops }: { slug: string; name: string; stops: SpecStop[] }) {
  const { t } = useLang();
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(stage, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const title = t.home.film.parts.replace("{name}", name);
  const specs = stops[active].specs.filter((s) => s.value);
  const filmNote = useFilmNote();
  const clip = TOUR[active];
  const file = clip ? `real/${clip}` : productFilm(slug);
  const caption = clip ? t.home.real.clips[clip] : filmNote(slug, name);

  return (
    <section className="bg-background py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance md:text-5xl">
          <MaskText key={title} text={title} />
        </h2>
      </div>
      <div className="relative mt-8 md:container md:mx-auto md:mt-10 md:px-8">
        <div ref={stage} className="relative aspect-[4/3] overflow-hidden bg-muted md:aspect-video md:rounded-3xl">
          <FilmVideo key={file} name={file} poster={file} paused={paused} alt={caption} />
          {cinematic && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? t.home.film.play : t.home.film.pause}
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-white/90 text-foreground transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-primary md:right-5 md:top-5"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          )}
        </div>

        <div className="px-4 md:px-0 lg:absolute lg:bottom-6 lg:left-14 lg:w-[22rem]">
          <motion.dl
            key={active}
            initial={cinematic ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="min-h-52 pt-6 lg:min-h-0 lg:rounded-2xl lg:border lg:border-border lg:bg-white lg:p-6"
          >
            {specs.map((s, i) => (
              <div key={s.label} className={i ? "mt-3 border-t border-border pt-3" : ""}>
                <dt className="text-sm text-muted-foreground">{s.label}</dt>
                <dd className={i ? "text-base font-semibold leading-snug text-foreground" : "mt-1 font-display text-2xl font-semibold leading-tight text-foreground md:text-3xl"}>{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <ol className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:mt-6 lg:gap-3">
          {stops.map((stop, i) => (
            <li key={i} className="min-w-32 flex-1">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active ? "step" : undefined}
                className={`flex min-h-12 w-full flex-col gap-3 pt-1 text-left text-sm font-semibold leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-primary ${i === active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                <span className="h-1 w-full overflow-hidden rounded-full bg-foreground/10" aria-hidden>
                  {/* The bar filling up is also the clock: when it is full the tour moves on */}
                  <span
                    onAnimationEnd={() => setActive((i + 1) % stops.length)}
                    className={`block h-full origin-left rounded-full bg-primary ${i === active ? "" : "scale-x-0"} ${i === active && cinematic ? "tour-progress" : ""}`}
                    style={{ animationPlayState: seen && !paused ? "running" : "paused" }}
                  />
                </span>
                {stop.specs[0].label}
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-xs text-muted-foreground">{caption}</p>
      </div>
    </section>
  );
}

/** Last word of a product page: the machine at work behind one clear action. */
export function ClosingScene({ film, title, desc, action }: { film: string; title: string; desc?: string; action: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-background">
      <img src={`/images/film/${productFilm(film)}.webp`} alt="" width={1600} height={900} loading="lazy" className="aspect-[4/3] w-full object-cover object-bottom md:aspect-[2/1] lg:aspect-[21/9]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-transparent to-75%" />
      <div className="absolute inset-x-0 top-0 px-4 pt-10 text-center md:pt-16">
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance md:text-5xl">
          <MaskText key={title} text={title} />
        </h2>
        {desc && <p className="mx-auto mt-3 hidden max-w-xl text-base text-foreground/80 sm:block">{desc}</p>}
        <div className="mt-6 flex justify-center gap-3">{action}</div>
      </div>
    </section>
  );
}
