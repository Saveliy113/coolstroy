import { Plus } from "lucide-react";
import type { ServiceFaqItem } from "@/types";

export function FaqAccordion({ items }: { items: ServiceFaqItem[] }) {
  return (
    <div>
      {items.map((item) => (
        <details
          key={item.question}
          className="group border-t border-border-visible last:border-b"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-lg py-5 font-display text-[19px] font-semibold uppercase leading-[1.2] [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface-1 transition-[transform,background-color] duration-200 ease-mech group-open:rotate-45 group-open:bg-accent group-open:text-on-accent">
              <Plus size={18} strokeWidth={2} />
            </span>
          </summary>
          <p className="max-w-[72ch] pb-[22px] text-[16px] leading-[1.55] text-text-2">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
