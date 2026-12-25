"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Minus,
  Plus,
  Search,
  X,
} from "lucide-react";
import { CALCULATOR_WORKS as WORKS } from "@/content/calculator";
import { CONTACTS } from "@/content/content";
import {
  VISIT_DAYS,
  buildWhatsappUrl,
  calculatorLeadSchema,
  formatKzPhoneInput,
  type CalculatorLeadValues,
} from "@/lib/forms";
import {
  buildInitialChecked,
  buildInitialQuantities,
  cn,
  defaultQuantity,
  formatNumber,
} from "@/lib/utils";
import type { RepairStage, WorkDefinition } from "@/types";

export function CalculatorApp() {
  const [area, setArea] = useState(64);
  const [objectKind, setObjectKind] = useState("Квартира");
  const [stage, setStage] = useState<RepairStage>("turnkey");
  const [search, setSearch] = useState("");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    buildInitialQuantities(64),
  );
  const [customQtyIds, setCustomQtyIds] = useState<Record<string, boolean>>({});
  const [activeWorkId, setActiveWorkId] = useState<string>("self-leveling");

  // Lead form state
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CalculatorLeadValues>({
    resolver: zodResolver(calculatorLeadSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      visitDay: "Завтра",
    },
  });
  const [name, phone, visitDay] = watch(["name", "phone", "visitDay"]);

  const handleAreaChange = (nextArea: number) => {
    setArea(nextArea);
    setQuantities((prev) => {
      const next = { ...prev };
      for (const work of WORKS) {
        if (!customQtyIds[work.id]) {
          next[work.id] = defaultQuantity(work, nextArea);
        }
      }
      return next;
    });
  };

  const handleStageChange = (nextStage: RepairStage) => {
    setStage(nextStage);
    setChecked(buildInitialChecked(nextStage));
  };

  const toggleWork = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
    setActiveWorkId(id);
  };

  const updateQuantity = (work: WorkDefinition, delta: number) => {
    const current = quantities[work.id] ?? defaultQuantity(work, area);
    const nextValue = Math.max(1, current + delta);
    setQuantities((prev) => ({ ...prev, [work.id]: nextValue }));
    setCustomQtyIds((prev) => ({ ...prev, [work.id]: true }));
    setChecked((prev) => ({ ...prev, [work.id]: true }));
  };

  const normalizedSearch = search.trim().toLowerCase();
  const filteredWorks = normalizedSearch
    ? WORKS.filter((work) =>
        work.name.toLowerCase().includes(normalizedSearch),
      )
    : WORKS;

  const selectedWorks = WORKS.filter((work) => checked[work.id]);
  const totalAmount = selectedWorks.reduce((sum, work) => {
    if (work.pricePerUnit === null) return sum;
    return sum + work.pricePerUnit * (quantities[work.id] ?? 1);
  }, 0);
  const hasNegotiable = selectedWorks.some(
    (work) => work.pricePerUnit === null,
  );

  const areaPercent = ((area - 20) / (150 - 20)) * 100;

  const selectedSummaryLines = selectedWorks
    .map((work) => {
      if (work.pricePerUnit === null) {
        return `• ${work.name}: после осмотра`;
      }
      const qty = quantities[work.id] ?? 1;
      const sum = work.pricePerUnit * qty;
      return `• ${work.name} (${qty} ${work.unit}) — от ${formatNumber(sum)} тг`;
    })
    .join("\n");

  const rawWhatsappMessage = [
    "Здравствуйте! Рассчитал смету на сайте coolstroy.kz:",
    `Объект: ${objectKind}, ${area} м² (${stage === "rough" ? "Черновой" : stage === "finish" ? "Чистовой" : "Под ключ"})`,
    ...(name ? [`Имя: ${name}`] : []),
    ...(phone ? [`Телефон: +7 ${phone}`] : []),
    `Удобно на осмотр: ${visitDay}`,
    "",
    "Выбранные работы:",
    selectedSummaryLines || "Пока не выбраны",
    "",
    `Ориентир: от ${formatNumber(totalAmount)} тг`,
  ].join("\n");
  const whatsappUrl = buildWhatsappUrl(rawWhatsappMessage);

  const onLeadSubmit = (values: CalculatorLeadValues) => {
    setSubmitted(true);
    const url = buildWhatsappUrl(
      [
        "Здравствуйте! Рассчитал смету на сайте coolstroy.kz:",
        `Объект: ${objectKind}, ${area} м² (${stage === "rough" ? "Черновой" : stage === "finish" ? "Чистовой" : "Под ключ"})`,
        ...(values.name ? [`Имя: ${values.name}`] : []),
        `Телефон: +7 ${values.phone}`,
        `Удобно на осмотр: ${values.visitDay}`,
        "",
        "Выбранные работы:",
        selectedSummaryLines || "Пока не выбраны",
        "",
        `Ориентир: от ${formatNumber(totalAmount)} тг`,
      ].join("\n"),
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.95fr] items-start gap-xl">
      {/* Left: Configurator + Work list */}
      <div className="flex flex-col gap-md">
        {/* Object & Area Card */}
        <div className="rounded-component border border-border bg-surface-1 p-md sm:p-lg">
          <div className="flex flex-wrap items-baseline justify-between gap-md">
            <div>
              <p className="font-body text-[17px] font-semibold leading-[1.3]">
                Параметры объекта
              </p>
              <p className="text-[13px] text-text-2">
                Площадь автоматически пересчитает объёмы работ
              </p>
            </div>
            <div className="font-display text-[32px] font-semibold leading-none tabular-nums">
              {area}
              <small className="ml-1 font-body text-[14px] font-normal text-text-2">
                м²
              </small>
            </div>
          </div>

          <div className="relative mt-4 mb-1 flex h-5 items-center">
            <span className="absolute inset-x-0 h-1 rounded-[2px] bg-surface-3" />
            <span
              className="absolute left-0 h-1 rounded-[2px] bg-text-1"
              style={{ width: `${areaPercent}%` }}
            />
            <input
              type="range"
              min={20}
              max={150}
              step={1}
              value={area}
              onChange={(e) => handleAreaChange(Number(e.target.value))}
              aria-label="Площадь помещения в м²"
              className="cs-range relative z-10 w-full"
            />
          </div>

          <div className="flex justify-between text-[12px] text-text-3">
            <span>20 м²</span>
            <span>150 м²</span>
          </div>

          <div className="mt-md flex flex-wrap gap-sm border-t border-border pt-md">
            {["Квартира", "Частный дом", "Коммерция"].map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => setObjectKind(kind)}
                className={cn(
                  "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-pill border px-3 font-body text-[13px] font-medium transition-colors duration-150 ease-mech",
                  objectKind === kind
                    ? "border-text-1 bg-text-1 text-inverse-text"
                    : "border-border-visible bg-background text-text-1 hover:bg-surface-2",
                )}
              >
                {kind}
              </button>
            ))}
          </div>
        </div>

        {/* Stage segmented filter */}
        <div
          className="flex gap-1 rounded-control bg-surface-1 p-1"
          role="group"
          aria-label="Комплектация ремонта"
        >
          {(
            [
              { id: "rough", label: "Черновой" },
              { id: "finish", label: "Чистовой" },
              { id: "turnkey", label: "Под ключ" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleStageChange(item.id)}
              className={cn(
                "h-9 flex-1 cursor-pointer rounded-element border font-display text-[13px] font-semibold uppercase leading-none tracking-[0.04em] transition-colors duration-150 ease-mech",
                stage === item.id
                  ? "border-border-visible bg-background text-text-1"
                  : "border-transparent bg-transparent text-text-2 hover:text-text-1",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            strokeWidth={2}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-3"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Найти работу: обои, ГКЛ, плинтус"
            aria-label="Поиск работы в смете"
            className="h-11 w-full rounded-control border-[1.5px] border-border-visible bg-white pl-10 pr-10 font-body text-[15px] text-text-1 placeholder:text-text-3 outline-none transition-colors duration-150 ease-mech focus:border-text-1 focus:shadow-[0_0_0_3px_var(--accent-subtle)]"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Очистить поиск"
              className="absolute right-2 top-1/2 -translate-y-1/2 grid h-8 w-8 cursor-pointer place-items-center rounded-control text-text-3 hover:bg-surface-1 hover:text-text-1"
            >
              <X size={16} strokeWidth={2} />
            </button>
          )}
        </div>

        {/* Group header */}
        <div className="mt-1 flex items-center justify-between font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2">
          <span>Работы</span>
          <span className="font-body font-normal normal-case tracking-normal text-text-3">
            Выбрано {selectedWorks.length} из {WORKS.length}
          </span>
        </div>

        {/* Work list */}
        {filteredWorks.length > 0 ? (
          <ul className="border-t border-border">
            {filteredWorks.map((work) => {
              const isChecked = Boolean(checked[work.id]);
              const isActive = activeWorkId === work.id;
              const qty = quantities[work.id] ?? defaultQuantity(work, area);
              const rowSum =
                work.pricePerUnit !== null ? work.pricePerUnit * qty : null;

              return (
                <li key={work.id}>
                  <div
                    className={cn(
                      "flex items-center gap-3 border-b border-border py-2.5 transition-colors duration-150 ease-mech",
                      isActive &&
                        "-mx-md border-l-[3px] border-l-accent bg-surface-2 px-md pl-[13px]",
                    )}
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      aria-label={`Включить: ${work.name}`}
                      onClick={() => toggleWork(work.id)}
                      className={cn(
                        "grid h-5 w-5 shrink-0 cursor-pointer place-items-center rounded-element border-[1.5px] transition-colors duration-150 ease-mech",
                        isChecked
                          ? "border-text-1 bg-text-1 text-inverse-text"
                          : "border-border-visible bg-white hover:border-text-2",
                      )}
                    >
                      {isChecked && <Check size={13} strokeWidth={3} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveWorkId(work.id)}
                      className="min-w-0 flex-1 cursor-pointer text-left"
                    >
                      <div
                        className={cn(
                          "text-[15px] leading-[1.3]",
                          isChecked ? "text-text-1" : "text-text-4",
                        )}
                      >
                        {work.name}
                      </div>
                      <div
                        className={cn(
                          "mt-0.5 text-[12px]",
                          isChecked ? "text-text-2" : "text-text-4",
                        )}
                      >
                        {work.pricePerUnit !== null ? (
                          <>
                            {qty} {work.unit} × {formatNumber(work.pricePerUnit)}{" "}
                            тг
                          </>
                        ) : (
                          <span className="inline-flex h-[22px] items-center gap-1.5 rounded-pill bg-warning-bg px-2 text-[11px] font-medium text-warning-ink before:h-1.5 before:w-1.5 before:rounded-full before:bg-warning">
                            Цена после осмотра
                          </span>
                        )}
                      </div>
                    </button>

                    <span
                      className={cn(
                        "font-display text-[16px] font-semibold leading-none tabular-nums whitespace-nowrap",
                        isChecked ? "text-text-1" : "text-text-4",
                      )}
                    >
                      {rowSum !== null ? formatNumber(rowSum) : "договор."}
                    </span>
                  </div>

                  {isActive && work.pricePerUnit !== null && (
                    <div className="-mx-md flex items-center justify-between gap-2 border-b border-border border-l-[3px] border-l-accent bg-surface-2 px-md pb-3 pl-[13px]">
                      <span className="text-[12px] text-text-2">
                        {work.defaultNote}
                      </span>
                      <div className="flex h-9 items-center rounded-control border-[1.5px] border-border-visible bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(work, -work.step)}
                          aria-label={`Уменьшить: ${work.name}`}
                          className="grid h-full w-9 cursor-pointer place-items-center text-text-1 transition-colors duration-150 ease-mech hover:bg-surface-1"
                        >
                          <Minus size={15} strokeWidth={2} />
                        </button>
                        <span className="min-w-[64px] px-2 text-center font-display text-[15px] font-semibold leading-none tabular-nums">
                          {qty}
                          <small className="ml-0.5 font-body text-[11px] font-normal text-text-2">
                            {work.unit}
                          </small>
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(work, work.step)}
                          aria-label={`Увеличить: ${work.name}`}
                          className="grid h-full w-9 cursor-pointer place-items-center text-text-1 transition-colors duration-150 ease-mech hover:bg-surface-1"
                        >
                          <Plus size={15} strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="rounded-component border border-border bg-surface-1 p-lg text-center">
            <p className="mb-1 font-display text-[18px] font-semibold uppercase">
              Ничего не найдено
            </p>
            <p className="mb-md text-[14px] text-text-2">
              По запросу «{search}» работ не найдено.
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="h-9 cursor-pointer rounded-control border-[1.5px] border-text-1 px-md font-display text-[13px] font-semibold uppercase tracking-[0.04em] text-text-1 hover:bg-text-1 hover:text-inverse-text"
            >
              Сбросить поиск
            </button>
          </div>
        )}
      </div>

      {/* Right: Sticky Summary & Send Estimate */}
      <aside className="lg:sticky lg:top-24 rounded-panel border border-border-visible bg-surface-1 p-lg sm:p-xl">
        <p className="mb-xs font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2">
          Предварительный расчёт
        </p>

        <div className="mb-md flex items-baseline justify-between gap-md border-b border-border pb-md">
          <span className="text-[14px] text-text-2">
            {selectedWorks.length} работ · {area} м²
          </span>
          <div className="font-display text-[34px] font-bold leading-none tabular-nums">
            <small className="mr-1 font-body text-[14px] font-normal text-text-2">
              от
            </small>
            {formatNumber(totalAmount)}
            <small className="ml-1 font-body text-[14px] font-normal text-text-2">
              тг
            </small>
          </div>
        </div>

        {hasNegotiable && (
          <p className="mb-md rounded-element bg-warning-bg px-3 py-2 text-[12px] text-warning-ink">
            Позиции «после осмотра» (электрика и сантехника) считаются отдельно
            по схеме точек.
          </p>
        )}

        <div className="mb-md rounded-component border border-success/30 bg-success-bg/70 p-3">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-success-ink">
              Превью сообщения в WhatsApp
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-3.5 bg-success mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
            />
          </div>
          <p className="whitespace-pre-line font-body text-[12px] leading-[1.45] text-text-1">
            {rawWhatsappMessage}
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mb-lg flex h-[52px] w-full items-center justify-between gap-md rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px"
        >
          Отправить смету в WhatsApp
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
            <span
              aria-hidden="true"
              className="inline-block h-[18px] w-[18px] bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
            />
          </span>
        </a>

        <form
          noValidate
          onSubmit={handleSubmit(onLeadSubmit)}
          className="border-t border-border pt-lg"
        >
          <h2 className="mb-1 font-display text-[22px] font-semibold uppercase leading-[1.1]">
            Записаться на осмотр
          </h2>
          <p className="mb-md text-[13px] text-text-2">
            Или оставьте телефон — перезвоним и уточним расчёт по вашему
            объекту.
          </p>

          <div className="mb-md">
            <label
              htmlFor="calc-name"
              className="mb-1.5 block text-[13px] font-medium text-text-1"
            >
              Как к вам обращаться
            </label>
            <input
              id="calc-name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "calc-name-error" : undefined}
              placeholder="Имя"
              className={cn(
                "h-12 w-full rounded-control border-[1.5px] bg-white px-md font-body text-[16px] text-text-1 placeholder:text-text-3 outline-none transition-colors duration-150 ease-mech focus:border-text-1 focus:shadow-[0_0_0_3px_var(--accent-subtle)]",
                errors.name ? "border-error" : "border-border-visible",
              )}
              {...register("name", {
                onChange: () => setSubmitted(false),
              })}
            />
            {errors.name && (
              <p
                id="calc-name-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-[12px] text-error-ink"
              >
                <AlertCircle size={14} strokeWidth={2} className="text-error" />
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="mb-md">
            <label
              htmlFor="calc-phone"
              className="mb-1.5 block text-[13px] font-medium text-text-1"
            >
              Телефон
            </label>
            <Controller
              control={control}
              name="phone"
              render={({ field }) => (
                <div
                  className={cn(
                    "flex h-12 items-center gap-1.5 rounded-control border-[1.5px] bg-white px-3 transition-colors duration-150 ease-mech focus-within:border-text-1 focus-within:shadow-[0_0_0_3px_var(--accent-subtle)]",
                    errors.phone ? "border-error" : "border-border-visible",
                  )}
                >
                  <span className="text-[15px] text-text-2 select-none">+7</span>
                  <input
                    {...field}
                    id="calc-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "calc-phone-error" : undefined
                    }
                    placeholder="(777) 123-45-67"
                    onChange={(e) => {
                      field.onChange(formatKzPhoneInput(e.target.value));
                      setSubmitted(false);
                    }}
                    className="h-full w-full bg-transparent font-body text-[16px] text-text-1 placeholder:text-text-3 outline-none"
                  />
                </div>
              )}
            />
            {errors.phone && (
              <p
                id="calc-phone-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-[12px] text-error-ink"
              >
                <AlertCircle size={14} strokeWidth={2} className="text-error" />
                {errors.phone.message}
              </p>
            )}
          </div>

          <div className="mb-lg">
            <span className="mb-1.5 block text-[13px] font-medium text-text-1">
              Когда удобно на осмотр
            </span>
            <Controller
              control={control}
              name="visitDay"
              render={({ field }) => (
                <div className="flex flex-wrap gap-2">
                  {VISIT_DAYS.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => {
                        field.onChange(day);
                        setSubmitted(false);
                      }}
                      className={cn(
                        "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-pill border px-3 font-body text-[13px] font-medium transition-colors duration-150 ease-mech",
                        field.value === day
                          ? "border-accent bg-accent text-on-accent"
                          : "border-border-visible bg-background text-text-1 hover:bg-surface-2",
                      )}
                    >
                      {field.value === day && (
                        <Check size={14} strokeWidth={2.5} />
                      )}
                      {day}
                    </button>
                  ))}
                </div>
              )}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group flex h-12 w-full cursor-pointer items-center justify-between rounded-control border-[1.5px] border-text-1 bg-transparent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-text-1 transition-colors duration-150 ease-mech hover:bg-text-1 hover:text-inverse-text active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
          >
            Отправить заявку в WhatsApp
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-control bg-text-1 text-background transition-transform duration-200 ease-mech group-hover:translate-x-[3px] group-hover:bg-accent group-hover:text-on-accent">
              <span
                aria-hidden="true"
                className="inline-block h-4 w-4 bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
              />
            </span>
          </button>

          {submitted && (
            <div className="mt-md flex items-start gap-2.5 rounded-component border border-success/40 bg-success-bg p-3 text-[13px] text-success-ink">
              <CheckCircle2
                size={18}
                strokeWidth={2}
                className="mt-0.5 shrink-0 text-success"
              />
              <div>
                <p className="font-medium">
                  Заявка сохранена, скоро свяжемся для осмотра.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block border-b border-current font-medium no-underline"
                >
                  Продублировать смету в WhatsApp
                </a>
              </div>
            </div>
          )}
        </form>
      </aside>
    </div>
  );
}
