import { MapPin, Phone } from "lucide-react";
import { CONTACTS, MAIN_INFO } from "@/content/content";
import { buildWhatsappUrl } from "@/lib/forms";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/ui/ContactForm";
import { ContactRow } from "@/components/ui/ContactRow";

export function ContactSection() {
  const phoneHref = `tel:${CONTACTS.mobilePhone.replace(/\s+/g, "")}`;

  return (
    <Container size="shell">
      <section
        id="contact"
        className="mt-3xl sm:mt-4xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-panel bg-inverse text-inverse-text"
      >
        <ContactForm />

        <div className="relative flex flex-col p-xl px-md sm:p-3xl">
          <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-4 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
            Контакты
          </p>
          <h2 className="mb-xl font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
            Начнём
            <br />с осмотра
          </h2>

          <div>
            <ContactRow
              label="WhatsApp"
              value="Написать сейчас"
              href={buildWhatsappUrl()}
              external
              icon={
                <span
                  aria-hidden="true"
                  className="inline-block h-5 w-5 bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
                />
              }
            />
            <ContactRow
              label="Телефон, Эммануил"
              value={CONTACTS.mobilePhone}
              href={phoneHref}
              icon={<Phone size={20} strokeWidth={2} />}
            />
            <ContactRow
              label="География"
              value="Алматы"
              icon={<MapPin size={20} strokeWidth={2} />}
            />
            <ContactRow
              label="Instagram"
              value="@coolstroy_ala_kz"
              href={CONTACTS.instagramLink}
              external
              icon={
                <span
                  aria-hidden="true"
                  className="inline-block h-5 w-5 bg-current mask-[url('/icons/instagram.svg')] mask-contain mask-center mask-no-repeat"
                />
              }
            />
          </div>

          <div
            aria-hidden="true"
            className="mt-auto pt-xl font-display text-[64px] sm:text-[88px] font-extrabold uppercase leading-[0.9] text-transparent [-webkit-text-stroke:1px_var(--text2)] select-none"
          >
            {MAIN_INFO.companyName}
          </div>
        </div>
      </section>
    </Container>
  );
}
