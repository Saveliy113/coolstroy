import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface BlogSheetRowProps {
  number: string;
  title: string;
  category: string;
  href: string;
}

export function BlogSheetRow({
  number,
  title,
  category,
  href,
}: BlogSheetRowProps) {
  return (
    <Link
      href={href}
      className="group grid flex-1 min-h-[96px] grid-cols-[44px_1fr_44px] sm:grid-cols-[56px_1fr_128px_52px] border-t border-border first-of-type:border-t-0 text-text-1 no-underline transition-colors duration-150 ease-mech hover:bg-accent-subtle"
    >
      <span className="flex items-center justify-center font-display text-[14px] font-semibold leading-none text-text-3 tabular-nums transition-colors duration-150 ease-mech group-hover:bg-accent group-hover:text-on-accent">
        {number}
      </span>
      <h3 className="flex items-center border-l border-border px-md py-md font-display text-[17px] font-semibold uppercase leading-[1.2]">
        {title}
      </h3>
      <span className="hidden sm:flex items-center border-l border-border px-md text-[13px] text-text-2">
        {category}
      </span>
      <span className="flex items-center justify-center border-l border-border">
        <ArrowUpRight
          size={18}
          strokeWidth={2}
          className="transition-transform duration-200 ease-mech group-hover:rotate-45"
        />
      </span>
    </Link>
  );
}
