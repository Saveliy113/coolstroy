import type { ArbitraryTypedObject, PortableTextBlock } from "@portabletext/types";
import type { SanityImageSource } from "@sanity/image-url";

export interface BlogCategory {
  title: string;
  slug: string;
}

export interface BlogImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface BlogCalloutBlock {
  _type: "callout";
  _key: string;
  title?: string;
  text: string;
}

export interface BlogInlineImageBlock {
  _type: "localImage";
  _key: string;
  src: string;
  alt: string;
  caption?: string;
}

export type BlogBodyNode =
  | PortableTextBlock
  | ArbitraryTypedObject
  | BlogCalloutBlock
  | BlogInlineImageBlock;

export interface BlogPostSummary {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  featured: boolean;
  category: BlogCategory;
  coverImage: BlogImage;
  readingMinutes: number;
}

export interface BlogPost extends BlogPostSummary {
  body: BlogBodyNode[];
}

export interface SanityCategoryRaw {
  title?: string;
  slug?: string;
}

export interface SanityImageRaw {
  _type?: string;
  asset?: { _ref?: string; _id?: string };
  alt?: string;
  caption?: string;
}

export interface SanityPostRaw {
  slug?: string;
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  featured?: boolean;
  category?: SanityCategoryRaw | null;
  coverImage?: SanityImageRaw | null;
  body?: BlogBodyNode[];
}

export interface SanityInlineImageValue {
  _type: "image";
  asset?: SanityImageSource;
  alt?: string;
  caption?: string;
}
