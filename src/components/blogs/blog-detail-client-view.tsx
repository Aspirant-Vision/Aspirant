"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Calendar,
  Check,
  Clock,
  GraduationCap,
  Loader2,
  MessageCircle,
  Share2,
  ShieldCheck,
  Sparkles,
  Tag,
  User,
} from "lucide-react";
import type { BlogArticleDocument } from "@/lib/blogs/data";
import { BlogContentRenderer } from "@/components/blogs/portable-text-renderer";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { SubmissionSuccessView } from "@/components/ui/submission-success-view";

function getAuthorInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase();
}

export function BlogDetailClientView({
  post,
  relatedPosts,
}: {
  post: BlogArticleDocument;
  relatedPosts: BlogArticleDocument[];
}) {
  const [readProgress, setReadProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  // Sticky sidebar form state
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadStream, setLeadStream] = useState("Engineering (B.Tech / B.E.)");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError(null);

    const cleanPhone = leadPhone.replace(/[^\d+]/g, "").trim();
    if (cleanPhone.length < 10) {
      setLeadError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!leadName.trim()) {
      setLeadError("Please enter your full name.");
      return;
    }

    setIsSubmitting(true);
    try {
      const email = `lead_${cleanPhone.replace(/[^0-9]/g, "")}@aspirantvision.in`;
      const res = await submitPublicEnquiryAction({
        fullName: leadName.trim(),
        phone: cleanPhone,
        email,
        preferredLocation: "Blog Advisory Desk",
        enquiryMessage: `Blog Guide Inquiry: ${post.title} | Stream: ${leadStream}`,
        source: `blog_${post.slug}`,
        landingPage: `/blogs/${post.slug}`,
        consentStatus: true,
      });

      if (res.success) {
        setSubmitted(true);
      } else {
        setLeadError(res.error?.message || "Failed to submit. Try WhatsApp below.");
      }
    } catch (err: any) {
      setLeadError(err?.message || "Something went wrong. Please retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <article className="bg-[#FAFBFD] min-h-screen text-[#15182D] pb-20">
      {/* Live Reading Progress Bar */}
      <div className="fixed top-[56px] sm:top-[64px] left-0 right-0 h-[3px] bg-transparent z-40 pointer-events-none">
        <div
          className="h-full bg-[#E31E2B] transition-[width] duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Magazine Editorial Masthead */}
      <header className="bg-white border-b border-[#E7E9F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#15182D] font-bold transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Guides</span>
                </Link>
                <span className="text-[#CBD5E1]">/</span>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E31E2B]">
                  {post.category}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E9F0] hover:border-[#15182D] bg-[#FAFBFD] text-xs font-bold text-[#15182D] transition-colors cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-[#E31E2B]" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#15182D] leading-[1.09] tracking-[-0.025em]">
              {post.title}
            </h1>

            <p className="text-base sm:text-[19px] text-[#475569] leading-[1.55] font-normal max-w-3xl">
              {post.excerpt}
            </p>

            {/* Clean Byline Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#F1F3F7]">
              <div className="flex items-center gap-3">
                {post.authorImage ? (
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#E7E9F0] shrink-0">
                    <Image
                      src={post.authorImage}
                      alt={post.authorName}
                      fill
                      sizes="40px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#15182D] text-white flex items-center justify-center font-extrabold text-xs tracking-wider">
                    {getAuthorInitials(post.authorName)}
                  </div>
                )}
                <div>
                  <div className="font-extrabold text-[#15182D] text-sm">
                    {post.authorName}
                  </div>
                  <div className="text-[#687086] text-xs">{post.authorRole}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold text-[#687086]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E31E2B]" />
                  {post.formattedDate}
                </span>
                <span className="text-[#CBD5E1]">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#E31E2B]" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main 12-Col Layout — NO items-start on Grid so <aside> stretches across FULL article + related guides! */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* LEFT EDITORIAL COLUMN (8 COLS) */}
          <div className="lg:col-span-8 space-y-8 min-w-0">
            {/* Crisp Editorial Cover Photograph */}
            <figure className="space-y-2.5">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#15182D] border border-[#E7E9F0] shadow-sm">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt || post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 840px"
                  className="object-cover"
                />
              </div>
              {post.coverAlt && (
                <figcaption className="text-xs text-[#687086] pl-1">
                  {post.coverAlt}
                </figcaption>
              )}
            </figure>

            {/* Key Takeaways Highlight Strip (When Present) */}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#E7E9F0] border-l-4 border-l-[#E31E2B] p-6 sm:p-7 shadow-2xs space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#E31E2B]">
                  <BookmarkCheck className="w-4 h-4" />
                  <span>Key Takeaways From This Guide</span>
                </div>
                <ul className="space-y-2.5">
                  {post.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#15182D] font-medium leading-relaxed"
                    >
                      <span className="w-5 h-5 rounded-full bg-red-50 text-[#E31E2B] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Main Article Body Card */}
            <div className="bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-10 shadow-2xs">
              <BlogContentRenderer
                sanityBody={post.body}
                fallbackSections={post.fallbackSections}
              />

              {/* Topics / Tags Bar */}
              {post.tags && post.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t border-[#E7E9F0] flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#687086] mr-1">
                    <Tag className="w-3.5 h-3.5 text-[#E31E2B]" />
                    Topics Covered:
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

            {/* Related Guides Inside Left Column so Sticky Form Stays Pinned Throughout! */}
            {relatedPosts.length > 0 && (
              <section className="pt-4 space-y-5">
                <div className="flex items-end justify-between gap-3 pb-3 border-b border-[#E7E9F0]">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E31E2B]">
                      Continue Reading
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#15182D] mt-0.5">
                      Recommended Guides
                    </h2>
                  </div>
                  <Link
                    href="/blogs"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E31E2B] hover:underline"
                  >
                    <span>All Articles</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel._id}
                      href={`/blogs/${rel.slug}`}
                      className="bg-white rounded-2xl border border-[#E7E9F0] overflow-hidden hover:border-[#E31E2B]/40 hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="relative aspect-[16/10] bg-[#15182D] overflow-hidden">
                          <Image
                            src={rel.coverImage}
                            alt={rel.coverAlt || rel.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 280px"
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-4 space-y-1.5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E31E2B]">
                            {rel.category}
                          </span>
                          <h3 className="font-display text-sm font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors line-clamp-2 leading-snug">
                            {rel.title}
                          </h3>
                        </div>
                      </div>

                      <div className="px-4 pb-3.5 pt-2 flex items-center justify-between text-[11px] text-[#687086] border-t border-[#F8FAFC]">
                        <span>{rel.readTime}</span>
                        <span className="font-bold text-[#E31E2B] inline-flex items-center gap-1">
                          Read <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* RIGHT STICKY FORM COLUMN (4 COLS — Stretches full height; inner card stays sticky all scroll!) */}
          <aside className="lg:col-span-4 lg:self-stretch">
            <div className="lg:sticky lg:top-24 z-20">
              <div className="bg-white rounded-2xl border border-[#DCE1EC] shadow-xl overflow-hidden">
                <div className="bg-[#15182D] px-5 py-4 text-white">
                  <div className="flex items-center justify-end gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Now
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-extrabold text-white leading-snug">
                    Get Free College &amp; Course Shortlisting
                  </h2>
                  <p className="text-[11px] text-white/75 mt-1 leading-relaxed">
                    Match your scores with verified cutoffs, fees &amp; scholarship eligibility.
                  </p>
                </div>

                <div className="p-5">
                  {submitted ? (
                    <SubmissionSuccessView
                      compact={true}
                      title="Request Logged!"
                      quote="Our senior academic advisor will share a personalized college shortlist and fee comparison shortly."
                      onReset={() => setSubmitted(false)}
                      whatsappMessage={`Hello Aspirant Vision, I was reading "${post.title}" and want free admission guidance for ${leadStream}.`}
                    />
                  ) : (
                    <form onSubmit={handleLeadSubmit} className="space-y-3.5">
                      {leadError && (
                        <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-[#E31E2B] font-semibold">
                          {leadError}
                        </div>
                      )}

                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                          Student Name *
                        </label>
                        <div className="relative flex items-center">
                          <User className="w-4 h-4 text-[#687086] absolute left-3 pointer-events-none" />
                          <input
                            type="text"
                            required
                            placeholder="Enter your full name"
                            value={leadName}
                            onChange={(e) => setLeadName(e.target.value)}
                            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#15182D] placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] outline-none bg-white font-medium transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                          WhatsApp / Mobile *
                        </label>
                        <div className="flex items-stretch rounded-xl border border-[#CBD5E1] bg-white overflow-hidden focus-within:ring-2 focus-within:ring-[#E31E2B]/15 focus-within:border-[#E31E2B] transition-all">
                          <span className="inline-flex items-center px-3 bg-[#F8FAFC] border-r border-[#E2E8F0] text-xs font-extrabold text-[#15182D] select-none shrink-0">
                            +91
                          </span>
                          <input
                            type="tel"
                            required
                            placeholder="10-digit mobile number"
                            value={leadPhone}
                            onChange={(e) => setLeadPhone(e.target.value)}
                            className="w-full px-3 py-2.5 text-xs sm:text-sm text-[#15182D] placeholder:text-[#94A3B8] outline-none bg-white font-medium"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                          Preferred Stream
                        </label>
                        <div className="relative flex items-center">
                          <GraduationCap className="w-4 h-4 text-[#687086] absolute left-3 pointer-events-none" />
                          <select
                            value={leadStream}
                            onChange={(e) => setLeadStream(e.target.value)}
                            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#15182D] focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] outline-none bg-white font-semibold cursor-pointer transition-all"
                          >
                            <option value="Engineering (B.Tech / B.E.)">Engineering (B.Tech / B.E.)</option>
                            <option value="Management (MBA / PGDM)">Management (MBA / PGDM)</option>
                            <option value="Medical & Allied Health">Medical &amp; Allied Health</option>
                            <option value="Law & Legal Studies (LL.B)">Law &amp; Legal Studies</option>
                            <option value="Design & Architecture">Design &amp; Architecture</option>
                            <option value="General Course & Career Help">Help Me Choose Stream</option>
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="tactile-btn-red w-full py-3 px-4 rounded-xl font-display font-bold text-xs sm:text-sm text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Connecting Mentor...</span>
                          </>
                        ) : (
                          <>
                            <span>Request Free Callback</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>

                      <div className="pt-2.5 border-t border-gray-100 space-y-2.5">
                        <a
                          href={`https://wa.me/919876543210?text=${encodeURIComponent(
                            `Hi Aspirant Vision, I was reading "${post.title}" and need guidance for ${leadStream}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Chat Directly on WhatsApp</span>
                        </a>

                        <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#687086] font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>100% Free Counseling • Zero Spam</span>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
