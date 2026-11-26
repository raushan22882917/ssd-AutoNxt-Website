import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { animate, motion, useInView } from "framer-motion";
import {
  ArrowLeft, Download, Zap, Gauge, BatteryCharging, Activity, Weight, Settings, ShieldCheck,
  Wifi, MapPin, Phone, Mail, Globe, Cog, Wrench, Truck, Printer,
} from "lucide-react";
import SEO from "@/components/SEO";
import {
  SPEC_CHAPTERS, SPEC_FOOTNOTES, STATUS_STYLE, TRACTOR_MODELS, brochurePath, brochurePdf, getModel,
} from "@/data/tractorModels";
import NotFound from "@/pages/not-found";

const LOGO = "/small-logo-white-sm.webp";
const NAVY = "#0b1020";

/** `?print=1` renders every slide in its final state at a fixed 1123×794 page size (used for PDF export). */
const isPrintMode = () => typeof window !== "undefined" && new URLSearchParams(window.location.search).has("print");

function CountUp({ value, print }: { value: string; print: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const m = value.match(/^(~?)([\d.]+)(.*)$/);
  const [n, setN] = useState(print ? Number(m?.[2] ?? 0) : 0);
  useEffect(() => {
    if (!m || print || !inView) return;
    const target = Number(m[2]);
    const c = animate(0, target, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(v) });
    return () => c.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <span ref={ref}>{value || "—"}</span>;
  const dec = m[2].includes(".") ? m[2].split(".")[1].length : 0;
  return (
    <span ref={ref}>
      {m[1]}
      {n.toFixed(dec)}
      <span className="text-[0.5em] font-semibold ml-1 text-slate-500">{m[3].trim()}</span>
    </span>
  );
}

/** Animated electric-circuit lines used as a brand motif. */
function Circuit({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 300" fill="none" aria-hidden>
      {[
        "M0 60 H140 L180 100 H320 L360 60 H600",
        "M0 150 H100 L140 190 H260 L300 150 H460 L500 190 H600",
        "M0 240 H200 L240 200 H400 L440 240 H600",
      ].map((d, i) => (
        <g key={i}>
          <path d={d} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <path className="b-pulse" d={d} stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeDasharray="30 570" style={{ animationDelay: `${i * 0.9}s` }} />
        </g>
      ))}
    </svg>
  );
}

function Slide({ id, dark, children, n, total, name }: {
  id: string; dark?: boolean; children: React.ReactNode; n: number; total: number; name: string; print?: boolean;
}) {
  return (
    <section
      id={id}
      data-slide
      className={`b-slide relative overflow-hidden flex flex-col ${dark ? "text-white" : "text-slate-900"}`}
      style={{ background: dark ? undefined : "#f5f7fb" }}
    >
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 pt-16 pb-6 relative z-10">{children}</div>
      {!dark && (
        <footer className="relative z-10 flex items-center justify-between px-6 sm:px-10 lg:px-16 py-3 text-[11px] text-slate-500 border-t border-slate-200 bg-white/70">
          <span className="flex items-center gap-2 font-semibold tracking-widest uppercase">
            <img src={LOGO} alt="" className="w-4 h-4 invert" /> Auto<span className="text-red-600">nxt</span> · {name}
          </span>
          <span>www.autonxt.in · {n} / {total}</span>
        </footer>
      )}
    </section>
  );
}

const fade = (print: boolean, delay = 0) =>
  print
    ? { initial: false as const }
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-8% 0px" }, transition: { duration: 0.6, delay } };

export default function Brochure({ params }: { params: { slug: string } }) {
  const model = getModel(params?.slug ?? "");
  const [, navigate] = useLocation();
  const print = isPrintMode();
  const [active, setActive] = useState(0);

  const get = (chapter: string, label: string) => {
    if (!model) return "";
    return SPEC_CHAPTERS.find((c) => c.id === chapter)?.rows.find((r) => r.label === label)?.values[model.col] ?? "";
  };

  // Keyboard + scroll-spy navigation between slides.
  useEffect(() => {
    if (print) return;
    const slides = () => Array.from(document.querySelectorAll<HTMLElement>("[data-slide]"));
    const onKey = (e: KeyboardEvent) => {
      const dir = e.key === "ArrowDown" || e.key === "PageDown" ? 1 : e.key === "ArrowUp" || e.key === "PageUp" ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      slides()[Math.max(0, Math.min(slides().length - 1, active + dir))]?.scrollIntoView({ behavior: "smooth" });
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(slides().indexOf(en.target as HTMLElement))),
      { threshold: 0.55 },
    );
    slides().forEach((s) => io.observe(s));
    window.addEventListener("keydown", onKey);
    return () => { io.disconnect(); window.removeEventListener("keydown", onKey); };
  }, [active, print, model?.slug]);

  if (!model) return <NotFound />;

  const status = STATUS_STYLE[model.status];
  const TOTAL = 6;
  const title = `${model.fullName} Brochure — ${model.hp} HP Electric Tractor`;
  const description = `Digital brochure for the ${model.fullName}: ${model.tagline}`;

  const stats = [
    { icon: Zap, label: "Motor power", value: get("motor", "Motor power"), sub: `Peak ${get("motor", "Peak power")}` },
    { icon: Gauge, label: "Max torque", value: get("motor", "Max motor torque"), sub: "Instant PMSM torque" },
    { icon: Activity, label: "Range per charge", value: get("battery", "Single-charge range (continuous)"), sub: "Continuous operation" },
    { icon: Weight, label: "Hydraulic lift", value: get("hydraulics", "Hydraulic lift capacity"), sub: get("hydraulics", "Hydraulic distribution valve block") },
  ];

  const keyRows = (chapter: string, labels: string[]) =>
    labels.map((l) => ({ label: l, value: get(chapter, l) })).filter((r) => r.value);

  // Full-spec slide: every row that has a value and is short enough to fit a compact table.
  const tableChapters = SPEC_CHAPTERS.filter((c) => c.id !== "overview").map((c) => ({
    ...c,
    rows: c.rows.map((r) => ({ label: r.label, value: r.values[model.col] })).filter((r) => r.value && r.value.length <= 52),
  }));

  return (
    <div className={`brochure-root ${print ? "print-mode" : ""}`} style={{ background: NAVY }}>
      <SEO title={title} description={description} url={brochurePath(model.slug)} image={model.image} alternates={false} />
      <style>{`
        @keyframes b-dash { from { stroke-dashoffset: 0 } to { stroke-dashoffset: -600 } }
        .b-pulse { animation: b-dash 3.2s linear infinite; }
        @keyframes b-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
        .b-float { animation: b-float 5s ease-in-out infinite; }
        .b-slide { min-height: 100vh; }
        .print-mode .b-slide { width: 1123px; height: 793px; min-height: 0; break-after: page; page-break-after: always; }
        .print-mode .b-pulse, .print-mode .b-float { animation: none; }
        .print-mode .no-print { display: none !important; }
        .print-mode #contact, #contact.b-slide { break-after: auto !important; page-break-after: auto !important; }
        @page { size: 1123px 794px; margin: 0; }
        @media print {
          html, body { background: ${NAVY} !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print, .fixed { display: none !important; }
          .b-slide { width: 1123px; height: 793px; min-height: 0; break-after: page; page-break-after: always; }
          .b-pulse, .b-float { animation: none; }
          #contact { break-after: auto !important; page-break-after: auto !important; }
        }
      `}</style>

      {/* Toolbar */}
      <div className="no-print fixed top-0 inset-x-0 z-50 flex items-center justify-between gap-3 px-4 sm:px-8 py-3 bg-black/55 backdrop-blur-md text-white">
        <Link href={`/product/${["x45h2", "x45c2"].includes(model.slug) ? "specs/" : ""}${model.slug}`} className="flex items-center gap-2 text-sm font-semibold hover:text-red-400">
          <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">Back to</span> {model.name}
        </Link>
        <div className="flex items-center gap-2">
          <select
            aria-label="Choose model brochure"
            value={model.slug}
            onChange={(e) => navigate(brochurePath(e.target.value))}
            className="bg-white/10 border border-white/20 rounded-lg text-sm font-semibold px-2.5 py-1.5 [&>option]:text-black"
          >
            {TRACTOR_MODELS.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}
          </select>
          <button onClick={() => window.print()} className="hidden sm:flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm font-semibold px-3 py-1.5">
            <Printer className="w-4 h-4" /> Print
          </button>
          <a href={brochurePdf(model.slug)} download className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-semibold px-3.5 py-1.5">
            <Download className="w-4 h-4" /> PDF
          </a>
        </div>
      </div>

      {/* Slide dots */}
      <nav aria-label="Brochure pages" className="no-print fixed right-3 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-2">
        {Array.from({ length: TOTAL }).map((_, i) => (
          <button
            key={i}
            aria-label={`Page ${i + 1}`}
            aria-current={i === active}
            onClick={() => document.querySelectorAll("[data-slide]")[i]?.scrollIntoView({ behavior: "smooth" })}
            className={`w-2.5 rounded-full transition-all ${i === active ? "h-6 bg-red-500" : "h-2.5 bg-slate-400/60 hover:bg-slate-300"}`}
          />
        ))}
      </nav>

      {/* 1 ── COVER */}
      <section id="cover" data-slide className="b-slide relative overflow-hidden text-white flex flex-col"
        style={{ background: `radial-gradient(ellipse at 75% 55%, #1e3a8a 0%, ${NAVY} 60%), ${NAVY}` }}>
        <Circuit className="absolute inset-x-0 bottom-0 w-full opacity-70 pointer-events-none" />
        <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(147,197,253,0.35) 45%, transparent 70%)" }} />
        <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-red-600 via-red-500 to-blue-700" />

        <div className="relative z-10 flex-1 flex flex-col px-6 sm:px-10 lg:px-16 pt-20 pb-10">
          <motion.div {...fade(print)} className="flex items-center gap-3">
            <img src={LOGO} alt="AutoNxt logo" width={44} height={44} className="w-11 h-11 object-contain" />
            <div className="leading-tight">
              <p className="font-display font-bold text-2xl tracking-[0.2em] uppercase">Auto<span className="text-red-500">nxt</span></p>
              <p className="text-[10px] tracking-[0.35em] uppercase text-white/70">Automation</p>
            </div>
          </motion.div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 items-center gap-6 mt-6">
            <div>
              <motion.p {...fade(print, 0.1)} className="text-red-400 font-bold tracking-[0.3em] text-xs uppercase">Electric tractor · {model.hp} HP class · {model.drive}</motion.p>
              <motion.h1 {...fade(print, 0.2)} className="font-display font-extrabold leading-none mt-3 text-6xl sm:text-7xl lg:text-8xl tracking-tight">
                {model.name}
              </motion.h1>
              <motion.p {...fade(print, 0.35)} className="mt-5 text-lg text-white/80 max-w-md leading-relaxed">{model.tagline}</motion.p>
              <motion.div {...fade(print, 0.5)} className="mt-6 flex flex-wrap gap-2.5">
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full border bg-black/30 ${status.cls}`}>{model.statusLabel}</span>
                <span className="text-xs font-bold px-3 py-1.5 rounded-full border border-white/25 bg-white/10">Zero emissions</span>
                <span className="text-xs font-bold px-3 py-1.5 rounded-full border border-white/25 bg-white/10">Made in India</span>
              </motion.div>
            </div>
            <motion.div
              initial={print ? false : { opacity: 0, x: 120 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="flex justify-center"
            >
              <img src={model.image} alt={`${model.fullName} electric tractor`} width={1200} height={820}
                className="b-float w-full max-w-xl object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]" />
            </motion.div>
          </div>

          <div className="no-print text-center text-[11px] tracking-widest uppercase text-white/50">Scroll or press ↓</div>
        </div>
      </section>

      {/* 2 ── AT A GLANCE */}
      <Slide id="glance" n={2} total={TOTAL} name={model.name} print={print}>
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
          <div>
            <motion.p {...fade(print)} className="text-red-600 font-bold tracking-[0.3em] text-xs uppercase">At a glance</motion.p>
            <motion.h2 {...fade(print, 0.05)} className="font-display text-3xl lg:text-5xl font-extrabold mt-2 leading-tight" style={{ color: NAVY }}>
              Power that outworks diesel — without the fuel bill.
            </motion.h2>
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((s, i) => (
                <motion.div key={s.label} {...fade(print, 0.1 + i * 0.1)} className="bg-white rounded-2xl p-5 lg:p-6 shadow-sm border border-slate-200 relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-600 to-blue-700" />
                  <s.icon className="w-6 h-6 text-red-600" />
                  <p className="mt-4 text-[11px] uppercase tracking-widest font-semibold text-slate-500">{s.label}</p>
                  <p className="font-display text-4xl lg:text-5xl font-extrabold mt-1" style={{ color: NAVY }}><CountUp value={s.value} print={print} /></p>
                  <p className="text-xs text-slate-500 mt-1.5">{s.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div {...fade(print, 0.2)} className="relative flex items-center justify-center min-h-[280px]">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-950 to-blue-800" />
            <div className="absolute w-[85%] aspect-square rounded-full" style={{ background: "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(147,197,253,0.3) 50%, transparent 70%)" }} />
            <img src={model.image} alt={`${model.fullName}`} className="b-float relative w-[92%] object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.4)]" />
            <span className="absolute bottom-4 left-5 font-display font-extrabold text-white text-3xl tracking-tight">{model.name}</span>
            <span className="absolute bottom-5 right-5 text-[10px] tracking-[0.25em] uppercase text-white/70">{model.hp} HP · {model.drive}</span>
          </motion.div>
        </div>
        <motion.div {...fade(print, 0.5)} className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: BatteryCharging, t: "Fast charging", d: get("battery", "Fast charging (CCS-II)") === "Yes" ? `CCS-II fast charge · ${get("battery", "Charging time (fast / slow)")}` : `Charge ${get("battery", "Charging time (fast / slow)")}` },
            { icon: Truck, t: "Haulage", d: get("transmission", "Load pulling / haulage capacity") || "Rated haulage to be confirmed" },
            { icon: ShieldCheck, t: "Battery safety", d: `${get("battery", "IP rating")} · ${get("battery", "Battery cooling")}` },
          ].map((c) => (
            <div key={c.t} className="flex gap-3 items-start bg-white/70 border border-slate-200 rounded-xl p-4">
              <c.icon className="w-5 h-5 text-blue-800 shrink-0 mt-0.5" />
              <div><p className="font-bold text-sm">{c.t}</p><p className="text-xs text-slate-600 mt-0.5 leading-snug">{c.d}</p></div>
            </div>
          ))}
        </motion.div>
      </Slide>

      {/* 3 ── POWERTRAIN & BATTERY */}
      <Slide id="powertrain" n={3} total={TOTAL} name={model.name} print={print}>
        <motion.p {...fade(print)} className="text-red-600 font-bold tracking-[0.3em] text-xs uppercase">Powertrain &amp; battery</motion.p>
        <motion.h2 {...fade(print, 0.05)} className="font-display text-3xl lg:text-5xl font-extrabold mt-2" style={{ color: NAVY }}>Engineered around the NXT-Drive.</motion.h2>
        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          {[
            { icon: Cog, title: "Electric motor", rows: keyRows("motor", ["Drive motor", "Motor power", "Peak power", "Max motor torque", "Cooling type"]) },
            { icon: BatteryCharging, title: "Battery & charging", rows: keyRows("battery", ["Battery voltage / capacity", "Battery type", "Battery weight", "Onboard charger", "Charging time (fast / slow)", "Fast charging (CCS-II)", "Single-charge range (continuous)"]) },
          ].map((card, ci) => (
            <motion.div key={card.title} {...fade(print, 0.15 + ci * 0.15)} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 text-white" style={{ background: ci ? "linear-gradient(90deg,#1e3a8a,#0b1020)" : "linear-gradient(90deg,#b91c1c,#7f1d1d)" }}>
                <card.icon className="w-5 h-5" /><h3 className="font-display font-bold text-lg">{card.title}</h3>
              </div>
              <dl className="divide-y divide-slate-100">
                {card.rows.map((r) => (
                  <div key={r.label} className="flex justify-between gap-4 px-5 py-3.5 text-base">
                    <dt className="text-slate-500">{r.label}</dt><dd className="font-semibold text-right">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          ))}
        </div>
      </Slide>

      {/* 4 ── BUILT TO WORK */}
      <Slide id="work" n={4} total={TOTAL} name={model.name} print={print}>
        <motion.p {...fade(print)} className="text-red-600 font-bold tracking-[0.3em] text-xs uppercase">Built to work</motion.p>
        <motion.h2 {...fade(print, 0.05)} className="font-display text-3xl lg:text-5xl font-extrabold mt-2" style={{ color: NAVY }}>Transmission, PTO &amp; hydraulics.</motion.h2>
        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {[
            { icon: Settings, title: "Transmission", rows: keyRows("transmission", ["Transmission", "Transmission type", "Clutch", "Differential lock", "Speed", "Brakes"]) },
            { icon: Wrench, title: "PTO", rows: keyRows("pto", ["Max PTO power (kW)", "PTO power (HP)", "PTO speed", "PTO position"]) },
            { icon: Weight, title: "Hydraulics", rows: keyRows("hydraulics", ["Hydraulic lift capacity", "Hydraulic distribution valve block", "Hydraulic pump"]) },
          ].map((card, i) => (
            <motion.div key={card.title} {...fade(print, 0.1 + i * 0.12)} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 min-h-[340px]">
              <div className="w-11 h-11 rounded-xl bg-red-600/10 flex items-center justify-center"><card.icon className="w-5 h-5 text-red-600" /></div>
              <h3 className="font-display font-bold text-xl mt-3">{card.title}</h3>
              <dl className="mt-4 space-y-3.5">
                {card.rows.map((r) => (
                  <div key={r.label} className="text-[15px]"><dt className="text-[11px] uppercase tracking-wider text-slate-500">{r.label}</dt><dd className="font-semibold leading-snug">{r.value}</dd></div>
                ))}
                {card.rows.length === 0 && <p className="text-sm text-slate-500">To be finalised.</p>}
              </dl>
            </motion.div>
          ))}
        </div>
        <motion.div {...fade(print, 0.5)} className="mt-6 grid sm:grid-cols-3 gap-3 text-base">
          {keyRows("wheels", ["Tyre size — front", "Tyre size — rear", "Turning radius"]).map((r) => (
            <div key={r.label} className="bg-white/70 border border-slate-200 rounded-xl px-4 py-3 flex justify-between gap-3">
              <span className="text-slate-500">{r.label}</span><span className="font-semibold">{r.value}</span>
            </div>
          ))}
        </motion.div>
      </Slide>

      {/* 5 ── CONNECTED + FULL SPECS */}
      <Slide id="specs" n={5} total={TOTAL} name={model.name} print={print}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <motion.p {...fade(print)} className="text-red-600 font-bold tracking-[0.3em] text-xs uppercase">Technical specifications</motion.p>
            <motion.h2 {...fade(print, 0.05)} className="font-display text-3xl lg:text-4xl font-extrabold mt-1" style={{ color: NAVY }}>{model.fullName} — full sheet</motion.h2>
          </div>
          <span className="flex items-center gap-2 text-xs font-semibold text-blue-900 bg-blue-900/10 rounded-full px-3 py-1.5"><Wifi className="w-4 h-4" /> AutoNxt Logger telematics · GPS · 4G/3G/2G</span>
        </div>
        <motion.div {...fade(print, 0.15)} className="mt-5 columns-1 md:columns-2 lg:columns-3 gap-4 [column-fill:balance]">
          {tableChapters.map((c) => (
            <div key={c.id} className="break-inside-avoid mb-4 bg-white rounded-xl border border-slate-200 overflow-hidden">
              <h3 className="px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white bg-gradient-to-r from-blue-950 to-blue-800">{c.title}</h3>
              <dl className="text-[11px] leading-tight">
                {c.rows.map((r) => (
                  <div key={r.label} className="flex justify-between gap-3 px-3.5 py-1 border-t border-slate-100">
                    <dt className="text-slate-500">{r.label}</dt><dd className="font-semibold text-right">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </motion.div>
      </Slide>

      {/* 6 ── BACK COVER */}
      <section id="contact" data-slide className="b-slide relative overflow-hidden text-white flex flex-col"
        style={{ background: `radial-gradient(ellipse at 20% 80%, #1e3a8a 0%, ${NAVY} 60%)` }}>
        <Circuit className="absolute inset-x-0 top-0 w-full opacity-60 rotate-180 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-1.5 bg-gradient-to-b from-blue-700 via-red-500 to-red-600" />
        <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-20">
          <motion.div {...fade(print)} className="flex items-center gap-3">
            <img src={LOGO} alt="AutoNxt logo" className="w-14 h-14 object-contain" />
            <p className="font-display font-bold text-3xl tracking-[0.2em] uppercase">Auto<span className="text-red-500">nxt</span></p>
          </motion.div>
          <motion.h2 {...fade(print, 0.1)} className="font-display text-4xl lg:text-6xl font-extrabold mt-8 max-w-3xl leading-tight">
            Ready to see the {model.name} <span className="text-red-500">in the field?</span>
          </motion.h2>
          <motion.div {...fade(print, 0.25)} className="grid sm:grid-cols-2 gap-x-10 gap-y-4 mt-10 max-w-3xl text-base">
            <p className="flex items-start gap-3"><MapPin className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />704 &amp; 705 Amfotech IT Park, Thane, MH</p>
            <p className="flex items-center gap-3"><Phone className="w-5 h-5 text-red-400 shrink-0" />+91 9067404606</p>
            <p className="flex items-center gap-3"><Mail className="w-5 h-5 text-red-400 shrink-0" />sales@autonxt.in</p>
            <p className="flex items-center gap-3"><Globe className="w-5 h-5 text-red-400 shrink-0" />www.autonxt.in</p>
          </motion.div>
          <motion.div {...fade(print, 0.35)} className="no-print mt-10 flex flex-wrap gap-3">
            <Link href="/book" className="bg-red-600 hover:bg-red-700 font-semibold rounded-xl px-6 py-3">Book a demo</Link>
            <a href={brochurePdf(model.slug)} download className="border border-white/30 hover:bg-white/10 font-semibold rounded-xl px-6 py-3 flex items-center gap-2"><Download className="w-4 h-4" /> Download PDF</a>
          </motion.div>
          <p className="mt-10 text-[11px] text-white/50 max-w-3xl leading-relaxed">
            {SPEC_FOOTNOTES.join(" ")} Images are illustrative. AutoNxt reserves the right to change specifications without notice.
          </p>
        </div>
      </section>
    </div>
  );
}
