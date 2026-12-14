"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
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
    <section className="py-5 sm:py-8 lg:py-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#15182D] via-[#1B2040] to-[#2B101C] text-white p-6 sm:p-10 lg:p-12 shadow-xl border border-white/10">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#E31E2B]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FF8585] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>MBA &amp; PGDM • 2027</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight">
              Accelerate Your Career With{" "}
              <span className="text-[#FF4D58]">MBA &amp; PGDM</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-lg">
              Compare AICTE &amp; UGC approved business schools, explore high-growth specialisations, and get 1-on-1 guidance for CAT, XAT, MAT, and CMAT admissions.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/mba"
                className="tactile-btn-red px-5 py-3 rounded-xl text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-md"
              >
                <Briefcase className="w-4 h-4" />
                <span>Explore MBA &amp; PGDM Hub</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => openModal("MBA & PGDM Counselling")}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Book MBA Counselling
              </button>
            </div>
          </div>

          {/* Right Specializations Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {MBA_SPECIALIZATIONS.map((spec) => {
              const Icon = spec.icon;
              return (
                <Link
                  key={spec.title}
                  href="/mba"
                  className="group p-4 sm:p-5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-[#FF4D58]/50 transition-all flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E31E2B]/20 border border-[#E31E2B]/40 text-[#FF6B74] flex items-center justify-center shrink-0 group-hover:bg-[#E31E2B] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-sm sm:text-base text-white group-hover:text-[#FF8585] transition-colors">
                      {spec.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                      {spec.tag}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
