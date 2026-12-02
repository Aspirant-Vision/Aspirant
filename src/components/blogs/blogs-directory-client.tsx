"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search, Sparkles, User, X } from "lucide-react";
import type { BlogArticleDocument } from "@/lib/blogs/data";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Admission Guide",
  "Career",
  "Counselling",
  "Exam Strategy",
  "College Reviews",
  "Scholarships",
];

function getCategoryBadgeStyle(category: string): string {
  switch (category) {
    case "Admission Guide":
      return "bg-red-50 text-[#E31E2B] border-red-200";
    case "Career":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "Counselling":
      return "bg-blue-50 text-[#171B52] border-blue-200";
    case "Exam Strategy":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Scholarships":
      return "bg-purple-50 text-purple-800 border-purple-200";
    default:
      return "bg-slate-100 text-[#15182D] border-slate-200";
  }
}

export function BlogsDirectoryClient({ blogs }: { blogs: BlogArticleDocument[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const featuredBlog = useMemo(
    () => blogs.find((b) => b.featured) || blogs[0],
    [blogs]
  );

  const filteredBlogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter((post) => {
      const catMatch =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [blogs, selectedCategory, query]);

  return (
    <div className="bg-[#F7F8FC] min-h-screen text-[#15182D] pb-20">
      {/* Clean Editorial Header */}
      <section className="bg-white border-b border-[#E7E9F0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#E31E2B] border border-red-100 text-[11px] font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Editorial Advisory • Sanity Managed
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#15182D] tracking-tight leading-tight">
              Admission Guides,{" "}
              <span className="text-[#E31E2B]">Exam Playbooks</span> &amp; Career Insights
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Practical research, college ROI audits, scholarship checklists, and entrance preparation guides curated by Aspirant Vision mentors.
            </p>
          </div>

          {/* Featured Spotlight (clean horizontal card when no search active) */}
          {featuredBlog && !query && selectedCategory === "All" && (
            <Link
              href={`/blogs/${featuredBlog.slug}`}
              className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#FAFBFD] rounded-2xl border border-[#E7E9F0] overflow-hidden hover:border-[#E31E2B]/40 hover:shadow-md transition-all group"
            >
              <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[220px] bg-[#15182D] overflow-hidden">
                <Image
                  src={featuredBlog.coverImage}
                  alt={featuredBlog.coverAlt || featuredBlog.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#E31E2B] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                  Featured Guide
                </span>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full border font-bold text-[11px]",
                        getCategoryBadgeStyle(featuredBlog.category)
                      )}
                    >
                      {featuredBlog.category}
                    </span>
                    <span className="text-[#687086] flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {featuredBlog.formattedDate}
                    </span>
                    <span className="text-[#687086] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredBlog.readTime}
                    </span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-snug">
                    {featuredBlog.title}
                  </h2>

                  <p className="text-sm text-[#475569] leading-relaxed line-clamp-3">
                    {featuredBlog.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E7E9F0]">
                  <div className="flex items-center gap-2 text-xs text-[#475569]">
                    <User className="w-3.5 h-3.5 text-[#E31E2B]" />
                    <span className="font-bold text-[#15182D]">{featuredBlog.authorName}</span>
                    <span className="hidden sm:inline text-[#687086]">
                      • {featuredBlog.authorRole}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E31E2B]">
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* Filter & Articles Grid */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="lg:sticky lg:top-[84px] z-20 bg-white/95 backdrop-blur-md rounded-2xl border border-[#E7E9F0] shadow-xs p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer",
                  selectedCategory === cat
                    ? "tactile-btn-red text-white"
                    : "tactile-pill text-[#687086] hover:text-[#15182D]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, topics..."
              className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-xl border border-[#E7E9F0] bg-[#FAFBFD] focus:bg-white focus:border-[#E31E2B] outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700"
                aria-label="Clear blog search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {filteredBlogs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E7E9F0] p-12 text-center space-y-3">
            <p className="text-sm font-semibold text-[#687086]">
              No articles matched your selected filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="tactile-btn-red px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((post) => (
              <Link
                key={post._id}
                href={`/blogs/${post.slug}`}
                className="bg-white rounded-2xl border border-[#E7E9F0] overflow-hidden hover:border-[#E31E2B]/40 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#15182D] overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span
                        className={cn(
                          "px-2.5 py-1 rounded-full text-[11px] font-bold border shadow-xs",
                          getCategoryBadgeStyle(post.category)
                        )}
                      >
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-3 text-[11px] font-medium text-[#687086]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        {post.formattedDate}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-xs text-[#687086] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#F1F3F7] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#475569] truncate">
                    By {post.authorName}
                  </span>
                  <span className="inline-flex items-center gap-1 font-extrabold text-[#E31E2B] shrink-0">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
