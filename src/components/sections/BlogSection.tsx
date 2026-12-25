import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BlogSheetRow } from "@/components/ui/BlogSheetRow";
import { getHomeBlogData } from "@/lib/blog";

export async function BlogSection() {
  const { featured, recent, totalCount } = await getHomeBlogData();
  const totalSheets = Math.max(1, Math.ceil(totalCount / 5));

  return (
    <section id="blog" className="py-3xl sm:py-4xl">
      <Container>
        <div className="mb-2xl flex flex-col sm:flex-row justify-between items-start sm:items-end gap-lg">
          <div>
            <p className="mb-md flex items-center gap-sm font-display text-[13px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-2 before:h-0.5 before:w-6 before:shrink-0 before:bg-accent">
              Блог
            </p>
            <h2 className="font-display text-[clamp(32px,4vw,44px)] font-bold uppercase leading-[1.02]">
              Ремонт по слоям:
              <br />
              что скрыто под отделкой
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
          >
            Все статьи
            <ArrowRight size={16} strokeWidth={2} />
          </Link>
        </div>

        {featured ? (
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] items-stretch gap-xl">
            <Link
              href={`/blog/${featured.slug}`}
              className="group relative flex min-h-[440px] lg:min-h-[520px] flex-col justify-end overflow-hidden rounded-component bg-inverse text-inverse-text no-underline"
            >
              <Image
                src={featured.coverImage.src}
                alt={featured.coverImage.alt}
                fill
                sizes="(max-width: 1023px) 100vw, 560px"
                className="object-cover transition-transform duration-600 ease-mech group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(0deg,rgba(31,28,23,0.94)_0%,rgba(31,28,23,0.55)_45%,rgba(31,28,23,0)_75%)]"
              />
              <div className="relative z-10 p-lg sm:p-xl">
                <span className="mb-md inline-block h-[26px] rounded-pill bg-accent px-2.5 font-display text-[12px] font-semibold uppercase leading-[26px] tracking-[0.06em] text-on-accent">
                  {featured.category.title}
                </span>
                <h3 className="mb-md max-w-[18ch] font-display text-[clamp(26px,2.6vw,34px)] font-bold uppercase leading-[1.05]">
                  {featured.title}
                </h3>
                <p className="mb-lg max-w-[44ch] text-[15px] leading-[1.55] text-text-4">
                  {featured.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.04em] text-inverse-text">
                  Читать статью
                  <ArrowRight size={16} strokeWidth={2} />
                </span>
              </div>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 z-10 h-1.5 bg-accent"
              />
            </Link>

            <div className="flex flex-col overflow-hidden rounded-component border-[1.5px] border-text-1">
              <div className="grid grid-cols-[44px_1fr_44px] sm:grid-cols-[56px_1fr_128px_52px] bg-text-1 font-display text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-inverse-text">
                <span className="flex h-9 items-center justify-center">№</span>
                <span className="flex h-9 items-center border-l border-inverse-line px-md">
                  Статья
                </span>
                <span className="hidden sm:flex h-9 items-center border-l border-inverse-line px-md">
                  Раздел
                </span>
                <span className="h-9 border-l border-inverse-line" />
              </div>

              <div className="flex flex-1 flex-col">
                {recent.map((post, idx) => (
                  <BlogSheetRow
                    key={post.slug}
                    number={String(idx + 2).padStart(2, "0")}
                    title={post.title}
                    category={post.category.title}
                    href={`/blog/${post.slug}`}
                  />
                ))}
              </div>

              <div
                aria-hidden="true"
                className="grid grid-cols-[1fr_auto] sm:grid-cols-[56px_1fr_128px_52px] border-t-[1.5px] border-text-1 font-display text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-text-3"
              >
                <span className="flex h-9 sm:col-span-2 items-center px-md">
                  Coolstroy · Алматы · блог
                </span>
                <span className="flex h-9 sm:col-span-2 items-center border-l border-border px-md">
                  Лист 1 из {totalSheets}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-component border border-border bg-surface-1 p-xl text-center text-[15px] text-text-2">
            Новые статьи скоро появятся в разделе{" "}
            <Link href="/blog" className="border-b border-accent text-text-1">
              блога
            </Link>
            .
          </div>
        )}
      </Container>
    </section>
  );
}
