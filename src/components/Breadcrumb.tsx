import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Visible breadcrumb nav component.
 * Renders a semantically correct <nav aria-label="Breadcrumb"><ol> trail.
 * The last item is always rendered as the current page (no link).
 * All prior items link to their respective pages.
 */
export default function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center ${className}`}>
      <ol
        className="flex items-center flex-wrap gap-y-1 text-sm"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isFirst = index === 0;

          return (
            <li
              key={index}
              className="flex items-center"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
            >
              {/* Separator — skip before first item */}
              {!isFirst && (
                <ChevronRight
                  className="w-3.5 h-3.5 mx-1.5 text-muted-foreground/50 shrink-0"
                  aria-hidden="true"
                />
              )}

              {isLast ? (
                /* Current page — non-linked, aria-current */
                <span
                  className="text-foreground font-medium truncate max-w-[200px]"
                  aria-current="page"
                  itemProp="name"
                >
                  {isFirst && <Home className="w-3.5 h-3.5 inline mr-1 -mt-0.5" aria-hidden="true" />}
                  {item.label}
                </span>
              ) : (
                /* Ancestor page — linked */
                <Link
                  href={item.href ?? "/"}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-150 flex items-center gap-1"
                  itemProp="item"
                >
                  {isFirst && <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  <span itemProp="name">{item.label}</span>
                </Link>
              )}

              <meta itemProp="position" content={String(index + 1)} />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
