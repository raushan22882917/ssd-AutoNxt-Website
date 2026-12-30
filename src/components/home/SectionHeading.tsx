import type { ReactNode } from "react";
import { MaskText } from "@/components/home/Cinematic";

/** Shared section header: label, title, and an optional description or action on the right. */
export default function SectionHeading({
  tag,
  title,
  desc,
  action,
}: {
  tag: string;
  title: string;
  desc?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 md:mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
      <div className="max-w-2xl">
        <p className="mb-3 text-sm font-semibold text-primary">{tag}</p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance">
          <MaskText key={title} text={title} />
        </h2>
      </div>
      {(desc || action) && (
        <div className="flex max-w-md shrink-0 flex-col items-start gap-4 lg:w-[380px]">
          {desc && <p className="text-base leading-relaxed text-muted-foreground">{desc}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
