import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import FilmVideo from "@/components/home/FilmVideo";
import { CountUp, MaskText, ScrollExpand } from "@/components/home/Cinematic";
import { EVENTS, PHOTOS, pick } from "@/components/mediaHelpers";
import { ClosingScene } from "@/components/product/ProductParts";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema } from "@/lib/schema";

type Impact = { value: string; label: string; desc: string };

/** Real clip behind each impact figure, in the order of the figures. */
const IMPACT_CLIPS = ["charging", "container", "sugarcane"] as const;

/** Real photo beside each initiative, in the order of the initiatives. Captions come from the gallery. */
const ALL_PHOTOS = [...PHOTOS, ...EVENTS.flatMap((e) => e.photos)];
const INITIATIVE_PHOTOS = [
  "/images/linkedin/breathe-event-minister.jpg",
  "/images/grabber.webp",
  "/images/linkedin/consignment-transit.jpg",
].map((src) => ALL_PHOTOS.find((p) => p.src === src)!);

/** The figures pass by one at a time while the footage beside them stays put and changes. */
function Impacts({ items }: { items: Impact[] }) {
  const { t } = useLang();
  const captions = t.home.real.clips;
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.index))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const clip = (i: number, off = false) => (
    <FilmVideo name={`real/${IMPACT_CLIPS[i]}`} poster={`real/${IMPACT_CLIPS[i]}`} paused={off} alt={captions[IMPACT_CLIPS[i]]} />
  );

  return (
    <section className="border-t border-border bg-white">
      <div className="container mx-auto grid grid-cols-1 px-4 py-14 md:px-8 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-0">
        <ol className="space-y-14 lg:space-y-0">
          {items.map((item, i) => (
            <li
              key={item.label}
              ref={(el) => { rows.current[i] = el; }}
              data-index={i}
              className={`flex flex-col justify-center transition-opacity duration-500 lg:min-h-[80vh] ${active === i ? "" : "lg:opacity-30"}`}
            >
              <div className="lg:hidden">
                <div className="relative mb-2 aspect-video overflow-hidden rounded-2xl bg-muted">{clip(i)}</div>
                <p className="mb-5 text-sm text-muted-foreground">{captions[IMPACT_CLIPS[i]]}</p>
              </div>
              <h2>
                <span className="block font-display text-6xl font-semibold leading-none tracking-tight tabular-nums text-foreground md:text-8xl xl:text-9xl"><CountUp value={item.value} /></span>
                <span className="mt-4 block font-display text-2xl font-semibold tracking-tight text-primary md:text-3xl">{item.label}</span>
              </h2>
              <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-muted-foreground md:text-lg">{item.desc}</p>
            </li>
          ))}
        </ol>
        <div className="max-lg:hidden">
          <div className="sticky top-0 flex h-screen flex-col justify-center pt-16">
            <div className="relative h-[68vh] overflow-hidden rounded-3xl bg-muted">
              {items.map((item, i) => (
                <div key={item.label} aria-hidden={active !== i} className={`absolute inset-0 transition-opacity duration-700 ${active === i ? "opacity-100" : "opacity-0"}`}>
                  {clip(i, active !== i)}
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{captions[IMPACT_CLIPS[active]]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Contribution() {
  const { t, lang } = useLang();
  const { texts, impacts, initiatives, stats, metaTitle, metaDescription } = t.contributionPage;
  const title = `${texts.heroTitlePre}${texts.heroTitleHighlight}${texts.heroTitlePost}`.replace(/[.।]$/, "");

  const schema = [
    getOrgSchema(),
    getWebPageSchema("/contribution", metaTitle, metaDescription, "WebPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema("/contribution", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.contribution || "Contribution", path: "/contribution" },
    ]),
  ];

  return (
    <div className="min-h-screen w-full bg-background">
      <SEO title={metaTitle} description={metaDescription} url="/contribution" schema={schema} />

      {/* ── HERO ── */}
      <section className="pb-10 pt-24 md:pb-14 md:pt-32">
        <div className="container mx-auto px-4 md:px-8">
          <h1 className="max-w-5xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-foreground text-balance md:text-7xl lg:text-8xl">
            <MaskText key={title} text={title} />
          </h1>
          <div className="mt-6 flex flex-col gap-8 md:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{texts.heroDesc}</p>
            <dl className="flex flex-wrap gap-x-10 gap-y-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted-foreground">{s.label}</dt>
                  <dd className="font-display text-2xl font-semibold tabular-nums text-foreground md:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <ScrollExpand className="aspect-[4/3] md:aspect-[2/1] lg:aspect-auto lg:h-[88vh]" media={<FilmVideo name="real/ind-biomass" poster="real/ind-biomass" eager alt={t.industryPage.clips.biomass} />}>
        {null}
      </ScrollExpand>
      <p className="container mx-auto px-4 pb-10 pt-3 text-sm text-muted-foreground md:px-8 md:pb-14">{t.industryPage.clips.biomass}</p>

      <Impacts items={impacts} />

      {/* ── INITIATIVES ── */}
      <section className="border-t border-border bg-background py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl">
            <MaskText key={texts.keyInitiatives} text={texts.keyInitiatives} />
          </h2>
          <ol className="mt-10 space-y-14 md:mt-16 md:space-y-24">
            {initiatives.map((item, i) => {
              const photo = INITIATIVE_PHOTOS[i];
              return (
                <li key={item.title} className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-12 lg:gap-20">
                  <figure className={i % 2 ? "md:order-2" : ""}>
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
                      <img src={photo.src} alt="" width={photo.w} height={photo.h} loading="lazy" className="h-full w-full object-cover" />
                    </div>
                    <figcaption className="mt-3 text-sm text-muted-foreground">{pick(photo.text, lang)}</figcaption>
                  </figure>
                  <div>
                    <p className="text-sm font-semibold text-primary">{item.badge}</p>
                    <h3 className="mt-2 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance md:text-4xl">{item.title}</h3>
                    <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg">{item.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <ClosingScene
        film="x55s2"
        title={texts.joinMovement}
        desc={texts.joinDesc}
        action={
          <Button asChild size="lg" className="h-12 px-7 font-semibold">
            <Link href="/book">{texts.partnerBtn} <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        }
      />
    </div>
  );
}
