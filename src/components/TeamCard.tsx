import { Link } from "wouter";
import { Linkedin } from "lucide-react";
import { OptimizedImg } from "@/components/ui/optimized-img";
import { useLang } from "@/contexts/LanguageContext";
import type { TeamMemberProfile } from "@/data/teamData";

/** Only personal profiles: some entries carry the company page as a stand-in. */
export const personalLinkedIn = (m: TeamMemberProfile) => (m.linkedinUrl.includes("/in/") ? m.linkedinUrl : undefined);

export function Portrait({ member, eager, className = "" }: { member: TeamMemberProfile; eager?: boolean; className?: string }) {
  return (
    <OptimizedImg
      src={member.img}
      alt={member.name}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={{ objectPosition: member.objectPosition ?? "50% 15%" }}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

/** One person: the portrait and name open the profile, LinkedIn is its own link beside the name. */
export default function TeamCard({ member, large, eager, as: Name = "h3" }: { member: TeamMemberProfile; large?: boolean; eager?: boolean; as?: "h2" | "h3" }) {
  const { t } = useLang();
  const linkedin = personalLinkedIn(member);
  return (
    <article className="group relative">
      <div className={`aspect-[4/5] overflow-hidden bg-muted ${large ? "rounded-2xl md:rounded-3xl" : "rounded-xl md:rounded-2xl"}`}>
        <Portrait member={member} eager={eager} className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none" />
      </div>
      <div className="mt-3 flex items-start justify-between gap-2 md:mt-4">
        <div className="min-w-0">
          <Name className={`font-display font-semibold leading-tight tracking-tight text-foreground ${large ? "text-lg md:text-2xl" : "text-base md:text-xl"}`}>
            <Link href={`/team/${member.slug}/`} data-testid={`team-card-${member.slug}`} className="transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-primary">
              {member.name}
            </Link>
          </Name>
          <p className="mt-1 text-sm leading-snug text-muted-foreground md:text-base">{member.role}</p>
        </div>
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.teamPage.connectLinkedIn}: ${member.name}`}
            className="relative z-10 -mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary max-sm:hidden"
          >
            <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </a>
        )}
      </div>
    </article>
  );
}
