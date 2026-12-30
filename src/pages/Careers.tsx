import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import FilmVideo from "@/components/home/FilmVideo";
import { MaskText } from "@/components/home/Cinematic";
import { line } from "@/components/ArticleIndex";
import { ClosingScene } from "@/components/product/ProductParts";
import { Portrait } from "@/components/TeamCard";
import { getLocalizedTeamMembers } from "@/data/teamData";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema } from "@/lib/schema";

/** Where applications go. Change it here if HR gets its own address. */
const APPLY_EMAIL = "sales@autonxt.in";
const applyLink = (subject: string) => `mailto:${APPLY_EMAIL}?subject=${encodeURIComponent(subject)}`;

const H2 = "font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance md:text-5xl";

function Clip({ name, caption, className }: { name: string; caption: string; className: string }) {
  return (
    <figure>
      <div className={`relative overflow-hidden rounded-2xl bg-muted md:rounded-3xl ${className}`}>
        <FilmVideo eager name={`real/${name}`} poster={`real/${name}`} alt={caption} />
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

export default function Careers() {
  const { t, lang } = useLang();
  const { texts: c, perks, roles } = t.careersPage;
  const title = line(`${c.heroTitle1}${c.heroTitleHighlight}${c.heroTitle2}`);
  const metaTitle = "metaTitle" in c ? String(c.metaTitle) : "Careers at AutoNxt | Join the Electric Tractor Revolution";
  const metaDesc = "metaDescription" in c ? String(c.metaDescription) : c.heroDesc;
  const team = getLocalizedTeamMembers(lang).filter((m) => m.category !== "advisors");
  const [beforeEmail, afterEmail] = c.sendCv.split("{email}");

  const facts = [
    { label: c.openRolesLabel, value: String(roles.length) },
    { label: c.locationsLabel, value: c.locationsVal },
    { label: c.teamSizeLabel, value: c.teamSizeVal },
  ];

  return (
    <div className="min-h-screen w-full bg-background">
      <SEO
        title={metaTitle}
        description={metaDesc}
        url="/careers"
        schema={[
          getOrgSchema(),
          getWebPageSchema("/careers", metaTitle, metaDesc, "WebPage", "https://www.autonxt.in/#organization", lang),
          getBreadcrumbSchema("/careers", [{ name: t.nav.home, path: "/" }, { name: c.careersBadge, path: "/careers" }]),
        ]}
      />

      {/* ── HERO ── */}
      <section className="pb-14 pt-24 md:pb-24 md:pt-32">
        <div className="container mx-auto px-4 md:px-8">
          <h1 className="max-w-5xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl xl:text-7xl">
            <MaskText key={title} text={title} />
          </h1>
          <div className="mt-6 flex flex-col gap-8 md:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div>
              <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground md:text-lg">{c.heroDesc}</p>
              <Button asChild size="lg" className="mt-6 h-12 px-6 font-semibold"><a href="#roles">{c.openPositions}</a></Button>
            </div>
            <dl className="flex shrink-0 flex-wrap gap-x-10 gap-y-4">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted-foreground">{f.label}</dt>
                  <dd className="font-display text-xl font-semibold tabular-nums text-foreground md:text-2xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] md:items-end">
            <Clip name="charging" caption={t.home.real.clips.charging} className="aspect-video md:aspect-auto md:h-[clamp(20rem,42vw,36rem)]" />
            {/* 480p source, so it stays small */}
            <Clip name="about-2023" caption={t.about.film.selfDriving} className="aspect-video" />
          </div>
        </div>
      </section>

      {/* ── OPEN ROLES ── */}
      <section id="roles" className="scroll-mt-16 border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className={H2}><MaskText key={c.openPositions} text={c.openPositions} /></h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            {beforeEmail}<a href={applyLink("Application")} className="font-semibold text-foreground underline underline-offset-4 hover:text-primary">{APPLY_EMAIL}</a>{afterEmail}
          </p>
          <ul className="mt-8 border-b border-foreground/15 md:mt-14">
            {roles.map((role) => (
              <li key={role.title} className="grid grid-cols-1 gap-x-12 gap-y-5 border-t border-foreground/15 py-7 md:py-9 lg:grid-cols-[minmax(0,1fr)_14rem_auto] lg:items-start">
                <div>
                  <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-foreground md:text-2xl">{role.title}</h3>
                  <p className="mt-2 max-w-[62ch] text-base leading-relaxed text-muted-foreground">{role.desc}</p>
                </div>
                <div className="text-sm leading-relaxed text-muted-foreground lg:pt-1">
                  <p className="font-semibold text-foreground">{role.location}</p>
                  <p>{role.dept}, {role.type}</p>
                </div>
                <Button asChild variant="outline" className="h-auto min-h-11 w-fit whitespace-normal px-5 py-2 font-semibold">
                  <a href={applyLink(`Application: ${role.title}`)} aria-label={`${c.applyViaEmail}: ${role.title}`}>{c.applyViaEmail}</a>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── WHY JOIN ── */}
      <section className="border-t border-border bg-background py-14 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-10 px-4 md:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={H2}><MaskText key={c.workOnProblems} text={line(c.workOnProblems)} /></h2>
            <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-muted-foreground md:text-lg">{c.whyJoinUsDesc}</p>
          </div>
          <dl>
            {perks.map((p) => (
              <div key={p.title} className="border-t border-foreground/15 py-6 md:py-8">
                <dt className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">{p.title}</dt>
                <dd className="mt-2 max-w-[52ch] text-base leading-relaxed text-muted-foreground">{p.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── THE PEOPLE ── */}
      <section className="border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className={H2}><MaskText key={t.about.teamTitle} text={t.about.teamTitle} /></h2>
            <Button asChild size="lg" variant="outline" className="h-12 px-6 font-semibold"><Link href="/team/">{t.teamPage.profile.back} <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </div>
          <ul className="mt-8 grid grid-cols-4 gap-2 md:mt-12 md:grid-cols-8 md:gap-4">
            {team.slice(0, 16).map((m) => (
              <li key={m.slug}>
                <Link href={`/team/${m.slug}/`} aria-label={`${m.name}, ${m.role}`} title={`${m.name}, ${m.role}`} className="group block aspect-[4/5] overflow-hidden rounded-lg bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:rounded-xl">
                  <Portrait member={m} className="transition-opacity duration-200 group-hover:opacity-85" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingScene
        film="x55s2"
        title={c.dontSeeRole}
        desc={c.dontSeeRoleDesc}
        action={<Button asChild size="lg" className="h-12 px-7 font-semibold"><a href={applyLink("Open application")}>{c.sendOpenApp} <ArrowRight className="ml-1 h-4 w-4" /></a></Button>}
      />
    </div>
  );
}
