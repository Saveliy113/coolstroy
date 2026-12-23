"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { CONTACTS } from "@/content/content";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [objectType, setObjectType] = useState("Квартира");
  const [submitted, setSubmitted] = useState(false);

  const whatsappText = encodeURIComponent(
    `Здравствуйте! Хочу договориться о выезде и осмотре.\nИмя: ${name || "не указано"}\nТелефон: ${phone}\nОбъект: ${objectType}`,
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSubmitted(true);
    window.open(
      `${CONTACTS.whatsappLink}?text=${whatsappText}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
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

      <label className="mb-lg block">
        <span className="mb-1.5 block font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-4">
          Имя
        </span>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSubmitted(false);
          }}
          placeholder="Как к вам обращаться"
          className="h-12 w-full rounded-none border-b-[1.5px] border-text-2 bg-transparent font-body text-[16px] text-inverse-text placeholder:text-text-3 outline-none transition-colors duration-150 ease-mech focus:border-accent"
        />
      </label>

      <label className="mb-lg block">
        <span className="mb-1.5 block font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-4">
          Телефон
        </span>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            setSubmitted(false);
          }}
          placeholder="+7 ___ ___ __ __"
          className="h-12 w-full rounded-none border-b-[1.5px] border-text-2 bg-transparent font-body text-[16px] text-inverse-text placeholder:text-text-3 outline-none transition-colors duration-150 ease-mech focus:border-accent"
        />
      </label>

      <label className="mb-lg block">
        <span className="mb-1.5 block font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-4">
          Что ремонтируем
        </span>
        <select
          value={objectType}
          onChange={(e) => {
            setObjectType(e.target.value);
            setSubmitted(false);
          }}
          className="h-12 w-full appearance-none rounded-none border-b-[1.5px] border-text-2 bg-transparent font-body text-[16px] text-inverse-text outline-none transition-colors duration-150 ease-mech focus:border-accent"
        >
          <option value="Квартира" className="bg-background text-text-1">
            Квартира
          </option>
          <option value="Частный дом" className="bg-background text-text-1">
            Частный дом
          </option>
          <option
            value="Коммерческое помещение"
            className="bg-background text-text-1"
          >
            Коммерческое помещение
          </option>
          <option
            value="Отдельные работы"
            className="bg-background text-text-1"
          >
            Отдельные работы
          </option>
        </select>
      </label>

      <button
        type="submit"
        className="group mt-sm inline-flex h-[52px] cursor-pointer items-center gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse-text"
      >
        Отправить заявку
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
          <span
            aria-hidden="true"
            className="inline-block h-[18px] w-[18px] bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
          />
        </span>
      </button>

      {submitted && (
        <div className="mt-lg flex items-start gap-3 rounded-component border border-success/40 bg-inverse p-md text-[14px] text-inverse-text">
          <CheckCircle2
            size={20}
            strokeWidth={2}
            className="mt-0.5 shrink-0 text-success"
          />
          <div>
            <p className="font-medium">Заявка сформирована, открываем WhatsApp.</p>
            <a
              href={`${CONTACTS.whatsappLink}?text=${whatsappText}`}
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
