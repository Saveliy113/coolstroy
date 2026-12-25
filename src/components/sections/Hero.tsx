import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { CONTACTS } from "@/content/content";
import { Container } from "@/components/layout/Container";

export function Hero() {
  return (
    <Container size="shell">
      <section
        id="top"
        className="relative mt-[80px] sm:mt-4 flex min-h-[600px] sm:min-h-[680px] flex-col overflow-hidden rounded-panel bg-inverse pt-6 sm:pt-20 text-inverse-text"
      >
        <Image
          src="/images/hero/mountain-fresco.webp"
          alt="Гостиная с фреской: горный пейзаж с золотыми вершинами"
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 1360px) 100vw, 1328px"
          className="object-cover object-[center_60%]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(0deg,rgba(31,28,23,0.94)_0%,rgba(31,28,23,0.7)_55%,rgba(31,28,23,0.3)_100%)] sm:bg-[linear-gradient(90deg,rgba(31,28,23,0.92)_0%,rgba(31,28,23,0.72)_42%,rgba(31,28,23,0.15)_100%)]"
        />

        <div className="relative z-10 flex flex-1 items-end px-md py-xl sm:p-3xl">
          <div className="max-w-[640px]">
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-surface-3 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Строительная компания
            </p>

            <h1 className="mb-lg font-display text-[clamp(48px,7vw,96px)] font-bold uppercase leading-[0.95]">
              Ремонт
              <br />
              <span className="relative inline-block after:absolute after:inset-x-0 after:bottom-[0.04em] after:h-[0.12em] after:bg-accent after:content-['']">
                под ключ
              </span>
              <br />
              в Алматы
            </h1>

            <p className="mb-xl max-w-[46ch] text-[18px] leading-[1.55] text-surface-2">
              Квартиры, частные дома, коттеджи и коммерческие помещения.
            </p>

            <div className="flex flex-wrap gap-md">
              <a
                href={CONTACTS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse-text"
              >
                Написать в WhatsApp
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[18px] w-[18px] bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
                  />
                </span>
              </a>

              <Link
                href="/#portfolio"
                className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-transparent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-inverse-text shadow-[inset_0_0_0_1.5px_var(--inverse-text)] transition-colors duration-150 ease-mech hover:bg-white/10 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Смотреть работы
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-inverse-text text-text-1 transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                  <ArrowDown size={18} strokeWidth={2} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}
