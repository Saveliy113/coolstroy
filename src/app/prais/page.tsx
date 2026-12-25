import type { Metadata } from "next";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  Calculator,
  Hammer,
  Layers,
  PaintRoller,
  Phone,
  PlugZap,
  Sparkles,
  SquareDashed,
} from "lucide-react";
import { CONTACTS } from "@/content/content";
import { buildWhatsappUrl } from "@/lib/forms";
import { Container } from "@/components/layout/Container";
import { CalculatorApp } from "@/components/sections/CalculatorApp";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PriceCard } from "@/components/ui/PriceCard";
import { PriceRow } from "@/components/ui/PriceRow";

export const metadata: Metadata = {
  title: "Прайс на ремонт и калькулятор сметы в Алматы | Coolstroy",
  description:
    "Открытый прайс-лист и онлайн-калькулятор ремонта в Алматы: полы, малярные работы, обои, фрески, декор, ГКЛ, столярка, электрика и расчёт сметы под ключ.",
  alternates: {
    canonical: "/prais",
  },
  openGraph: {
    title: "Прайс на ремонт и калькулятор сметы в Алматы | Coolstroy",
    description:
      "Открытый прайс-лист и онлайн-калькулятор ремонта в Алматы.",
    url: "/prais",
  },
};

export default function PricePage() {
  return (
    <div className="pt-24 sm:pt-28 pb-3xl sm:pb-4xl">
      <Container>
        <Breadcrumbs
          items={[{ label: "Главная", href: "/" }, { label: "Прайс" }]}
        />

        <div className="mb-2xl grid grid-cols-1 lg:grid-cols-2 items-end gap-lg lg:gap-3xl">
          <div>
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Открытый прайс
            </p>
            <h1 className="font-display text-[clamp(40px,5.4vw,68px)] font-bold uppercase leading-[0.95]">
              Прайс на работы
            </h1>
          </div>

          <div>
            <p className="mb-lg max-w-[46ch] text-[17px] leading-[1.55] text-text-2">
              Цены указаны за работу, без материалов. Точную стоимость считаем
              после выезда и осмотра объекта и фиксируем в смете.
            </p>
            <a
              href="#calculator"
              className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-1"
            >
              Рассчитать мой ремонт
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                <Calculator size={18} strokeWidth={2} />
              </span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-md">
          <PriceCard
            title="Работы с полами"
            icon={<Layers size={20} strokeWidth={2} />}
          >
            <PriceRow label="Наливной пол" amount={"1\u202F500"} />
            <PriceRow label="Стяжка до 6 см" amount={"3\u202F500"} />
            <PriceRow label="Укладка линолеума" amount={"1\u202F500"} />
            <PriceRow
              label="Винил и кварцвинил без поклейки"
              amount={"3\u202F000"}
            />
            <PriceRow
              label="Винил и кварцвинил на клей"
              amount={"5\u202F000"}
            />
            <PriceRow
              label="Установка пластикового плинтуса"
              amount="700"
              unit="тг/п.м."
            />
            <PriceRow
              label="Установка плинтуса из полиуретана"
              amount={"2\u202F000"}
              unit="тг/п.м."
            />
          </PriceCard>

          <PriceCard
            title="Малярные работы"
            icon={<PaintRoller size={20} strokeWidth={2} />}
          >
            <PriceRow label="Штукатурка гипсовая" amount={"2\u202F000"} />
            <PriceRow
              label="Штукатурка по технологии Кремер"
              amount={"4\u202F500"}
            />
            <PriceRow label="Грунт поверхности" amount="200" />
            <PriceRow label="Левкас черновой стен" amount={"2\u202F000"} />
            <PriceRow
              label="Левкас полимерный чистовой под покраску"
              amount={"3\u202F000"}
            />
            <PriceRow
              label="Полный комплекс стен под лампу Lossew"
              unit="договорная"
            />
          </PriceCard>

          <PriceCard
            title="Монтаж обоев"
            icon={<Sparkles size={20} strokeWidth={2} />}
          >
            <PriceRow label="Бесшовные обои" amount={"1\u202F000"} />
            <PriceRow
              label="Обои с прямой или переменной стыковкой"
              amount={"1\u202F200"}
            />
            <PriceRow label="Монтаж фотообоев" amount={"1\u202F500"} />
            <PriceRow label="Поклейка стеклохолста" amount={"1\u202F000"} />
            <PriceRow label="Монтаж фрески" amount={"6\u202F000"} />
          </PriceCard>

          <PriceCard
            title="Декоративные покрытия"
            icon={<Sparkles size={20} strokeWidth={2} />}
          >
            <PriceRow label="Шёлк" amount={"3\u202F500"} />
            <PriceRow label="Песок" amount={"3\u202F500"} />
            <PriceRow label="Арт-бетон" amount={"5\u202F000"} />
            <PriceRow label="Травертин" prefix="" amount={"5\u202F000"} />
            <PriceRow
              label="Другие виды декоративных покрытий"
              unit="договорная"
            />
          </PriceCard>

          <div className="flex flex-col">
            <PriceCard
              title="Монтаж ГКЛ"
              icon={<SquareDashed size={20} strokeWidth={2} />}
            >
              <PriceRow label="Перегородка ГКЛ (1 слой)" amount={"3\u202F000"} />
              <PriceRow label="Перегородка ГКЛ (2 слоя)" amount={"4\u202F000"} />
              <PriceRow label="Стена из ГКЛ (1 слой)" amount={"2\u202F700"} />
              <PriceRow label="Стена из ГКЛ (2 слоя)" amount={"3\u202F500"} />
              <PriceRow label="Потолок ГКЛ" amount={"3\u202F000"} />
              <PriceRow
                label="Потолок ГКЛ под парящий профиль"
                amount={"5\u202F000"}
              />
            </PriceCard>
            <p className="mt-2 px-1 text-[13px] text-text-3">
              Углы парящего потолка, трековые скрытые системы и гипсовые споты
              считаются отдельно.
            </p>
          </div>

          <PriceCard
            title="Столярные услуги"
            icon={<Hammer size={20} strokeWidth={2} />}
          >
            <PriceRow
              label="Установка дверей"
              amount={"18\u202F000"}
              unit="тг"
            />
            <PriceRow
              label="Монтаж плинтуса МДФ"
              amount={"2\u202F000"}
              unit="тг/п.м."
            />
            <PriceRow label="Монтаж паркета" amount={"5\u202F000"} />
            <PriceRow label="Монтаж ламината" amount={"2\u202F000"} />
            <PriceRow
              label="Монтаж фанеры под паркет или ламинат"
              amount={"1\u202F500"}
            />
          </PriceCard>

          <PriceCard
            title="Покраска и реставрация мебели"
            icon={<Armchair size={20} strokeWidth={2} />}
          >
            <PriceRow
              label="Покраска дверей"
              amount={"35\u202F000"}
              unit="тг/изд."
            />
            <PriceRow label="Покраска гарнитура" amount={"6\u202F000"} />
            <PriceRow label="Перетяжка и реставрация мебели" unit="договорная" />
          </PriceCard>

          <PriceCard
            title="Электрика, сантехника и кладка"
            icon={<PlugZap size={20} strokeWidth={2} />}
          >
            <PriceRow label="Монтаж электрики" unit="договорная" />
            <PriceRow label="Сантехника черновая и чистовая" unit="договорная" />
            <PriceRow
              label="Кладка стен из пено-, финн-, газо-, сплиттер-блока"
              unit="договорная"
            />
          </PriceCard>
        </div>

        <div className="mt-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-lg rounded-component border border-accent bg-accent-subtle p-lg">
          <div>
            <b className="mb-1.5 block font-display text-[28px] font-bold uppercase leading-none">
              Ремонт под ключ — от 50&#8239;000 тг/м²
            </b>
            <span className="text-[14px] text-text-2">
              Приедем на объект, всё осмотрим и составим подробную смету по
              каждому виду работ.
            </span>
          </div>
          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
          >
            Заказать осмотр
            <ArrowRight size={16} strokeWidth={2} />
          </Link>
        </div>

        {/* Calculator */}
        <section
          id="calculator"
          className="mt-3xl sm:mt-4xl border-t border-border pt-3xl"
        >
          <div className="mb-2xl flex flex-col lg:flex-row justify-between items-start lg:items-end gap-lg">
            <div>
              <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
                Онлайн-смета
              </p>
              <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
                Калькулятор ремонта
              </h2>
            </div>

            <p className="max-w-[46ch] text-[17px] leading-[1.55] text-text-2">
              Отметьте нужные работы, выберите площадь и получите ориентир
              стоимости «от» по нашему прайсу.
            </p>
          </div>

          <CalculatorApp />
        </section>

        {/* How we calculate */}
        <section
          id="how-we-calculate"
          className="mt-3xl sm:mt-4xl border-t border-border pt-3xl"
        >
          <div className="mb-2xl">
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Как мы считаем
            </p>
            <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
              Из чего складывается
              <br />
              итоговая смета
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-xl lg:gap-y-0 lg:border-t-2 lg:border-text-1">
            <div className="relative border-t-2 border-text-1 lg:border-t-0 pt-lg pr-lg">
              <span
                aria-hidden="true"
                className="absolute left-0 -top-[7px] h-3 w-3 bg-accent shadow-[0_0_0_3px_var(--background)]"
              />
              <div className="font-display text-[48px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--text3)] tabular-nums">
                01
              </div>
              <h3 className="mt-md mb-sm font-display text-[18px] font-semibold uppercase leading-[1.15]">
                Расчёт по прайсу
              </h3>
              <p className="text-[14px] leading-[1.5] text-text-2">
                Калькулятор считает стоимость работы по базовым расценкам
                компании — для понимания примерного бюджета до старта.
              </p>
            </div>

            <div className="relative border-t-2 border-text-1 lg:border-t-0 pt-lg pr-lg">
              <span
                aria-hidden="true"
                className="absolute left-0 -top-[7px] h-3 w-3 bg-accent shadow-[0_0_0_3px_var(--background)]"
              />
              <div className="font-display text-[48px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--text3)] tabular-nums">
                02
              </div>
              <h3 className="mt-md mb-sm font-display text-[18px] font-semibold uppercase leading-[1.15]">
                Выезд и осмотр
              </h3>
              <p className="text-[14px] leading-[1.5] text-text-2">
                Приезжаем на объект, проверяем перепады стен и полов, состояние
                стяжки и инженерки. От этого зависит объём черновых работ.
              </p>
            </div>

            <div className="relative border-t-2 border-text-1 lg:border-t-0 pt-lg pr-lg">
              <span
                aria-hidden="true"
                className="absolute left-0 -top-[7px] h-3 w-3 bg-accent shadow-[0_0_0_3px_var(--background)]"
              />
              <div className="font-display text-[48px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--text3)] tabular-nums">
                03
              </div>
              <h3 className="mt-md mb-sm font-display text-[18px] font-semibold uppercase leading-[1.15]">
                Материалы отдельно
              </h3>
              <p className="text-[14px] leading-[1.5] text-text-2">
                В смете разделяем стоимость работы и материалов. Помогаем с
                подбором и расчётом расхода или работаем с вашими материалами.
              </p>
            </div>

            <div className="relative border-t-2 border-text-1 lg:border-t-0 pt-lg pr-lg">
              <span
                aria-hidden="true"
                className="absolute left-0 -top-[7px] h-3 w-3 bg-accent shadow-[0_0_0_3px_var(--background)]"
              />
              <div className="font-display text-[48px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--text3)] tabular-nums">
                04
              </div>
              <h3 className="mt-md mb-sm font-display text-[18px] font-semibold uppercase leading-[1.15]">
                Фиксация в договоре
              </h3>
              <p className="text-[14px] leading-[1.5] text-text-2">
                После осмотра вы получаете смету по каждому пункту. Согласованный
                объём, цену и сроки закрепляем в договоре.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-3xl grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] items-center gap-2xl rounded-panel bg-inverse px-lg py-2xl sm:p-3xl text-inverse-text">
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
              href={buildWhatsappUrl("Здравствуйте! Посмотрел прайс на coolstroy.kz, хочу уточнить стоимость ремонта.")}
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
