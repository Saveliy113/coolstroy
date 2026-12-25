"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  OBJECT_TYPES,
  buildWhatsappUrl,
  contactFormSchema,
  formatKzPhoneInput,
  type ContactFormValues,
} from "@/lib/forms";

export function ContactForm() {
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      objectType: OBJECT_TYPES[0],
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    const url = buildWhatsappUrl(
      `Здравствуйте! Хочу договориться о выезде и осмотре.\nИмя: ${values.name || "не указано"}\nТелефон: +7 ${values.phone}\nОбъект: ${values.objectType}`,
    );
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="bg-inverse-raised p-xl px-md sm:p-3xl"
    >
      <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-4 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
        Заявка
      </p>
      <h2 className="mb-sm font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
        Выезд и осмотр
      </h2>
      <p className="mb-xl text-text-4">
        Оставьте телефон, перезвоним и договоримся о времени.
      </p>

      <div className="mb-lg">
        <label
          htmlFor="contact-name"
          className="mb-1.5 block font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-4"
        >
          Имя
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          placeholder="Как к вам обращаться"
          className={cn(
            "h-12 w-full rounded-none border-b-[1.5px] bg-transparent font-body text-[16px] text-inverse-text placeholder:text-text-3 outline-none transition-colors duration-150 ease-mech focus:border-accent",
            errors.name ? "border-error" : "border-text-2",
          )}
          {...register("name", {
            onChange: () => setSubmittedUrl(null),
          })}
        />
        {errors.name && (
          <p
            id="contact-name-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-[12px] text-error"
          >
            <AlertCircle size={14} strokeWidth={2} className="shrink-0" />
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="mb-lg">
        <label
          htmlFor="contact-phone"
          className="mb-1.5 block font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-4"
        >
          Телефон
        </label>
        <Controller
          control={control}
          name="phone"
          render={({ field }) => (
            <div
              className={cn(
                "flex h-12 items-center gap-2 border-b-[1.5px] transition-colors duration-150 ease-mech focus-within:border-accent",
                errors.phone ? "border-error" : "border-text-2",
              )}
            >
              <span className="select-none font-body text-[16px] text-text-4">
                +7
              </span>
              <input
                {...field}
                id="contact-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? "contact-phone-error" : undefined
                }
                placeholder="(777) 123-45-67"
                onChange={(e) => {
                  field.onChange(formatKzPhoneInput(e.target.value));
                  setSubmittedUrl(null);
                }}
                className="h-full w-full bg-transparent font-body text-[16px] text-inverse-text placeholder:text-text-3 outline-none"
              />
            </div>
          )}
        />
        {errors.phone && (
          <p
            id="contact-phone-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-[12px] text-error"
          >
            <AlertCircle size={14} strokeWidth={2} className="shrink-0" />
            {errors.phone.message}
          </p>
        )}
      </div>

      <div className="mb-lg">
        <label
          htmlFor="contact-object-type"
          className="mb-1.5 block font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-4"
        >
          Что ремонтируем
        </label>
        <select
          id="contact-object-type"
          aria-invalid={Boolean(errors.objectType)}
          className={cn(
            "h-12 w-full appearance-none rounded-none border-b-[1.5px] bg-transparent font-body text-[16px] text-inverse-text outline-none transition-colors duration-150 ease-mech focus:border-accent",
            errors.objectType ? "border-error" : "border-text-2",
          )}
          {...register("objectType", {
            onChange: () => setSubmittedUrl(null),
          })}
        >
          {OBJECT_TYPES.map((type) => (
            <option
              key={type}
              value={type}
              className="bg-background text-text-1"
            >
              {type}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group mt-sm inline-flex h-[52px] cursor-pointer items-center gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse-text disabled:cursor-not-allowed disabled:opacity-60"
      >
        Отправить заявку
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
          <span
            aria-hidden="true"
            className="inline-block h-[18px] w-[18px] bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
          />
        </span>
      </button>

      {submittedUrl && (
        <div className="mt-lg flex items-start gap-3 rounded-component border border-success/40 bg-inverse p-md text-[14px] text-inverse-text">
          <CheckCircle2
            size={20}
            strokeWidth={2}
            className="mt-0.5 shrink-0 text-success"
          />
          <div>
            <p className="font-medium">
              Заявка сформирована, открываем WhatsApp.
            </p>
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block border-b border-accent text-[13px] text-accent no-underline"
            >
              Открыть чат в WhatsApp ещё раз
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
