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
  laserLabel?: string;
  dims: [string, string];
  specTitle: string;
  specSubtitle: string;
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
