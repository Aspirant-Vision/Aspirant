"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Star,
  Quote,
  Award,
  CheckCircle2,
  Building,
  Briefcase,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import { cn } from "@/lib/utils";

interface StudentStory {
  id: string;
  name: string;
  stream: "engineering" | "management" | "medical";
  course: string;
  college: string;
  rankBadge: string;
  companyBadge: string;
  image: string;
  quote: string;
  rating: number;
}

const SUCCESS_STORIES: StudentStory[] = [
  {
    id: "priya-sharma",
    name: "Priya Sharma",
    stream: "engineering",
    course: "B.Tech Computer Science",
    college: "RVCE Bengaluru",
    rankBadge: "COMEDK / JEE Main Qualifier",
    companyBadge: "Choice-Filling & Branch Counselling",
    image: "/images/ss_crops/student_1_highres.jpg",
    quote:
      "My mentor helped us compare branch options and understand previous year cutoffs clearly. From choice filling to campus documentation, the entire process felt organised and calm.",
    rating: 5,
  },
  {
    id: "rahul-mehta",
    name: "Rahul Mehta",
    stream: "management",
    course: "MBA / PGDM Strategy & Finance",
    college: "XLRI Jamshedpur",
    rankBadge: "XAT Percentile Shortlist",
    companyBadge: "Profile Review & Interview Preparation",
    image: "/images/ss_crops/student_2_highres.jpg",
    quote:
      "Structured mentoring for my WAT and Personal Interview rounds gave me clarity on curriculum fit and selection expectations that generic online forums simply lacked.",
    rating: 5,
  },
  {
    id: "ankita-patra",
    name: "Ankita Patra",
    stream: "engineering",
    course: "B.Tech AI & Data Science",
    college: "KIIT University",
    rankBadge: "Merit Fee Concession Shortlist",
    companyBadge: "Fee Structure & Hostel Transparency",
    image: "/images/ss_crops/student_3_highres.jpg",
    quote:
      "Coming from Odisha, having Aspirant Vision's counsellors walk my parents through the official fee breakdown, campus facilities, and merit concession criteria gave our whole family confidence.",
    rating: 5,
  },
];

export function StudentSuccessStories() {
  const { openModal } = useCounselingModal();
  const [activeStream, setActiveStream] = useState<"all" | "engineering" | "management">("all");

  const filteredStories = SUCCESS_STORIES.filter(
    (s) => activeStream === "all" || s.stream === activeStream
  );

  return (
    <section id="testimonials" className="py-6 sm:py-14 lg:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-4 sm:mb-12 gap-3 sm:gap-4 border-b border-[#E7E9F0] pb-3.5 sm:pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#E31E2B] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Student Outcomes</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D] tracking-tight">
            Real Student Experiences.{" "}
            <span className="text-[#E31E2B]">Real Academic Journeys.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#687086] mt-1.5 max-w-2xl leading-relaxed">
            Every student&apos;s college journey is different. Take a look at real student experiences to see how admission guidance helped bring clarity, structure, and confidence when comparing options.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => setActiveStream("all")}
            className={cn(
              "px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-bold transition-all",
              activeStream === "all"
                ? "tactile-btn-red text-white"
                : "tactile-pill text-[#687086] hover:text-[#15182D]"
            )}
          >
            All Stories ({SUCCESS_STORIES.length})
          </button>
          <button
            onClick={() => setActiveStream("engineering")}
            className={cn(
              "px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-bold transition-all",
              activeStream === "engineering"
                ? "tactile-btn-red text-white"
                : "tactile-pill text-[#687086] hover:text-[#15182D]"
            )}
          >
            Engineering
          </button>
          <button
            onClick={() => setActiveStream("management")}
            className={cn(
              "px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-bold transition-all",
              activeStream === "management"
                ? "tactile-btn-red text-white"
                : "tactile-pill text-[#687086] hover:text-[#15182D]"
            )}
          >
            Management
          </button>
        </div>
      </div>

      {/* 3 Rich High-Impact Testimonial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 mb-5 sm:mb-12">
        {filteredStories.map((story) => (
          <div
            key={story.id}
            onClick={() => openModal(`Success Story: ${story.name}`)}
            className="tactile-card rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 border border-[#E7E9F0] hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between group bg-white min-w-0"
          >
            <div>
              {/* Top Header: Student Avatar & Verified Badge */}
              <div className="flex items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                  {/* High-Resolution Crisp Student Portrait */}
                  <div className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#E7E9F0] shadow-sm shrink-0 bg-gray-100">
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-base text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-tight">
                      {story.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-[#687086] mt-0.5">
                      <Building className="w-3 h-3 text-[#E31E2B]" />
                      <span>{story.college}</span>
                    </div>
                    <div className="text-[10.5px] font-semibold text-[#15182D] mt-0.5">
                      {story.course}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-0.5">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>

              {/* Badges Row: Exam Rank & Placement CTC */}
              <div className="space-y-1.5 mb-3 sm:mb-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-md bg-red-50 text-[#E31E2B] text-[10.5px] sm:text-[11px] font-black tracking-wide border border-red-100">
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  <span>{story.rankBadge}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 sm:py-1 rounded-md border border-emerald-100">
                  <Briefcase className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span className="truncate">{story.companyBadge}</span>
                </div>
              </div>

              {/* Quotation with Red Left Border */}
              <p className="text-xs sm:text-[13px] text-[#15182D] font-normal leading-relaxed italic border-l-2 border-[#E31E2B] pl-3 py-0.5 line-clamp-4 sm:line-clamp-none">
                &ldquo;{story.quote}&rdquo;
              </p>
            </div>

            {/* Bottom Card Footer */}
            <div className="pt-3 mt-3 sm:pt-4 sm:mt-4 border-t border-gray-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1 text-[11px] text-[#687086] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>With Student Permission</span>
              </div>
              <span className="font-bold text-[#E31E2B] flex items-center gap-0.5">
                <span>Read Student Stories</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Transparency & CTA Footer */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl p-4 bg-[#F7F8FC] border border-[#E7E9F0]">
        <p className="text-[11px] sm:text-xs text-[#687086] font-medium">
          Note: We publish genuine student testimonials and independently verified admission or placement details only with explicit student permission.
        </p>
        <button
          type="button"
          onClick={() => openModal("Read Student Stories")}
          className="tactile-pill px-4 py-2 rounded-full text-xs font-bold text-[#E31E2B] shrink-0 cursor-pointer"
        >
          Read Student Stories →
        </button>
      </div>
    </section>
  );
}
