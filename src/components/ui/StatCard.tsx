import { cn } from "@/lib/utils";

export interface StatCardProps {
  prefix?: string;
  value: string;
  unit?: string;
  title: string;
  description: string;
  featured?: boolean;
}

export function StatCard({
  prefix,
  value,
  unit,
  title,
  description,
  featured = false,
}: StatCardProps) {
  return (
    <div>
      <div
        className={cn(
          "mb-md border-b-2 pb-md font-display text-[clamp(38px,5.5vw,72px)] sm:text-[clamp(48px,5.5vw,72px)] font-bold uppercase leading-none tabular-nums whitespace-nowrap",
          featured
            ? "border-accent text-text-1"
            : "border-border text-transparent [-webkit-text-stroke:1.5px_var(--text4)]",
        )}
      >
        {prefix && (
          <small className="text-[0.42em] tracking-[0.02em]">{prefix}</small>
        )}
        {value}
        {unit && (
          <small className="text-[0.42em] tracking-[0.02em]">{unit}</small>
        )}
      </div>
      <h3 className="mb-xs font-body text-[17px] font-semibold leading-[1.3] text-text-1">
        {title}
      </h3>
      <p className="hidden sm:block text-[14px] leading-[1.5] text-text-2">
        {description}
      </p>
    </div>
  );
}
