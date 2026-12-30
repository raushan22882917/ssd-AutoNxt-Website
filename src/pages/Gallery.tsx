import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import MediaLightbox, { type MediaItem } from "@/components/MediaLightbox";
import {
  CATEGORY_NAMES, EVENTS, GALLERY_UI, PHOTOS, VIDEOS, pick, videoEmbed, videoLength, videoPage,
  type Category, type Photo, type Video,
} from "@/components/mediaHelpers";
import FilmVideo from "@/components/home/FilmVideo";
import { MaskText } from "@/components/home/Cinematic";
import SectionHeading from "@/components/home/SectionHeading";
import { ClosingScene } from "@/components/product/ProductParts";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema, getVideoObjectSchema } from "@/lib/schema";

type Filter = "all" | Category;
const FILTERS = Object.keys(CATEGORY_NAMES) as Filter[];
const FIRST_VIDEOS = 9;
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function Filters({ label, value, onChange }: { label: string; value: Filter; onChange: (f: Filter) => void }) {
  const { lang } = useLang();
  return (
    <div role="group" aria-label={label} className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
      {FILTERS.map((f) => (
        <button
          key={f}
          type="button"
          aria-pressed={value === f}
          onClick={() => onChange(f)}
          className={`min-h-11 shrink-0 rounded-lg px-4 text-sm font-semibold transition-colors ${focusRing} ${value === f ? "bg-foreground text-background" : "bg-muted text-foreground hover:bg-border"}`}
        >
          {pick(CATEGORY_NAMES[f], lang)}
        </button>
      ))}
    </div>
  );
}

/** Rows of photos at their own shape: each grows by its proportions, so nothing is cropped. */
function PhotoRows({ photos, onOpen }: { photos: Photo[]; onOpen: (index: number) => void }) {
  const { lang } = useLang();
  return (
    <ul className={`flex flex-wrap gap-x-3 gap-y-5 after:grow-[999] after:content-[''] md:gap-x-6 md:gap-y-8 ${photos.length > 1 ? "[--row:88px] md:[--row:180px]" : "[--row:260px] md:[--row:340px]"}`}>
      {photos.map((p, i) => {
        const ratio = p.w / p.h;
        return (
          <li key={p.src} className="min-w-0 max-w-full" style={{ flexGrow: ratio, flexBasis: `calc(${ratio} * var(--row))` }}>
            <button type="button" onClick={() => onOpen(i)} className={`group block w-full rounded-xl text-left ${focusRing}`}>
              <span className="block overflow-hidden rounded-xl bg-muted" style={{ aspectRatio: ratio }}>
                <img src={p.src} alt="" width={p.w} height={p.h} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </span>
              <span className="mt-2 block text-sm leading-snug text-foreground">{pick(p.text, lang)}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function PlayBadge({ className = "h-12 w-12 bg-white text-primary group-hover:bg-primary group-hover:text-white" }: { className?: string }) {
  return (
    <span className={`flex items-center justify-center rounded-full transition-colors ${className}`}>
      <Play className="ml-0.5 h-5 w-5 fill-current" />
    </span>
  );
}

export default function Gallery() {
  const { t, lang } = useLang();
  const [viewer, setViewer] = useState<{ items: MediaItem[]; index: number } | null>(null);
  const [photoFilter, setPhotoFilter] = useState<Filter>("all");
  const [videoFilter, setVideoFilter] = useState<Filter>("all");
  const [allVideos, setAllVideos] = useState(false);

  const photos = PHOTOS.filter((p) => photoFilter === "all" || p.category === photoFilter);
  const videos = VIDEOS.filter((v) => videoFilter === "all" || v.category === videoFilter);
  const shownVideos = allVideos ? videos : videos.slice(0, FIRST_VIDEOS);

  const openPhotos = (list: Photo[], index: number) =>
    setViewer({ index, items: list.map((p) => ({ type: "image", src: p.src, label: pick(p.text, lang), thumbnail: p.src })) });
  const openVideos = (list: Video[], index: number) =>
    setViewer({ index, items: list.map((v) => ({ type: "video", src: videoEmbed(v), label: pick(v.text, lang), thumbnail: v.cover })) });

  const title = `${t.gallery.title} ${t.gallery.titleHighlight}`.replace(/[.।]$/, "");
  const metaTitle = t.gallery.metaTitle || "AutoNxt Electric Tractors Gallery | Photos & Videos";
  const metaDesc = t.gallery.metaDescription || t.gallery.desc;
  const eventPhotos = EVENTS.reduce((n, e) => n + e.photos.length, 0);

  const schema = [
    getOrgSchema(),
    getWebPageSchema("/gallery", metaTitle, metaDesc, "CollectionPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema("/gallery", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.gallery || "Gallery", path: "/gallery" },
    ]),
    {
      "@type": "ItemList",
      "@id": "https://www.autonxt.in/gallery#video-list",
      name: "AutoNxt Electric Tractor Videos",
      description: "Videos showcasing AutoNxt electric tractors and automation systems across agriculture, waste management, and industrial applications.",
      itemListElement: VIDEOS.map((v, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: getVideoObjectSchema(
          "https://www.autonxt.in/gallery", v.text[0], v.text[0], v.cover, v.date, videoPage(v), v.id, videoEmbed(v),
          v.seconds ? `PT${v.seconds}S` : undefined,
        ),
      })),
    },
  ];

  return (
    <div className="min-h-screen w-full bg-background">
      <SEO title={metaTitle} description={metaDesc} url="/gallery" schema={schema} />

      {/* ── HERO ── */}
      <section className="pb-14 pt-24 md:pb-20 md:pt-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl lg:text-7xl">
              <MaskText key={title} text={title} />
            </h1>
            <div className="max-w-md shrink-0 lg:w-[380px]">
              <p className="text-base leading-relaxed text-muted-foreground">{t.gallery.desc}</p>
              <dl className="mt-6 flex gap-10">
                {[["#photos", t.gallery.photos, PHOTOS.length + eventPhotos], ["#events", t.gallery.events, EVENTS.length], ["#videos", t.gallery.videos, VIDEOS.length]].map(([href, label, value]) => (
                  <div key={href} className="flex flex-col-reverse">
                    <dt className="text-sm text-muted-foreground"><a href={String(href)} className={`underline-offset-4 hover:text-primary hover:underline ${focusRing}`}>{label}</a></dt>
                    <dd className="font-display text-3xl font-semibold tabular-nums text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:gap-4 lg:grid-cols-3 lg:grid-rows-2">
            <button type="button" onClick={() => openVideos(VIDEOS, 0)} className={`group relative col-span-2 aspect-video overflow-hidden rounded-2xl bg-muted text-left md:rounded-3xl lg:row-span-2 ${focusRing}`}>
              <FilmVideo name="real/sugarcane" poster="real/sugarcane" eager alt={pick(VIDEOS[0].text, lang)} />
              <span className="absolute bottom-3 left-3 flex items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-5 text-sm font-semibold text-foreground md:bottom-6 md:left-6 md:text-base">
                <PlayBadge className="h-10 w-10 bg-primary text-white md:h-12 md:w-12" />
                {pick(GALLERY_UI.play, lang)}
              </span>
            </button>
            {[1, 2].map((i) => (
              <button key={i} type="button" onClick={() => openPhotos(PHOTOS, i)} aria-label={pick(PHOTOS[i].text, lang)} className={`group relative aspect-video overflow-hidden rounded-2xl bg-muted md:rounded-3xl lg:aspect-auto ${focusRing}`}>
                <img src={PHOTOS[i].src} alt="" width={PHOTOS[i].w} height={PHOTOS[i].h} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTOS ── */}
      <section id="photos" className="scroll-mt-16 border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={t.gallery.galleryBadge} title={t.gallery.photos} desc={pick(GALLERY_UI.photosDesc, lang)} />
          <Filters label={t.gallery.photos} value={photoFilter} onChange={setPhotoFilter} />
          <PhotoRows photos={photos} onOpen={(i) => openPhotos(photos, i)} />
        </div>
      </section>

      {/* ── EVENTS ── */}
      <section id="events" className="scroll-mt-16 border-t border-border bg-background py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={t.gallery.galleryBadge} title={t.gallery.events} desc={pick(GALLERY_UI.eventsDesc, lang)} />
          <ul>
            {EVENTS.map((event) => (
              <li key={event.title[0]} className="grid grid-cols-1 gap-6 border-t border-foreground/15 py-8 md:py-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
                <div>
                  <p className="text-sm font-semibold text-primary">{pick(event.date, lang)}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground text-balance md:text-3xl">{pick(event.title, lang)}</h3>
                  {event.desc && <p className="mt-3 max-w-[45ch] text-base leading-relaxed text-muted-foreground">{pick(event.desc, lang)}</p>}
                </div>
                <PhotoRows photos={event.photos} onOpen={(i) => openPhotos(event.photos, i)} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── VIDEOS ── */}
      <section id="videos" className="scroll-mt-16 border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={t.gallery.galleryBadge} title={t.gallery.videos} desc={pick(GALLERY_UI.videosDesc, lang)} />
          <Filters label={t.gallery.videos} value={videoFilter} onChange={(f) => { setVideoFilter(f); setAllVideos(false); }} />
          <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
            {shownVideos.map((v, i) => (
              <li key={v.id}>
                <button type="button" onClick={() => openVideos(videos, i)} className={`group block w-full rounded-2xl text-left ${focusRing}`}>
                  <span className="relative block aspect-video overflow-hidden rounded-2xl bg-muted">
                    <img src={v.cover} alt="" width={1280} height={720} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    <span className="absolute bottom-3 left-3"><PlayBadge /></span>
                    {v.seconds && <span className="absolute bottom-3 right-3 rounded-md bg-white px-2 py-1 text-xs font-semibold tabular-nums text-foreground">{videoLength(v.seconds)}</span>}
                  </span>
                  <span className="mt-3 block font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                    <span className="sr-only">{pick(GALLERY_UI.play, lang)}: </span>{pick(v.text, lang)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3 md:mt-14">
            {shownVideos.length < videos.length && (
              <Button size="lg" className="h-12 px-6 font-semibold" onClick={() => setAllVideos(true)}>
                {pick(GALLERY_UI.showAll, lang)} ({videos.length})
              </Button>
            )}
            <Button asChild size="lg" variant="outline" className="h-12 px-6 font-semibold">
              <a href="https://www.youtube.com/@autonxtautomation8368" target="_blank" rel="noopener noreferrer">
                {t.gallery.moreOnYouTube} <ExternalLink className="ml-1 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <ClosingScene
        film="x55s2"
        title={t.gallery.seeInPerson}
        desc={t.gallery.seeInPersonDesc}
        action={
          <Button asChild size="lg" className="h-12 px-7 font-semibold">
            <Link href="/book" data-testid="btn-schedule-viewing">{t.gallery.scheduleDemo} <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        }
      />

      {viewer && <MediaLightbox items={viewer.items} initialIndex={viewer.index} onClose={() => setViewer(null)} />}
    </div>
  );
}
