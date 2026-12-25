import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { CONTACTS } from "@/content/content";
import { Container } from "@/components/layout/Container";
import { CheckItem } from "@/components/ui/CheckItem";
import { PhotoTile } from "@/components/ui/PhotoTile";

export function About() {
  const phoneHref = `tel:${CONTACTS.mobilePhone.replace(/\s+/g, "")}`;

  return (
    <Container>
      <section
        id="about"
        className="grid grid-cols-1 lg:grid-cols-[72px_1fr_1fr] items-center gap-2xl pb-3xl sm:pb-4xl"
      >
        <div
          aria-hidden="true"
          className="hidden lg:block justify-self-center font-display text-[112px] font-extrabold uppercase leading-none tracking-[0.02em] text-transparent [-webkit-text-stroke:1.5px_var(--surface3)] [writing-mode:vertical-rl] rotate-180 select-none"
        >
          О нас
        </div>

        <div>
          <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
            Кто мы
          </p>

          <h2 className="mb-lg font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
            Превращаем бетон
            <br />и кирпич в уют
          </h2>

          <p className="mb-lg max-w-[54ch] text-[17px] leading-[1.55] text-text-2">
            Строительная компания из Алматы. Делаем ремонт под ключ и отдельные
            работы: полы, стены, декор, электрику и сантехнику.
          </p>

          <ul className="mb-xl flex flex-col gap-2.5">
            <CheckItem>Качество первым пунктом, сроки не в ущерб ему</CheckItem>
            <CheckItem>Свой профессиональный инструмент</CheckItem>
            <CheckItem>Частные дома, коттеджи и коммерция</CheckItem>
          </ul>

          <div className="mb-xl flex flex-col sm:flex-row items-start sm:items-center gap-lg rounded-component border-[1.5px] border-text-1 p-lg">
            <p className="flex-1 font-display text-[20px] font-semibold uppercase leading-[1.2]">
              «Мы не обещаем, мы делаем!»
            </p>
            <div className="flex shrink-0 items-center gap-2.5">
              <Image
                src="/images/emmanuil.webp"
                alt="Эммануил"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover object-top"
              />
              <div>
                <b className="block font-body text-[14px] font-semibold leading-[1.2]">
                  Эммануил
                </b>
                <span className="text-[13px] text-text-2">Руководитель</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-lg">
            <Link
              href="/#why"
              className="group inline-flex h-[52px] items-center gap-md whitespace-nowrap rounded-control bg-transparent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-text-1 shadow-[inset_0_0_0_1.5px_var(--text1)] transition-colors duration-150 ease-mech hover:bg-surface-1 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-1"
            >
              Подробнее
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-text-1 text-background transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </Link>

            <a
              href={phoneHref}
              className="flex items-center gap-3 text-text-1 no-underline group"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-control border-[1.5px] border-text-1 transition-colors duration-150 ease-mech group-hover:bg-surface-1">
                <Phone size={20} strokeWidth={2} />
              </span>
              <span>
                <small className="block text-[12px] text-text-2">
                  Звоните или пишите
                </small>
                <b className="font-display text-[18px] font-semibold leading-[1.2] tabular-nums">
                  {CONTACTS.mobilePhone}
                </b>
              </span>
            </a>
          </div>
        </div>

        <div className="relative isolate w-full max-w-[480px] justify-self-center lg:justify-self-end pt-[36px] sm:pl-[36px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-0 sm:-right-8 -bottom-8 left-0 -z-10 [background-image:linear-gradient(var(--border-visible)_1px,transparent_1px),linear-gradient(90deg,var(--border-visible)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(closest-side,#000_72%,transparent)]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 sm:left-[36px] right-0 top-[6px] flex h-[14px] font-display text-[11px] font-medium leading-none tracking-[0.06em] text-text-2"
          >
            <span className="relative grid flex-[1.3] place-items-center border-l border-text-3 before:absolute before:inset-x-0 before:top-1/2 before:-z-10 before:h-px before:bg-text-3">
              <b className="bg-background px-1.5 font-medium">4 200</b>
            </span>
            <span className="relative grid flex-1 place-items-center border-l border-r border-text-3 before:absolute before:inset-x-0 before:top-1/2 before:-z-10 before:h-px before:bg-text-3">
              <b className="bg-background px-1.5 font-medium">3 200</b>
            </span>
          </div>

          <div
            aria-hidden="true"
            className="hidden sm:flex pointer-events-none absolute top-[36px] bottom-[26px] left-[6px] w-[14px] flex-col font-display text-[11px] font-medium leading-none tracking-[0.06em] text-text-2"
          >
            <span className="relative grid flex-[1.8] place-items-center border-t border-text-3 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-px before:bg-text-3">
              <b className="bg-background py-1.5 font-medium [writing-mode:vertical-rl] rotate-180">
                5 400
              </b>
            </span>
            <span className="relative grid flex-1 place-items-center border-t border-b border-text-3 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-px before:bg-text-3">
              <b className="bg-background py-1.5 font-medium [writing-mode:vertical-rl] rotate-180">
                3 000
              </b>
            </span>
          </div>

          <div className="relative grid aspect-[440/520] grid-cols-[1.3fr_1fr] grid-rows-[1fr_0.8fr_1fr] gap-[6px] rounded-component bg-text-1 p-[10px]">
            <PhotoTile
              code="01"
              label="Гостиная"
              src="/images/about/living-room.webp"
              alt="Гостиная после ремонта"
              className="col-start-1 row-start-1 row-end-3"
            />
            <PhotoTile
              code="02"
              label="Ванная"
              src="/images/about/gold-bathtub.webp"
              alt="Ванная с золотой ванной"
              className="col-start-2 row-start-1"
            />
            <PhotoTile
              code="03"
              label="Детская"
              src="/images/about/kids-room-moldings.webp"
              alt="Детская с молдингами"
              className="col-start-2 row-start-2 row-end-4"
            />
            <PhotoTile
              code="04"
              label="Кухня"
              src="/images/about/kitchen.webp"
              alt="Кухня после ремонта"
              className="col-start-1 row-start-3"
            />

            <span
              aria-hidden="true"
              className="animate-laser-sweep pointer-events-none absolute -left-[14px] -right-[14px] top-[8%] bottom-[10%] z-10"
            >
              <span className="relative block h-0.5 w-full bg-accent shadow-[0_0_6px_1px_var(--accent),0_0_22px_3px_rgba(254,177,1,0.45)]">
                <span className="absolute -left-[5px] -top-1 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_3px_var(--text1)]" />
                <span className="absolute right-0 -top-[26px] whitespace-nowrap rounded-control bg-text-1 px-[7px] py-1 font-display text-[11px] font-semibold leading-none tracking-[0.06em] text-accent">
                  ±2 мм
                </span>
              </span>
            </span>
          </div>

          <div className="mt-2.5 flex justify-between gap-md font-display text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-text-3">
            <span>План · М 1:50</span>
            <span>Только наши объекты</span>
          </div>
        </div>
      </section>
    </Container>
  );
}
