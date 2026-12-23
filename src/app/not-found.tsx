import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CONTACTS } from "@/content/content";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container size="shell" className="pt-24 sm:pt-28 pb-3xl sm:pb-4xl">
      <section className="rounded-panel border border-border bg-surface-1 px-md py-3xl sm:px-3xl sm:py-4xl">
        <Container className="px-0 sm:px-0">
          <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
            Ошибка 404
          </p>

          <div
            aria-hidden="true"
            className="mb-lg font-display text-[clamp(80px,15vw,160px)] font-extrabold leading-[0.85] text-transparent [-webkit-text-stroke:1.5px_var(--text1)] tabular-nums select-none"
          >
            404
          </div>

          <h1 className="mb-md font-display text-[clamp(32px,4vw,52px)] font-bold uppercase leading-[1.02]">
            Такой страницы нет
          </h1>

          <p className="mb-xl max-w-[48ch] text-[17px] leading-[1.55] text-text-2">
            Возможно, ссылка устарела или в адресе опечатка. Вернитесь на
            главную или напишите нам в WhatsApp.
          </p>

          <div className="flex flex-wrap gap-md">
            <Link
              href="/"
              className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-1"
            >
              На главную
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:-translate-x-[3px]">
                <ArrowLeft size={18} strokeWidth={2} />
              </span>
            </Link>

            <a
              href={CONTACTS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-between sm:justify-start gap-md whitespace-nowrap rounded-control bg-transparent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-text-1 shadow-[inset_0_0_0_1.5px_var(--text1)] transition-colors duration-150 ease-mech hover:bg-background active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-1"
            >
              Написать в WhatsApp
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-text-1 text-background transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[18px] w-[18px] bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
                />
              </span>
            </a>
          </div>
        </Container>
      </section>
    </Container>
  );
}
