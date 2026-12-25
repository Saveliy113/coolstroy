import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { SanityImageSource } from "@sanity/image-url";
import type {
  BlogBodyNode,
  BlogCalloutBlock,
  BlogInlineImageBlock,
} from "@/content/blog-fallback";
import { urlForSanityImage } from "@/lib/sanity";

interface SanityInlineImageValue {
  _type: "image";
  asset?: SanityImageSource;
  alt?: string;
  caption?: string;
}

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-lg max-w-[64ch] text-[16px] sm:text-[17px] leading-[1.68] text-text-1">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-2xl mb-md font-display text-[clamp(24px,3vw,32px)] font-bold uppercase leading-[1.08] text-text-1">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-xl mb-sm font-display text-[20px] sm:text-[22px] font-bold uppercase leading-[1.15] text-text-1">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-xl border-l-4 border-accent bg-surface-1 px-lg py-md text-[16px] leading-[1.6] text-text-2">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-lg max-w-[64ch] list-disc space-y-2.5 pl-5 text-[16px] sm:text-[17px] leading-[1.6] text-text-1 marker:text-accent-ink">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-lg max-w-[64ch] list-decimal space-y-2.5 pl-5 text-[16px] sm:text-[17px] leading-[1.6] text-text-1 marker:font-display marker:font-semibold marker:text-text-2">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-text-1">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      const isInternal = href.startsWith("/");
      if (isInternal) {
        return (
          <Link
            href={href}
            className="border-b-2 border-accent font-medium text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
          >
            {children}
          </Link>
        );
      }
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b-2 border-accent font-medium text-text-1 no-underline transition-colors duration-150 ease-mech hover:text-accent-ink"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }: { value: SanityInlineImageValue }) => {
      const src = value ? urlForSanityImage(value, { width: 1200, quality: 85 }) : null;
      if (!src) return null;
      return (
        <figure className="my-xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-component border border-border bg-surface-2">
            <Image
              src={src}
              alt={value.alt || "Фото с объекта Coolstroy"}
              fill
              sizes="(max-width: 780px) 100vw, 780px"
              className="object-cover"
            />
          </div>
          {value.caption && (
            <figcaption className="mt-2 font-body text-[13px] leading-[1.45] text-text-3">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    localImage: ({ value }: { value: BlogInlineImageBlock }) => (
      <figure className="my-xl">
        <div className="relative aspect-[16/10] overflow-hidden rounded-component border border-border bg-surface-2">
          <Image
            src={value.src}
            alt={value.alt}
            fill
            sizes="(max-width: 780px) 100vw, 780px"
            className="object-cover"
          />
        </div>
        {value.caption && (
          <figcaption className="mt-2 font-body text-[13px] leading-[1.45] text-text-3">
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
    callout: ({ value }: { value: BlogCalloutBlock }) => (
      <aside className="my-xl rounded-component border border-border border-l-4 border-l-accent bg-surface-1 p-lg">
        {value.title && (
          <p className="mb-1.5 font-display text-[15px] font-bold uppercase leading-[1.2] tracking-[0.04em] text-text-1">
            {value.title}
          </p>
        )}
        <p className="text-[15px] leading-[1.6] text-text-2">{value.text}</p>
      </aside>
    ),
  },
};

export function ArticleBody({ body }: { body: BlogBodyNode[] }) {
  return (
    <div className="mt-xl">
      <PortableText value={body} components={portableTextComponents} />
    </div>
  );
}
