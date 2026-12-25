export interface ServiceFactItem {
  value: string;
  label: string;
}

export interface ServiceStepItem {
  title: string;
  description: string;
}

export interface ServiceGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ServicePriceItem {
  name: string;
  prefix?: string;
  amount?: string;
  unit: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  shortTitle: string;
  cardDescription: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  priceAmount?: string;
  priceUnit?: string;
  priceNote: string;
  heroImage: string;
  heroAlt: string;
  dims: [string, string];
  facts: [ServiceFactItem, ServiceFactItem, ServiceFactItem];
  proseHeading: string;
  proseParagraphs: string[];
  steps: ServiceStepItem[];
  gallery: [
    ServiceGalleryItem,
    ServiceGalleryItem,
    ServiceGalleryItem,
    ServiceGalleryItem,
  ];
  prices: ServicePriceItem[];
  faq: ServiceFaqItem[];
  relatedSlugs: [string, string, string];
}

export interface NavItemI {
  label: string;
  link: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export type { RepairStage, WorkDefinition } from "./calculator";
export type {
  BlogBodyNode,
  BlogCalloutBlock,
  BlogCategory,
  BlogImage,
  BlogInlineImageBlock,
  BlogPost,
  BlogPostSummary,
  SanityCategoryRaw,
  SanityImageRaw,
  SanityInlineImageValue,
  SanityPostRaw,
} from "./blog";
