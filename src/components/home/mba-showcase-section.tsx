"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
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
          <button
            type="button"
            onClick={() => openModal("MBA & PGDM Counselling")}
            className="px-4 py-2 rounded-full border border-gray-300 bg-white hover:bg-gray-50 text-xs font-semibold text-[#0F2A44] cursor-pointer transition-colors"
          >
            Apply MBA
          </button>
          <Link
            href="/mba"
            className="bg-[#0F2A44] hover:bg-[#1a3a5c] px-4 py-2 rounded-full text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Show Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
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
