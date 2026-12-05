"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  Award,
  Check,
  GraduationCap,
  Layers,
  MapPin,
  Plus,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import type { CollegeRow } from "@/lib/college/actions";
import { extractCollegeExtras } from "@/lib/college/extras";
import { getCollegeCoverImage } from "@/lib/discipline-meta";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import { cn } from "@/lib/utils";

export interface ComparisonCourseItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  degree_type: string | null;
  stream: string | null;
  duration: number | null;
  duration_unit: string | null;
}

export interface ComparisonCollegeCourseLink {
  id: string;
  college_id: string;
  course_id: string;
  course_name_override: string | null;
  college_fees?: Array<{
    annual_fee: number | null;
    total_fee: number | null;
  }>;
}

interface ProgramTrackOption {
  id: string;
  label: string;
  shortLabel: string;
  category: string;
  courseId?: string;
  matchKeywords: string[];
}

function formatInrCompact(amount: number | null | undefined): string | null {
  if (!amount || amount <= 0) return null;
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2).replace(/\.00$/, "")}L`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function CompareCollegesModule({
  dbColleges = [],
  dbCourses = [],
  dbCollegeCourses = [],
}: {
  dbColleges?: CollegeRow[];
  dbCourses?: ComparisonCourseItem[];
  dbCollegeCourses?: ComparisonCollegeCourseLink[];
}) {
  const { openModal } = useCounselingModal();
  const [highlightBest, setHighlightBest] = useState(true);

  const programOptions: ProgramTrackOption[] = useMemo(() => {
    const baseTracks: ProgramTrackOption[] = [
      {
        id: "cat-engineering",
        label: "Engineering (B.Tech / B.E.)",
        shortLabel: "Engineering (B.Tech)",
        category: "Engineering",
        matchKeywords: ["engineering", "b.tech", "b.e", "cse", "ai", "computer"],
      },
      {
        id: "cat-management",
        label: "Management (MBA / PGDM / BBA)",
        shortLabel: "Management (MBA / PGDM)",
        category: "Management",
        matchKeywords: ["management", "mba", "pgdm", "bba", "business", "iim", "isb"],
      },
      {
        id: "cat-medical",
        label: "Medical & Allied Health (MBBS)",
        shortLabel: "Medical (MBBS)",
        category: "Medical",
        matchKeywords: ["medical", "mbbs", "bds", "health", "pharma"],
      },
      {
        id: "cat-law",
        label: "Law & Legal Studies (LL.B)",
        shortLabel: "Law (BA / BBA LL.B)",
        category: "Law",
        matchKeywords: ["law", "llb", "ll.b", "legal"],
      },
      {
        id: "cat-all",
        label: "All Programs & Disciplines",
        shortLabel: "All Disciplines",
        category: "all",
        matchKeywords: [],
      },
    ];

    const specificCourseOptions: ProgramTrackOption[] = dbCourses.map((c) => ({
      id: `course-${c.id}`,
      label: c.name,
      shortLabel: c.name,
      category: c.category,
      courseId: c.id,
      matchKeywords: [
        c.category.toLowerCase(),
        c.name.toLowerCase(),
        (c.degree_type || "").toLowerCase(),
        (c.stream || "").toLowerCase(),
      ].filter(Boolean),
    }));

    return [...baseTracks, ...specificCourseOptions];
  }, [dbCourses]);

  const [selectedProgramId, setSelectedProgramId] = useState<string>("cat-engineering");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const activeProgram = useMemo(
    () => programOptions.find((p) => p.id === selectedProgramId) || programOptions[0],
    [programOptions, selectedProgramId]
  );

  // Switch program cleanly & reset selection so nothing is pre-populated
  const handleProgramChange = (nextProgramId: string) => {
    setSelectedProgramId(nextProgramId);
    setSelectedIds([]);
  };

  // Filter colleges matching the chosen Program
  const eligibleColleges = useMemo(() => {
    if (!dbColleges || dbColleges.length === 0) return [];
    if (activeProgram.category === "all") return dbColleges;

    const targetCategoryLower = activeProgram.category.toLowerCase();
    const matched = dbColleges.filter((clg) => {
      if (activeProgram.courseId) {
        const hasLink = dbCollegeCourses.some(
          (link) =>
            link.college_id === clg.id && link.course_id === activeProgram.courseId
        );
        if (hasLink) return true;
      }

      const clgTypeLower = (clg.college_type || "").toLowerCase();
      if (
        clgTypeLower === targetCategoryLower ||
        clgTypeLower.includes(targetCategoryLower) ||
        (targetCategoryLower.includes("information") && clgTypeLower.includes("engineering"))
      ) {
        return true;
      }

      const extras = extractCollegeExtras(clg);
      if (extras.programs.length > 0) {
        const hitsProgram = extras.programs.some((p) =>
          activeProgram.matchKeywords.some((kw) =>
            `${p.title} ${p.degreeType} ${p.specialization || ""}`.toLowerCase().includes(kw)
          )
        );
        if (hitsProgram) return true;
      }

      if (clgTypeLower === "university") return true;
      return false;
    });

    return matched.length > 0 ? matched : dbColleges;
  }, [dbColleges, dbCollegeCourses, activeProgram]);

  const selectedColleges = useMemo(
    () =>
      selectedIds
        .map((id) => dbColleges.find((c) => c.id === id))
        .filter(Boolean) as CollegeRow[],
    [selectedIds, dbColleges]
  );

  const availableToAdd = useMemo(() => {
    const remainingFromProgram = eligibleColleges.filter(
      (c) => !selectedIds.includes(c.id)
    );
    const others = dbColleges.filter(
      (c) => !selectedIds.includes(c.id) && !remainingFromProgram.some((r) => r.id === c.id)
    );
    return [...remainingFromProgram, ...others];
  }, [eligibleColleges, dbColleges, selectedIds]);

  const removeCollege = (id: string) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const swapCollege = (oldId: string, newId: string) => {
    if (!newId || selectedIds.includes(newId)) return;
    setSelectedIds((prev) => prev.map((id) => (id === oldId ? newId : id)));
  };

  const addCollege = (newId: string) => {
    if (!newId || selectedIds.length >= 4 || selectedIds.includes(newId)) return;
    setSelectedIds((prev) => [...prev, newId]);
  };

  // Winner highlights across selected colleges
  const winners = useMemo(() => {
    const nirfValues = selectedColleges
      .map((c) => c.nirf_rank)
      .filter((v): v is number => typeof v === "number" && v > 0);
    const bestNirf = nirfValues.length > 0 ? Math.min(...nirfValues) : null;

    const avgValues = selectedColleges
      .map((c) => c.average_placement)
      .filter((v): v is number => typeof v === "number" && v > 0);
    const bestAvg = avgValues.length > 0 ? Math.max(...avgValues) : null;

    const highValues = selectedColleges
      .map((c) => c.highest_placement)
      .filter((v): v is number => typeof v === "number" && v > 0);
    const bestHigh = highValues.length > 0 ? Math.max(...highValues) : null;

    return { bestNirf, bestAvg, bestHigh };
  }, [selectedColleges]);

  const getCollegeProgramSummary = (clg: CollegeRow) => {
    const linkMatch = activeProgram.courseId
      ? dbCollegeCourses.find(
          (l) => l.college_id === clg.id && l.course_id === activeProgram.courseId
        )
      : dbCollegeCourses.find((l) => l.college_id === clg.id);

    if (linkMatch?.college_fees && linkMatch.college_fees.length > 0) {
      const f = linkMatch.college_fees[0];
      const annual = formatInrCompact(f.annual_fee);
      const total = formatInrCompact(f.total_fee);
      if (annual) return { fee: `${annual} / yr`, tag: "Program Fee" };
      if (total) return { fee: `${total} Total`, tag: "Program Fee" };
    }

    const extras = extractCollegeExtras(clg);
    if (extras.programs.length > 0) {
      const matched =
        extras.programs.find((p) =>
          activeProgram.matchKeywords.some((kw) =>
            `${p.title} ${p.degreeType} ${p.specialization || ""}`.toLowerCase().includes(kw)
          )
        ) || extras.programs[0];
      if (matched) {
        return {
          fee: matched.fee || "Verified Fee Sheet",
          tag: matched.duration ? `${matched.title} (${matched.duration})` : matched.title,
        };
      }
    }

    return {
      fee: "Disclosed on Brochure",
      tag: `${clg.college_type} Track`,
    };
  };

  if (!dbColleges || dbColleges.length === 0) {
    return null;
  }

  return (
    <section
      id="compare"
      className="py-6 sm:py-10 bg-[#F7F8FC] border-y border-[#E7E9F0] overflow-x-clip w-full"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5 sm:space-y-4 min-w-0">
        {/* Compact Header + Program Selector Toolbar */}
        <div className="bg-white rounded-2xl border border-[#E7E9F0] p-3.5 sm:p-5 shadow-2xs space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3">
            <div className="space-y-1 min-w-0 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E31E2B]">
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>Side-by-Side Comparison</span>
              </div>
              <h2 className="font-display text-lg sm:text-2xl font-extrabold text-[#15182D] tracking-tight">
                Compare Colleges Before Making Your <span className="text-[#E31E2B]">Decision</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#687086] leading-relaxed">
                Choosing between colleges becomes easier when you can compare their features at the same time. Look at institutions side by side based on course fees, rankings, placement records, accreditation, infrastructure and the entrance exams they accept.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              <div className="flex items-center gap-2 bg-[#FAFBFD] border border-[#CBD5E1] rounded-xl px-3 py-2 w-full sm:w-auto sm:min-w-[260px] min-w-0">
                <GraduationCap className="w-4 h-4 text-[#E31E2B] shrink-0" />
                <select
                  value={selectedProgramId}
                  onChange={(e) => handleProgramChange(e.target.value)}
                  aria-label="Choose program"
                  className="w-full bg-transparent text-xs font-bold text-[#15182D] outline-none cursor-pointer"
                >
                  <optgroup label="By Discipline">
                    {programOptions
                      .filter((p) => !p.courseId)
                      .map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                  </optgroup>
                  {programOptions.some((p) => Boolean(p.courseId)) && (
                    <optgroup label="Specific Degree Programs">
                      {programOptions
                        .filter((p) => Boolean(p.courseId))
                        .map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.label}
                          </option>
                        ))}
                    </optgroup>
                  )}
                </select>
              </div>

              {selectedColleges.length > 1 && (
                <button
                  type="button"
                  onClick={() => setHighlightBest((prev) => !prev)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer",
                    highlightBest
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                      : "bg-white text-[#687086] border-[#E7E9F0]"
                  )}
                >
                  <Trophy
                    className={cn(
                      "w-3.5 h-3.5",
                      highlightBest ? "text-emerald-600" : "text-gray-400"
                    )}
                  />
                  <span>Highlight Best: {highlightBest ? "ON" : "OFF"}</span>
                </button>
              )}
              <a
                href="#compare-matrix"
                className="tactile-btn-red text-white px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shadow-xs whitespace-nowrap"
              >
                <span>Compare Colleges Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Comparison Steps & Factors Strip */}
          <div className="pt-3 border-t border-gray-100 grid grid-cols-1 lg:grid-cols-12 gap-3 text-[11px]">
            <div className="lg:col-span-6 space-y-1">
              <span className="font-bold uppercase tracking-wider text-[#15182D] block">
                How to Compare:
              </span>
              <p className="text-[#687086] font-medium leading-relaxed">
                1. Select the course or programme you&apos;re interested in. 2. Choose the colleges you want to compare. 3. Check their admission details carefully. 4. Shortlist the colleges that fit your needs and preferences.
              </p>
            </div>
            <div className="lg:col-span-6 space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-[#15182D] block">
                Comparison Factors:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "NIRF ranking",
                  "Course fees",
                  "Average & highest placement packages",
                  "NAAC grade, where applicable",
                  "Accepted entrance examinations",
                  "Course duration & eligibility",
                ].map((factor) => (
                  <span
                    key={factor}
                    className="px-2 py-0.5 rounded-md bg-[#F7F8FC] border border-[#E7E9F0] text-[#15182D] font-semibold"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* STEP 2 STAGE: Empty Picker Slots OR Compact Comparison Matrix */}
        <div id="compare-matrix" className="bg-white rounded-2xl overflow-hidden shadow-md border border-[#DCE1EC]">
          {/* Compact Navy Bar */}
          <div className="px-4 sm:px-5 py-2.5 bg-[#15182D] text-white flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-amber-300">2. Select Colleges</span>
              <span className="text-white/80">
                for <strong>{activeProgram.shortLabel}</strong> ({eligibleColleges.length} available)
              </span>
            </div>
            {selectedColleges.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="text-[11px] font-bold text-white/75 hover:text-white underline cursor-pointer"
              >
                Clear All ({selectedColleges.length}/4)
              </button>
            )}
          </div>

          {selectedColleges.length === 0 ? (
            /* CLEAN EMPTY STATE — NO PRE-FILLED COLLEGES */
            <div className="p-3.5 sm:p-7 space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                {[1, 2, 3].map((slotNum) => (
                  <div
                    key={slotNum}
                    className="rounded-2xl border-2 border-dashed border-[#CBD5E1] hover:border-[#E31E2B] bg-[#FAFBFD] p-3.5 sm:p-5 text-center space-y-2.5 sm:space-y-3 transition-colors min-w-0"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-red-50 text-[#E31E2B] flex items-center justify-center mx-auto">
                      <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-[#15182D]">
                        Select College #{slotNum}
                      </div>
                      <p className="text-[11px] text-[#687086] mt-0.5">
                        {slotNum === 1
                          ? "Pick your first campus to start comparing"
                          : `Add campus #${slotNum} for side-by-side analysis`}
                      </p>
                    </div>
                    <select
                      value=""
                      onChange={(e) => e.target.value && addCollege(e.target.value)}
                      aria-label={`Select College ${slotNum}`}
                      className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-[#CBD5E1] bg-white text-[#15182D] outline-none focus:border-[#E31E2B] cursor-pointer"
                    >
                      <option value="">+ Choose College...</option>
                      {eligibleColleges.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.city})
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <div className="text-center text-xs text-[#687086]">
                Compare NIRF ranking, average &amp; highest placements, program fees, NAAC grade, and accepted entrance exams side-by-side.
              </div>
            </div>
          ) : (
            /* COMPACT SINGLE-WINDOW COMPARISON MATRIX */
            <div className="overflow-x-auto max-w-full w-full overscroll-x-contain touch-pan-x">
              <table className="w-full text-left border-collapse table-fixed min-w-[640px] sm:min-w-[740px]">
                <thead>
                  <tr className="border-b border-[#E7E9F0] bg-[#FAFBFD]">
                    <th className="p-2.5 sm:p-3 w-28 sm:w-44 align-middle border-r border-[#E7E9F0]">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#E31E2B]">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Metrics</span>
                      </div>
                      <p className="text-[11px] font-normal text-[#687086] mt-0.5">
                        Verified Specs
                      </p>
                    </th>

                    {selectedColleges.map((col) => {
                      const coverSrc = getCollegeCoverImage(col.college_type, col.cover_image_url);
                      return (
                        <th
                          key={col.id}
                          className="p-3 w-52 sm:w-56 align-top border-r border-[#E7E9F0] last:border-r-0 bg-white"
                        >
                          <div className="space-y-2">
                            <div className="flex items-start gap-2.5">
                              <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-[#15182D] border border-[#E7E9F0] shrink-0">
                                <Image
                                  src={coverSrc}
                                  alt={col.name}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1 pr-5 relative">
                                <button
                                  type="button"
                                  onClick={() => removeCollege(col.id)}
                                  className="absolute -top-0.5 right-0 text-gray-400 hover:text-[#E31E2B] p-0.5 rounded-full hover:bg-red-50 transition-colors cursor-pointer"
                                  aria-label={`Remove ${col.name}`}
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                                <Link
                                  href={`/colleges/${col.slug}`}
                                  className="font-display font-extrabold text-xs text-[#15182D] hover:text-[#E31E2B] transition-colors line-clamp-2 leading-tight block"
                                >
                                  {col.name}
                                </Link>
                                <span className="text-[10px] text-[#687086] flex items-center gap-1 mt-0.5 truncate font-medium">
                                  <MapPin className="w-2.5 h-2.5 text-[#E31E2B] shrink-0" />
                                  <span className="truncate">
                                    {col.city}, {col.state}
                                  </span>
                                </span>
                              </div>
                            </div>

                            {availableToAdd.length > 0 && (
                              <select
                                value=""
                                onChange={(e) => swapCollege(col.id, e.target.value)}
                                aria-label={`Swap ${col.name}`}
                                className="w-full text-[11px] border border-[#E7E9F0] rounded-lg px-2 py-1 bg-[#FAFBFD] text-[#475569] font-semibold outline-none hover:border-[#15182D] cursor-pointer"
                              >
                                <option value="">Swap college...</option>
                                {availableToAdd.map((opt) => (
                                  <option key={opt.id} value={opt.id}>
                                    {opt.name}
                                  </option>
                                ))}
                              </select>
                            )}
                          </div>
                        </th>
                      );
                    })}

                    {selectedColleges.length < 4 && (
                      <th className="p-3 w-48 align-middle bg-[#FAFBFD]/60">
                        <div className="border-2 border-dashed border-[#CBD5E1] hover:border-[#E31E2B] rounded-xl p-2.5 text-center transition-all bg-white space-y-1.5">
                          <div className="text-[11px] font-extrabold text-[#15182D] flex items-center justify-center gap-1">
                            <Plus className="w-3.5 h-3.5 text-[#E31E2B]" />
                            <span>Add ({selectedColleges.length}/4)</span>
                          </div>
                          {availableToAdd.length > 0 ? (
                            <select
                              onChange={(e) => e.target.value && addCollege(e.target.value)}
                              value=""
                              aria-label="Add another college"
                              className="w-full text-[11px] border border-[#CBD5E1] rounded-lg px-2 py-1.5 outline-none font-semibold bg-[#FAFBFD] text-[#15182D] cursor-pointer focus:border-[#E31E2B]"
                            >
                              <option value="">+ Select College...</option>
                              {availableToAdd.map((c) => (
                                <option key={c.id} value={c.id}>
                                  {c.name}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <Link
                              href="/colleges"
                              className="text-[11px] font-bold text-[#E31E2B] hover:underline"
                            >
                              Browse All
                            </Link>
                          )}
                        </div>
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E7E9F0] text-xs">
                  {/* 1. NIRF Rank */}
                  <tr className="hover:bg-[#FAFBFD] transition-colors">
                    <td className="py-2.5 px-3 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                      NIRF Rank
                    </td>
                    {selectedColleges.map((col) => {
                      const isBest =
                        highlightBest &&
                        winners.bestNirf !== null &&
                        col.nirf_rank === winners.bestNirf &&
                        selectedColleges.length > 1;
                      return (
                        <td
                          key={col.id}
                          className="py-2.5 px-3 border-r border-[#E7E9F0] last:border-r-0"
                        >
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={cn(
                                "px-2 py-0.5 rounded text-[11px] font-extrabold border",
                                isBest
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : col.nirf_rank
                                  ? "bg-red-50 text-[#E31E2B] border-red-100"
                                  : "bg-gray-50 text-[#687086] border-gray-200"
                              )}
                            >
                              {col.nirf_rank ? `#${col.nirf_rank} NIRF` : "Verified"}
                            </span>
                            {isBest && (
                              <span className="text-[10px] font-extrabold text-emerald-700">
                                ★ Top
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                    {selectedColleges.length < 4 && <td className="py-2.5 px-3 bg-[#FAFBFD]/30" />}
                  </tr>

                  {/* 2. Average CTC */}
                  <tr className="hover:bg-[#FAFBFD] transition-colors">
                    <td className="py-2.5 px-3 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                      Average CTC
                    </td>
                    {selectedColleges.map((col) => {
                      const isBest =
                        highlightBest &&
                        winners.bestAvg !== null &&
                        col.average_placement === winners.bestAvg &&
                        selectedColleges.length > 1;
                      return (
                        <td
                          key={col.id}
                          className="py-2.5 px-3 border-r border-[#E7E9F0] last:border-r-0"
                        >
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={cn(
                                "font-extrabold text-xs sm:text-sm",
                                isBest ? "text-emerald-600" : "text-[#15182D]"
                              )}
                            >
                              {col.average_placement
                                ? `₹${col.average_placement} LPA`
                                : "Placement Cell"}
                            </span>
                            {isBest && (
                              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-extrabold">
                                <Check className="w-2.5 h-2.5" /> Best
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                    {selectedColleges.length < 4 && <td className="py-2.5 px-3 bg-[#FAFBFD]/30" />}
                  </tr>

                  {/* 3. Highest Offer & Rate */}
                  <tr className="hover:bg-[#FAFBFD] transition-colors">
                    <td className="py-2.5 px-3 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                      Highest &amp; Rate
                    </td>
                    {selectedColleges.map((col) => {
                      const isBest =
                        highlightBest &&
                        winners.bestHigh !== null &&
                        col.highest_placement === winners.bestHigh &&
                        selectedColleges.length > 1;
                      return (
                        <td
                          key={col.id}
                          className="py-2.5 px-3 border-r border-[#E7E9F0] last:border-r-0"
                        >
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={cn(
                                "font-extrabold",
                                isBest ? "text-[#E31E2B]" : "text-[#15182D]"
                              )}
                            >
                              {col.highest_placement
                                ? `₹${col.highest_placement} LPA`
                                : "Top Offers"}
                            </span>
                            {col.placement_percentage && (
                              <span className="text-[11px] font-semibold text-emerald-700">
                                • {col.placement_percentage}% Placed
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                    {selectedColleges.length < 4 && <td className="py-2.5 px-3 bg-[#FAFBFD]/30" />}
                  </tr>

                  {/* 4. Program & Fee Info */}
                  <tr className="hover:bg-[#FAFBFD] transition-colors">
                    <td className="py-2.5 px-3 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                      Program Fee
                    </td>
                    {selectedColleges.map((col) => {
                      const info = getCollegeProgramSummary(col);
                      return (
                        <td
                          key={col.id}
                          className="py-2.5 px-3 border-r border-[#E7E9F0] last:border-r-0"
                        >
                          <div className="font-bold text-[#15182D]">{info.fee}</div>
                          <div className="text-[10px] text-[#687086] truncate">{info.tag}</div>
                        </td>
                      );
                    })}
                    {selectedColleges.length < 4 && <td className="py-2.5 px-3 bg-[#FAFBFD]/30" />}
                  </tr>

                  {/* 5. Accreditation, Type & Exams */}
                  <tr className="hover:bg-[#FAFBFD] transition-colors">
                    <td className="py-2.5 px-3 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                      NAAC &amp; Exams
                    </td>
                    {selectedColleges.map((col) => (
                      <td
                        key={col.id}
                        className="py-2.5 px-3 border-r border-[#E7E9F0] last:border-r-0 space-y-0.5"
                      >
                        <div className="flex flex-wrap items-center gap-1">
                          {(col.naac_grade || col.accreditation_grade) && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-50 text-[#171B52] text-[10px] font-bold">
                              <Award className="w-2.5 h-2.5" />
                              NAAC {col.naac_grade || col.accreditation_grade}
                            </span>
                          )}
                          <span className="capitalize text-[11px] font-semibold text-[#15182D]">
                            {col.ownership_type || "Recognized"}
                          </span>
                        </div>
                        <div className="text-[10px] text-[#687086] truncate">
                          {col.entrance_exams || "Direct Merit / National Cutoff"}
                        </div>
                      </td>
                    ))}
                    {selectedColleges.length < 4 && <td className="py-2.5 px-3 bg-[#FAFBFD]/30" />}
                  </tr>

                  {/* 6. Actions Row (Side-by-side compact buttons) */}
                  <tr className="bg-[#FAFBFD]">
                    <td className="py-2.5 px-3 font-bold text-[#15182D] border-r border-[#E7E9F0]">
                      Actions
                    </td>
                    {selectedColleges.map((col) => (
                      <td
                        key={col.id}
                        className="py-2.5 px-3 border-r border-[#E7E9F0] last:border-r-0"
                      >
                        <div className="flex items-center gap-1.5">
                          <Link
                            href={`/colleges/${col.slug}`}
                            className="flex-1 py-1.5 px-2 rounded-lg bg-[#15182D] hover:bg-[#E31E2B] text-white text-[11px] font-bold transition-colors text-center flex items-center justify-center gap-1"
                          >
                            <span>Details</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              openModal(`Comparison Check (${activeProgram.shortLabel}): ${col.name}`)
                            }
                            className="py-1.5 px-2.5 rounded-lg border border-[#E7E9F0] hover:border-[#E31E2B] bg-white text-[#E31E2B] text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer shrink-0"
                          >
                            <Sparkles className="w-3 h-3" />
                            <span>Apply</span>
                          </button>
                        </div>
                      </td>
                    ))}
                    {selectedColleges.length < 4 && <td className="py-2.5 px-3" />}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
