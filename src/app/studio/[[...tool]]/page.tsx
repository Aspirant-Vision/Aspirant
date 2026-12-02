import React from "react";
import Link from "next/link";
import { ArrowLeft, Database, ExternalLink, FileText, GraduationCap, Settings } from "lucide-react";
import { isSanityConfigured } from "@/sanity/env";
import { StudioClient } from "./studio-client";

export const dynamic = "force-dynamic";

export default function SanityStudioPage() {
  if (isSanityConfigured()) {
    return <StudioClient />;
  }

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#15182D] flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl border border-[#E7E9F0] shadow-lg p-7 sm:p-10 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#E31E2B] border border-red-200 text-xs font-extrabold uppercase tracking-wider">
              <Database className="w-3.5 h-3.5" />
              Sanity Studio Setup
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D]">
              Connect Your Sanity Project ID
            </h1>
          </div>
          <Link
            href="/admin/content"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#687086] hover:text-[#15182D]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Admin</span>
          </Link>
        </div>

        <p className="text-sm text-[#475569] leading-relaxed">
          Sanity CMS schemas for <strong>Entrance Exams</strong> (<code>exam</code>) and{" "}
          <strong>Blogs &amp; Admission Guides</strong> (<code>blogPost</code>) are already installed
          and mounted at <code>/studio</code>. Right now your app is serving built-in fallback data
          until a real Sanity Project ID is added.
        </p>

        <div className="rounded-2xl bg-[#0C1029] text-gray-100 p-5 text-xs font-mono space-y-1.5 overflow-x-auto">
          <div className="text-emerald-400 font-sans font-bold text-[11px] uppercase tracking-wider mb-2">
            Add to .env.local &amp; Vercel Environment Variables
          </div>
          <div>NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id</div>
          <div>NEXT_PUBLIC_SANITY_DATASET=production</div>
          <div>NEXT_PUBLIC_SANITY_API_VERSION=2024-03-01</div>
          <div className="text-gray-400"># SANITY_API_READ_TOKEN=your_read_token</div>
          <div className="text-gray-400"># SANITY_REVALIDATE_SECRET=your_webhook_secret</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0] space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#15182D]">
              <GraduationCap className="w-4 h-4 text-[#E31E2B]" />
              <span>Entrance Exams Schema</span>
            </div>
            <p className="text-xs text-[#687086]">
              Manage deadlines, schedules, syllabus, cutoffs, official portals &amp; accepting campuses.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0] space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#15182D]">
              <FileText className="w-4 h-4 text-[#E31E2B]" />
              <span>Blogs &amp; Guides Schema</span>
            </div>
            <p className="text-xs text-[#687086]">
              Publish rich-text guides, career tips, exam strategies &amp; featured homepage posts.
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3 border-t border-[#E7E9F0]">
          <a
            href="https://www.sanity.io/manage"
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn-red inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs font-bold"
          >
            <span>Open Sanity Manage Dashboard</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Link
            href="/exams"
            className="tactile-btn-white inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#15182D]"
          >
            <span>Preview Live /exams</span>
          </Link>
          <Link
            href="/blogs"
            className="tactile-btn-white inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#15182D]"
          >
            <span>Preview Live /blogs</span>
          </Link>
          <Link
            href="/admin/content"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#687086] hover:text-[#E31E2B] ml-auto"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Admin CMS Status</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
