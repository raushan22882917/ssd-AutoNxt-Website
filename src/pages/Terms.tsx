import { useLang } from "@/contexts/LanguageContext";
import LegalPage from "@/components/legal/LegalPage";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebPageSchema,
  getBreadcrumbSchema
} from "@/lib/schema";

export default function Terms() {
  const { t, lang } = useLang();
  const sections = t.termsPage.sections;
  const texts = t.termsPage.texts;

  const termsMetaTitle = (t.termsPage as any).metaTitle || "Terms and Conditions | AutoNxt";
  const termsMetaDesc = (t.termsPage as any).metaDescription || "AutoNxt Automation Terms and Conditions of use.";

  const termsSchemas = [
    getOrgSchema(),
    getWebPageSchema("/terms", termsMetaTitle, termsMetaDesc, "WebPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema("/terms", [
      { name: t.nav.home || "Home", path: "/" },
      { name: texts.termsTitle || "Terms & Conditions", path: "/terms" }
    ])
  ];

  return (
    <>
      <SEO 
        title={termsMetaTitle} 
        description={termsMetaDesc} 
        url="/terms"
        schema={termsSchemas}
      />

      <LegalPage path="/terms" title={texts.termsTitle} date={texts.effectiveDate} intro={texts.termsIntro} sections={sections} />
    </>
  );
}
