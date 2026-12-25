import { cacheLife, cacheTag } from "next/cache";
import type { PortableTextBlock } from "@portabletext/types";
import {
  FALLBACK_POSTS,
  type BlogBodyNode,
  type BlogCategory,
  type BlogPost,
  type BlogPostSummary,
} from "@/content/blog-fallback";
import {
  getSanityClient,
  isSanityConfigured,
  urlForSanityImage,
} from "@/lib/sanity";

interface SanityCategoryRaw {
  title?: string;
  slug?: string;
}

interface SanityImageRaw {
  _type?: string;
  asset?: { _ref?: string; _id?: string };
  alt?: string;
  caption?: string;
}

interface SanityPostRaw {
  slug?: string;
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  featured?: boolean;
  category?: SanityCategoryRaw | null;
  coverImage?: SanityImageRaw | null;
  body?: BlogBodyNode[];
}

const POST_SUMMARY_FIELDS = `
  "slug": slug.current,
  title,
  excerpt,
  publishedAt,
  coalesce(featured, false) as featured,
  "category": category->{
    title,
    "slug": slug.current
  },
  coverImage
`;

const POSTS_LIST_QUERY = `*[_type == "post" && defined(slug.current)] | order(featured desc, publishedAt desc) {
  ${POST_SUMMARY_FIELDS},
  "plainTextLength": length(pt::text(body))
}`;

const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug][0] {
  ${POST_SUMMARY_FIELDS},
  body
}`;

const POST_SLUGS_QUERY = `*[_type == "post" && defined(slug.current)]{ "slug": slug.current }`;

function estimateReadingMinutes(textLength: number): number {
  if (!textLength || textLength <= 0) return 3;
  return Math.max(1, Math.round(textLength / 900));
}

function estimateBodyReadingMinutes(body: BlogBodyNode[] | undefined): number {
  if (!Array.isArray(body)) return 3;
  const charCount = body.reduce((acc, block) => {
    if (block._type === "block") {
      const children = (block as PortableTextBlock).children ?? [];
      return (
        acc +
        children.reduce(
          (sum, span) => sum + (typeof span.text === "string" ? span.text.length : 0),
          0,
        )
      );
    }
    if (block._type === "callout" && "text" in block && typeof block.text === "string") {
      return acc + block.text.length;
    }
    return acc;
  }, 0);
  return estimateReadingMinutes(charCount);
}

function mapSanitySummary(
  raw: SanityPostRaw & { plainTextLength?: number },
): BlogPostSummary | null {
  if (!raw.slug || !raw.title) return null;

  const coverUrl =
    (raw.coverImage
      ? urlForSanityImage(raw.coverImage, { width: 1200, quality: 85 })
      : null) ?? "/images/blog-placeholder.jpg";

  return {
    slug: raw.slug,
    title: raw.title,
    excerpt: raw.excerpt ?? "",
    publishedAt: raw.publishedAt ?? new Date().toISOString(),
    featured: Boolean(raw.featured),
    category: {
      title: raw.category?.title || "Статья",
      slug: raw.category?.slug || "statya",
    },
    coverImage: {
      src: coverUrl,
      alt: raw.coverImage?.alt || raw.title,
    },
    readingMinutes: estimateReadingMinutes(raw.plainTextLength ?? 0),
  };
}

export async function getBlogPosts(): Promise<BlogPostSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("blog");

  const client = getSanityClient();
  if (!client) {
    return FALLBACK_POSTS.map(({ body: _body, ...summary }) => {
      void _body;
      return summary;
    });
  }

  try {
    const rawPosts =
      await client.fetch<(SanityPostRaw & { plainTextLength?: number })[]>(
        POSTS_LIST_QUERY,
      );

    if (!rawPosts || rawPosts.length === 0) {
      return [];
    }

    return rawPosts
      .map(mapSanitySummary)
      .filter((item): item is BlogPostSummary => item !== null);
  } catch {
    return FALLBACK_POSTS.map(({ body: _body, ...summary }) => {
      void _body;
      return summary;
    });
  }
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  const posts = await getBlogPosts();
  const seen = new Map<string, BlogCategory>();
  for (const post of posts) {
    if (!seen.has(post.category.slug)) {
      seen.set(post.category.slug, post.category);
    }
  }
  return Array.from(seen.values());
}

export async function getHomeBlogData(): Promise<{
  featured: BlogPostSummary | null;
  recent: BlogPostSummary[];
  totalCount: number;
  isDemo: boolean;
}> {
  const posts = await getBlogPosts();
  if (posts.length === 0) {
    return {
      featured: null,
      recent: [],
      totalCount: 0,
      isDemo: !isSanityConfigured(),
    };
  }

  const featured = posts.find((post) => post.featured) ?? posts[0];
  const recent = posts
    .filter((post) => post.slug !== featured.slug)
    .slice(0, 4);

  return {
    featured,
    recent,
    totalCount: posts.length,
    isDemo: !isSanityConfigured(),
  };
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("blog", `blog:${slug}`);

  const client = getSanityClient();
  if (!client) {
    return FALLBACK_POSTS.find((post) => post.slug === slug) ?? null;
  }

  try {
    const raw = await client.fetch<SanityPostRaw | null>(POST_BY_SLUG_QUERY, {
      slug,
    });
    if (!raw || !raw.slug || !raw.title) {
      return null;
    }

    const summary = mapSanitySummary(raw);
    if (!summary) return null;

    const body = raw.body ?? [];
    return {
      ...summary,
      readingMinutes: estimateBodyReadingMinutes(body),
      body,
    };
  } catch {
    return FALLBACK_POSTS.find((post) => post.slug === slug) ?? null;
  }
}

export async function getBlogPostSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("blog");

  const client = getSanityClient();
  if (!client) {
    return FALLBACK_POSTS.map((post) => post.slug);
  }

  try {
    const rows = await client.fetch<{ slug: string }[]>(POST_SLUGS_QUERY);
    return rows.map((row) => row.slug).filter(Boolean);
  } catch {
    return FALLBACK_POSTS.map((post) => post.slug);
  }
}

export function formatBlogDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
