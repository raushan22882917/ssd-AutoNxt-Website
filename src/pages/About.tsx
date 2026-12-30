import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import FilmVideo from "@/components/home/FilmVideo";
import { MaskText } from "@/components/home/Cinematic";
import { PHOTOS, pick } from "@/components/mediaHelpers";
import { ClosingScene } from "@/components/product/ProductParts";
import { Portrait } from "@/components/TeamCard";
import { getLocalizedTeamMembers } from "@/data/teamData";
import SEO from "@/components/SEO";
import {
  getOrgSchema, getWebSiteSchema, getLocalBusinessSchema, getWebPageSchema, getBreadcrumbSchema, getPersonSchema,
} from "@/lib/schema";

const FARMER = PHOTOS.find((p) => p.src.endsWith("farmer-seat.webp"))!;
const H2 = "font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance md:text-5xl";
/** Headlines carry no closing full stop, in any script. */
const line = (text: string) => text.replace(/[.।]\s*$/, "");

function Clip({ name, caption, className = "", eager }: { name: string; caption: string; className?: string; eager?: boolean }) {
  return (
    <figure>
      <div className={`relative overflow-hidden rounded-2xl bg-muted md:rounded-3xl ${className}`}>
        <FilmVideo name={`real/${name}`} poster={`real/${name}`} eager={eager} alt={caption} />
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

export default function About() {
  const { t, lang } = useLang();
  const { about: a, aboutPage: ap } = t;
  const title = line(`${a.heroTitle} ${a.heroHighlight} ${a.heroTitle2}`);
  const team = getLocalizedTeamMembers(lang).filter((m) => m.category !== "advisors").slice(0, 6);

  /** Footage for the journey, in the order of its steps. Steps without footage from that time stay text only. */
  const journeyClips: ({ name: string; caption: string } | null)[] = [
    null,
    { name: "about-2018-demo", caption: a.film.demo },
    null,
    { name: "about-2022", caption: a.film.haul },
    { name: "handover", caption: t.dealerPage.network.filmNote },
    { name: "tow", caption: t.home.real.clips.tow },
  ];

  const facts = [
    { label: ap.foundedLabel, value: "2016" },
    { label: ap.headquarteredLabel, value: a.hq },
    { label: ap.teamSizeLabel, value: "150+" },
  ];

  const schema = [
    getOrgSchema(),
    getWebSiteSchema(),
    getWebPageSchema("/about", a.metaTitle, a.metaDescription, "AboutPage", "https://www.autonxt.in/#organization", lang),
    getLocalBusinessSchema(),
    getBreadcrumbSchema("/about", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.about || "About", path: "/about" },
    ]),
    getPersonSchema("Kaustubh Dhonde", "Founder & CEO", undefined, ["https://www.linkedin.com/in/kaustubh-dhonde"]),
    getPersonSchema("Pankaj Goyal", "Co-Founder & COO", undefined, ["https://www.linkedin.com/in/pankaj-goyal-84a8033"]),
  ];

  return (
    <div className="min-h-screen w-full bg-background">
      <SEO title={a.metaTitle} description={a.metaDescription} url="/about" schema={schema} />

      {/* ── HERO: 2018 beside today ── */}
      <section className="pb-14 pt-24 md:pb-24 md:pt-32">
        <div className="container mx-auto px-4 md:px-8">
          <h1 className="max-w-5xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl xl:text-7xl">
            <MaskText key={title} text={title} />
          </h1>
          <div className="mt-6 flex flex-col gap-8 md:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground md:text-lg">{a.heroDesc}</p>
            <dl className="flex shrink-0 flex-wrap gap-x-10 gap-y-4">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted-foreground">{f.label}</dt>
                  <dd className="font-display text-xl font-semibold tabular-nums text-foreground md:text-2xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:items-end">
            <Clip eager name="about-2018" caption={a.film.then} className="aspect-video md:aspect-[4/5]" />
            <Clip eager name="industry" caption={a.film.now} className="aspect-video md:aspect-auto md:h-[clamp(22rem,46vw,40rem)]" />
          </div>
        </div>
      </section>

      {/* ── MISSION AND VALUES ── */}
      <section className="border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-10 px-4 md:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={H2}><MaskText key={a.missionTitle} text={line(a.missionTitle)} /></h2>
            <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-muted-foreground md:text-lg">{a.missionDesc}</p>
            <figure className="mt-8 md:mt-12">
              <img src={FARMER.src} alt="" width={FARMER.w} height={FARMER.h} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover md:rounded-3xl" />
              <figcaption className="mt-3 text-sm text-muted-foreground">{pick(FARMER.text, lang)}</figcaption>
            </figure>
          </div>
          <dl className="lg:self-end">
            {ap.values.map((v) => (
              <div key={v.title} className="border-t border-foreground/15 py-6 md:py-8">
                <dt className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{v.title}</dt>
                <dd className="mt-2 max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg">{v.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── JOURNEY ── */}
      <section className="border-t border-border bg-background py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className={H2}><MaskText key={a.journeyTag} text={a.journeyTag} /></h2>
          <ol className="mt-8 md:mt-14">
            {ap.journey.map((step, i) => {
              const clip = journeyClips[i];
              return (
                <li key={step.year} className="grid grid-cols-1 gap-x-12 gap-y-6 border-t border-foreground/15 py-8 md:grid-cols-2 md:py-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,5fr)]">
                  <p className={`whitespace-nowrap font-display text-5xl font-semibold leading-none tracking-tight tabular-nums text-foreground md:text-6xl lg:text-5xl xl:text-6xl ${clip ? "md:max-lg:col-span-2" : ""}`}>{step.year}</p>
                  <div className={clip ? "" : "lg:col-span-2"}>
                    <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-foreground md:text-3xl">{step.title}</h3>
                    <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-muted-foreground">{step.desc}</p>
                  </div>
                  {clip && <Clip {...clip} className="aspect-video" />}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── ENGINEERING PROCESS ── */}
      <section className="border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_30rem] lg:gap-20">
            <h2 className={`${H2} lg:self-center`}><MaskText key={a.processTag} text={a.processTag} /></h2>
            {/* 480p source, so it stays small */}
            <div className="max-w-[30rem]"><Clip name="about-2023" caption={a.film.selfDriving} className="aspect-video" /></div>
          </div>
          <ol className="mt-10 grid gap-x-12 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {ap.process.map((p, i) => (
              <li key={p.title} className="border-t border-foreground/15 py-6 md:py-8">
                <h3 className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl"><span className="mr-3 tabular-nums text-primary">{i + 1}</span>{p.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="border-t border-border bg-background py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className={H2}><MaskText key={a.teamTitle} text={a.teamTitle} /></h2>
            <Button asChild size="lg" variant="outline" className="h-12 px-6 font-semibold"><Link href="/team/">{t.teamPage.profile.back} <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </div>
          <ul className="mt-8 grid grid-cols-3 gap-3 md:mt-12 md:gap-6 lg:grid-cols-6">
            {team.map((m) => (
              <li key={m.slug}>
                <Link href={`/team/${m.slug}/`} className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl bg-muted md:rounded-2xl"><Portrait member={m} /></div>
                  <p className="mt-3 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary md:text-base">{m.name}</p>
                  <p className="mt-0.5 text-sm leading-snug text-muted-foreground max-md:hidden">{m.role}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingScene
        film="x55s2"
        title={a.ctaTitle}
        desc={line(a.ctaDesc)}
        action={
          <>
            <Button asChild size="lg" className="h-12 px-7 font-semibold"><Link href="/book">{a.bookDemo} <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="h-12 bg-white/90 px-7 font-semibold"><Link href="/contribution">{a.ourImpact}</Link></Button>
          </>
        }
      />
    </div>
  );
}
