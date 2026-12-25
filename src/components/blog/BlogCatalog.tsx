"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { BlogCategory, BlogPostSummary } from "@/content/blog-fallback";

const PAGE_SIZE = 6;

interface BlogCatalogProps {
  posts: BlogPostSummary[];
  categories: BlogCategory[];
}

function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function BlogCatalog({ posts, categories }: BlogCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") ?? "all";
  const rawPage = Number(searchParams.get("page") ?? "1");

  const filteredPosts =
    activeCategory === "all"
      ? posts
      : posts.filter((post) => post.category.slug === activeCategory);

  const featuredPost =
    activeCategory === "all"
      ? (filteredPosts.find((post) => post.featured) ?? filteredPosts[0] ?? null)
      : null;

  const listPosts = featuredPost
    ? filteredPosts.filter((post) => post.slug !== featuredPost.slug)
    : filteredPosts;

  const totalPages = Math.max(1, Math.ceil(listPosts.length / PAGE_SIZE));
  const currentPage =
    Number.isFinite(rawPage) && rawPage >= 1
      ? Math.min(Math.floor(rawPage), totalPages)
      : 1;

  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const visiblePosts = listPosts.slice(pageStart, pageStart + PAGE_SIZE);

  const updateParams = (category: string, page: number) => {
    const next = new URLSearchParams();
    if (category !== "all") next.set("category", category);
    if (page > 1) next.set("page", String(page));
    const qs = next.toString();
    router.replace(qs ? `/blog?${qs}` : "/blog", { scroll: false });
  };

  if (posts.length === 0) {
    return (
      <div className="rounded-component border border-border bg-surface-1 p-2xl text-center">
        <p className="font-display text-[22px] font-bold uppercase text-text-1">
          Статьи скоро появятся
        </p>
        <p className="mt-2 text-[15px] text-text-2">
          Готовим материалы с наших объектов в Алматы.
        </p>
      </div>
    );
  }

  return (
    <div>
      {featuredPost && currentPage === 1 && (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group relative mb-2xl grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] overflow-hidden rounded-component border-[1.5px] border-text-1 bg-inverse text-inverse-text no-underline"
        >
          <div className="relative min-h-[260px] sm:min-h-[340px] overflow-hidden">
            <Image
              src={featuredPost.coverImage.src}
              alt={featuredPost.coverImage.alt}
              fill
              sizes="(max-width: 1023px) 100vw, 620px"
              className="object-cover transition-transform duration-600 ease-mech group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
            />
          </div>

          <div className="relative flex flex-col justify-between p-lg sm:p-xl">
            <div>
              <div className="mb-md flex flex-wrap items-center gap-md">
                <span className="inline-block h-[26px] rounded-pill bg-accent px-2.5 font-display text-[12px] font-semibold uppercase leading-[26px] tracking-[0.06em] text-on-accent">
                  {featuredPost.category.title}
                </span>
                <span className="font-display text-[12px] font-medium uppercase tracking-[0.06em] text-text-4">
                  {formatShortDate(featuredPost.publishedAt)} ·{" "}
                  {featuredPost.readingMinutes} мин
                </span>
              </div>

              <h2 className="mb-md font-display text-[clamp(26px,2.8vw,36px)] font-bold uppercase leading-[1.05]">
                {featuredPost.title}
              </h2>

              <p className="mb-lg max-w-[46ch] text-[15px] leading-[1.55] text-text-4">
                {featuredPost.excerpt}
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-inverse-text">
              Читать статью
              <ArrowRight size={16} strokeWidth={2} />
            </span>
          </div>

          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1.5 bg-accent"
          />
        </Link>
      )}

      {categories.length > 0 && (
        <div
          role="tablist"
          aria-label="Фильтр по рубрикам"
          className="mb-xl flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => updateParams("all", 1)}
            className={`h-9 cursor-pointer rounded-pill px-4 font-display text-[13px] font-semibold uppercase tracking-[0.05em] transition-colors duration-150 ease-mech ${
              activeCategory === "all"
                ? "bg-text-1 text-inverse-text"
                : "border border-border-visible bg-surface-1 text-text-2 hover:border-text-1 hover:text-text-1"
            }`}
          >
            Все ({posts.length})
          </button>

          {categories.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => updateParams(cat.slug, 1)}
                className={`h-9 cursor-pointer rounded-pill px-4 font-display text-[13px] font-semibold uppercase tracking-[0.05em] transition-colors duration-150 ease-mech ${
                  isActive
                    ? "bg-text-1 text-inverse-text"
                    : "border border-border-visible bg-surface-1 text-text-2 hover:border-text-1 hover:text-text-1"
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      )}

      {visiblePosts.length === 0 ? (
        <div className="rounded-component border border-border bg-surface-1 p-xl text-center">
          <p className="text-[15px] text-text-2">
            В этой рубрике пока нет статей.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {visiblePosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-component border border-border bg-surface-1 text-text-1 no-underline transition-colors duration-150 ease-mech hover:border-text-1"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                <Image
                  src={post.coverImage.src}
                  alt={post.coverImage.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 360px"
                  className="object-cover transition-transform duration-500 ease-mech group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-lg">
                <div>
                  <div className="mb-sm flex items-center justify-between gap-2">
                    <span className="font-display text-[12px] font-semibold uppercase tracking-[0.06em] text-accent-ink">
                      {post.category.title}
                    </span>
                    <span className="font-display text-[12px] uppercase tracking-[0.04em] text-text-3">
                      {formatShortDate(post.publishedAt)}
                    </span>
                  </div>

                  <h3 className="mb-sm font-display text-[21px] font-bold uppercase leading-[1.12] text-text-1">
                    {post.title}
                  </h3>

                  <p className="mb-lg line-clamp-3 text-[14px] leading-[1.55] text-text-2">
                    {post.excerpt}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 font-display text-[13px] font-semibold uppercase tracking-[0.05em] text-text-1">
                  Читать ({post.readingMinutes} мин)
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2}
                    className="transition-transform duration-150 ease-mech group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Пагинация блога"
          className="mt-2xl flex items-center justify-between border-t border-border pt-lg"
        >
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => updateParams(activeCategory, currentPage - 1)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-control border border-border-visible px-4 font-display text-[13px] font-semibold uppercase tracking-[0.04em] text-text-1 transition-colors duration-150 ease-mech hover:border-text-1 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={16} strokeWidth={2} />
            Назад
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;
              const isCurrent = pageNumber === currentPage;
              return (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => updateParams(activeCategory, pageNumber)}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`grid h-10 w-10 cursor-pointer place-items-center rounded-control font-display text-[14px] font-semibold tabular-nums transition-colors duration-150 ease-mech ${
                    isCurrent
                      ? "bg-text-1 text-inverse-text"
                      : "border border-border text-text-2 hover:border-text-1 hover:text-text-1"
                  }`}
                >
                  {pageNumber}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => updateParams(activeCategory, currentPage + 1)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-control border border-border-visible px-4 font-display text-[13px] font-semibold uppercase tracking-[0.04em] text-text-1 transition-colors duration-150 ease-mech hover:border-text-1 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Вперёд
            <ArrowRight size={16} strokeWidth={2} />
          </button>
        </nav>
      )}
    </div>
  );
}
