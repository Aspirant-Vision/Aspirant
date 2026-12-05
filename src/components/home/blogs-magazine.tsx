"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { BLOGS_MOCK_CATALOG, type BlogArticleDocument } from "@/lib/blogs/data";

function getCategoryStyle(category: string): string {
  switch (category) {
    case "Admission Guide":
      return "bg-red-50 text-[#E31E2B] border border-red-100";
    case "Career":
      return "bg-amber-50 text-amber-700 border border-amber-200";
    case "Counselling":
      return "bg-blue-50 text-[#171B52] border border-blue-100";
    case "Exam Strategy":
      return "bg-emerald-50 text-emerald-700 border border-emerald-200";
    default:
      return "bg-slate-50 text-[#15182D] border border-slate-200";
  }
}

export function BlogsMagazine({
  blogs = BLOGS_MOCK_CATALOG,
}: {
  blogs?: BlogArticleDocument[];
}) {
  const articles = (blogs.length > 0 ? blogs : BLOGS_MOCK_CATALOG).slice(0, 3);

  return (
    <section
      id="blog"
      className="py-6 sm:py-12 lg:py-14 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-4 sm:mb-6 gap-3 sm:gap-4 border-b border-[#E7E9F0] pb-3.5 sm:pb-5">
        <div>
          <span className="text-[#E31E2B] font-bold text-xs uppercase tracking-wider block mb-1">
            — Latest Insights
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
            Blogs &amp; Admission Guides
          </h2>
          <p className="text-xs sm:text-sm text-[#687086] mt-1 max-w-2xl">
            Stay informed with articles, college admission guides, entrance exam updates and career-related insights. Explore expert guidance to understand admission procedures, compare colleges, and make informed academic decisions.
          </p>
        </div>

        <Link
          href="/blogs"
          className="tactile-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-[#E31E2B] text-xs font-bold transition-all shrink-0"
        >
          <span>Explore All Blogs</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Blog Categories Strip */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-5">
        {[
          "College Admission Guides",
          "Entrance Exam Updates",
          "Course and Career Guides",
          "College Reviews",
          "Scholarships and Financial Aid",
          "Placement and Career Insights",
        ].map((cat) => (
          <Link
            key={cat}
            href="/blogs"
            className="px-3 py-1.5 rounded-xl bg-white border border-[#E7E9F0] hover:border-[#E31E2B] text-[11px] font-semibold text-[#15182D] hover:text-[#E31E2B] transition-colors"
          >
            {cat}
          </Link>
        ))}
      </div>

      {/* 3-Card Editorial Magazine Layout (Sanity-backed) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
        {articles.map((art) => (
          <Link
            key={art._id}
            href={`/blogs/${art.slug}`}
            className="tactile-card rounded-2xl sm:rounded-3xl overflow-hidden group flex flex-col justify-between bg-white min-w-0"
          >
            <div>
              {/* Cover Image */}
              <div className="relative h-36 sm:h-44 w-full bg-gray-100 overflow-hidden">
                <Image
                  src={art.coverImage}
                  alt={art.coverAlt || art.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold shadow-xs ${getCategoryStyle(
                      art.category
                    )}`}
                  >
                    {art.category}
                  </span>
                </div>
              </div>

              {/* Title Content */}
              <div className="p-3.5 sm:p-4 space-y-1.5 sm:space-y-2">
                <h3 className="font-display font-bold text-sm sm:text-base text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-snug line-clamp-2">
                  {art.title}
                </h3>
                <p className="text-xs text-[#687086] line-clamp-2 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>
            </div>

            {/* Bottom Meta */}
            <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4 pt-1 flex items-center justify-between text-xs text-[#687086]">
              <div className="flex items-center gap-2.5">
                <span className="flex items-center gap-1 text-[11px]">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  {art.formattedDate}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  {art.readTime}
                </span>
              </div>
              <span className="font-bold text-[#E31E2B] text-[11px] inline-flex items-center gap-1">
                Read <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
