import type { Metadata } from "next";
import { getAllBlogs } from "@/lib/blogs/data";
import { BlogsDirectoryClient } from "@/components/blogs/blogs-directory-client";

export const metadata: Metadata = {
  title: "Blogs & Admission Guides | Aspirant Vision",
  description:
    "Read verified college admission guides, entrance exam preparation strategies, scholarship insights, and ROI comparisons managed via Sanity CMS.",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default async function BlogsDirectoryPage() {
  const blogs = await getAllBlogs();
  return <BlogsDirectoryClient blogs={blogs} />;
}
