import type { FaqItem, Guide } from "@/data/knowledgeBase";
import hi from "./hi";
import mr from "./mr";
import te from "./te";

export interface GuideText {
  title: string;
  metaTitle: string;
  description: string;
  body: string;
  faqs: FaqItem[];
}

const TEXT: Record<string, Record<string, GuideText>> = { hi, mr, te };

/** The guide in the chosen language, or in English when there is no translation. */
export const localizeGuide = (guide: Guide, lang: string): Guide => ({ ...guide, ...TEXT[lang]?.[guide.slug] });

export const GUIDE_PAGE: Record<string, { by: string; updated: string; read: string; faq: string; more: string; allFaq: string }> = {
  en: { by: "By AutoNxt Automation", updated: "Updated", read: "min read", faq: "Frequently asked questions", more: "More guides", allFaq: "Electric tractor FAQ (30 answers)" },
  hi: { by: "लेखक: AutoNxt Automation", updated: "अपडेट", read: "मिनट में पढ़ें", faq: "अक्सर पूछे जाने वाले सवाल", more: "और गाइड", allFaq: "इलेक्ट्रिक ट्रैक्टर के सवाल-जवाब (30 जवाब)" },
  mr: { by: "लेखक: AutoNxt Automation", updated: "अपडेट", read: "मिनिटांत वाचा", faq: "वारंवार विचारले जाणारे प्रश्न", more: "आणखी मार्गदर्शक", allFaq: "इलेक्ट्रिक ट्रॅक्टरचे प्रश्न-उत्तरे (30 उत्तरे)" },
  te: { by: "రచన: AutoNxt Automation", updated: "అప్‌డేట్", read: "నిమిషాల్లో చదవండి", faq: "తరచుగా అడిగే ప్రశ్నలు", more: "మరిన్ని గైడ్లు", allFaq: "ఎలక్ట్రిక్ ట్రాక్టర్ ప్రశ్నలు-సమాధానాలు (30 సమాధానాలు)" },
};
