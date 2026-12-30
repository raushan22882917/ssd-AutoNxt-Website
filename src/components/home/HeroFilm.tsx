import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { cinematic } from "@/components/home/Cinematic";
import FilmVideo from "@/components/home/FilmVideo";

/** Opening scene: real footage of AutoNxt tractors at work, with the headline on the page's own white. */
export default function HeroFilm() {
  const { t } = useLang();
  const copy = t.home.heroAutomation;
  const { scrollY } = useScroll();
  const filmY = useTransform(scrollY, [0, 900], [0, 200]);
  const textY = useTransform(scrollY, [0, 900], [0, -80]);
  const dim = useTransform(scrollY, [100, 800], [0, 0.7]);

  return (
    <section className="relative isolate flex min-h-[640px] h-svh flex-col justify-end overflow-hidden bg-background text-foreground">
      <motion.div className="absolute inset-x-0 top-0 -z-10 h-[56%] md:left-[36%] md:h-full" style={cinematic ? { y: filmY } : undefined}>
        <FilmVideo className="md:[&_img]:object-[28%_50%] md:[&_video]:object-[28%_50%]" eager name="real/hero" poster="real/hero" alt={t.home.real.clips.container} />
        {/* The footage melts into the page where the words and the menu sit */}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent to-25% md:bg-gradient-to-r md:to-30%" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-transparent to-15%" />
        <motion.div className="absolute inset-0 bg-background" style={{ opacity: cinematic ? dim : 0 }} />
      </motion.div>

      <motion.div
        className="container mx-auto px-4 pb-8 md:my-auto md:px-8 md:pb-0 md:pt-24"
        style={cinematic ? { y: textY } : undefined}
      >
        <div className="hero-rise md:max-w-[min(44%,620px)]">
          <h1 className="font-display text-[2.375rem] font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[clamp(3rem,4.6vw,5rem)] [&:lang(hi)]:leading-[1.25] [&:lang(mr)]:leading-[1.25] [&:lang(te)]:leading-[1.3]">
            {copy.titlePart1}
            {copy.titleHighlight}
          </h1>
          <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-foreground/80 lg:text-lg">{copy.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="min-h-12 px-6 text-base">
              <Link href="/book/">{t.home.bookNow} <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-12 border-foreground/25 bg-white/70 px-6 text-base text-foreground">
              <a href="#how-it-works">{t.home.film.watch}</a>
            </Button>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto hidden px-8 pb-8 md:block">
        <div>
          <ul className="hero-rise-strip grid grid-cols-3 divide-x divide-border rounded-2xl bg-white/90 py-5">
            {copy.featureCards.slice(0, 3).map((f) => (
              <li key={f.title} className="px-6">
                <p className="text-sm font-semibold">{f.title}</p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{f.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
