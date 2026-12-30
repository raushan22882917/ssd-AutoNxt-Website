import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { cinematic } from "@/components/home/Cinematic";

type FilmVideoProps = {
  /** File in /videos without extension; "-mobile" is added on small screens. */
  name: string;
  /** Still in /images/film shown before the film starts, and instead of it when motion is off. */
  poster: string;
  paused?: boolean;
  /** Load straight away (hero) rather than when nearly on screen. */
  eager?: boolean;
  onTime?: (seconds: number) => void;
  alt: string;
  className?: string;
};

/** Silent background film that only downloads and plays while it can be seen. */
const FilmVideo = forwardRef<HTMLVideoElement, FilmVideoProps>(function FilmVideo(
  { name, poster, paused = false, eager = false, onTime, alt, className = "" },
  outerRef,
) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  useImperativeHandle(outerRef, () => ref.current as HTMLVideoElement, []);

  useEffect(() => {
    const video = ref.current;
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!video || !cinematic || saveData) return;
    const file = `/videos/${name}${window.innerWidth < 768 ? "-mobile" : ""}.mp4`;
    const load = () => setSrc(file);
    // The hero waits for the page itself, so the film never slows the first paint.
    if (eager && document.readyState === "complete") load();
    else if (eager) window.addEventListener("load", load, { once: true });
    const near = new IntersectionObserver(([e]) => e.isIntersecting && load(), { rootMargin: "600px" });
    if (!eager) near.observe(video);
    const seen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    seen.observe(video);
    return () => {
      window.removeEventListener("load", load);
      near.disconnect();
      seen.disconnect();
    };
  }, [name, eager]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !src) return;
    if (visible && !paused) video.play().catch(() => { /* autoplay blocked: the still stays */ });
    else video.pause();
  }, [src, visible, paused]);

  // timeupdate fires only ~4 times a second; follow the film frame by frame instead.
  useEffect(() => {
    if (!onTime || !visible) return;
    let raf = 0;
    const tick = () => {
      if (ref.current) onTime(ref.current.currentTime);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onTime, visible]);

  return (
    <div className={`absolute inset-0 ${className}`}>
      <picture>
        <source media="(max-width: 767px)" srcSet={`/images/film/${poster}-mobile.webp`} />
        <img
          src={`/images/film/${poster}.webp`}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover transition-opacity delay-700"
          style={{ opacity: playing ? 0 : 1 }} // or a hairline of the still shows around the film
          loading={eager ? "eager" : "lazy"}
          {...(eager ? { fetchpriority: "high" } : {})}
        />
      </picture>
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
        style={{ opacity: playing ? 1 : 0 }}
      />
    </div>
  );
});

export default FilmVideo;
