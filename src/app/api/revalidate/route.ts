import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

interface SanityWebhookPayload {
  _type?: string;
  slug?: { current?: string };
}

function isValidSecret(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function extractSecret(request: NextRequest): string | null {
  const headerSecret = request.headers.get("x-sanity-secret");
  if (headerSecret) return headerSecret.trim();

  const authHeader = request.headers.get("authorization");
  if (authHeader?.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim();
  }

  return request.nextUrl.searchParams.get("secret")?.trim() ?? null;
}

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.SANITY_REVALIDATE_SECRET?.trim();
  if (!expectedSecret) {
    return NextResponse.json(
      { ok: false, error: "SANITY_REVALIDATE_SECRET is not configured" },
      { status: 500 },
    );
  }

  if (!isValidSecret(extractSecret(request), expectedSecret)) {
    return NextResponse.json(
      { ok: false, error: "Invalid revalidation secret" },
      { status: 401 },
    );
  }

  let slug: string | undefined;
  try {
    const body = (await request.json()) as SanityWebhookPayload;
    slug = body.slug?.current?.trim() || undefined;
  } catch (error) {
    console.warn("[revalidate] Failed to parse webhook JSON body:", error);
  }

  revalidateTag("blog", { expire: 0 });
  revalidatePath("/", "page");
  revalidatePath("/blog", "page");
  revalidatePath("/sitemap.xml");

  if (slug) {
    revalidateTag(`blog:${slug}`, { expire: 0 });
    revalidatePath(`/blog/${slug}`, "page");
  } else {
    revalidatePath("/blog/[slug]", "page");
  }

  return NextResponse.json({
    ok: true,
    revalidated: true,
    slug: slug ?? null,
    timestamp: Date.now(),
  });
}
