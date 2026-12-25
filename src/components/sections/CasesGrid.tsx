import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { CONTACTS } from "@/content/content";
import { Container } from "@/components/layout/Container";
import { CurvedGallery } from "@/components/ui/CurvedGallery";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function CasesGrid() {
  return (
    <Container size="shell">
      <section id="portfolio" className="py-3xl sm:py-4xl">
        <Container>
          <div className="mb-2xl flex flex-col sm:flex-row justify-between items-start sm:items-end gap-lg">
            <div>
              <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
                Готовые работы
              </p>
              <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
                Здесь только наши объекты
              </h2>
            </div>

            <a
              href={CONTACTS.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
            >
              Все работы в Instagram
              <ArrowUpRight size={16} strokeWidth={2} />
            </a>
          </div>
        </Container>

        <CurvedGallery>
          <ProjectCard
            src="/images/cases/kitchen.webp"
            alt="Кухня с графитовыми фасадами и деревом"
            tag="Кухня"
            title="Графит и дерево"
            description="Отделка, освещение, полы ёлочкой"
          />
          <ProjectCard
            src="/images/cases/kids-room-moldings.webp"
            alt="Детская с молдингами"
            tag="Детская"
            title="Молдинги и покраска"
            description="Стеновые панели, покраска, паркет"
          />
          <ProjectCard
            src="/images/cases/plaid-study.webp"
            alt="Кабинет с обоями в клетку"
            tag="Кабинет"
            title="Обои в клетку"
            description="Поклейка со стыковкой рисунка"
          />
          <ProjectCard
            src="/images/cases/mountain-fresco.webp"
            alt="Гостиная с фреской"
            tag="Гостиная"
            title="Фреска «Горы»"
            description="Подготовка стены, монтаж фрески"
          />
          <ProjectCard
            src="/images/cases/gold-bathtub.webp"
            alt="Ванная с золотой ванной"
            tag="Ванная"
            title="Золото и камень"
            description="Отделка ванной комнаты"
          />
          <ProjectCard
            src="/images/cases/herringbone-floor.webp"
            alt="Пол ёлочкой"
            tag="Полы"
            title="Ёлочка на клей"
            description="Наливной пол и кварцвинил"
          />
          <ProjectCard
            src="/images/cases/palm-wallpaper-panels.webp"
            alt="Обои с пальмами и панели"
            tag="Спальня"
            title="Тропики"
            description="Фотообои и стеновые панели"
          />
          <ProjectCard
            src="/images/cases/living-room.webp"
            alt="Гостиная после ремонта"
            tag="Гостиная"
            title="Светлая гостиная"
            description="Ремонт под ключ"
          />
          <ProjectCard
            src="/images/cases/wall-moldings.webp"
            alt="Стена с молдингами"
            tag="Стены"
            title="Молдинги"
            description="Разметка и монтаж молдингов"
          />
          <ProjectCard
            src="/images/cases/self-leveling-floor.webp"
            alt="Наливной пол"
            tag="Полы"
            title="Наливной пол"
            description="Перепад до 2 мм"
          />
        </CurvedGallery>

        <Container>
          <div className="mt-md flex items-center justify-center gap-2.5 font-display text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-text-3">
            <MoveHorizontal size={16} strokeWidth={2} />
            Тяните, чтобы листать
          </div>
        </Container>
      </section>
    </Container>
  );
}
