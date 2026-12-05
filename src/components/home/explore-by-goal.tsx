"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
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
      name: "Engineering & Technology",
      icon: Cog,
      color: "text-[#E31E2B]",
      description: "Explore B.Tech, M.Tech and other engineering programmes at known technical institutions.",
      href: "/colleges?type=Engineering",
    },
    {
      name: "Management",
      icon: TrendingUp,
      color: "text-[#E31E2B]",
      description: "Discover BBA, MBA and PGDM programmes to build your future in business and management.",
      href: "/mba",
      badge: "MBA | PGDM",
    },
    {
      name: "Healthcare",
      icon: PlusSquare,
      color: "text-[#E31E2B]",
      description: "Explore MBBS, BDS, Nursing, Pharmacy and other healthcare courses.",
      href: "/colleges?type=Medical",
    },
    {
      name: "Law",
      icon: Scale,
      color: "text-[#E31E2B]",
      description: "Find undergraduate and postgraduate law programmes at recognised institutions.",
      href: "/colleges?type=Law",
    },
    {
      name: "Design",
      icon: PenTool,
      color: "text-[#E31E2B]",
      description: "Explore courses in fashion, graphic design, architecture, animation and creative studies.",
      href: "/colleges?type=Design+%26+Media",
    },
    {
      name: "Commerce",
      icon: Layers,
      color: "text-amber-600",
      description: "Discover B.Com, M.Com, finance, accounting and business-related programmes.",
      href: "/colleges?type=Arts+%26+Science",
    },
    {
      name: "Science",
      icon: Palette,
      color: "text-[#E31E2B]",
      description: "Explore undergraduate and postgraduate courses in humanities, science and social sciences.",
      href: "/colleges?type=Arts+%26+Science",
    },
    {
      name: "All Courses & Streams",
      icon: LayoutGrid,
      color: "text-[#171B52]",
      description: "Browse recognised degree programmes, entrance rules and college options across India.",
      href: "/courses",
    },
  ];

  return (
    <section id="courses" className="scroll-mt-24 py-6 sm:py-14 lg:py-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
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
            Choose your stream and discover colleges, academic programmes and admission opportunities that match your interests and goals.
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
              {stream.badge && (
                <span className="absolute top-3.5 right-3.5 px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-[#E31E2B] text-white tracking-wider shadow-xs">
                  {stream.badge}
                </span>
              )}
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

      {/* Section 3: Direct Academic Advisory Visual Banner */}
      <div className="mt-6 sm:mt-10 relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E7E9F0] shadow-sm bg-slate-900 group">
        <div className="relative min-h-[220px] sm:min-h-[240px] w-full flex items-center">
          <Image
            src="/images/explore-by-goal-v2.webp"
            alt="Direct Academic Advisory - Aspirant Vision"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="relative z-10 w-full h-full bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/45 sm:via-slate-950/65 sm:to-transparent flex items-center p-5 sm:p-10">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/90 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
                Direct Academic Advisory
              </span>
              <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-snug">
                Not Sure Which Course or College Is Right for You?
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Choosing the academic path can be hard. Our admission counsellors assist you in reviewing your profile, entrance exam scores, interests and career goals so that you can find suitable colleges and courses. Get clarity on eligibility, college options, fee structures and admission requirements before you make your decision.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => openModal("Direct Academic Advisory Session")}
                  className="tactile-btn-red text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <span>Book Free Counselling</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <Link
                  href="/mba"
                  className="bg-white hover:bg-slate-100 text-[#15182D] px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 shadow-md border border-slate-200 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#E31E2B]" />
                  <span className="text-[#15182D] font-extrabold">Explore MBA &amp; PGDM Colleges</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E31E2B]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
