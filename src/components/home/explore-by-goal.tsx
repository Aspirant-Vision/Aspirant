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
      name: "Engineering",
      icon: Cog,
      color: "text-[#E31E2B]",
      colleges: "Top B.Tech Campuses",
      href: "/colleges?type=Engineering",
    },
    {
      name: "Management",
      icon: TrendingUp,
      color: "text-[#E31E2B]",
      colleges: "620+ Colleges",
      href: "/mba",
      badge: "MBA | PGDM",
    },
    {
      name: "Medical",
      icon: PlusSquare,
      color: "text-[#E31E2B]",
      colleges: "340+ Colleges",
      href: "/colleges?type=Medical",
    },
    {
      name: "Law",
      icon: Scale,
      color: "text-[#E31E2B]",
      colleges: "180+ Colleges",
      href: "/colleges?type=Law",
    },
    {
      name: "Design",
      icon: PenTool,
      color: "text-[#E31E2B]",
      colleges: "120+ Colleges",
      href: "/colleges?type=Design+%26+Media",
    },
    {
      name: "Commerce",
      icon: Layers,
      color: "text-amber-600",
      colleges: "410+ Colleges",
      href: "/colleges?type=Arts+%26+Science",
    },
    {
      name: "Arts & Science",
      icon: Palette,
      color: "text-[#E31E2B]",
      colleges: "290+ Colleges",
      href: "/colleges?type=Arts+%26+Science",
    },
    {
      name: "More",
      icon: LayoutGrid,
      color: "text-[#171B52]",
      colleges: "All Streams",
      href: "/colleges",
    },
  ];

  return (
    <section id="courses" className="scroll-mt-24 py-6 sm:py-14 lg:py-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-4 sm:mb-8 gap-2.5 sm:gap-3 border-b border-[#E7E9F0] pb-3.5 sm:pb-5">
        <div>
          <h2 className="font-display text-xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
            Explore by <span className="text-[#E31E2B]">Your Goal</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#687086] mt-1">
            Choose your stream and find the best colleges, courses and admission options.
          </p>
        </div>
        <button
          onClick={() => openModal("All Courses & Streams")}
          className="tactile-pill px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-[#E31E2B] font-bold text-xs sm:text-sm flex items-center gap-1.5 hover:text-[#c91622] cursor-pointer"
        >
          <span>Explore All Courses</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 8 Tactile Cards with Interactive Skeuomorphic Icon Boxes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-4">
        {streams.map((stream: any, idx) => {
          const Icon = stream.icon;
          const CardContent = (
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              {stream.badge && (
                <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full text-[8px] font-extrabold bg-[#E31E2B] text-white tracking-wider shadow-xs">
                  HOT
                </span>
              )}
              <div
                className={`tactile-icon-box w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center ${stream.color}`}
              >
                <Icon className="w-4 h-4 sm:w-6 sm:h-6 stroke-[2]" />
              </div>
              <div className="leading-tight mt-0.5 sm:mt-1">
                <span className="text-xs sm:text-sm font-bold text-[#15182D] group-hover:text-[#E31E2B] transition-colors block">
                  {stream.name}
                </span>
                <span className="text-[10px] text-[#687086] font-medium block mt-0.5">
                  {stream.colleges}
                </span>
              </div>
            </div>
          );

          if (stream.href) {
            return (
              <Link
                key={idx}
                href={stream.href}
                className="tactile-card rounded-xl sm:rounded-2xl p-2.5 sm:p-5 flex flex-col items-center justify-center gap-2 sm:gap-2.5 text-center group cursor-pointer border border-red-200/80 bg-red-50/20 hover:border-[#E31E2B]"
              >
                {CardContent}
              </Link>
            );
          }

          return (
            <button
              key={idx}
              onClick={() => openModal(`Stream: ${stream.name}`)}
              className="tactile-card rounded-xl sm:rounded-2xl p-2.5 sm:p-5 flex flex-col items-center justify-center gap-2 sm:gap-2.5 text-center group cursor-pointer"
            >
              {CardContent}
            </button>
          );
        })}
      </div>

      {/* Featured Goal & Stream Exploration Visual Banner */}
      <div className="mt-5 sm:mt-8 relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E7E9F0] shadow-sm bg-slate-900 group">
        <div className="relative min-h-[195px] sm:min-h-[224px] md:h-64 w-full flex items-center">
          <Image
            src="/images/explore-by-goal-v2.webp"
            alt="Explore Colleges by Degree Goal - Aspirant Vision"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="relative z-10 w-full h-full bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/45 sm:via-slate-950/50 sm:to-transparent flex items-center p-4 sm:p-10">
            <div className="max-w-xl space-y-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-red-600/90 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
                Direct Academic Advisory
              </span>
              <h3 className="text-base sm:text-2xl font-extrabold text-white leading-snug">
                Not sure which stream or college fits your career goals?
              </h3>
              <p className="text-[11px] sm:text-sm text-slate-200 line-clamp-2">
                Our certified counsellors map your CAT, XAT, JEE, NEET &amp; graduation scores to premier eligible colleges with guaranteed zero admission stress.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openModal("Career Stream Mapping Session")}
                  className="tactile-btn-red text-white px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold inline-flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <span>Book Free Stream Mapping</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <Link
                  href="/mba"
                  className="bg-white hover:bg-slate-100 text-[#15182D] px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold inline-flex items-center gap-1.5 shadow-md border border-slate-200 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#E31E2B]" />
                  <span className="text-[#15182D] font-extrabold">Explore MBA | PGDM Hub</span>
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
