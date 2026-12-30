import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { GALLERY_UI, pick } from "@/components/mediaHelpers";

export type MediaItem = {
  type: "image" | "video";
  /** Picture path, or the embed address of a video. */
  src: string;
  label: string;
  thumbnail: string;
};

const round =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Full-screen viewer for photos and videos: arrow keys, swipe and thumbnails all move through the set. */
export default function MediaLightbox({ items, initialIndex = 0, onClose }: { items: MediaItem[]; initialIndex?: number; onClose: () => void }) {
  const { lang } = useLang();
  const [index, setIndex] = useState(initialIndex);
  const strip = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);
  const item = items[index];
  const many = items.length > 1;
  const go = (step: number) => setIndex((i) => (i + step + items.length) % items.length);

  useEffect(() => {
    const box = strip.current;
    const thumb = box?.children[index] as HTMLElement | undefined;
    if (box && thumb) box.scrollTo({ left: thumb.offsetLeft - (box.clientWidth - thumb.clientWidth) / 2, behavior: "smooth" });
    const next = items[(index + 1) % items.length];
    if (next.type === "image") new Image().src = next.src;
  }, [index, items]);

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-background" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[100] flex flex-col bg-background outline-none"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(-1);
            if (e.key === "ArrowRight") go(1);
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-4">
            <div className="min-w-0">
              <Dialog.Title className="font-display text-base font-semibold leading-snug text-foreground md:text-xl" aria-live="polite">{item.label}</Dialog.Title>
              <p className="mt-0.5 text-sm tabular-nums text-muted-foreground">{index + 1} / {items.length}</p>
            </div>
            <Dialog.Close className={round} aria-label={pick(GALLERY_UI.close, lang)}><X className="h-5 w-5" /></Dialog.Close>
          </div>

          <div
            className="flex min-h-0 flex-1 items-center justify-center gap-6 px-4 md:px-8"
            onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const moved = e.changedTouches[0].clientX - (touch.current ?? e.changedTouches[0].clientX);
              if (many && Math.abs(moved) > 50) go(moved > 0 ? -1 : 1);
            }}
          >
            {many && <button type="button" onClick={() => go(-1)} className={`${round} max-md:hidden`} aria-label={pick(GALLERY_UI.previous, lang)}><ChevronLeft className="h-5 w-5" /></button>}
            <div className="flex h-full min-w-0 flex-1 items-center justify-center">
              {item.type === "image" ? (
                <img key={item.src} src={item.src} alt={item.label} className="h-full max-h-full w-full rounded-xl object-contain" />
              ) : (
                <div className="relative aspect-video max-h-full w-full max-w-[min(100%,calc((100dvh-220px)*16/9))] overflow-hidden rounded-xl bg-muted">
                  <iframe
                    key={item.src}
                    src={item.src.includes("youtube") ? `${item.src}?autoplay=1&rel=0` : item.src}
                    title={item.label}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                  {/* Covers Drive's "open in new window" corner */}
                  {item.src.includes("drive.google") && <div className="absolute right-0 top-0 h-16 w-24" />}
                </div>
              )}
            </div>
            {many && <button type="button" onClick={() => go(1)} className={`${round} max-md:hidden`} aria-label={pick(GALLERY_UI.next, lang)}><ChevronRight className="h-5 w-5" /></button>}
          </div>

          {many && (
            <div className="flex items-center gap-3 px-4 py-4 md:px-8">
              <button type="button" onClick={() => go(-1)} className={`${round} md:hidden`} aria-label={pick(GALLERY_UI.previous, lang)}><ChevronLeft className="h-5 w-5" /></button>
              <div ref={strip} className="relative flex min-w-0 flex-1 gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
                {items.map((it, i) => (
                  <button
                    key={it.src}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={it.label}
                    aria-current={i === index}
                    className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-opacity focus-visible:outline-2 focus-visible:outline-primary ${i === index ? "outline-2 outline-primary" : "opacity-60 hover:opacity-100"}`}
                  >
                    <img src={it.thumbnail} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => go(1)} className={`${round} md:hidden`} aria-label={pick(GALLERY_UI.next, lang)}><ChevronRight className="h-5 w-5" /></button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
