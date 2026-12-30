import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type TouchEvent } from "react";
import { flushSync } from "react-dom";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, Printer, Smile } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import type { Lang } from "@/i18n/translations";
import { specText } from "@/i18n/specText";
import type { RealClip } from "@/components/product/RealFootage";
import {
  LEGACY_DETAIL_SLUGS, SPEC_CHAPTERS, SPEC_FOOTNOTES, TRACTOR_MODELS, brochurePath, brochurePdf, getModel,
} from "@/data/tractorModels";
import NotFound from "@/pages/not-found";

/** Size of one page of the book on a computer and in the PDF. */
const W = 560;
const H = 760;
/** Pages are printed on both sides of a leaf, like a real book. */
const PAGES = 10;
const LEAVES = PAGES / 2;

const LANGS: [Lang, string][] = [["en", "English"], ["hi", "हिन्दी"], ["mr", "मराठी"], ["te", "తెలుగు"]];

/** `?print=1` lays all pages out one after another. scripts/export-brochures.mjs makes the PDFs from it. */
const isPrintMode = () => typeof window !== "undefined" && new URLSearchParams(window.location.search).has("print");
const isWide = () => typeof window === "undefined" || window.matchMedia("(min-width: 1024px)").matches;

type Row = { label: string; value: string };

function Rows({ rows, empty }: { rows: Row[]; empty: string }) {
  return (
    <dl className="border-t border-foreground/20">
      {rows.map((r) => (
        <div key={r.label} className="flex items-baseline justify-between gap-6 border-b border-border py-[9px] text-sm leading-snug">
          <dt className="text-muted-foreground">{r.label}</dt>
          <dd className={`max-w-[60%] text-right ${r.value ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{r.value || empty}</dd>
        </div>
      ))}
    </dl>
  );
}

function Photo({ clip, caption, className }: { clip: RealClip; caption: string; className: string }) {
  return (
    <figure className="shrink-0">
      <img src={`/images/film/real/${clip}.webp`} alt={caption} width={1600} height={900} className={`w-full object-cover ${className}`} />
      <figcaption className="px-6 pt-2 text-xs text-muted-foreground book:px-10">{caption}</figcaption>
    </figure>
  );
}

/** An inside page: optional photo on top, content, and the page number at the bottom outer corner. */
function Inside({ n, name, photo, children }: { n: number; name: string; photo?: ReactNode; children: ReactNode }) {
  const left = n % 2 === 0;
  return (
    <div className="flex h-full flex-col bg-white">
      {photo}
      <div className={`flex flex-1 flex-col px-6 book:px-10 ${photo ? "pt-6" : "pt-9"}`}>{children}</div>
      <p className={`flex justify-between px-6 pb-5 pt-4 text-xs text-muted-foreground book:px-10 ${left ? "flex-row-reverse" : ""}`}>
        <span>AutoNxt {name}</span>
        <span className="font-semibold tabular-nums text-foreground">{n}</span>
      </p>
    </div>
  );
}

const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="font-display text-[28px] font-semibold leading-tight tracking-tight text-foreground">{children}</h2>
);

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <img src="/small-logo-white-sm.webp" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
      <p className="font-display text-lg font-semibold leading-none">AutoNxt<span className="mt-1 block text-xs font-normal text-white/80">Automation</span></p>
    </div>
  );
}

/** Products that do not have a digital brochure yet, with their product page. */
const SOON: Record<string, string> = {
  h55c2: "/product/h55c2",
  bucket: "/product/attachment/bucket",
  loader: "/product/attachment/loader",
  catcher: "/product/attachment/catcher",
};

function ComingSoon({ slug }: { slug: string }) {
  const { lang, t } = useLang();
  const tr = (text: string, vars?: Record<string, string>) => specText(text, lang, vars);
  const atts = t.attachmentDetailPage.attachments;
  const name = slug in atts ? atts[slug as keyof typeof atts].name : slug.toUpperCase();

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted px-4 py-10 text-foreground">
      <SEO title={`${name}: ${tr("Brochure coming soon")}`} description={tr("We are still making this brochure. Please check back soon.")} url={brochurePath(slug)} robots="noindex, follow" />
      <section className="flex w-full max-w-[560px] flex-col rounded-sm bg-primary px-7 py-8 text-white shadow-xl sm:min-h-[680px] sm:px-11 sm:py-10">
        <Brand />
        <Smile className="mt-14 h-28 w-28" strokeWidth={1.25} aria-hidden="true" />
        <p className="mt-8 text-lg">{name}</p>
        <h1 className="mt-1 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl sm:leading-tight">{tr("Brochure coming soon")}</h1>
        <p className="mt-4 text-lg leading-relaxed">{tr("We are still making this brochure. Please check back soon.")} {tr("Thank you for your patience!")}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-10 text-sm font-semibold">
          <Link href={SOON[slug]} className="inline-flex h-12 items-center rounded-md bg-white px-6 text-primary transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{tr("Back to {name}", { name })}</Link>
          {slug === "h55c2" && <a href="/brochures/H55C2 Brochure.pdf" download className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"><Download className="h-4 w-4" aria-hidden="true" /> PDF</a>}
        </div>
      </section>
      <nav aria-label={tr("Brochures ready to read")} className="mt-8 w-full max-w-[560px]">
        <h2 className="text-sm font-semibold">{tr("Brochures ready to read")}</h2>
        <ul className="mt-1 flex flex-wrap gap-x-5">
          {TRACTOR_MODELS.map((m) => <li key={m.slug}><Link href={brochurePath(m.slug)} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 hover:text-primary">{m.name}</Link></li>)}
        </ul>
      </nav>
    </div>
  );
}

export default function Brochure({ params }: { params: { slug: string } }) {
  const model = getModel(params?.slug ?? "");
  const [, navigate] = useLocation();
  const { lang, setLang, t } = useLang();
  const tr = (text: string, vars?: Record<string, string>) => specText(text, lang, vars);
  const [print, setPrint] = useState(isPrintMode);
  const [wide, setWide] = useState(isWide);
  const [scale, setScale] = useState(1);
  /** Page in view, from 0. On a computer it is always the right-hand page of the open pair (or the back cover). */
  const [page, setPage] = useState(0);
  const from = useRef(0);
  /** Which way the last single page was turned on a phone. */
  const way = useRef("");
  const touch = useRef<[number, number] | null>(null);

  /** Leaves already turned over to the left. */
  const turned = Math.ceil(page / 2);
  const last = PAGES - 1;

  const go = (to: number) => {
    const next = Math.max(0, Math.min(last, to));
    from.current = turned;
    way.current = next > page ? "page-next" : next < page ? "page-prev" : "";
    setPage(next);
    if (!wide) window.scrollTo({ top: 0 });
  };
  const forward = () => go(wide ? turned * 2 + 1 : page + 1);
  const back = () => go(wide ? turned * 2 - 2 : page - 1);
  const atStart = page === 0;
  const atEnd = wide ? turned === LEAVES : page === last;

  useEffect(() => { from.current = 0; way.current = ""; setPage(0); }, [params?.slug]);

  useEffect(() => {
    const fit = () => {
      setWide(isWide());
      setScale(Math.min(1.35, (window.innerWidth - 96) / (W * 2), (window.innerHeight - 64 - 84 - 32) / H));
    };
    fit();
    // Printing from the browser needs every page, not only the open ones.
    const before = () => flushSync(() => setPrint(true));
    const after = () => setPrint(isPrintMode());
    window.addEventListener("resize", fit);
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("resize", fit);
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  useEffect(() => {
    if (print) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("select, input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); forward(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); back(); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(last);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!model) return params.slug in SOON ? <ComingSoon slug={params.slug} /> : <NotFound />;

  const raw = (chapter: string, label: string) =>
    SPEC_CHAPTERS.find((c) => c.id === chapter)?.rows.find((r) => r.label === label)?.values[model.col] ?? "";
  const val = (chapter: string, label: string) => tr(raw(chapter, label));
  /** All rows of a chapter, except the ones shown larger elsewhere. */
  const rows = (chapter: string, skip: string[] = []): Row[] =>
    (SPEC_CHAPTERS.find((c) => c.id === chapter)?.rows ?? [])
      .filter((r) => !skip.includes(r.label))
      .map((r) => ({ label: tr(r.label), value: tr(r.values[model.col]) }));
  const chapterTitle = (id: string) => tr(SPEC_CHAPTERS.find((c) => c.id === id)!.title);
  const none = tr("Not yet specified");
  const clip = (name: RealClip) => t.home.real.clips[name];
  const HAULAGE = "Load pulling / haulage capacity";

  /** Notes about other models are left out. */
  const footnotes = SPEC_FOOTNOTES.filter((f) => !/X\d\d/.test(f) || f.includes(model.name));

  const title = tr("{name} Brochure — {hp} HP Electric Tractor", { name: model.fullName, hp: String(model.hp) });
  const description = tr("Digital brochure for the {name}: {tagline}", { name: model.fullName, tagline: tr(model.tagline) });

  const figures = [
    { label: "Motor power", value: val("motor", "Motor power"), note: tr("Peak {value}", { value: val("motor", "Peak power") }) },
    { label: "Max torque", value: val("motor", "Max motor torque"), note: tr("PMSM, water cooled") },
    { label: "Range", value: val("battery", "Single-charge range (continuous)"), note: tr("Charge {value}", { value: val("battery", "Charging time (fast / slow)") }) },
    { label: "Hydraulic lift", value: val("hydraulics", "Hydraulic lift capacity"), note: val("hydraulics", "Hydraulic distribution valve block") },
  ];
  const contents: [string, number][] = [
    [tr("At a glance"), 2],
    [chapterTitle("motor"), 3],
    [chapterTitle("battery"), 4],
    [`${tr("Haulage")}, PTO`, 5],
    [chapterTitle("transmission"), 6],
    [`${chapterTitle("hydraulics")}, ${chapterTitle("wheels")}`, 7],
    [chapterTitle("control"), 8],
    [tr("Warranty and contact"), 9],
  ];

  const pages: ReactNode[] = [
    /* Front cover */
    <div className="relative flex h-full min-h-[inherit] flex-col overflow-hidden bg-primary text-white">
      <div className="px-7 pt-8 book:px-11 book:pt-9"><Brand /></div>
      <div className="px-7 pt-10 book:px-11 book:pt-9">
        <h1 className="font-display text-[clamp(64px,22vw,116px)] font-semibold leading-[0.9] tracking-tight book:text-[116px]">{model.name}</h1>
        <p className="mt-5 max-w-[34ch] text-lg leading-snug">{tr(model.tagline).replace("CCS-II", "CCS\u2011II")}</p>
      </div>
      <div className="relative mt-auto pt-10 book:pt-3">
        <div className="absolute inset-x-0 bottom-0 top-[46%] bg-white" />
        <img src={model.image} alt={tr("{name} electric tractor", { name: model.fullName })} width={1200} height={820} className="relative mx-auto w-[92%] book:w-[84%]" />
        <p className="relative flex flex-wrap justify-between gap-x-6 gap-y-1 px-7 pb-8 pt-5 text-sm font-semibold text-foreground book:px-11">
          <span>{model.hp} HP, {model.drive}</span>
          <span>{tr(model.statusLabel)}</span>
        </p>
      </div>
    </div>,

    /* 1 Contents */
    <Inside n={1} name={model.name} photo={<Photo clip="grabber" caption={clip("grabber")} className="h-52 book:h-[270px]" />}>
      <Heading>{tr("Contents")}</Heading>
      <ol className="mt-4 border-t border-foreground/20">
        {contents.map(([label, n]) => (
          <li key={n} className="border-b border-border">
            <button type="button" onClick={() => go(n)} className="flex min-h-11 w-full items-center justify-between gap-6 text-left text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary book:min-h-[39px]">
              {label}<span className="tabular-nums text-muted-foreground">{n === last ? "" : n}</span>
            </button>
          </li>
        ))}
      </ol>
    </Inside>,

    /* 2 At a glance */
    <Inside n={2} name={model.name}>
      <Heading>{tr("Power that outworks diesel — without the fuel bill.")}</Heading>
      <img src={model.image} alt="" width={1200} height={820} className="mx-auto my-3 w-[78%]" />
      <dl className="grid grid-cols-2 gap-x-8">
        {figures.map((f) => (
          <div key={f.label} className="border-t border-foreground/20 pb-4 pt-3">
            <dt className="text-sm text-muted-foreground">{tr(f.label)}</dt>
            <dd>
              <span className="block font-display text-[34px] font-semibold leading-tight tracking-tight text-foreground">{f.value}</span>
              <span className="text-xs text-muted-foreground">{f.note}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-foreground/20 pt-3 text-sm leading-relaxed text-muted-foreground">
        <span className="font-semibold text-foreground">{tr("Battery")}</span> {val("battery", "Battery voltage / capacity")}, {val("battery", "Battery type")}
      </p>
    </Inside>,

    /* 3 Motor */
    <Inside n={3} name={model.name} photo={<Photo clip="bales" caption={clip("bales")} className="h-52 book:h-[320px]" />}>
      <Heading>{chapterTitle("motor")}</Heading>
      <div className="mt-4"><Rows rows={rows("motor")} empty={none} /></div>
    </Inside>,

    /* 4 Battery */
    <Inside n={4} name={model.name}>
      <Heading>{chapterTitle("battery")}</Heading>
      <div className="mt-4"><Rows rows={rows("battery")} empty={none} /></div>
    </Inside>,

    /* 5 Haulage and PTO */
    <Inside n={5} name={model.name} photo={<Photo clip="container" caption={clip("container")} className="h-52 book:h-[270px]" />}>
      <p className="text-sm text-muted-foreground">{tr("Haulage")}</p>
      <p className="mt-1 font-display text-[22px] font-semibold leading-snug tracking-tight text-foreground">{val("transmission", HAULAGE)}</p>
      <h2 className="mt-7 font-display text-xl font-semibold text-foreground">{chapterTitle("pto")}</h2>
      <div className="mt-3"><Rows rows={rows("pto")} empty={none} /></div>
    </Inside>,

    /* 6 Transmission */
    <Inside n={6} name={model.name} photo={<Photo clip="tow" caption={clip("tow")} className="h-52 object-[50%_72%] book:h-[180px]" />}>
      <Heading>{chapterTitle("transmission")}</Heading>
      <div className="mt-4"><Rows rows={rows("transmission", [HAULAGE, "Overall warranty"])} empty={none} /></div>
    </Inside>,

    /* 7 Hydraulics and wheels */
    <Inside n={7} name={model.name}>
      <Heading>{chapterTitle("hydraulics")}</Heading>
      <div className="mt-4"><Rows rows={rows("hydraulics")} empty={none} /></div>
      <h2 className="mt-9 font-display text-[28px] font-semibold leading-tight tracking-tight text-foreground">{chapterTitle("wheels")}</h2>
      <div className="mt-4"><Rows rows={rows("wheels")} empty={none} /></div>
    </Inside>,

    /* 8 Control */
    <Inside n={8} name={model.name}>
      <Heading>{chapterTitle("control")}</Heading>
      <div className="mt-4"><Rows rows={rows("control")} empty={none} /></div>
    </Inside>,

    /* Back cover */
    <div className="flex h-full min-h-[inherit] flex-col bg-primary px-7 pb-8 pt-8 text-white book:px-11 book:pb-9 book:pt-10">
      <Brand />
      <h2 className="mt-10 font-display text-[34px] font-semibold leading-tight tracking-tight">{tr("See the {name} for yourself", { name: model.name })}</h2>
      <Link href={`/book?model=${model.slug}`} className="no-print mt-6 inline-flex h-12 w-fit items-center rounded-md bg-white px-6 text-sm font-semibold text-primary transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{tr("Book a demo")}</Link>
      <h3 className="mt-9 text-sm font-semibold">{tr("Overall warranty")}</h3>
      <ul className="mt-2 text-sm leading-relaxed text-white/90">
        {val("transmission", "Overall warranty").split(" · ").map((w) => <li key={w}>{w}</li>)}
      </ul>
      <address className="mt-7 text-sm not-italic leading-relaxed">
        <span className="block">{tr("704 & 705 Amfotech IT Park, Thane, MH")}</span>
        <a href="tel:+919067404606" className="block w-fit hover:underline">+91 9067404606</a>
        <a href="mailto:sales@autonxt.in" className="block w-fit hover:underline">sales@autonxt.in</a>
        <span className="block">www.autonxt.in</span>
      </address>
      <p className="mt-auto pt-8 text-xs leading-relaxed text-white/80">
        {footnotes.map((f) => tr(f)).join(" ")} {tr("AutoNxt reserves the right to change specifications without notice.")}
      </p>
    </div>,
  ];

  const seo = <SEO title={title} description={description} url={brochurePath(model.slug)} image={model.image} />;

  if (print)
    return (
      <div className="brochure-print bg-white">
        {seo}
        <style>{`
          @page { size: ${W}px ${H}px; margin: 0; }
          .brochure-print .no-print { display: none; }
          .brochure-print [data-page] { width: ${W}px; height: ${H}px; overflow: hidden; break-after: page; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
          .brochure-print [data-page]:last-child { break-after: auto; }
        `}</style>
        {pages.map((p, i) => <section key={i} data-page={i}>{p}</section>)}
      </div>
    );

  /** A tap on a page turns it, unless the tap was on a link or the reader was selecting text. */
  const onPage = (turn: () => void) => (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a, button") || window.getSelection()?.toString()) return;
    turn();
  };
  const onTouchStart = (e: TouchEvent) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; };
  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current[0];
    const dy = e.changedTouches[0].clientY - touch.current[1];
    touch.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? forward : back)();
  };
  const hide = (hidden: boolean) => (hidden ? { "aria-hidden": true, inert: "" } : {});

  // Same numbers as printed on the pages; the covers have none
  const shown = atStart ? tr("Cover") : atEnd ? tr("Back cover") : wide ? `${turned * 2 - 1}–${turned * 2} / ${last - 1}` : `${page} / ${last - 1}`;

  return (
    <div className="flex min-h-svh flex-col bg-muted text-foreground book:h-svh book:overflow-hidden">
      {seo}
      <style>{`
        .leaf { position: absolute; left: 50%; top: 0; width: 50%; height: 100%; transform-origin: left center; transform-style: preserve-3d; -webkit-transform-style: preserve-3d; transition: transform 1s cubic-bezier(.45,.05,.25,1), z-index 0s linear .45s; }
        .face { position: absolute; inset: 0; overflow: hidden; background: #fff; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .face::after { content: ""; position: absolute; inset: 0; pointer-events: none; }
        .face-front::after { background: linear-gradient(90deg, rgba(0,0,0,.16), rgba(0,0,0,.04) 5%, transparent 13%); }
        .face-back { transform: rotateY(180deg); }
        .face-back::after { background: linear-gradient(270deg, rgba(0,0,0,.16), rgba(0,0,0,.04) 5%, transparent 13%); }
        .book { transition: transform 1s cubic-bezier(.45,.05,.25,1); }
        .book-edge { position: absolute; top: 0; width: 50%; height: 100%; transition: opacity .3s linear; }
        @keyframes page-next { from { transform: perspective(1400px) rotateY(28deg); opacity: 0 } }
        @keyframes page-prev { from { transform: perspective(1400px) rotateY(-28deg); opacity: 0 } }
        .page-next { transform-origin: left center; animation: page-next .45s cubic-bezier(.2,.7,.2,1); }
        .page-prev { transform-origin: right center; animation: page-prev .45s cubic-bezier(.2,.7,.2,1); }
        @media (prefers-reduced-motion: reduce) { .leaf, .book, .book-edge { transition: none } .page-next, .page-prev { animation: none } }
      `}</style>

      <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-white px-4 md:px-8">
        <Link href={`/product/${LEGACY_DETAIL_SLUGS.includes(model.slug) ? "specs/" : ""}${model.slug}`} aria-label={tr("Back to {name}", { name: model.name })} className="flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> <span className="hidden sm:inline">{tr("Back to {name}", { name: model.name })}</span>
        </Link>
        <div className="flex items-center gap-2">
          <select aria-label={tr("Choose model brochure")} value={model.slug} onChange={(e) => navigate(brochurePath(e.target.value))} className="h-11 rounded-md border border-border bg-white px-2 text-sm font-semibold">
            {TRACTOR_MODELS.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}
          </select>
          <select aria-label={tr("Language")} value={lang} onChange={(e) => setLang(e.target.value as Lang)} className="h-11 rounded-md border border-border bg-white px-2 text-sm font-semibold">
            {LANGS.map(([id, name]) => <option key={id} value={id} lang={id}>{name}</option>)}
          </select>
          <Button variant="outline" className="hidden h-11 bg-white font-semibold md:inline-flex" onClick={() => window.print()}><Printer className="h-4 w-4" /> {tr("Print")}</Button>
          <Button asChild className="h-11 font-semibold"><a href={brochurePdf(model.slug, lang)} download><Download className="h-4 w-4" /> PDF</a></Button>
        </div>
      </header>

      {wide ? (
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
          <div style={{ width: W * 2 * scale, height: H * scale }}>
            <div style={{ width: W * 2, height: H, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
              {/* A closed book shows one page, so it sits in the middle; it slides over as it opens. */}
              <div className="book relative h-full w-full" style={{ transform: `translateX(${turned === 0 ? -25 : turned === LEAVES ? 25 : 0}%)` }}>
                <div className="book-edge left-0" style={{ opacity: turned > 0 ? 1 : 0, transitionDelay: turned > 0 ? ".6s" : "0s", boxShadow: "-1px 1px 0 #fff, -2px 2px 0 #cfd2d6, -3px 3px 0 #fff, -4px 4px 0 #cfd2d6, 0 24px 50px -16px rgba(20,24,32,.35)" }} />
                <div className="book-edge right-0" style={{ opacity: turned < LEAVES ? 1 : 0, transitionDelay: turned < LEAVES ? ".6s" : "0s", boxShadow: "1px 1px 0 #fff, 2px 2px 0 #cfd2d6, 3px 3px 0 #fff, 4px 4px 0 #cfd2d6, 0 24px 50px -16px rgba(20,24,32,.35)" }} />
                {Array.from({ length: LEAVES }, (_, i) => {
                  const over = i < turned;
                  // When several leaves turn at once they follow each other
                  const step = over ? i - from.current : from.current - 1 - i;
                  const wait = step > 0 && step < LEAVES ? step * 0.09 : 0;
                  const style: CSSProperties = {
                    zIndex: over ? i + 1 : LEAVES - i,
                    transform: `perspective(6000px) rotateY(${over ? -180 : 0}deg)`,
                    transitionDelay: `${wait}s, ${wait + 0.42}s`,
                  };
                  return (
                    <div key={i} className="leaf" style={style}>
                      <section data-page={i * 2} className="face face-front cursor-pointer" onClick={onPage(forward)} {...hide(i !== turned)}>{pages[i * 2]}</section>
                      <section data-page={i * 2 + 1} className="face face-back cursor-pointer" onClick={onPage(back)} {...hide(i !== turned - 1)}>{pages[i * 2 + 1]}</section>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 px-4 pb-28 pt-4 sm:px-8" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <section key={page} data-page={page} className={`mx-auto flex min-h-[calc(100svh-12rem)] max-w-[600px] flex-col overflow-hidden rounded-sm bg-white shadow-lg [&>*]:flex-1 ${way.current}`}>
            {pages[page]}
          </section>
        </div>
      )}

      <nav aria-label={tr("Brochure pages")} className="fixed inset-x-0 bottom-0 z-40 flex h-[84px] items-center justify-center gap-4 border-t border-border bg-white px-4 book:static book:shrink-0 book:border-0 book:bg-transparent">
        <Button variant="outline" className="h-11 min-w-28 bg-white font-semibold" disabled={atStart} onClick={back}><ChevronLeft className="h-4 w-4" /> {tr("Previous")}</Button>
        <p aria-live="polite" className="min-w-20 text-center text-sm font-semibold tabular-nums">{shown}</p>
        <Button className="h-11 min-w-28 font-semibold" disabled={atEnd} onClick={forward}>{tr(atStart ? "Open" : "Next")} <ChevronRight className="h-4 w-4" /></Button>
      </nav>
    </div>
  );
}
