import type { ReactNode } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Archive, Mail, Trash2 } from "lucide-react";
import LegalPage, { LegalText } from "@/components/legal/LegalPage";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema
} from "@/lib/schema";

function DataList({ items, icon }: { items: string[]; icon: ReactNode }) {
  return (
    <ul className="border-t border-border">
      {items.map((item) => (
        <li key={item} className="flex gap-4 border-b border-border py-4 text-base leading-7 text-foreground/80 md:text-[17px]">{icon}{item}</li>
      ))}
    </ul>
  );
}

export default function AccountDeletion() {
  const { t, lang } = useLang();
  const texts = t.accountDeletionPage.texts;
  const sections = t.accountDeletionPage.sections;
  const steps = t.accountDeletionPage.steps;
  const deletedItems = t.accountDeletionPage.deletedItems;
  const retainedItems = t.accountDeletionPage.retainedItems;

  const accountDelMetaTitle = (t.accountDeletionPage as any).metaTitle || "Account & Data Deletion — AUTONXT-Attendance | AutoNxt";

  const deletionSchemas = [
    getOrgSchema(),
    getWebPageSchema("/account-deletion", accountDelMetaTitle, texts.metaDescription, "WebPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema("/account-deletion", [
      { name: t.nav.home || "Home", path: "/" },
      { name: texts.pageTitle || "Account Deletion", path: "/account-deletion" }
    ])
  ];

  const requestButton = (
    <Button asChild size="lg" className="h-12 px-7 font-semibold">
      <a href={texts.requestMailto}><Mail className="mr-1 h-4 w-4" aria-hidden="true" /> {texts.requestButton}</a>
    </Button>
  );

  return (
    <>
      <SEO
        title={accountDelMetaTitle}
        description={texts.metaDescription}
        url="/account-deletion"
        robots="noindex, nofollow"
        schema={deletionSchemas}
      />

      <LegalPage
        path="/account-deletion"
        title={texts.pageTitle}
        date={texts.effectiveDate}
        intro={texts.pageIntro}
        facts
        numbered={false}
        action={requestButton}
        sections={[
          {
            title: texts.requestTitle,
            content: (
              <>
                <ol className="border-t border-border">
                  {steps.map((step, i) => (
                    <li key={step} className="flex gap-5 border-b border-border py-4">
                      <span className="w-6 shrink-0 font-display text-2xl font-semibold leading-7 tabular-nums text-primary">{i + 1}</span>
                      <span className="text-base leading-7 text-foreground/80 md:text-[17px]"><LegalText text={step} /></span>
                    </li>
                  ))}
                </ol>
                <div className="mt-7">{requestButton}</div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{texts.processingNote}</p>
              </>
            ),
          },
          { title: texts.deletedTitle, content: <DataList items={deletedItems} icon={<Trash2 className="mt-1 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />} /> },
          { title: texts.retainedTitle, content: <DataList items={retainedItems} icon={<Archive className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />} /> },
          ...sections,
        ]}
      />
    </>
  );
}
