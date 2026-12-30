import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import FaqItem from "@/components/FaqItem";
import FilmVideo from "./FilmVideo";
import { MaskText } from "./Cinematic";

export default function FaqSection() {
  const { t } = useLang();
  const { faqTitle, faqDesc, faqAll, faqs } = t.home;
  const caption = t.dealerPage.network.filmNote;

  return (
    <section className="border-t border-border bg-white py-14 md:py-24" id="faq">
      <div className="container mx-auto grid grid-cols-1 gap-10 px-4 md:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance md:text-5xl">
            <MaskText key={faqTitle} text={faqTitle} />
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted-foreground md:text-lg">{faqDesc}</p>
          <Button asChild size="lg" variant="outline" className="mt-6 h-12 px-6 font-semibold">
            <Link href="/faq/">{faqAll} <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
          <figure className="mt-10 max-lg:hidden">
            <div className="relative aspect-video overflow-hidden rounded-3xl bg-muted">
              <FilmVideo name="real/handover" poster="real/handover" alt={caption} />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
          </figure>
        </div>
        <div className="border-b border-foreground/15 lg:self-start">
          {faqs.map((faq, i) => <FaqItem key={faq.q} q={faq.q} a={faq.a} open={i === 0} />)}
        </div>
      </div>
    </section>
  );
}
