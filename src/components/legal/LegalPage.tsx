import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { useLang } from "@/contexts/LanguageContext";
import Breadcrumb from "@/components/Breadcrumb";

export type LegalSection = { title: string; body?: string; content?: ReactNode };

const ON_THIS_PAGE = { en: "On this page", hi: "इस पेज पर", mr: "या पानावर", te: "ఈ పేజీలో" };
const LINK = "font-semibold text-foreground underline underline-offset-4 hover:text-primary";

/** Makes the addresses, phone numbers and links inside a text clickable. */
export function LegalText({ text }: { text: string }) {
  return text.split(/(https?:\/\/[^\s,)]*[^\s,.)।]|[\w.-]+@[\w-]+\.in|\+91 \d{10})/).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.endsWith("/account-deletion")) return <Link key={i} href="/account-deletion" className={`${LINK} break-words`}>{part.replace("https://", "")}</Link>;
    const href = part.includes("@") ? `mailto:${part}` : part.startsWith("+") ? `tel:${part.replace(/\s/g, "")}` : part;
    return <a key={i} href={href} className={`${LINK} ${part.startsWith("+") ? "whitespace-nowrap" : "break-words"}`}>{part.replace("https://", "")}</a>;
  });
}

const BULLET = "• ";

/** Text of one section: paragraphs, "• " lists (with the words before a colon in bold) and address lines. */
export function LegalBody({ text }: { text: string }) {
  return (
    <div className="space-y-5 text-base leading-[1.75] text-foreground/80 md:text-[17px]">
      {text.split("\n\n").map((block, i) => {
        const lines = block.split("\n");
        const intro = lines.filter((l) => !l.startsWith(BULLET));
        const bullets = lines.filter((l) => l.startsWith(BULLET)).map((l) => l.slice(BULLET.length));
        return (
          <div key={i}>
            {intro.length > 0 && (
              <p className={bullets.length > 0 && intro[0].length < 60 && i > 0 ? "font-semibold text-foreground" : ""}>
                {intro.map((line, n) => <span key={n} className="block"><LegalText text={line} /></span>)}
              </p>
            )}
            {bullets.length > 0 && (
              <ul className="mt-3 list-disc space-y-2.5 pl-5 marker:text-muted-foreground">
                {bullets.map((b) => {
                  const [, lead, rest] = b.match(/^([^:.(]{2,45}): (.+)$/) ?? [];
                  return <li key={b} className="pl-1.5">{lead ? <><strong className="font-semibold text-foreground">{lead}:</strong> <LegalText text={rest} /></> : <LegalText text={b} />}</li>;
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** App, developer and package names, as Google Play asks for on these pages. */
export function AppFacts() {
  const { t } = useLang();
  const a = t.legalAppAffiliation;
  const rows = [
    [a.appNameLabel, a.appNameValue],
    [a.developerLabel, a.developerValue],
    [a.playDeveloperLabel, a.playDeveloperValue],
    [a.packageIdLabel, a.packageIdValue],
    [a.websiteLabel, a.websiteValue],
  ];
  return (
    <section aria-label={a.bannerTitle} className="mt-10 border-t border-foreground/20 pt-6 md:mt-12">
      <h2 className="font-display text-lg font-semibold text-foreground">{a.bannerTitle}</h2>
      <p className="mt-2 max-w-[75ch] text-sm leading-relaxed text-muted-foreground">{a.bannerDesc}</p>
      <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-5">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 break-words text-sm font-semibold text-foreground">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Shared layout of Terms, Privacy Policy and Account Deletion. */
export default function LegalPage({ path, title, date, intro, action, facts = false, sections, numbered = true }: {
  path: "/terms" | "/privacy" | "/account-deletion";
  /** A part after " — " is shown as a second, quieter line. */
  title: string;
  date: string;
  intro: string;
  action?: ReactNode;
  facts?: boolean;
  sections: LegalSection[];
  numbered?: boolean;
}) {
  const { t, lang } = useLang();
  const [name, app] = title.split(" — ");
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLUListElement>(null);
  const pages = [
    ["/terms", t.common.termsConditions],
    ["/privacy", t.common.privacyPolicy],
    ["/account-deletion", t.common.accountDeletion],
  ] as const;

  // On a phone the three tabs may not fit; bring the open one into view
  useEffect(() => {
    const open = tabs.current?.querySelector<HTMLElement>("[aria-current]");
    if (tabs.current && open) tabs.current.scrollLeft = open.offsetLeft + open.offsetWidth - tabs.current.clientWidth + 16;
  }, [path, lang]);

  // The section being read is marked in the list on the left
  useEffect(() => {
    const onScroll = () => {
      const tops = sections.map((_, i) => document.getElementById(`section-${i + 1}`)?.getBoundingClientRect().top ?? Infinity);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? sections.length - 1 : Math.max(0, tops.filter((top) => top < 160).length - 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections.length]);

  return (
    <div className="min-h-screen w-full bg-white">
      <header className="bg-background pb-12 pt-24 md:pb-16">
        <div className="container mx-auto px-4 md:px-8">
          <Breadcrumb className="mb-8 pt-2" items={[{ label: t.nav.home, href: "/" }, { label: name }]} />
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-6xl">
            {name}
            {app && <span className="mt-2 block text-xl font-medium tracking-normal text-muted-foreground md:text-2xl">{app}</span>}
          </h1>
          <p className="mt-6 max-w-[70ch] text-base leading-relaxed text-foreground/80 md:text-lg md:leading-relaxed">{intro}</p>
          <p className="mt-4 text-sm text-muted-foreground">{date}</p>
          {action && <div className="mt-7">{action}</div>}
          {facts && <AppFacts />}
        </div>
      </header>

      <nav aria-label={t.privacyPage.texts.legalBadge} className="border-y border-border">
        <ul ref={tabs} className="container relative mx-auto flex gap-x-7 overflow-x-auto px-4 [scrollbar-width:none] md:px-8">
          {pages.map(([href, label]) => (
            <li key={href} className="shrink-0">
              <Link href={href} aria-current={href === path ? "page" : undefined} className={`flex min-h-14 items-center border-b-2 text-sm font-semibold transition-colors md:text-base ${href === path ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container mx-auto grid grid-cols-1 px-4 py-10 md:px-8 md:py-16 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-20">
        <nav aria-label={ON_THIS_PAGE[lang]} className="hidden max-h-[calc(100svh-8rem)] self-start overflow-y-auto lg:sticky lg:top-24 lg:block">
          <p className="pb-2 text-sm text-muted-foreground">{ON_THIS_PAGE[lang]}</p>
          <ol>
            {sections.map((s, i) => (
              <li key={s.title}>
                <a href={`#section-${i + 1}`} aria-current={i === active ? "true" : undefined} className={`flex min-h-9 items-baseline gap-3 py-1.5 text-sm leading-snug transition-colors hover:text-primary ${i === active ? "font-semibold text-primary" : "text-foreground/80"}`}>
                  {numbered && <span className="w-5 shrink-0 tabular-nums">{i + 1}</span>}{plain(s.title)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-[72ch]">
          {sections.map((s, i) => (
            <section key={s.title} id={`section-${i + 1}`} className="scroll-mt-24 border-b border-border py-9 first:pt-0 last:border-0 last:pb-0 md:py-11">
              <h2 className="mb-4 flex gap-3 font-display text-2xl font-semibold leading-snug tracking-tight text-foreground md:text-[28px]">
                {numbered && <span className="shrink-0 tabular-nums text-muted-foreground">{i + 1}.</span>}{plain(s.title)}
              </h2>
              {s.content}
              {s.body && <LegalBody text={s.body} />}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Titles in the texts start with their number; the page numbers them itself. */
const plain = (title: string) => title.replace(/^\d+\.\s*/, "");
