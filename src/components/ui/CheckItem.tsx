import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckItemProps {
  children: ReactNode;
  className?: string;
}

export function CheckItem({ children, className }: CheckItemProps) {
  return (
    <li
      className={cn("flex items-start gap-3 font-medium text-text-1", className)}
    >
      <span className="mt-px grid h-[22px] w-[22px] shrink-0 place-items-center rounded-control bg-accent text-on-accent">
        <Check size={14} strokeWidth={2.5} />
      </span>
      <span>{children}</span>
    </li>
  );
}
