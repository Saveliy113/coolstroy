import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BlogCatalog } from "@/components/blog/BlogCatalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getBlogCategories, getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Блог о ремонте квартир и домов в Алматы | Coolstroy",
  description:
    "Технология работ по слоям, разбор смет, подготовка оснований, укладка кварцвинила и монтаж электрики на наших объектах в Алматы.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Блог о ремонте квартир и домов в Алматы | Coolstroy",
    description:
      "Технология работ по слоям, разбор смет и советы с наших объектов в Алматы.",
    url: "/blog",
  },
};

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([
    getBlogPosts(),
    getBlogCategories(),
  ]);

  return (
    <div className="pt-24 sm:pt-28 pb-3xl sm:pb-4xl">
      <Container>
        <Breadcrumbs
          items={[{ label: "Главная", href: "/" }, { label: "Блог" }]}
        />

        <div className="mb-2xl grid grid-cols-1 lg:grid-cols-2 items-end gap-lg lg:gap-3xl">
          <div>
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Блог
            </p>
            <h1 className="font-display text-[clamp(40px,5.4vw,68px)] font-bold uppercase leading-[0.95]">
              Журнал о ремонте
            </h1>
          </div>

          <div className="flex flex-col items-start gap-md lg:items-end">
            <p className="max-w-[46ch] text-[17px] leading-[1.55] text-text-2 lg:text-right">
              Показываем, что скрыто под чистовой отделкой: этапы, подготовка
              оснований и разбор сметы на примерах наших объектов в Алматы.
            </p>
            <Link
              href="/prais#calculator"
              className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
            >
              <Calculator size={16} strokeWidth={2} />
              Рассчитать стоимость ремонта
            </Link>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="rounded-component border border-border bg-surface-1 p-2xl text-center text-[15px] text-text-2">
              Загружаем статьи...
            </div>
          }
        >
          <BlogCatalog posts={posts} categories={categories} />
        </Suspense>
      </Container>
    </div>
  );
}
