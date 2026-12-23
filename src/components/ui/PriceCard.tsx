import type { ReactNode } from "react";

export interface PriceCardProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

export function PriceCard({ title, icon, children }: PriceCardProps) {
  return (
    <div className="rounded-component border border-border bg-background p-lg">
      <h3 className="mb-sm flex items-center gap-2.5 font-display text-[18px] font-semibold uppercase leading-[1.2]">
        {icon}
        {title}
      </h3>
      <div>{children}</div>
    </div>
  );
}
