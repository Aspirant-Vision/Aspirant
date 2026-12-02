import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { dataset, isSanityConfigured, projectId } from "@/sanity/env";
import { getAllExams } from "@/lib/exams/data";
import { getAllBlogs } from "@/lib/blogs/data";

export const dynamic = "force-dynamic";

export default async function AdminSanityContentPage() {
  await requireAdmin("/admin/login");

  const configured = isSanityConfigured();
  const [exams, blogs] = await Promise.all([getAllExams(), getAllBlogs()]);
  const examSource = exams[0]?.lastSyncedSource || "mock";
  const blogSource = blogs[0]?.lastSyncedSource || "mock";

  return (
    <div className="p-5 sm:p-8 max-w-6xl mx-auto space-y-8 text-[#15182D]">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
            <Layers className="w-4 h-4" />
            <span>Headless Content Control</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D]">
            Sanity CMS — Exams &amp; Editorial Blogs
          </h1>
          <p className="text-sm text-gray-500">
            Entrance Exams and Blogs &amp; Admission Guides are managed directly inside Sanity Studio.
          </p>
        </div>

        <Link
          href="/studio"
          target="_blank"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E31E2B] hover:bg-[#c81824] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
        >
          <span>Launch Sanity Studio</span>
          <ExternalLink className="w-4 h-4" />
        </Link>
      </div>

      {/* Live Connection Banner */}
      <div
        className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          configured
            ? "bg-emerald-50/60 border-emerald-200"
            : "bg-amber-50/70 border-amber-200"
        }`}
      >
        <div className="flex items-start gap-3">
          {configured ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <h2 className="text-sm font-extrabold text-[#15182D]">
              {configured
                ? `Connected to Sanity Project (${projectId} / ${dataset})`
                : "Sanity Project ID Not Yet Configured — Serving Curated Mock Data"}
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              {configured
                ? "New or edited Entrance Exams and Blog Posts in Sanity Studio sync automatically to /exams, /blogs, and Homepage sections."
                : "Add NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET to .env.local to activate live Sanity Studio editing at /studio."}
            </p>
          </div>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider shrink-0 border ${
            configured
              ? "bg-white text-emerald-700 border-emerald-200"
              : "bg-white text-amber-800 border-amber-200"
          }`}
        >
          {configured ? "Live Sanity Sync" : "Mock Fallback Active"}
        </span>
      </div>

      {/* Two Sanity Controlled Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Entrance Exams */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-2xs flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-[#E31E2B] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-[11px] font-bold">
                Schema: <code>exam</code> • Source: {examSource}
              </span>
            </div>

            <div>
              <h3 className="text-lg font-extrabold text-[#15182D]">
                Entrance Exams Management
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Controls application deadlines, schedules, exam pattern, syllabus modules, cutoff benchmarks, official portals, and accepting colleges across{" "}
                <code>/</code>, <code>/exams</code>, and <code>/exams/[slug]</code>.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-[10px] font-bold uppercase text-gray-500">
                  Active Exams
                </div>
                <div className="text-xl font-extrabold text-[#15182D] mt-0.5">
                  {exams.length}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-[10px] font-bold uppercase text-gray-500">
                  Studio Route
                </div>
                <div className="text-xs font-bold text-[#E31E2B] mt-1.5">
                  /studio/structure/exam
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-3 border-t border-gray-100">
            <Link
              href="/studio"
              target="_blank"
              className="flex-1 text-center px-4 py-2.5 rounded-xl bg-[#15182D] hover:bg-[#1f2442] text-white text-xs font-bold transition-colors"
            >
              Manage Exams in Sanity
            </Link>
            <Link
              href="/exams"
              target="_blank"
              className="px-4 py-2.5 rounded-xl border border-gray-200 hover:border-gray-300 text-xs font-bold text-[#15182D]"
            >
              View Live
            </Link>
          </div>
        </div>

        {/* Blogs & Guides */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-2xs flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#171B52] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-[11px] font-bold">
                Schema: <code>blogPost</code> • Source: {blogSource}
              </span>
            </div>

            <div>
              <h3 className="text-lg font-extrabold text-[#15182D]">
                Blogs &amp; Admission Guides
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Controls rich-text articles, cover photography, featured homepage stories, categories, tags, and SEO metadata across{" "}
                <code>/</code>, <code>/blogs</code>, and <code>/blogs/[slug]</code>.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-[10px] font-bold uppercase text-gray-500">
                  Published Posts
                </div>
                <div className="text-xl font-extrabold text-[#15182D] mt-0.5">
                  {blogs.length}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-[10px] font-bold uppercase text-gray-500">
                  Studio Route
                </div>
                <div className="text-xs font-bold text-[#E31E2B] mt-1.5">
                  /studio/structure/blogPost
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-3 border-t border-gray-100">
            <Link
              href="/studio"
              target="_blank"
              className="flex-1 text-center px-4 py-2.5 rounded-xl bg-[#15182D] hover:bg-[#1f2442] text-white text-xs font-bold transition-colors"
            >
              Manage Blogs in Sanity
            </Link>
            <Link
              href="/blogs"
              target="_blank"
              className="px-4 py-2.5 rounded-xl border border-gray-200 hover:border-gray-300 text-xs font-bold text-[#15182D]"
            >
              View Live
            </Link>
          </div>
        </div>
      </div>

      {/* Webhook Info Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-gray-500">
          <RefreshCw className="w-3.5 h-3.5 text-[#E31E2B]" />
          <span>On-Demand Sanity Revalidation Webhook</span>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">
          Configure a webhook in Sanity Manage (<code>API &rarr; Webhooks</code>) for document events{" "}
          <code>Create / Update / Delete</code> on types <code>exam</code> and <code>blogPost</code> pointing to:
        </p>
        <div className="flex flex-wrap items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 text-xs font-mono text-[#15182D]">
          <Database className="w-4 h-4 text-[#E31E2B]" />
          <span>POST /api/revalidate/sanity</span>
          <span className="text-gray-400">
            (Header: x-sanity-secret = $SANITY_REVALIDATE_SECRET)
          </span>
        </div>
      </div>
    </div>
  );
}
