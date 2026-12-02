"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Phone,
  Sparkles,
  Tag,
  User,
} from "lucide-react";
import type { BlogArticleDocument } from "@/lib/blogs/data";
import { BlogContentRenderer } from "@/components/blogs/portable-text-renderer";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

export function BlogDetailClientView({
  post,
  relatedPosts,
}: {
  post: BlogArticleDocument;
  relatedPosts: BlogArticleDocument[];
}) {
  const { openModal } = useCounselingModal();

  return (
    <article className="bg-[#F7F8FC] min-h-screen text-[#15182D] pb-20">
      {/* Clean Editorial Header */}
      <header className="bg-white border-b border-[#E7E9F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#687086]">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-[#15182D] hover:text-[#E31E2B] font-bold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Blogs &amp; Guides</span>
            </Link>
            <span>/</span>
            <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-[#E31E2B] border border-red-100 font-bold">
              {post.category}
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#15182D] leading-[1.15] tracking-tight max-w-4xl">
            {post.title}
          </h1>

          <p className="text-sm sm:text-lg text-[#475569] leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          {/* Author & Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F1F3F7] text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#15182D] text-white flex items-center justify-center font-bold">
                <User className="w-4 h-4" />
              </div>
              <div>
                <div className="font-extrabold text-[#15182D]">{post.authorName}</div>
                <div className="text-[#687086]">{post.authorRole}</div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-[#687086] font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#E31E2B]" />
                {post.formattedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#E31E2B]" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Article Column (8 cols) */}
          <div className="lg:col-span-8 space-y-7">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[#E7E9F0] bg-[#15182D] shadow-sm">
              <Image
                src={post.coverImage}
                alt={post.coverAlt || post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover"
              />
            </div>

            <div className="bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-9 shadow-2xs">
              <BlogContentRenderer
                sanityBody={post.body}
                fallbackSections={post.fallbackSections}
              />

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="mt-9 pt-6 border-t border-[#E7E9F0] flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#687086] mr-1">
                    <Tag className="w-3.5 h-3.5 text-[#E31E2B]" />
                    Topics:
                  </span>
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#FAFBFD] border border-[#E7E9F0] text-xs font-semibold text-[#475569]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sticky Sidebar (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="bg-white rounded-2xl border border-[#E7E9F0] p-6 shadow-sm space-y-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#E31E2B]">
                <Sparkles className="w-3.5 h-3.5" />
                Free Admission Helpdesk
              </span>
              <h2 className="font-display text-lg font-extrabold text-[#15182D]">
                Need Personalized College &amp; Course Shortlisting?
              </h2>
              <p className="text-xs text-[#687086] leading-relaxed">
                Discuss fees, verified cutoff trends, and merit scholarship eligibility 1-on-1 with our senior academic advisors.
              </p>
              <button
                type="button"
                onClick={() => openModal(`Blog Inquiry: ${post.title}`)}
                className="tactile-btn-red w-full py-3 rounded-xl text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Talk to a Mentor Free</span>
              </button>
            </div>

            {relatedPosts.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#E7E9F0] p-6 space-y-4">
                <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#15182D]">
                  More Guides
                </h3>
                <div className="space-y-4">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel._id}
                      href={`/blogs/${rel.slug}`}
                      className="flex items-start gap-3 group"
                    >
                      <div className="relative w-16 h-14 rounded-xl overflow-hidden bg-[#15182D] shrink-0 border border-[#E7E9F0]">
                        <Image
                          src={rel.coverImage}
                          alt={rel.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase text-[#E31E2B]">
                          {rel.category}
                        </span>
                        <div className="text-xs font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors line-clamp-2 leading-snug mt-0.5">
                          {rel.title}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E31E2B] pt-2 border-t border-[#F1F3F7] w-full justify-between"
                >
                  <span>Browse All Articles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
