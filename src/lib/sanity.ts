import { createClient, type SanityClient } from "@sanity/client";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() ?? "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim() || "2025-02-01",
};

export function isSanityConfigured(): boolean {
  return /^[a-z0-9-]+$/.test(sanityConfig.projectId);
}

let cachedClient: SanityClient | null = null;

export function getSanityClient(): SanityClient | null {
  if (!isSanityConfigured()) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = createClient({
      projectId: sanityConfig.projectId,
      dataset: sanityConfig.dataset,
      apiVersion: sanityConfig.apiVersion,
      useCdn: false,
      perspective: "published",
    });
  }

  return cachedClient;
}

export function urlForSanityImage(
  source: SanityImageSource,
  options?: { width?: number; height?: number; quality?: number },
): string | null {
  if (!isSanityConfigured() || !source) {
    return null;
  }

  try {
    const builder = createImageUrlBuilder({
      projectId: sanityConfig.projectId,
      dataset: sanityConfig.dataset,
    });

    let img = builder.image(source).auto("format").quality(options?.quality ?? 85);

    if (options?.width) {
      img = img.width(options.width);
    }
    if (options?.height) {
      img = img.height(options.height);
    }

    return img.url();
  } catch (error) {
    console.warn("[sanity] Failed to build image URL:", error);
    return null;
  }
}
