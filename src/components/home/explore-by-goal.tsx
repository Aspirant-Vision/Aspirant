"use client";

import React from "react";
import Link from "next/link";
import { MinimalLeadForm } from "@/components/home/minimal-lead-form";
import {
  Cog,
  TrendingUp,
  PlusSquare,
  Scale,
  PenTool,
  Layers,
  Palette,
  LayoutGrid,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

export function ExploreByGoal() {
  const { openModal } = useCounselingModal();

  const streams = [
    {
      name: "Engineering & Tech",
      icon: Cog,
      color: "text-[#E31E2B]",
      description: "B.Tech • M.Tech",
      href: "/colleges?type=Engineering",
    },
    {
      name: "Management",
      icon: TrendingUp,
      color: "text-[#E31E2B]",
      description: "BBA • MBA • PGDM",
      href: "/mba",
    },
    {
      name: "Healthcare",
      icon: PlusSquare,
      color: "text-[#E31E2B]",
      description: "MBBS • BDS • Pharmacy",
      href: "/colleges?type=Medical",
    },
    {
      name: "Law",
      icon: Scale,
      color: "text-[#E31E2B]",
      description: "BA LL.B • LL.M",
      href: "/colleges?type=Law",
    },
    {
      name: "Design",
      icon: PenTool,
      color: "text-[#E31E2B]",
      description: "B.Des • B.Arch",
      href: "/colleges?type=Design+%26+Media",
    },
    {
      name: "Commerce",
      icon: Layers,
      color: "text-amber-600",
      description: "B.Com • M.Com • Finance",
      href: "/colleges?type=Arts+%26+Science",
    },
    {
      name: "Science",
      icon: Palette,
      color: "text-[#E31E2B]",
      description: "B.Sc • M.Sc • Humanities",
      href: "/colleges?type=Arts+%26+Science",
    },
    {
      name: "All Courses",
      icon: LayoutGrid,
      color: "text-[#171B52]",
      description: "All Streams & Degrees",
      href: "/courses",
    },
  ];

  return (
    <section id="courses" className="scroll-mt-24 py-5 sm:py-8 lg:py-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-4 sm:mb-8 gap-2.5 sm:gap-3 border-b border-[#E7E9F0] pb-3.5 sm:pb-5">
        <div>
          <span className="text-[#E31E2B] font-bold text-xs uppercase tracking-wider block mb-1">
            — Explore by Your Goal
          </span>
          <h2 className="font-display text-xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
            Explore Courses That Match Your{" "}
            <span className="text-[#E31E2B]">Career Goals</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#687086] mt-1 max-w-2xl">
            Choose your stream to discover matching colleges and programmes.
          </p>
        </div>
        <Link
          href="/courses"
          className="tactile-pill px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-[#E31E2B] font-bold text-xs sm:text-sm flex items-center gap-1.5 hover:text-[#c91622] shrink-0"
        >
          <span>Explore All Courses</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 8 Stream Cards in Balanced 4-Column Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {streams.map((stream, idx) => {
          const Icon = stream.icon;
          return (
            <Link
              key={idx}
              href={stream.href}
              className="tactile-card relative rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-2.5 group cursor-pointer border border-[#E7E9F0] bg-white hover:border-[#E31E2B]/50 transition-all"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`tactile-icon-box w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 ${stream.color}`}
                >
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="min-w-0 pr-10 sm:pr-0">
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-snug">
                    {stream.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#687086] font-medium leading-relaxed mt-1">
                    {stream.description}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Section 3: Career Guidance Support — Inline Admission Guidance Form */}
      <MinimalLeadForm
        badge="Career Guidance Support"
        title="Admission Guidance"
        subtitle="Not sure which course or college is right for you? Share your details to compare courses, fees, and colleges."
        buttonLabel="Get Admission Guidance"
        source="home_career_guidance_support"
        defaultCourse="Engineering (B.Tech / M.Tech)"
        className="px-0 sm:px-0 lg:px-0 py-0 sm:py-0 mt-6 sm:mt-10 max-w-none"
      />
    </section>
  );
}
