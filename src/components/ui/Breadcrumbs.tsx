import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Хлебные крошки"
      className="mb-lg flex flex-wrap items-center gap-2 text-[13px] text-text-2"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-2">
            {idx > 0 && (
              <ChevronRight
                size={14}
                strokeWidth={2}
                className="text-text-4"
                aria-hidden="true"
              />
            )}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-text-2 no-underline transition-colors duration-150 ease-mech hover:text-text-1 hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4"
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={isLast ? "page" : undefined}
                className="text-text-1"
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
