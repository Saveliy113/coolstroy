import Link from "next/link";
import { ArrowRight, Calculator, Layers, PaintRoller } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PriceCard } from "@/components/ui/PriceCard";
import { PriceRow } from "@/components/ui/PriceRow";

export function PricesSection() {
  return (
    <Container size="shell">
      <section
        id="price"
        className="rounded-panel bg-surface-1 py-3xl sm:py-4xl"
      >
        <Container>
          <div className="mb-2xl grid grid-cols-1 lg:grid-cols-2 items-end gap-md lg:gap-3xl">
            <div>
              <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
                Прайс
              </p>
              <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
                Цены за работу,
                <br />
                без материалов
              </h2>
            </div>

            <div>
              <p className="mb-lg max-w-[54ch] text-[17px] leading-[1.55] text-text-2">
                Цены «от» по прайсу компании. Итоговую стоимость считаем после
                осмотра: она зависит от состояния объекта.
              </p>
              <div className="flex flex-wrap items-center gap-lg">
                <Link
                  href="/prais#calculator"
                  className="group inline-flex h-[52px] items-center gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-1"
                >
                  Рассчитать мой ремонт
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                    <Calculator size={18} strokeWidth={2} />
                  </span>
                </Link>

                <Link
                  href="/prais"
                  className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
                >
                  Весь прайс
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            <PriceCard
              title="Полы"
              icon={<Layers size={20} strokeWidth={2} />}
            >
              <PriceRow label="Наливной пол" amount={"1\u202F500"} />
              <PriceRow label="Стяжка до 6 см" amount={"3\u202F500"} />
              <PriceRow label="Кварцвинил на клей" amount={"5\u202F000"} />
              <PriceRow label="Ламинат" amount={"2\u202F000"} />
            </PriceCard>

            <PriceCard
              title="Стены"
              icon={<PaintRoller size={20} strokeWidth={2} />}
            >
              <PriceRow label="Штукатурка гипсовая" amount={"2\u202F000"} />
              <PriceRow label="Левкас чистовой" amount={"3\u202F000"} />
              <PriceRow label="Монтаж фрески" amount={"6\u202F000"} />
              <PriceRow label="Перегородка ГКЛ" amount={"3\u202F000"} />
            </PriceCard>

            <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-lg rounded-component border border-accent bg-accent-subtle p-lg">
              <div>
                <b className="mb-1.5 block font-display text-[28px] font-bold uppercase leading-none">
                  Под ключ, после осмотра
                </b>
                <span className="text-[14px] text-text-2">
                  Приедем на объект, всё осмотрим и составим смету по пунктам.
                </span>
              </div>
              <Link
                href="/prais#how-we-calculate"
                className="inline-flex shrink-0 items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
              >
                Как мы считаем
                <ArrowRight size={16} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </Container>
  );
}
