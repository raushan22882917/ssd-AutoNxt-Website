import { useLang } from "@/contexts/LanguageContext";
import LegalPage from "@/components/legal/LegalPage";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema
} from "@/lib/schema";

export default function Privacy() {
  const { t, lang } = useLang();
  const sections = t.privacyPage.sections;
  const texts = t.privacyPage.texts;

  const privacyMetaTitle = (t.privacyPage as any).metaTitle || "Privacy Policy — AUTONXT-Attendance | AutoNxt";
  const privacyMetaDesc = texts.metaDescription;

  const privacySchemas = [
    getOrgSchema(),
    getWebPageSchema("/privacy", privacyMetaTitle, privacyMetaDesc, "WebPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema("/privacy", [
      { name: t.nav.home || "Home", path: "/" },
      { name: texts.policyTitle || "Privacy Policy", path: "/privacy" }
    ])
  ];

  return (
    <>
      <SEO
        title={privacyMetaTitle}
        description={privacyMetaDesc}
        url="/privacy"
        schema={privacySchemas}
      />

      <LegalPage path="/privacy" title={texts.policyTitle} date={texts.effectiveDate} intro={texts.policyIntro} facts sections={sections} />
    </>
  );
}
