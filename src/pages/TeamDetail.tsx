import { useEffect, useMemo } from "react";
import { Link } from "wouter";
import { Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import Breadcrumb from "@/components/Breadcrumb";
import { MaskText } from "@/components/home/Cinematic";
import TeamCard, { Portrait, personalLinkedIn } from "@/components/TeamCard";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema, getPersonSchema } from "@/lib/schema";
import { getLocalizedTeamMember, getLocalizedTeamMembers, getMemberEmail } from "@/data/teamData";

export default function TeamDetail({ params }: { params: { slug: string } }) {
  const { t, lang } = useLang();
  const p = t.teamPage.profile;
  const slug = params?.slug ?? "kaustubh-dhonde";
  const member = useMemo(() => getLocalizedTeamMember(slug, lang), [slug, lang]);

  /** Colleagues from the same department first. */
  const others = useMemo(() => {
    const rest = getLocalizedTeamMembers(lang).filter((m) => m.slug !== slug);
    const near = rest.filter((m) => m.category === member?.category);
    return [...near, ...rest.filter((m) => !near.includes(m))].slice(0, 4);
  }, [slug, lang, member]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!member)
    return (
      <div className="flex min-h-[80vh] w-full items-center bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">{p.notFound}</h1>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">{p.notFoundDesc}</p>
          <Button asChild size="lg" className="mt-7 h-12 px-6 font-semibold"><Link href="/team/">{p.back}</Link></Button>
        </div>
      </div>
    );

  const linkedin = personalLinkedIn(member);
  const email = getMemberEmail(member);
  const facts = [
    [p.department, member.categoryLabel],
    [p.location, member.location],
    [p.qualification, member.qualification],
    [p.languages, member.languages],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  const schema = [
    getOrgSchema(),
    getWebPageSchema(`/team/${member.slug}`, `${member.name} - ${member.role} | AutoNxt`, member.shortBio, "AboutPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema(`/team/${member.slug}`, [
      { name: t.nav.home, path: "/" },
      { name: t.nav.team || "Team", path: "/team/" },
      { name: member.name, path: `/team/${member.slug}/` },
    ]),
    getPersonSchema(member.name, member.role, `https://www.autonxt.in${member.img}`, linkedin ? [linkedin] : []),
  ];

  return (
    <div className="min-h-screen w-full bg-background">
      <SEO title={`${member.name} - ${member.role} | AutoNxt Innovation Team`} description={member.shortBio} url={`/team/${member.slug}`} image={member.img} schema={schema} />

      <section className="pb-14 pt-24 md:pb-24 md:pt-28">
        <div className="container mx-auto px-4 md:px-8">
          <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.team || "Team", href: "/team/" }, { label: member.name }]} />
          <div className="mt-6 grid grid-cols-1 gap-8 md:mt-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:gap-20">
            <div className="aspect-[4/5] self-start overflow-hidden rounded-2xl bg-muted md:sticky md:top-24 md:rounded-3xl">
              <Portrait key={member.slug} member={member} eager />
            </div>
            <div className="self-center">
              <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-5xl xl:text-7xl">
                <MaskText key={member.name} text={member.name} />
              </h1>
              <p className="mt-3 text-lg font-medium text-primary md:text-xl">{member.role}</p>
              <div className="mt-6 max-w-[64ch] space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                {member.fullBio.map((text) => <p key={text}>{text}</p>)}
              </div>
              <dl className="mt-8 grid gap-x-8 sm:grid-cols-2">
                {facts.map(([label, value]) => (
                  <div key={label} className="border-t border-foreground/15 py-4">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="mt-1 text-base font-medium text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild size="lg" className="h-12 px-6 font-semibold"><a href={`mailto:${email}`}><Mail className="mr-1 h-4 w-4" strokeWidth={1.5} /> {email}</a></Button>
                {linkedin && (
                  <Button asChild size="lg" variant="outline" className="h-12 px-6 font-semibold"><a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="mr-1 h-4 w-4" strokeWidth={1.5} /> LinkedIn</a></Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl">{p.more}</h2>
            <Button asChild size="lg" variant="outline" className="h-12 px-6 font-semibold"><Link href="/team/">{p.back}</Link></Button>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-12 md:gap-x-6 lg:grid-cols-4">
            {others.map((m) => <li key={m.slug}><TeamCard member={m} /></li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}
