"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Calendar,
  ArrowRight,
  ExternalLink,
  BookOpen,
  X,
} from "lucide-react";
import { SanityExamDocument } from "@/lib/exams/data";
import { cn } from "@/lib/utils";

interface ExamsDirectoryClientProps {
  exams: SanityExamDocument[];
}

export function ExamsDirectoryClient({ exams }: ExamsDirectoryClientProps) {
  const [category, setCategory] = useState<"all" | "engineering" | "management" | "medical" | "law">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exams.filter((e) => {
      const catMatch = category === "all" || e.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.shortName.toLowerCase().includes(q) ||
        e.conductingBody.toLowerCase().includes(q) ||
        e.streamLabel.toLowerCase().includes(q)
      );
    });
  }, [exams, category, query]);

  return (
    <div className="bg-[#F7F8FC] pb-12">
      {/* Header Banner */}
      <section className="bg-[#121633] text-white relative overflow-hidden border-b border-[#E7E9F0]">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/auth/campus_library.jpg"
            alt="Entrance Examinations Guide"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1029]/95 via-[#13183A]/85 to-[#13183A]/75" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white">
            2027–27 National &amp; State Entrance Guide
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight max-w-3xl leading-[1.12]">
            Entrance Exams Directory, Dates &amp; Eligibility
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
            Explore complete syllabus patterns, official portal links, cutoff benchmarks, and accepting campuses across India&apos;s top entrance tests.
          </p>
          <div className="pt-2">
            <a
              href="#mentor-desk"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0F2A44] hover:bg-slate-100 text-xs sm:text-sm font-bold transition-colors shadow-sm"
            >
              <span>Talk to Mentor Desk</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Filter & Cards */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#E7E9F0]">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: `All Exams (${exams.length})` },
              { id: "engineering", label: "Engineering" },
              { id: "management", label: "Management" },
              { id: "medical", label: "Medical" },
              { id: "law", label: "Law" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id as any)}
                className={cn(
                  "px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer",
                  category === tab.id
                    ? "tactile-btn-red text-white"
                    : "tactile-pill text-[#687086] hover:text-[#15182D]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search JEE, CAT, NEET, BITSAT..."
              className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-xl border border-[#E7E9F0] bg-[#FAFBFD] focus:bg-white focus:border-[#E31E2B] outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Cards Grid (Dedicated Exam Images + Details, Zero Notification Buttons) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((exam) => (
            <div
              key={exam.slug}
              className="bg-white rounded-2xl border border-[#E7E9F0] overflow-hidden hover:border-[#E31E2B]/40 hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                <Link href={`/exams/${exam.slug}`} className="block relative h-28 sm:h-32 bg-[#15182D] overflow-hidden">
                  <Image
                    src={exam.heroImage}
                    alt={exam.shortName}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm text-[10px] font-extrabold text-[#15182D]">
                      {exam.streamLabel.split("(")[0].trim()}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#E31E2B] text-white text-[10px] font-extrabold uppercase">
                      {exam.status}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-[11px] text-white/80 font-medium truncate">
                      {exam.conductingBody}
                    </div>
                  </div>
                </Link>

                <div className="p-4 space-y-2.5">
                  <Link href={`/exams/${exam.slug}`}>
                    <h2 className="font-display text-base font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-snug">
                      {exam.shortName}
                    </h2>
                  </Link>

                  <div className="grid grid-cols-2 gap-2.5 p-2.5 rounded-xl bg-[#FAFBFD] border border-[#E7E9F0] text-xs">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#687086] block">
                        Form Deadline
                      </span>
                      <span className="font-extrabold text-[#E31E2B] text-[11px]">{exam.deadline}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#687086] block">
                        Exam Schedule
                      </span>
                      <span className="font-bold text-[#15182D] text-[11px]">{exam.examDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 flex items-center gap-2 border-t border-gray-100">
                <Link
                  href={`/exams/${exam.slug}`}
                  className="tactile-btn-red flex-1 py-2 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Full Exam Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={exam.officialLinks.officialPortal}
                  target={exam.officialLinks.officialPortal.startsWith("http") ? "_blank" : undefined}
                  rel={exam.officialLinks.officialPortal.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="p-2 rounded-xl border border-[#E7E9F0] hover:border-[#15182D] text-[#15182D] transition-colors"
                  title="Official Exam Portal"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
