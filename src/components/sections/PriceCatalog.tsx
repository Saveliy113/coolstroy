"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  Hammer,
  Layers,
  PaintRoller,
  PlugZap,
  Search,
  Sparkles,
  SquareDashed,
  X,
} from "lucide-react";
import { PriceCard } from "@/components/ui/PriceCard";
import { PriceRow } from "@/components/ui/PriceRow";
import { cn } from "@/lib/utils";
import type { ServicePriceItem } from "@/types";

interface PriceCategory {
  id: string;
  label: string;
  title: string;
  icon: ReactNode;
  note?: string;
  items: ServicePriceItem[];
}

const CATEGORIES: PriceCategory[] = [
  {
    id: "floors",
    label: "Полы",
    title: "Работы с полами",
    icon: <Layers size={20} strokeWidth={2} />,
    items: [
      { name: "Наливной пол", prefix: "от", amount: "1\u202F500", unit: "тг/м²" },
      { name: "Стяжка до 6 см", prefix: "от", amount: "3\u202F500", unit: "тг/м²" },
      { name: "Укладка линолеума", prefix: "от", amount: "1\u202F500", unit: "тг/м²" },
      {
        name: "Винил и кварцвинил без поклейки",
        prefix: "от",
        amount: "3\u202F000",
        unit: "тг/м²",
      },
      {
        name: "Винил и кварцвинил на клей",
        prefix: "от",
        amount: "5\u202F000",
        unit: "тг/м²",
      },
      {
        name: "Установка пластикового плинтуса",
        prefix: "от",
        amount: "700",
        unit: "тг/п.м.",
      },
      {
        name: "Установка плинтуса из полиуретана",
        prefix: "от",
        amount: "2\u202F000",
        unit: "тг/п.м.",
      },
    ],
  },
  {
    id: "painting",
    label: "Малярка",
    title: "Малярные работы",
    icon: <PaintRoller size={20} strokeWidth={2} />,
    items: [
      { name: "Штукатурка гипсовая", prefix: "от", amount: "2\u202F000", unit: "тг/м²" },
      {
        name: "Штукатурка по технологии Кремер",
        prefix: "от",
        amount: "4\u202F500",
        unit: "тг/м²",
      },
      { name: "Грунт поверхности", prefix: "от", amount: "200", unit: "тг/м²" },
      { name: "Левкас черновой стен", prefix: "от", amount: "2\u202F000", unit: "тг/м²" },
      {
        name: "Левкас полимерный чистовой под покраску",
        prefix: "от",
        amount: "3\u202F000",
        unit: "тг/м²",
      },
      {
        name: "Полный комплекс стен под лампу Lossew",
        unit: "договорная",
      },
    ],
  },
  {
    id: "wallpaper",
    label: "Обои и фрески",
    title: "Монтаж обоев",
    icon: <Sparkles size={20} strokeWidth={2} />,
    items: [
      { name: "Бесшовные обои", prefix: "от", amount: "1\u202F000", unit: "тг/м²" },
      {
        name: "Обои с прямой или переменной стыковкой",
        prefix: "от",
        amount: "1\u202F200",
        unit: "тг/м²",
      },
      { name: "Монтаж фотообоев", prefix: "от", amount: "1\u202F500", unit: "тг/м²" },
      { name: "Поклейка стеклохолста", prefix: "от", amount: "1\u202F000", unit: "тг/м²" },
      { name: "Монтаж фрески", prefix: "от", amount: "6\u202F000", unit: "тг/м²" },
    ],
  },
  {
    id: "decor",
    label: "Декор",
    title: "Декоративные покрытия",
    icon: <Sparkles size={20} strokeWidth={2} />,
    items: [
      { name: "Шёлк", prefix: "от", amount: "3\u202F500", unit: "тг/м²" },
      { name: "Песок", prefix: "от", amount: "3\u202F500", unit: "тг/м²" },
      { name: "Арт-бетон", prefix: "от", amount: "5\u202F000", unit: "тг/м²" },
      { name: "Травертин", prefix: "", amount: "5\u202F000", unit: "тг/м²" },
      { name: "Другие виды декоративных покрытий", unit: "договорная" },
    ],
  },
  {
    id: "gkl",
    label: "ГКЛ",
    title: "Монтаж ГКЛ",
    icon: <SquareDashed size={20} strokeWidth={2} />,
    note: "Углы парящего потолка, трековые скрытые системы и гипсовые споты считаются отдельно.",
    items: [
      { name: "Перегородка ГКЛ (1 слой)", prefix: "от", amount: "3\u202F000", unit: "тг/м²" },
      { name: "Перегородка ГКЛ (2 слоя)", prefix: "от", amount: "4\u202F000", unit: "тг/м²" },
      { name: "Стена из ГКЛ (1 слой)", prefix: "от", amount: "2\u202F700", unit: "тг/м²" },
      { name: "Стена из ГКЛ (2 слоя)", prefix: "от", amount: "3\u202F500", unit: "тг/м²" },
      { name: "Потолок ГКЛ", prefix: "от", amount: "3\u202F000", unit: "тг/м²" },
      {
        name: "Потолок ГКЛ под парящий профиль",
        prefix: "от",
        amount: "5\u202F000",
        unit: "тг/м²",
      },
    ],
  },
  {
    id: "carpentry",
    label: "Столярка",
    title: "Столярные услуги",
    icon: <Hammer size={20} strokeWidth={2} />,
    items: [
      { name: "Установка дверей", prefix: "от", amount: "18\u202F000", unit: "тг" },
      { name: "Монтаж плинтуса МДФ", prefix: "от", amount: "2\u202F000", unit: "тг/п.м." },
      { name: "Монтаж паркета", prefix: "от", amount: "5\u202F000", unit: "тг/м²" },
      { name: "Монтаж ламината", prefix: "от", amount: "2\u202F000", unit: "тг/м²" },
      {
        name: "Монтаж фанеры под паркет или ламинат",
        prefix: "от",
        amount: "1\u202F500",
        unit: "тг/м²",
      },
    ],
  },
  {
    id: "furniture",
    label: "Мебель",
    title: "Покраска и реставрация мебели",
    icon: <Armchair size={20} strokeWidth={2} />,
    items: [
      { name: "Покраска дверей", prefix: "от", amount: "35\u202F000", unit: "тг/изд." },
      { name: "Покраска гарнитура", prefix: "от", amount: "6\u202F000", unit: "тг/м²" },
      { name: "Перетяжка и реставрация мебели", unit: "договорная" },
    ],
  },
  {
    id: "engineering",
    label: "Инженерка и стены",
    title: "Электрика, сантехника и кладка",
    icon: <PlugZap size={20} strokeWidth={2} />,
    items: [
      { name: "Монтаж электрики", unit: "договорная" },
      { name: "Сантехника черновая и чистовая", unit: "договорная" },
      {
        name: "Кладка стен из пено-, финн-, газо-, сплиттер-блока",
        unit: "договорная",
      },
    ],
  },
];

export function PriceCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = CATEGORIES.filter(
    (cat) => selectedCategory === "all" || cat.id === selectedCategory,
  )
    .map((cat) => {
      if (!normalizedQuery) return cat;
      const items = cat.items.filter(
        (item) =>
          item.name.toLowerCase().includes(normalizedQuery) ||
          cat.title.toLowerCase().includes(normalizedQuery),
      );
      return { ...cat, items };
    })
    .filter((cat) => cat.items.length > 0);

  return (
    <div>
      {/* Search + Category filter */}
      <div className="mb-xl flex flex-col gap-md">
        <div className="relative max-w-[440px]">
          <Search
            size={18}
            strokeWidth={2}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-3"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Найти работу: ламинат, фреска, ГКЛ..."
            aria-label="Поиск по прайсу"
            className="h-12 w-full rounded-control border-[1.5px] border-border-visible bg-white pl-10 pr-10 font-body text-[16px] text-text-1 placeholder:text-text-3 outline-none transition-colors duration-150 ease-mech focus:border-text-1 focus:shadow-[0_0_0_3px_var(--accent-subtle)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Очистить поиск"
              className="absolute right-2 top-1/2 -translate-y-1/2 grid h-8 w-8 cursor-pointer place-items-center rounded-control text-text-3 hover:bg-surface-1 hover:text-text-1"
            >
              <X size={16} strokeWidth={2} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-sm" role="group" aria-label="Категории прайса">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "h-8 cursor-pointer rounded-pill border px-3 font-body text-[13px] font-medium transition-colors duration-150 ease-mech",
              selectedCategory === "all"
                ? "border-accent bg-accent text-on-accent"
                : "border-border-visible bg-surface-1 text-text-1 hover:bg-surface-2",
            )}
          >
            Все разделы
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "h-8 cursor-pointer rounded-pill border px-3 font-body text-[13px] font-medium transition-colors duration-150 ease-mech",
                selectedCategory === cat.id
                  ? "border-accent bg-accent text-on-accent"
                  : "border-border-visible bg-surface-1 text-text-1 hover:bg-surface-2",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Cards Grid */}
      {filteredCategories.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-md">
          {filteredCategories.map((cat) => (
            <div key={cat.id} className="flex flex-col">
              <PriceCard title={cat.title} icon={cat.icon}>
                {cat.items.map((item) => (
                  <PriceRow
                    key={item.name}
                    label={item.name}
                    prefix={item.prefix}
                    amount={item.amount}
                    unit={item.unit}
                  />
                ))}
              </PriceCard>
              {cat.note && (
                <p className="mt-2 px-1 text-[13px] text-text-3">{cat.note}</p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-component border border-border bg-surface-1 p-xl text-center">
          <p className="mb-sm font-display text-[20px] font-semibold uppercase">
            Ничего не найдено
          </p>
          <p className="mb-md text-[15px] text-text-2">
            По запросу «{query}» позиций в прайсе нет. Попробуйте другое слово
            или сбросьте фильтр.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
            className="h-10 cursor-pointer rounded-control border-[1.5px] border-text-1 px-md font-display text-[13px] font-semibold uppercase tracking-[0.04em] text-text-1 hover:bg-text-1 hover:text-inverse-text"
          >
            Показать весь прайс
          </button>
        </div>
      )}

      {/* Turnkey Highlight */}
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
    </div>
  );
}
