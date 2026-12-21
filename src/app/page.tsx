import { Container } from "@/components/layout/Container";

export default function Home() {
  return (
    <div id="top" className="py-xl">
      <Container>
        <p className="flex items-center gap-sm font-display text-[13px] font-medium uppercase tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:bg-accent">
          Каркас сайта
        </p>
        <h1 className="mt-md font-display text-[clamp(40px,6vw,72px)] font-bold uppercase leading-none">
          Coolstroy — layout готов
        </h1>
        <p className="mt-md max-w-[54ch] text-[16px] leading-[1.55] text-text-2">
          Здесь проверяем шрифты (Roboto Condensed + Golos Text), плавающий
          хедер, контейнер и минимальный футер с пузырьковым уровнем.
        </p>
      </Container>
    </div>
  );
}
