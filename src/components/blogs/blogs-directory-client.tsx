"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search, X } from "lucide-react";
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

function getAuthorInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase();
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
    <div className="bg-[#FAFBFD] min-h-screen text-[#15182D] pb-20">
      {/* Editorial Publication Header + Lead Story */}
      <section className="bg-white border-b border-[#E7E9F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#F1F3F7] pb-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E31E2B] block">
                — Aspirant Vision Journal
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#15182D] tracking-[-0.025em] leading-[1.08]">
                Admissions, Cutoffs &amp;{" "}
                <span className="text-[#E31E2B]">Career Playbooks</span>
              </h1>
            </div>
            <p className="text-sm text-[#475569] max-w-md leading-relaxed">
              Independent college ROI comparisons, counselling check-lists, and entrance preparation guides curated by senior mentors.
            </p>
          </div>

          {/* Lead Featured Story (Asymmetric 7/5 Editorial Spotlight) */}
          {featuredBlog && !query && selectedCategory === "All" && (
            <Link
              href={`/blogs/${featuredBlog.slug}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-[#FAFBFD] rounded-2xl border border-[#E7E9F0] overflow-hidden hover:border-[#15182D]/30 hover:shadow-lg transition-all group"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-[#15182D] overflow-hidden">
                <Image
                  src={featuredBlog.coverImage}
                  alt={featuredBlog.coverAlt || featuredBlog.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between gap-6 bg-white">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E31E2B]">
                      Featured • {featuredBlog.category}
                    </span>
                    <span className="text-[#687086] font-semibold">
                      {featuredBlog.readTime}
                    </span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-[1.2] tracking-tight">
                    {featuredBlog.title}
                  </h2>

                  <p className="text-sm text-[#475569] leading-relaxed line-clamp-3">
                    {featuredBlog.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#F1F3F7]">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="w-8 h-8 rounded-full bg-[#15182D] text-white font-extrabold text-[10px] flex items-center justify-center">
                      {getAuthorInitials(featuredBlog.authorName)}
                    </span>
                    <div>
                      <div className="font-bold text-[#15182D]">{featuredBlog.authorName}</div>
                      <div className="text-[11px] text-[#687086]">{featuredBlog.formattedDate}</div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E31E2B]">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* Sticky Editorial Filter Bar (Dropdown on mobile, clean wrap on desktop — zero horizontal scroll) */}
      <div className="sticky top-[64px] sm:top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-[#E7E9F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-2.5 py-2.5">
          {/* Mobile Category Dropdown */}
          <div className="md:hidden">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as (typeof CATEGORIES)[number])}
              aria-label="Filter articles by category"
              className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-[#E7E9F0] bg-[#FAFBFD] text-[#15182D] outline-none focus:border-[#E31E2B] cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Desktop Wrapped Tabs */}
          <div className="hidden md:flex flex-wrap items-center gap-1">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-3.5 py-2 text-xs font-bold whitespace-nowrap rounded-lg transition-all cursor-pointer",
                    active
                      ? "bg-[#15182D] text-white"
                      : "text-[#687086] hover:text-[#15182D] hover:bg-[#F1F3F7]"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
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
      </div>

      {/* Articles Grid */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredBlogs.map((post) => (
              <Link
                key={post._id}
                href={`/blogs/${post.slug}`}
                className="bg-white rounded-2xl border border-[#E7E9F0] overflow-hidden hover:border-[#15182D]/30 hover:-translate-y-0.5 hover:shadow-lg transition-all flex flex-col justify-between group"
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
                  </div>

                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="uppercase tracking-[0.1em] text-[#E31E2B]">
                        {post.category}
                      </span>
                      <span className="text-[#687086] flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#F1F3F7] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-[#15182D] text-white text-[9px] font-extrabold flex items-center justify-center shrink-0">
                      {getAuthorInitials(post.authorName)}
                    </span>
                    <span className="font-semibold text-[#15182D] truncate">
                      {post.authorName}
                    </span>
                    <span className="text-[#94A3B8] hidden sm:inline">•</span>
                    <span className="text-[#687086] text-[11px] hidden sm:inline items-center gap-1">
                      <Calendar className="w-3 h-3 inline mr-1" />
                      {post.formattedDate}
                    </span>
                  </div>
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
