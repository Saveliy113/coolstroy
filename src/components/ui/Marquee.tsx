import { Container } from "@/components/layout/Container";

export function Marquee() {
  return (
    <Container size="shell">
      <div
        aria-hidden="true"
        className="overflow-hidden pt-lg pb-3xl sm:pt-lg sm:pb-4xl"
      >
        <div className="mq-row flex w-max items-center gap-xl whitespace-nowrap font-display text-[clamp(48px,6vw,84px)] font-extrabold uppercase leading-[1.05]">
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Полы
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Стены
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-text-1">Под ключ</span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Фрески
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Электрика
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Полы
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Стены
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-text-1">Под ключ</span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Фрески
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Электрика
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
        </div>

        <div className="mq-row rev flex w-max items-center gap-xl whitespace-nowrap font-display text-[clamp(48px,6vw,84px)] font-extrabold uppercase leading-[1.05]">
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Сантехника
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-text-1">Декор</span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            ГКЛ
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Обои
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Сантехника
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-text-1">Декор</span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            ГКЛ
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
          <span className="text-transparent [-webkit-text-stroke:1.5px_var(--surface3)]">
            Обои
          </span>
          <em className="h-3.5 w-3.5 shrink-0 bg-accent" />
        </div>
      </div>
    </Container>
  );
}
