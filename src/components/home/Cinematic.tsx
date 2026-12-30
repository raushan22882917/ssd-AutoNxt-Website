import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";

/** One easing curve for every entrance on the site. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Off during the build-time prerender (so static HTML stays visible) and for reduced motion. */
export const cinematic =
  typeof window !== "undefined" &&
  !navigator.webdriver &&
  window.location.port !== "3002" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Words rise out of a mask, one after another. Splits on spaces so Indic scripts stay intact. */
export function MaskText({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  if (!cinematic) return <>{text}</>;

  return (
    <span ref={ref}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="-my-[0.45em] inline-block overflow-hidden py-[0.45em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "160%" }}
              animate={{ y: inView ? "0%" : "160%" }}
              transition={{ duration: 0.8, ease: EASE, delay: delay + i * 0.05 }}
            >
              {word}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </span>
  );
}

/** Counts a figure such as "70,650+" or "₹30Cr" up from zero when it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const match = value.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || !inView || !cinematic) return;
    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replace(/,/g, ""));
    const decimals = digits.split(".")[1]?.length ?? 0;
    const controls = animate(0, target, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (n) => {
        el.textContent =
          prefix +
          n.toLocaleString("en-IN", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
            useGrouping: digits.includes(","),
          }) +
          suffix;
      },
      onComplete: () => {
        el.textContent = value;
      },
    });
    return () => {
      controls.stop();
      el.textContent = value;
    };
  }, [inView, value]);

  return <span ref={ref}>{value}</span>;
}

/** A framed picture that opens to full bleed as it scrolls in, while the camera eases back. */
export function ScrollExpand({ children, media, className = "" }: { children: ReactNode; media: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 15%"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(8% 6% round 24px)", "inset(0% 0% round 0px)"]);
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(pass, [0, 1], ["-3%", "3%"]);

  return (
    <section ref={ref} className={`relative w-full overflow-hidden ${className}`}>
      <motion.div className="absolute inset-0" style={cinematic ? { clipPath } : undefined}>
        <motion.div className="absolute inset-0" style={cinematic ? { y, scale: 1.08 } : undefined}>
          {media}
        </motion.div>
        {children}
      </motion.div>
    </section>
  );
}

/** A flat panel that stands up from a lying-back angle as it enters the screen. */
export function Unfold({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);

  return (
    <div ref={ref} style={{ perspective: 1400 }}>
      <motion.div style={cinematic ? { rotateX, scale, transformOrigin: "50% 100%" } : undefined}>
        {children}
      </motion.div>
    </div>
  );
}

/** Drives its content in from the right, tied to the scroll position. */
export function DriveIn({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={cinematic ? { x } : undefined}>{children}</motion.div>
    </div>
  );
}

/**
 * On desktop the section pins to the screen and vertical scrolling pans the cards sideways,
 * like a film strip. On small screens (or without motion) it is an ordinary grid.
 */
export function Reel({ header, children, footer }: { header: ReactNode; children: ReactNode; footer: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    if (!cinematic) return;
    const query = window.matchMedia("(min-width: 1024px) and (min-height: 640px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!wide || !track) return setDistance(0);
    const measure = () => setDistance(Math.max(0, track.scrollWidth - document.documentElement.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    measure();
    return () => observer.disconnect();
  }, [wide]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * distance);

  // Keyboard users: bring a focused off-screen card into view by scrolling the page to it.
  const onFocus = (e: React.FocusEvent) => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!wide || !track || !section || !distance || !e.target.matches(":focus-visible")) return;
    const card = e.target.getBoundingClientRect();
    const offset = card.left - track.getBoundingClientRect().left;
    const progress = Math.min(1, Math.max(0, (offset - 32) / distance));
    window.scrollTo({ top: section.offsetTop + progress * (section.offsetHeight - window.innerHeight) });
  };

  return (
    <section
      ref={sectionRef}
      className="bg-background py-14 md:py-24 lg:py-0"
      style={wide ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div className={wide ? "sticky top-0 flex h-svh flex-col justify-center overflow-clip pt-16" : "lg:py-24"}>
        <div className="container mx-auto w-full px-4 md:px-8">{header}</div>
        <motion.div
          ref={trackRef}
          onFocus={onFocus}
          style={wide ? { x } : undefined}
          className={
            wide
              ? "flex w-max gap-6 px-[max(2rem,calc((100vw-1400px)/2))] [&>*]:h-[clamp(320px,calc(100svh-24rem),520px)] [&>*]:w-[440px]"
              : "container mx-auto grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:gap-6 md:px-8 lg:grid-cols-3"
          }
        >
          {children}
        </motion.div>
        <div className="container mx-auto mt-6 flex w-full items-center gap-8 px-4 md:px-8">
          {footer}
          {wide && (
            <div className="h-px flex-1 bg-border">
              <motion.div className="h-px origin-left bg-primary" style={{ scaleX: scrollYProgress }} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Reading progress drawn as a battery charge line. */
export function ChargeLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary" style={{ scaleX }} />;
}
