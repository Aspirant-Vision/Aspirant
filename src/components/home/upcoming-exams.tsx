"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, BookOpen } from "lucide-react";
import { EXAMS_MOCK_CATALOG, type SanityExamDocument } from "@/lib/exams/data";
import { cn } from "@/lib/utils";

export function UpcomingExams({
  exams = EXAMS_MOCK_CATALOG,
}: {
  exams?: SanityExamDocument[];
}) {
  const [selectedFilter, setSelectedFilter] = useState<
    "all" | "engineering" | "management" | "medical" | "law"
  >("all");

  const activeExams = exams.length > 0 ? exams : EXAMS_MOCK_CATALOG;
  const filteredExams = activeExams.filter(
    (e) => selectedFilter === "all" || e.category === selectedFilter
  );

  return (
    <section
      id="exams"
      className="py-6 sm:py-14 lg:py-16 bg-[#171B52]/[0.02] border-y border-[#E7E9F0]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-4 sm:mb-8 gap-3 sm:gap-4 border-b border-[#E7E9F0] pb-3.5 sm:pb-6">
          <div>
            <span className="text-[#E31E2B] font-bold text-xs uppercase tracking-wider block mb-1">
              — Entrance Examinations Directory
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
              Explore Popular Entrance Exams and Admission Updates
            </h2>
            <p className="text-xs sm:text-sm text-[#687086] mt-1 max-w-2xl">
              Keep up with the entrance tests. Know who can apply, when forms are due, the test schedule, and how counselling works. Explore entrance exams across different academic streams.
            </p>
          </div>

          <Link
            href="/exams"
            className="tactile-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[#E31E2B] text-xs font-bold transition-all shrink-0"
          >
            <span>Explore All Entrance Exams</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Stream Coverage & Exam Info Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-5">
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E7E9F0] p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            <div>
              <span className="font-bold text-[#15182D] block">Engineering:</span>
              <span className="text-[#687086]">JEE Main, JEE Advanced, BITSAT, OJEE, WBJEE</span>
            </div>
            <div>
              <span className="font-bold text-[#15182D] block">Management:</span>
              <span className="text-[#687086]">CAT, XAT, MAT, CMAT, SNAP</span>
            </div>
            <div>
              <span className="font-bold text-[#15182D] block">Medical:</span>
              <span className="text-[#687086]">NEET UG, NEET PG</span>
            </div>
            <div>
              <span className="font-bold text-[#15182D] block">Law:</span>
              <span className="text-[#687086]">CLAT, AILET, LSAT India</span>
            </div>
            <div className="sm:col-span-2">
              <span className="font-bold text-[#15182D] block">Other Courses:</span>
              <span className="text-[#687086]">CUET UG, CUET PG, NIFT Entrance Exam</span>
            </div>
          </div>
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#E7E9F0] p-3.5 sm:p-4">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#E31E2B] mb-2">
              Information Available
            </div>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold text-[#15182D]">
              {[
                "Eligibility requirements",
                "Application dates",
                "Examination schedule",
                "Syllabus & exam pattern",
                "Official application portal",
                "Participating colleges",
              ].map((info) => (
                <span
                  key={info}
                  className="px-2 py-0.5 rounded-md bg-[#F7F8FC] border border-[#E7E9F0]"
                >
                  {info}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-4 sm:mb-6">
          {[
            { id: "all", label: `All Exams (${activeExams.length})` },
            { id: "engineering", label: "Engineering" },
            { id: "management", label: "Management" },
            { id: "medical", label: "Medical" },
            { id: "law", label: "Law" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedFilter(tab.id as any)}
              className={cn(
                "px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer",
                selectedFilter === tab.id
                  ? "tactile-btn-red text-white"
                  : "tactile-pill text-[#687086] hover:text-[#15182D]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Clean Interactive Exam Cards */}
        <div className="space-y-3 sm:space-y-4">
          {filteredExams.map((exam) => (
            <div
              key={exam._id}
              className="bg-white rounded-2xl p-3.5 sm:p-5 transition-all hover:shadow-md border border-[#E7E9F0] hover:border-[#E31E2B]/40 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-6 group min-w-0"
            >
              {/* Left Column: Exam Image + Calendar Badge + Exam Info */}
              <Link
                href={`/exams/${exam.slug}`}
                className="flex items-start sm:items-center gap-3 sm:gap-4 flex-1 min-w-0"
              >
                {/* Dedicated Exam Thumbnail */}
                <div className="relative w-14 h-14 sm:w-24 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-[#E7E9F0] bg-[#15182D]">
                  <Image
                    src={exam.heroImage}
                    alt={exam.shortName}
                    fill
                    sizes="96px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-1 left-1.5 right-1.5 text-white text-[10px] font-extrabold leading-tight flex items-center justify-between">
                    <span>{exam.month}</span>
                    <span>{exam.day}</span>
                  </div>
                </div>

                {/* Exam Title & Meta */}
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider border",
                        exam.status === "APPLICATIONS OPEN"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : exam.status === "CLOSING SOON"
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : "bg-[#F4F6FA] text-[#15182D] border-[#E7E9F0]"
                      )}
                    >
                      {exam.status}
                    </span>
                    <span className="text-[11px] font-semibold text-[#687086]">
                      {exam.conductingBody}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base sm:text-lg text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-snug">
                    {exam.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#687086]">
                    <span>
                      Mode: <strong className="text-[#15182D]">{exam.examMode}</strong>
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="truncate">
                      Eligibility: <strong className="text-[#15182D]">{exam.eligibilityShort}</strong>
                    </span>
                  </div>
                </div>
              </Link>

              {/* Right Column: Schedule Stats + Direct Exam Guide Link */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0 pt-2.5 lg:pt-0 border-t lg:border-t-0 border-gray-100">
                <div className="bg-[#FAFBFD] px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl border border-[#E7E9F0] grid grid-cols-2 gap-3 sm:gap-4 text-xs w-full sm:w-auto sm:min-w-[220px]">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-[#687086]">
                      Form Deadline
                    </div>
                    <div className="font-extrabold text-[#E31E2B] text-xs sm:text-sm mt-0.5">
                      {exam.deadline}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-[#687086]">
                      Exam Date
                    </div>
                    <div className="font-bold text-[#15182D] text-xs sm:text-sm mt-0.5">
                      {exam.examDate}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/exams/${exam.slug}`}
                    className="tactile-btn-red flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Explore Exam</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={exam.officialLinks.officialPortal}
                    target={exam.officialLinks.officialPortal.startsWith("http") ? "_blank" : undefined}
                    rel={
                      exam.officialLinks.officialPortal.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="p-2.5 rounded-xl border border-[#E7E9F0] hover:border-[#15182D] text-[#15182D] transition-colors shrink-0"
                    title="Official Portal"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
