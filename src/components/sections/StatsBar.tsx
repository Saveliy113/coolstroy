import { Container } from "@/components/layout/Container";
import { StatCard } from "@/components/ui/StatCard";

export function StatsBar() {
  return (
    <section aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">
        Ключевые показатели
      </h2>
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-md gap-y-lg sm:gap-xl pt-2xl pb-3xl sm:pt-3xl sm:pb-4xl">
          <StatCard
            prefix="с "
            value="2022"
            title="На рынке строительства"
            description="Постоянная команда мастеров и свой профессиональный инструмент"
            featured
          />
          <StatCard
            value="100+"
            title="Объектов сдано"
            description="Реальные фото и процессы в портфолио без стоковых картинок"
          />
          <StatCard
            value="10"
            title="Направлений работ"
            description="От электрики и сантехники до фресок, декора и кровли"
          />
          <StatCard
            prefix="от "
            value={"50\u202F000"}
            unit=" тг"
            title="Ремонт под ключ за м²"
            description="Оптимальные цены на полный цикл без скрытых доплат"
          />
        </div>
      </Container>
    </section>
  );
}
