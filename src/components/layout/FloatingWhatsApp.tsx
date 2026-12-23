import { CONTACTS } from "@/content/content";

export function FloatingWhatsApp() {
  return (
    <div className="sm:hidden fixed inset-x-0 bottom-0 z-40 bg-background px-2 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] shadow-float">
      <a
        href={CONTACTS.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-[52px] w-full items-center justify-between gap-md rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px"
      >
        Написать в WhatsApp
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent">
          <span
            aria-hidden="true"
            className="inline-block h-[18px] w-[18px] bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
          />
        </span>
      </a>
    </div>
  );
}
