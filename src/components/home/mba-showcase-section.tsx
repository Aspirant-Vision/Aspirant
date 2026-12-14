"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  LineChart,
  MapPin,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

const MBA_COLLEGES = [
  {
    name: "XLRI Jamshedpur",
    location: "Jamshedpur, Jharkhand",
    exam: "XAT",
    nirf: "#9 NIRF Mgmt",
    avgCtc: "₹29.8 LPA",
    image: "/images/featured_college.webp",
  },
  {
    name: "SPJIMR Mumbai",
    location: "Mumbai, Maharashtra",
    exam: "CAT / GMAT",
    nirf: "#20 NIRF Mgmt",
    avgCtc: "₹33.0 LPA",
    image: "/images/feature_college.webp",
  },
  {
    name: "SIBM Pune",
    location: "Pune, Maharashtra",
    exam: "SNAP",
    nirf: "#13 NIRF Mgmt",
    avgCtc: "₹28.1 LPA",
    image: "/images/campuses/soa.png",
  },
  {
    name: "XIM University",
    location: "Bhubaneswar, Odisha",
    exam: "XAT / CAT / XGMT",
    nirf: "Top 50 Mgmt",
    avgCtc: "₹19.5 LPA",
    image: "/images/campuses/kiit.png",
  },
];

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

      {/* 4 MBA College Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MBA_COLLEGES.map((clg) => (
          <Link
            key={clg.name}
            href="/mba"
            className="tactile-card rounded-2xl overflow-hidden bg-white group flex flex-col justify-between border border-[#E7E9F0] hover:border-[#15182D]/30 transition-all"
          >
            <div>
              <div className="relative h-32 w-full bg-gray-100 overflow-hidden">
                <Image
                  src={clg.image}
                  alt={clg.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-md bg-[#15182D]/90 text-white text-[10px] font-bold">
                  {clg.nirf}
                </span>
              </div>

              <div className="p-4 space-y-2.5">
                <h3 className="font-display font-bold text-sm sm:text-base text-[#15182D] group-hover:text-[#0F2A44] transition-colors leading-snug">
                  {clg.name}
                </h3>
                <div className="flex items-center gap-1 text-[11px] text-[#687086]">
                  <MapPin className="w-3.5 h-3.5 text-[#0F2A44] shrink-0" />
                  <span className="truncate">{clg.location}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-gray-100 text-[11px]">
                  <div>
                    <span className="text-[#687086] block">Exam</span>
                    <span className="font-bold text-[#15182D]">{clg.exam}</span>
                  </div>
                  <div>
                    <span className="text-[#687086] block">Avg CTC</span>
                    <span className="font-bold text-emerald-700">{clg.avgCtc}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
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
