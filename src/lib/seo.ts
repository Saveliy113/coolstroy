import { CONTACTS, MAIN_INFO } from "@/content/content";
import type { BlogPost, ServiceItem } from "@/types";

export const SITE_URL = "https://coolstroy.kz";
export const SITE_NAME = "Coolstroy";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE_NAME,
    description: MAIN_INFO.description,
    url: SITE_URL,
    telephone: CONTACTS.mobilePhone,
    areaServed: {
      "@type": "City",
      name: "Алматы",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Алматы",
      addressCountry: "KZ",
    },
    sameAs: [CONTACTS.instagramLink, CONTACTS.whatsappLink],
  };
}

export function buildServiceJsonLd(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    description: service.metaDescription,
    url: absoluteUrl(`/uslugi/${service.slug}`),
    image: absoluteUrl(service.heroImage),
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_NAME,
      url: SITE_URL,
      telephone: CONTACTS.mobilePhone,
    },
    areaServed: {
      "@type": "City",
      name: "Алматы",
    },
  };
}

export function buildFaqJsonLd(service: ServiceItem) {
  if (!service.faq.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    image: absoluteUrl(post.coverImage.src),
    url: absoluteUrl(`/blog/${post.slug}`),
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}
