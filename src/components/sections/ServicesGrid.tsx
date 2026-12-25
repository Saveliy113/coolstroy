import Link from "next/link";
import {
  ArrowRight,
  House,
  Layers,
  Paintbrush,
  PaintRoller,
  PlugZap,
  SquareDashed,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ServicesSketch } from "@/components/ui/ServicesSketch";

export function ServicesGrid() {
  return (
    <Container size="shell">
      <section
        id="services"
        className="relative isolate overflow-hidden rounded-panel bg-surface-1 py-3xl sm:py-4xl"
      >
        <ServicesSketch />

        <Container className="relative">
          <div className="mb-2xl text-center">
            <p className="mb-md flex items-center justify-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Услуги
            </p>
            <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
              Все виды отделочных
              <br />и строительных работ
            </h2>
          </div>

          <div className="svc-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
            <ServiceCard
              number="01"
              title={
                <>
                  Ремонт
                  <br />
                  под ключ
                </>
              }
              icon={<House size={24} strokeWidth={2} />}
              description="С нуля до заселения: черновые работы, инженерка, чистовая отделка."
              priceAmount={"50\u202F000"}
              href="/uslugi/remont-pod-klyuch"
              ariaLabel="Подробнее об услуге: Ремонт под ключ"
            />
            <ServiceCard
              number="02"
              title="Полы"
              icon={<Layers size={24} strokeWidth={2} />}
              description="Стяжка, наливной пол, ламинат, паркет, кварцвинил ёлочкой на клей."
              priceAmount={"1\u202F500"}
              href="/uslugi/nalivnoy-pol"
              ariaLabel="Подробнее об услуге: Полы"
              active
            />
            <ServiceCard
              number="03"
              title={
                <>
                  Стены
                  <br />и обои
                </>
              }
              icon={<PaintRoller size={24} strokeWidth={2} />}
              description="Гипсовая штукатурка, левкас под покраску, обои, фотообои, стеклохолст."
              priceAmount={"1\u202F000"}
              href="/uslugi/poklejka-oboev"
              ariaLabel="Подробнее об услуге: Стены и обои"
            />
            <ServiceCard
              number="04"
              title={
                <>
                  Фрески
                  <br />и декор
                </>
              }
              icon={<Paintbrush size={24} strokeWidth={2} />}
              description="Фрески, шёлк, песок, арт-бетон, травертин и другие покрытия."
              priceAmount={"3\u202F500"}
              href="/uslugi/freski-i-dekor"
              ariaLabel="Подробнее об услуге: Фрески и декор"
            />
            <ServiceCard
              number="05"
              title={
                <>
                  ГКЛ
                  <br />и потолки
                </>
              }
              icon={<SquareDashed size={24} strokeWidth={2} />}
              description="Перегородки, стены, потолки, в том числе под парящий профиль."
              priceAmount={"2\u202F700"}
              href="/uslugi/gkl-i-potolki"
              ariaLabel="Подробнее об услуге: ГКЛ и потолки"
            />
            <ServiceCard
              number="06"
              title={
                <>
                  Электрика
                  <br />и сантехника
                </>
              }
              icon={<PlugZap size={24} strokeWidth={2} />}
              description="Черновая и чистовая. Трассы по уровню, пока их не закрыли стены."
              priceNote="по договорённости"
              href="/uslugi/elektrika-i-santehnika"
              ariaLabel="Подробнее об услуге: Электрика и сантехника"
            />
          </div>

          <div className="mt-2xl flex justify-center">
            <Link
              href="/prais"
              className="group inline-flex h-[52px] items-center gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-1"
            >
              Весь прайс
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent transition-transform duration-200 ease-mech group-hover:translate-x-[3px]">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </Link>
          </div>
        </Container>
      </section>
    </Container>
  );
}
