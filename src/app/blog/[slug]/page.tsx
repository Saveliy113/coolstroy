import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calculator } from "lucide-react";
import { CONTACTS } from "@/content/content";
import { Container } from "@/components/layout/Container";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { BlogSheetRow } from "@/components/ui/BlogSheetRow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  formatBlogDate,
  getBlogPostBySlug,
  getBlogPostSlugs,
  getBlogPosts,
} from "@/lib/blog";
import { buildArticleJsonLd } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getBlogPostSlugs();
  if (slugs.length === 0) {
    return [{ slug: "__placeholder__" }];
  }
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "__placeholder__") return {};
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.title} | Блог Coolstroy`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      images: [post.coverImage.src],
    },
  };
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "__placeholder__") {
    notFound();
  }

  const [post, allPosts] = await Promise.all([
    getBlogPostBySlug(slug),
    getBlogPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const relatedPosts = allPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const formattedDate = formatBlogDate(post.publishedAt);
  const articleJsonLd = buildArticleJsonLd(post);
  const whatsappText = encodeURIComponent(
    `Здравствуйте! Прочитал статью «${post.title}», хочу обсудить ремонт в Алматы.`,
  );

  return (
    <Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Breadcrumbs
        items={[
          { label: "Главная", href: "/" },
          { label: "Блог", href: "/blog" },
          { label: post.title },
        ]}
      />

      <article className="mx-auto max-w-[780px]">
        <div className="mb-lg flex flex-wrap items-center gap-md">
          <span className="inline-block h-[26px] rounded-pill bg-accent px-2.5 font-display text-[12px] font-semibold uppercase leading-[26px] tracking-[0.06em] text-on-accent">
            {post.category.title}
          </span>
          {formattedDate && (
            <time
              dateTime={post.publishedAt}
              className="font-display text-[13px] font-medium uppercase tracking-[0.05em] text-text-3"
            >
              {formattedDate}
            </time>
          )}
          <span className="font-display text-[13px] font-medium uppercase tracking-[0.05em] text-text-3">
            · {post.readingMinutes} мин чтения
          </span>
        </div>

        <h1 className="mb-lg font-display text-[clamp(32px,4.5vw,56px)] font-bold uppercase leading-[1.02] text-text-1">
          {post.title}
        </h1>

        <p className="mb-xl max-w-[60ch] text-[18px] leading-[1.55] text-text-2">
          {post.excerpt}
        </p>

        <div className="relative aspect-[16/10] overflow-hidden rounded-component border border-border bg-surface-2">
          <Image
            src={post.coverImage.src}
            alt={post.coverImage.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 780px) 100vw, 780px"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1.5 bg-accent"
          />
        </div>

        <ArticleBody body={post.body} />

        <div className="mt-2xl rounded-component bg-inverse p-lg sm:p-xl text-inverse-text">
          <p className="mb-xs font-display text-[12px] font-medium uppercase tracking-[0.08em] text-text-4">
            Coolstroy · Алматы
          </p>
          <h2 className="mb-sm font-display text-[clamp(24px,3vw,32px)] font-bold uppercase leading-[1.05]">
            Нужен расчёт под ваш объект?
          </h2>
          <p className="mb-lg max-w-[50ch] text-[15px] leading-[1.55] text-text-4">
            Прикиньте ориентировочный бюджет в калькуляторе или напишите в
            WhatsApp — договоримся о выезде и осмотре.
          </p>
          <div className="flex flex-wrap items-center gap-md">
            <Link
              href="/prais#calculator"
              className="group inline-flex h-[52px] items-center gap-md whitespace-nowrap rounded-control bg-accent pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent no-underline transition-colors duration-150 ease-mech hover:bg-accent-hover"
            >
              Рассчитать мой ремонт
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-on-accent text-accent">
                <Calculator size={18} strokeWidth={2} />
              </span>
            </Link>

            <a
              href={`${CONTACTS.whatsappLink}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[52px] items-center gap-md whitespace-nowrap rounded-control border border-inverse-line pl-lg pr-1.5 font-display text-[15px] font-semibold uppercase leading-none tracking-[0.05em] text-inverse-text no-underline transition-colors duration-150 ease-mech hover:border-inverse-text"
            >
              Написать в WhatsApp
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-inverse-raised text-inverse-text">
                <span
                  aria-hidden="true"
                  className="inline-block h-[18px] w-[18px] bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
                />
              </span>
            </a>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="mx-auto mt-3xl max-w-[780px] border-t border-border pt-2xl">
          <div className="mb-lg flex flex-wrap items-center justify-between gap-md">
            <h2 className="font-display text-[clamp(24px,3vw,32px)] font-bold uppercase leading-[1.05]">
              Другие статьи
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-1 font-display text-[14px] font-semibold uppercase leading-none tracking-[0.04em] text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
            >
              <ArrowLeft size={15} strokeWidth={2} />
              Все статьи
              <ArrowRight size={15} strokeWidth={2} />
            </Link>
          </div>

          <div className="overflow-hidden rounded-component border-[1.5px] border-text-1">
            {relatedPosts.map((item, idx) => (
              <BlogSheetRow
                key={item.slug}
                number={String(idx + 1).padStart(2, "0")}
                title={item.title}
                category={item.category.title}
                href={`/blog/${item.slug}`}
              />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <div className="pt-24 sm:pt-28 pb-3xl sm:pb-4xl">
      <Suspense
        fallback={
          <Container>
            <div className="mx-auto max-w-[780px] rounded-component border border-border bg-surface-1 p-2xl text-center text-[15px] text-text-2">
              Загружаем статью...
            </div>
          </Container>
        }
      >
        <BlogArticleContent params={params} />
      </Suspense>
    </div>
  );
}
