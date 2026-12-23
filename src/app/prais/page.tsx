import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { CONTACTS } from "@/content/content";
import { Container } from "@/components/layout/Container";
import { PriceCatalog } from "@/components/sections/PriceCatalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Прайс на ремонт и отделку в Алматы — все расценки | Coolstroy",
  description:
    "Открытый прайс-лист Coolstroy на ремонтные и отделочные работы в Алматы: полы, малярные работы, обои, фрески, декор, ГКЛ, столярка, электрика и ремонт под ключ.",
};

export default function PricePage() {
  return (
    <div className="pt-24 sm:pt-28 pb-3xl sm:pb-4xl">
      <Container>
        <Breadcrumbs
          items={[{ label: "Главная", href: "/" }, { label: "Прайс" }]}
        />

        <div className="mb-2xl flex flex-col lg:flex-row justify-between items-start lg:items-end gap-lg">
          <div>
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Открытый прайс · Алматы
            </p>
            <h1 className="font-display text-[clamp(40px,5.4vw,68px)] font-bold uppercase leading-[0.95]">
              Прайс на работы
            </h1>
          </div>

          <p className="max-w-[46ch] text-[17px] leading-[1.55] text-text-2">
            Цены указаны за работу, без материалов. Точную стоимость считаем
            после выезда и осмотра объекта и фиксируем в смете.
          </p>
        </div>

        <PriceCatalog />

        <div className="mt-2xl grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] items-center gap-2xl rounded-panel bg-inverse px-lg py-2xl sm:p-3xl text-inverse-text">
          <div>
            <h2 className="mb-md font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
              Нужна точная смета?
            </h2>
            <p className="text-text-4">
              Приедем на объект, оценим состояние стен и полов и составим
              детальный расчёт по каждому пункту.
            </p>
          </div>

          <div className="flex flex-wrap lg:justify-end gap-md">
            <Link
              href="/#contact"
              className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px"
            >
              Выезд и осмотр
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                <Phone size={18} strokeWidth={2} />
              </span>
            </Link>

            <a
              href={CONTACTS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-transparent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-inverse-text shadow-[inset_0_0_0_1.5px_var(--inverse-text)] transition-colors duration-150 ease-mech hover:bg-white/10 active:translate-y-px"
            >
              WhatsApp
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-inverse-text text-text-1 transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[18px] w-[18px] bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
                />
              </span>
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
