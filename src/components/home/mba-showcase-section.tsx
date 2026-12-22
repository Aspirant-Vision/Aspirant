"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  LineChart,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

const MBA_SPECIALIZATIONS = [
  {
    icon: LineChart,
    title: "Finance & FinTech",
    tag: "Banking • Corporate Finance",
  },
  {
    icon: TrendingUp,
    title: "Marketing & Strategy",
    tag: "Brand • Digital Growth",
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    tag: "Data • Product Mgmt",
  },
  {
    icon: Users,
    title: "HR & Operations",
    tag: "People • Supply Chain",
  },
];

export function MbaShowcaseSection() {
  const { openModal } = useCounselingModal();

  return (
    <section className="py-5 sm:py-8 lg:py-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-5">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-[#E7E9F0] pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[#E31E2B] font-bold text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>MBA &amp; PGDM • 2027</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
            Top MBA &amp; PGDM Colleges
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/mba"
            className="bg-[#0F2A44] hover:bg-[#1a3a5c] px-4 py-2 rounded-full text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Explore MBA Colleges</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Dedicated MBA/PGDM Hero Card */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0B1730] border border-slate-800/80 shadow-2xl">
        <Image
          src="/images/disciplines/management.jpg"
          alt="MBA and PGDM Business School Programs"
          fill
          sizes="(max-width: 1360px) 100vw, 1360px"
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071226]/95 via-[#0B1C38]/85 to-[#0B1C38]/55" />
        <div className="relative z-10 p-6 sm:p-9 lg:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Dedicated MBA &amp; PGDM Desk • 2027–28</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Fast-Track Your Admission to Top B-Schools Across India
            </h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              Compare AICTE-approved PGDM &amp; MBA programs, fee structures, scholarships, and placements with personalised 1-on-1 guidance.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-100 font-medium pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                CAT, XAT, CMAT &amp; MAT Guidance
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                Verified Fee &amp; Placement Sheets
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                Merit Scholarship Assistance
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch gap-3 shrink-0 lg:min-w-[230px]">
            <button
              type="button"
              onClick={() => openModal("MBA / PGDM Specializations", { imageUrl: "/images/disciplines/management.jpg" })}
              className="tactile-btn-red px-6 py-3.5 rounded-xl text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer whitespace-nowrap"
            >
              <span>Start Application</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              href="/mba"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold text-center transition-colors whitespace-nowrap"
            >
              View All B-Schools
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Specialisations Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {MBA_SPECIALIZATIONS.map((spec) => {
          const Icon = spec.icon;
          return (
            <Link
              key={spec.title}
              href="/mba"
              className="group p-4 rounded-2xl bg-white border border-gray-200 hover:border-[#0F2A44] hover:bg-[#0F2A44] transition-all duration-300 flex items-center gap-3 shadow-xs hover:shadow-md"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0F2A44] group-hover:bg-white text-white group-hover:text-[#0F2A44] flex items-center justify-center shrink-0 transition-colors">
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-xs sm:text-sm text-[#15182D] group-hover:text-white truncate transition-colors">
                  {spec.title}
                </div>
                <div className="text-[10.5px] text-[#687086] group-hover:text-slate-300 truncate transition-colors">
                  {spec.tag}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
