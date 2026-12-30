import { Fragment } from "react";
import { Plus } from "lucide-react";

const CONTACT = /(sales@autonxt\.in|\+91 9067404606)/;

/** One question. The sales address and phone number in an answer become links. */
export default function FaqItem({ q, a, open }: { q: string; a: string; open?: boolean }) {
  return (
    // Native <details> keeps every answer in the prerendered HTML for crawlers
    <details open={open} className="group border-t border-foreground/15">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
        <h3 className="text-base font-semibold leading-snug md:text-lg">{q}</h3>
        <Plus className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
      </summary>
      <p className="max-w-[68ch] pb-6 pr-10 text-base leading-relaxed text-muted-foreground">
        {a.split(CONTACT).map((part, i) =>
          i % 2 ? (
            <a key={i} href={part.includes("@") ? `mailto:${part}` : `tel:${part.replace(/\s/g, "")}`} className="whitespace-nowrap font-semibold text-foreground underline underline-offset-4 hover:text-primary">{part}</a>
          ) : <Fragment key={i}>{part}</Fragment>,
        )}
      </p>
    </details>
  );
}
