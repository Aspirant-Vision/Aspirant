import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogBySlug, getRelatedBlogs } from "@/lib/blogs/data";
import { BlogDetailClientView } from "@/components/blogs/blog-detail-client-view";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | Aspirant Vision" };
  }
  return {
    title: post.seoTitle || `${post.title} | Aspirant Vision`,
    description: post.seoDescription || post.excerpt,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedBlogs(post.category, post.slug, 3);
  return <BlogDetailClientView post={post} relatedPosts={relatedPosts} />;
}
