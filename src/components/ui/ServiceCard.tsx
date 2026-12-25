import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ServiceCardProps {
  number: string;
  title: ReactNode;
  description: string;
  icon: ReactNode;
  priceAmount?: string;
  priceUnit?: string;
  priceNote?: string;
  href?: string;
  ariaLabel?: string;
  active?: boolean;
}

export function ServiceCard({
  number,
  title,
  description,
  icon,
  priceAmount,
  priceUnit = "тг/м²",
  priceNote,
  href,
  ariaLabel,
  active = false,
}: ServiceCardProps) {
  return (
    <article
      className={cn(
        "svc flex flex-col gap-md rounded-component border border-border bg-background p-lg transition-[background-color,color,border-color] duration-200 ease-mech",
        active && "is-active",
      )}
    >
      {href && (
        <Link
          href={href}
          aria-label={ariaLabel ?? "Подробнее об услуге"}
          className="absolute inset-0 z-10 rounded-[inherit]"
        />
      )}

      <span className="svc-no absolute top-lg right-lg font-display text-[12px] font-medium leading-none tracking-[0.08em] text-text-3 tabular-nums">
        {number}
      </span>

      <div className="flex items-center gap-md">
        <span className="svc-ico grid h-[52px] w-[52px] shrink-0 place-items-center rounded-component bg-accent-subtle text-text-1 transition-colors duration-200 ease-mech">
          {icon}
        </span>
        <h3 className="font-display text-[20px] font-semibold uppercase leading-[1.15]">
          {title}
        </h3>
      </div>

      <p className="svc-desc flex-1 text-[15px] leading-[1.55] text-text-2">
        {description}
      </p>

      <div className="svc-foot flex items-baseline justify-between border-t border-border pt-md">
        <span className="svc-price text-[14px] text-text-2">
          {priceAmount ? (
            <>
              {"от"}
              <b className="mx-0.5 font-display text-[20px] font-semibold leading-none text-text-1 tabular-nums">
                {priceAmount}
              </b>
              {priceUnit}
            </>
          ) : (
            priceNote
          )}
        </span>
        <ArrowUpRight size={20} strokeWidth={2} />
      </div>
    </article>
  );
}
