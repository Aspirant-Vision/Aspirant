"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Building2,
  GraduationCap,
  TrendingUp,
} from "lucide-react";

const CHECKLIST_ITEMS = [
  {
    icon: Award,
    title: "Accreditation & Rankings",
    desc: "Check NAAC grades, NIRF rankings, and UGC/AICTE approvals.",
    image: "/images/featured_college.webp",
  },
  {
    icon: TrendingUp,
    title: "Fee & Budget Fit",
    desc: "Compare annual tuition, hostel costs, and total program fees.",
    image: "/images/auth/campus_library.jpg",
  },
  {
    icon: GraduationCap,
    title: "Entrance & Cutoffs",
    desc: "See accepted exams and previous-year cutoff trends.",
    image: "/images/vitaly-gariev-RqR2pnTpmHA-unsplash.jpg",
  },
  {
    icon: Building2,
    title: "Campus & Location",
    desc: "Explore hostels, labs, and city connectivity before applying.",
    image: "/images/auth/campus_modern.jpg",
  },
];

export function RecruitersPlacements() {
  return (
    <section id="placements" className="py-5 sm:py-8 lg:py-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4 border-b border-[#E7E9F0] pb-5">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#15182D] tracking-tight">
            What to Check Before Applying
          </h2>
          <p className="text-xs sm:text-sm text-[#687086] mt-1 max-w-2xl leading-relaxed">
            Key factors to compare across universities before locking your shortlist.
          </p>
        </div>

        <Link
          href="/colleges"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#0F2A44] hover:bg-[#1a3a5c] text-white transition-colors shrink-0"
        >
          <span>Explore Colleges</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 4-Card College Evaluation Checklist with Images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CHECKLIST_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="group rounded-2xl border border-gray-200/90 bg-white overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col"
            >
              <div className="relative h-36 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-3 left-3 w-9 h-9 rounded-xl bg-white/95 backdrop-blur-sm text-[#0F2A44] flex items-center justify-center shadow-sm">
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-1.5 flex-1">
                <h3 className="font-display font-bold text-base text-[#15182D] group-hover:text-[#0F2A44] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#687086] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
