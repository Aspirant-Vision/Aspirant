import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

/**
 * Sanity Webhook handler for on-demand ISR cache invalidation
 * whenever `exam` or `blogPost` documents are published/updated in Sanity Studio.
 */
export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;
    if (secret) {
      const provided =
        req.headers.get("x-sanity-secret") ||
        req.nextUrl.searchParams.get("secret");
      if (provided !== secret) {
        return NextResponse.json(
          { revalidated: false, message: "Invalid webhook secret" },
          { status: 401 }
        );
      }
    }

    const body = await req.json().catch(() => ({}));
    const docType = typeof body?._type === "string" ? body._type : undefined;
    const slug =
      typeof body?.slug === "string"
        ? body.slug
        : typeof body?.slug?.current === "string"
        ? body.slug.current
        : undefined;

    revalidatePath("/");

    if (!docType || docType === "exam") {
      revalidatePath("/exams");
      revalidatePath("/mba");
      revalidatePath("/mba-pgdm");
      if (slug) revalidatePath(`/exams/${slug}`);
    }

    if (!docType || docType === "blogPost") {
      revalidatePath("/blogs");
      if (slug) revalidatePath(`/blogs/${slug}`);
    }

    return NextResponse.json({
      revalidated: true,
      docType: docType || "all",
      slug: slug || null,
      now: Date.now(),
    });
  } catch (err) {
    console.error("[Sanity Revalidate] Error:", err);
    return NextResponse.json(
      { revalidated: false, message: "Revalidation error" },
      { status: 500 }
    );
  }
}
