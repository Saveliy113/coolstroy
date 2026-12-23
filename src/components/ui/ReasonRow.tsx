import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ReasonRowProps {
  index: string;
  title: string;
  description: string;
  icon: ReactNode;
  featured?: boolean;
}

export function ReasonRow({
  index,
  title,
  description,
  icon,
  featured = false,
}: ReasonRowProps) {
  return (
    <li className="grid grid-cols-[44px_1fr] sm:grid-cols-[48px_1fr_auto] items-start gap-md border-t border-inverse-line py-lg last:border-b last:border-inverse-line">
      <span
        className={cn(
          "grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-component",
          featured
            ? "bg-accent text-on-accent"
            : "bg-inverse-raised text-inverse-text",
        )}
      >
        {icon}
      </span>
      <div>
        <h3 className="mb-1 font-display text-[19px] font-semibold uppercase leading-[1.2]">
          {title}
        </h3>
        <p className="text-[14px] leading-[1.5] text-text-4">{description}</p>
      </div>
      <span className="hidden sm:block font-display text-[48px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_var(--text2)] tabular-nums">
        {index}
      </span>
    </li>
  );
}
