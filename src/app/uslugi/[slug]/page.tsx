import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CONTACTS } from "@/content/content";
import {
  SERVICES,
  getRelatedServices,
  getServiceBySlug,
} from "@/content/services";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PriceRow } from "@/components/ui/PriceRow";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.heroImage],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service.relatedSlugs);
  const phoneHref = `tel:${CONTACTS.mobilePhone.replace(/\s+/g, "")}`;

  return (
    <div className="pt-24 sm:pt-28">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Главная", href: "/" },
            { label: "Услуги", href: "/#services" },
            { label: service.shortTitle },
          ]}
        />

        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-center gap-2xl pb-3xl">
          <div>
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Услуга · Алматы
            </p>

            <h1 className="mb-lg font-display text-[clamp(40px,5.4vw,72px)] font-bold uppercase leading-[0.95]">
              {service.h1}
            </h1>

            <p className="max-w-[54ch] text-[18px] leading-[1.55] text-text-2">
              {service.lead}
            </p>

            <div className="my-xl flex flex-wrap items-baseline gap-2.5 border-t-[1.5px] border-b border-t-text-1 border-b-border-visible py-md">
              {service.priceAmount ? (
                <>
                  <span className="text-[15px] text-text-2">от</span>
                  <b className="font-display text-[clamp(44px,5vw,60px)] font-extrabold leading-none tabular-nums">
                    {service.priceAmount}
                  </b>
                  <span className="font-display text-[18px] font-semibold uppercase leading-none">
                    {service.priceUnit}
                  </span>
                </>
              ) : (
                <b className="font-display text-[clamp(36px,4.5vw,52px)] font-extrabold uppercase leading-none">
                  После осмотра
                </b>
              )}
              <span className="sm:ml-auto max-w-[24ch] text-[13px] text-text-2 sm:text-right">
                {service.priceNote}
              </span>
            </div>

            <div className="flex flex-wrap gap-md">
              <Link
                href="/#contact"
                className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-1"
              >
                Выезд и осмотр
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                  <ArrowUpRight size={18} strokeWidth={2} />
                </span>
              </Link>

              <a
                href={CONTACTS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-transparent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-text-1 shadow-[inset_0_0_0_1.5px_var(--text1)] transition-colors duration-150 ease-mech hover:bg-surface-1 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-1"
              >
                Написать в WhatsApp
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-text-1 text-background transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                  <MessageCircle size={18} strokeWidth={2} />
                </span>
              </a>
            </div>
          </div>

          <div className="relative isolate w-full max-w-[520px] justify-self-center lg:justify-self-end pt-[28px] sm:pt-[36px] sm:pl-[36px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 sm:left-[36px] right-0 top-[6px] flex h-[14px] font-display text-[11px] font-medium leading-none tracking-[0.06em] text-text-2"
            >
              <span className="relative grid flex-1 place-items-center border-l border-r border-text-3 before:absolute before:inset-x-0 before:top-1/2 before:-z-10 before:h-px before:bg-text-3">
                <b className="bg-background px-1.5 font-medium">
                  {service.dims[0]}
                </b>
              </span>
            </div>

            <div
              aria-hidden="true"
              className="hidden sm:flex pointer-events-none absolute top-[36px] bottom-0 left-[6px] w-[14px] flex-col font-display text-[11px] font-medium leading-none tracking-[0.06em] text-text-2"
            >
              <span className="relative grid flex-1 place-items-center border-t border-b border-text-3 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-px before:bg-text-3">
                <b className="bg-background py-1.5 font-medium [writing-mode:vertical-rl] rotate-180">
                  {service.dims[1]}
                </b>
              </span>
            </div>

            <div className="relative aspect-[4/4.6] rounded-component bg-surface-2 shadow-[0_0_0_8px_var(--text1)]">
              <Image
                src={service.heroImage}
                alt={service.heroAlt}
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1023px) 100vw, 480px"
                className="rounded-component object-cover"
              />

              {service.laserLabel && (
                <span
                  aria-hidden="true"
                  className="animate-laser-sweep pointer-events-none absolute -left-[14px] -right-[14px] top-[8%] z-10 h-0.5 bg-accent shadow-[0_0_6px_1px_var(--accent),0_0_22px_3px_rgba(254,177,1,0.45)]"
                >
                  <span className="absolute -left-[5px] -top-1 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_3px_var(--text1)]" />
                  <span className="absolute right-0 -top-[26px] whitespace-nowrap rounded-control bg-text-1 px-[7px] py-1 font-display text-[11px] font-semibold leading-none tracking-[0.06em] text-accent">
                    {service.laserLabel}
                  </span>
                </span>
              )}
            </div>

            <div className="absolute bottom-7 left-2 z-20 rounded-component bg-text-1 px-[18px] py-[14px] text-inverse-text shadow-float">
              <b className="block font-display text-[34px] font-extrabold uppercase leading-none text-accent">
                {service.specTitle}
              </b>
              <span className="text-[13px] text-text-4">
                {service.specSubtitle}
              </span>
            </div>
          </div>
        </section>

        {/* Facts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 overflow-hidden rounded-component border-[1.5px] border-text-1">
          {service.facts.map((fact) => (
            <div
              key={fact.value}
              className="flex flex-col gap-1.5 border-t border-border-visible p-lg first:border-t-0 sm:border-t-0 sm:border-l sm:first:border-l-0"
            >
              <b className="font-display text-[28px] font-bold uppercase leading-none">
                {fact.value}
              </b>
              <span className="text-[14px] text-text-2">{fact.label}</span>
            </div>
          ))}
        </div>
      </Container>

      {/* Prose */}
      <section className="py-2xl sm:py-3xl">
        <Container className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-2xl">
          <div>
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Подробно
            </p>
            <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
              {service.proseHeading}
            </h2>
          </div>

          <div className="space-y-md text-[17px] leading-[1.55] text-text-2">
            {service.proseParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* Steps */}
      <section className="py-2xl sm:py-3xl">
        <Container>
          <div className="mb-2xl">
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Как работаем
            </p>
            <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
              Этапы работ
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-y-xl lg:gap-y-0 lg:border-t-2 lg:border-text-1">
            {service.steps.map((step, idx) => (
              <div
                key={step.title}
                className="relative border-t-2 border-text-1 lg:border-t-0 pt-lg pr-lg"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 -top-[7px] h-3 w-3 bg-accent shadow-[0_0_0_3px_var(--background)]"
                />
                <div className="font-display text-[48px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--text3)] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-md mb-sm font-display text-[18px] font-semibold uppercase leading-[1.15]">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.5] text-text-2">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section className="py-2xl sm:py-3xl">
        <Container>
          <div className="mb-2xl flex flex-col sm:flex-row justify-between items-start sm:items-end gap-lg">
            <div>
              <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
                Наши объекты
              </p>
              <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
                Фото с объектов
              </h2>
            </div>

            <a
              href={CONTACTS.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
            >
              Больше в Instagram
              <ArrowUpRight size={16} strokeWidth={2} />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] auto-rows-[180px] sm:auto-rows-[240px] gap-md">
            {service.gallery.map((photo, idx) => (
              <figure
                key={`${photo.src}-${photo.caption}`}
                className={`group relative overflow-hidden rounded-component bg-surface-2 ${
                  idx === 0
                    ? "col-span-2 lg:col-span-1 lg:row-span-2"
                    : idx === 3
                      ? "col-span-2"
                      : ""
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={
                    idx === 0
                      ? "(max-width: 1023px) 100vw, 540px"
                      : "(max-width: 639px) 50vw, 320px"
                  }
                  className="object-cover transition-transform duration-600 ease-mech group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
                <figcaption className="absolute bottom-2 left-2 rounded-control bg-background px-2 py-1.5 font-display text-[12px] font-semibold uppercase leading-none tracking-[0.06em] text-text-1">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Prices */}
      <section className="py-2xl sm:py-3xl">
        <Container className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] items-start gap-2xl">
          <div>
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Прайс
            </p>
            <h2 className="mb-md font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
              Цены на работы
            </h2>
            <p className="max-w-[54ch] text-[17px] leading-[1.55] text-text-2">
              Цены за работу, без материалов. Точную сумму считаем после
              осмотра и фиксируем в смете.
            </p>
          </div>

          <div>
            <div className="border-t-[1.5px] border-t-text-1 border-b border-b-border">
              {service.prices.map((item) => (
                <PriceRow
                  key={item.name}
                  label={item.name}
                  prefix={item.prefix}
                  amount={item.amount}
                  unit={item.unit}
                />
              ))}
            </div>
            <p className="mt-md text-[13px] text-text-3">
              Прайс по данным компании. Итог зависит от состояния объекта и
              объёма.
            </p>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-2xl sm:py-3xl">
        <Container>
          <div className="mb-2xl">
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Вопросы
            </p>
            <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
              Частые вопросы
            </h2>
          </div>

          <FaqAccordion items={service.faq} />
        </Container>
      </section>

      {/* Related + CTA Band */}
      <section className="pt-2xl pb-3xl sm:pt-3xl sm:pb-4xl">
        <Container>
          <div className="mb-2xl flex flex-col sm:flex-row justify-between items-start sm:items-end gap-lg">
            <div>
              <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
                Ещё услуги
              </p>
              <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
                Часто заказывают вместе
              </h2>
            </div>

            <Link
              href="/#services"
              className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
            >
              Все услуги
              <ArrowRight size={16} strokeWidth={2} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/uslugi/${item.slug}`}
                className="group flex flex-col gap-md rounded-component border border-border-visible p-lg text-text-1 no-underline transition-[background-color,color] duration-200 ease-mech hover:bg-inverse hover:text-inverse-text"
              >
                <h3 className="font-display text-[20px] font-semibold uppercase leading-[1.15]">
                  {item.shortTitle}
                </h3>
                <p className="text-[14px] leading-[1.5] opacity-75">
                  {item.cardDescription}
                </p>
                <div className="mt-auto flex items-baseline justify-between border-t border-border pt-md text-[14px] text-text-2 group-hover:border-inverse-line group-hover:text-text-4">
                  <span>
                    {item.priceAmount ? (
                      <>
                        от{" "}
                        <b className="font-display text-[20px] font-semibold text-text-1 group-hover:text-inverse-text tabular-nums">
                          {item.priceAmount}
                        </b>{" "}
                        {item.priceUnit}
                      </>
                    ) : (
                      <b className="font-display text-[18px] font-semibold text-text-1 group-hover:text-inverse-text">
                        после осмотра
                      </b>
                    )}
                  </span>
                  <ArrowUpRight size={18} strokeWidth={2} />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-xl grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] items-center gap-2xl rounded-panel bg-inverse px-lg py-2xl sm:p-3xl text-inverse-text">
            <div>
              <h2 className="mb-md font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
                Выезд и осмотр
              </h2>
              <p className="text-text-4">
                Приедем на объект, всё осмотрим и составим смету по пунктам.
                Работаем по договору, от ИП.
              </p>
            </div>

            <div className="flex flex-wrap lg:justify-end gap-md">
              <a
                href={phoneHref}
                className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px"
              >
                {CONTACTS.mobilePhone}
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                  <Phone size={18} strokeWidth={2} />
                </span>
              </a>

              <a
                href={CONTACTS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-transparent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-inverse-text shadow-[inset_0_0_0_1.5px_var(--inverse-text)] transition-colors duration-150 ease-mech hover:bg-white/10 active:translate-y-px"
              >
                WhatsApp
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-inverse-text text-text-1 transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                  <MessageCircle size={18} strokeWidth={2} />
                </span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
