import Image from "next/image";
import { Camera, ClipboardCheck, Clock, Ruler } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ReasonRow } from "@/components/ui/ReasonRow";

export function WhySection() {
  return (
    <Container size="shell">
      <section
        id="why"
        className="mt-md rounded-panel bg-inverse py-3xl sm:py-4xl text-inverse-text"
      >
        <Container className="grid grid-cols-1 lg:grid-cols-2 items-start gap-2xl lg:gap-x-3xl lg:gap-y-0">
          <div className="lg:col-span-2 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-xl lg:mb-2xl">
            <div>
              <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-4 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
                Почему мы
              </p>
              <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
                То, что скрывается
                <br />
                за красивым интерьером
              </h2>
            </div>

            <p className="max-w-[40ch] text-[17px] leading-[1.55] text-text-4">
              Ровный пол, прямые стены и аккуратная разводка. Это не видно на
              фото готовой комнаты, но именно это держит ремонт годами.
            </p>
          </div>

          <div className="relative h-[380px] sm:h-[520px]">
            <figure className="absolute left-0 top-0 h-[78%] w-[62%] overflow-hidden rounded-component border-4 border-inverse bg-inverse-raised">
              <Image
                src="/images/why/heated-floor.webp"
                alt="Монтаж водяного тёплого пола"
                fill
                sizes="(max-width: 640px) 60vw, 340px"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(31,28,23,0.75)] to-transparent px-3 pt-10 pb-3 font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em]">
                Тёплый пол
              </figcaption>
            </figure>

            <figure className="absolute right-0 bottom-0 h-[60%] w-[52%] overflow-hidden rounded-component border-4 border-inverse bg-inverse-raised">
              <Image
                src="/images/why/conduits.webp"
                alt="Разводка электрики в гофре под потолком"
                fill
                sizes="(max-width: 640px) 50vw, 280px"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(31,28,23,0.75)] to-transparent px-3 pt-10 pb-3 font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em]">
                Разводка электрики
              </figcaption>
            </figure>
          </div>

          <ul>
            <ReasonRow
              index="01"
              title="Открытый процесс"
              description="Показываем скрытые этапы на фото и видео, чтобы вы видели, что внутри стен и под полом."
              icon={<Camera size={22} strokeWidth={2} />}
              featured
            />
            <ReasonRow
              index="02"
              title="Инженерка по уровню"
              description="Электрику и сантехнику прокладываем строго по разметке и схемам до закрытия стенами."
              icon={<Ruler size={22} strokeWidth={2} />}
            />
            <ReasonRow
              index="03"
              title="Соблюдение технологии"
              description="Выдерживаем время высыхания и все технические паузы, без спешки ради галочки."
              icon={<Clock size={22} strokeWidth={2} />}
            />
            <ReasonRow
              index="04"
              title="Сдача без доделок"
              description="Перед сдачей проверяем каждый узел, стык и розетку вместе с вами."
              icon={<ClipboardCheck size={22} strokeWidth={2} />}
            />
          </ul>
        </Container>
      </section>
    </Container>
  );
}
