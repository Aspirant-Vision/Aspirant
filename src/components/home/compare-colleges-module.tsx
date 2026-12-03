"use client";

import React, { useEffect, useMemo, useState } from "react";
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

  // Build unified Step-1 Program selector tracks combining live DB courses + core discipline categories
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
        label: "All Verified Institutions",
        shortLabel: "All Disciplines",
        category: "all",
        matchKeywords: [],
      },
    ];

    // Add granular course picks from real `courses` table if available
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

  const activeProgram = useMemo(
    () =>
      programOptions.find((p) => p.id === selectedProgramId) || programOptions[0],
    [programOptions, selectedProgramId]
  );

  // Filter real DB colleges eligible for the chosen Program
  const eligibleColleges = useMemo(() => {
    if (!dbColleges || dbColleges.length === 0) return [];
    if (activeProgram.category === "all") return dbColleges;

    const targetCategoryLower = activeProgram.category.toLowerCase();
    const matched = dbColleges.filter((clg) => {
      // 1. Direct DB college_courses association
      if (activeProgram.courseId) {
        const hasLink = dbCollegeCourses.some(
          (link) =>
            link.college_id === clg.id && link.course_id === activeProgram.courseId
        );
        if (hasLink) return true;
      }

      // 2. Match college_type (Engineering / Management / Medical / Law) or University offering program in extras
      const clgTypeLower = (clg.college_type || "").toLowerCase();
      if (
        clgTypeLower === targetCategoryLower ||
        clgTypeLower.includes(targetCategoryLower) ||
        (targetCategoryLower.includes("information") && clgTypeLower.includes("engineering"))
      ) {
        return true;
      }

      // 3. Match admin-entered programs inside ranking_information
      const extras = extractCollegeExtras(clg);
      if (extras.programs.length > 0) {
        const hitsProgram = extras.programs.some((p) =>
          activeProgram.matchKeywords.some((kw) =>
            `${p.title} ${p.degreeType} ${p.specialization || ""}`.toLowerCase().includes(kw)
          )
        );
        if (hitsProgram) return true;
      }

      // Multi-disciplinary "University" campuses match Engineering/Management/Law as secondary candidates
      if (clgTypeLower === "university") return true;

      return false;
    });

    return matched.length > 0 ? matched : dbColleges;
  }, [dbColleges, dbCollegeCourses, activeProgram]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // When program changes or initial data loads, pick top 3 matching real colleges automatically
  useEffect(() => {
    setSelectedIds(eligibleColleges.slice(0, 3).map((c) => c.id));
  }, [activeProgram.id, eligibleColleges]);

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

  // Compute winners across active columns for smart visual highlights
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

    const rateValues = selectedColleges
      .map((c) => c.placement_percentage)
      .filter((v): v is number => typeof v === "number" && v > 0);
    const bestRate = rateValues.length > 0 ? Math.max(...rateValues) : null;

    return { bestNirf, bestAvg, bestHigh, bestRate };
  }, [selectedColleges]);

  // Helper to resolve program fee/details for a given college + selected program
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
      className="py-10 sm:py-16 bg-[#F7F8FC] border-y border-[#E7E9F0]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E31E2B]">
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Live Database Comparison Matrix
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D] tracking-tight">
              Compare Real Colleges by <span className="text-[#E31E2B]">Program</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] max-w-2xl">
              Step 1: Choose your target program or course. Step 2: Compare up to 4 verified institutions side-by-side on NIRF ranks, placement CTCs, and admission criteria.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setHighlightBest((prev) => !prev)}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold transition-all self-start lg:self-auto cursor-pointer",
              highlightBest
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-white text-[#687086] border-[#E7E9F0]"
            )}
          >
            <Trophy className={cn("w-3.5 h-3.5", highlightBest ? "text-emerald-600" : "text-gray-400")} />
            <span>Highlight Best Metrics: {highlightBest ? "ON" : "OFF"}</span>
          </button>
        </div>

        {/* STEP 1 BAR: SELECT PROGRAM BEFORE COMPARING */}
        <div className="bg-white rounded-2xl border border-[#E7E9F0] p-4 sm:p-5 shadow-2xs space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#15182D] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                1
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-[#15182D]">
                Select Program / Discipline Before Comparing
              </span>
              <span className="hidden sm:inline-block text-xs text-[#687086]">
                ({eligibleColleges.length} colleges available)
              </span>
            </div>

            {dbCourses.length > 0 && (
              <div className="flex items-center gap-2 sm:w-80">
                <GraduationCap className="w-4 h-4 text-[#E31E2B] shrink-0" />
                <select
                  value={selectedProgramId}
                  onChange={(e) => setSelectedProgramId(e.target.value)}
                  aria-label="Choose specific degree program"
                  className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] bg-[#FAFBFD] text-xs font-bold text-[#15182D] outline-none focus:border-[#E31E2B] focus:bg-white cursor-pointer"
                >
                  <optgroup label="By Discipline Track">
                    {programOptions
                      .filter((p) => !p.courseId)
                      .map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Specific Degree Programs (Database)">
                    {programOptions
                      .filter((p) => Boolean(p.courseId))
                      .map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                  </optgroup>
                </select>
              </div>
            )}
          </div>

          {/* Fast Discipline Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {programOptions
              .filter((p) => !p.courseId)
              .map((prog) => {
                const active = selectedProgramId === prog.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => setSelectedProgramId(prog.id)}
                    className={cn(
                      "px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer",
                      active
                        ? "tactile-btn-red text-white"
                        : "bg-[#FAFBFD] text-[#475569] border border-[#E7E9F0] hover:text-[#15182D] hover:bg-gray-100"
                    )}
                  >
                    {prog.shortLabel}
                  </button>
                );
              })}
          </div>
        </div>

        {/* STEP 2: CLEAN SIDE-BY-SIDE COMPARISON TABLE */}
        <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#DCE1EC]">
          {/* Sub-header Strip */}
          <div className="px-4 sm:px-6 py-3 bg-[#15182D] text-white flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#E31E2B] text-white text-[10px] font-extrabold flex items-center justify-center">
                2
              </span>
              <span className="font-bold">
                Comparing <span className="text-amber-300">{selectedColleges.length}</span> Colleges for{" "}
                <span className="underline decoration-amber-300/60 underline-offset-4">
                  {activeProgram.shortLabel}
                </span>
              </span>
            </div>
            <span className="text-[11px] text-white/75 hidden sm:inline">
              Use the dropdowns in each column header to swap or add up to 4 institutions
            </span>
          </div>

          <div className="overflow-x-auto w-full overscroll-x-contain touch-pan-x">
            <table className="w-full text-left border-collapse table-fixed min-w-[760px]">
              <thead>
                <tr className="border-b border-[#E7E9F0] bg-[#FAFBFD]">
                  {/* Left Label Header */}
                  <th className="p-4 sm:p-5 w-44 sm:w-52 align-top border-r border-[#E7E9F0]">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E31E2B] flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Metrics</span>
                      </span>
                      <div className="text-sm font-extrabold text-[#15182D]">
                        Side-by-Side Specs
                      </div>
                      <p className="text-[11px] font-normal text-[#687086] leading-snug">
                        Live data pulled directly from verified campus profiles.
                      </p>
                    </div>
                  </th>

                  {/* Selected Real Database Colleges */}
                  {selectedColleges.map((col) => {
                    const coverSrc = getCollegeCoverImage(col.college_type, col.cover_image_url);
                    return (
                      <th
                        key={col.id}
                        className="p-4 w-56 sm:w-64 align-top border-r border-[#E7E9F0] last:border-r-0 bg-white"
                      >
                        <div className="space-y-3">
                          <div className="relative h-24 w-full rounded-xl overflow-hidden bg-[#15182D] border border-[#E7E9F0]">
                            <Image
                              src={coverSrc}
                              alt={col.name}
                              fill
                              sizes="260px"
                              className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                            <button
                              type="button"
                              onClick={() => removeCollege(col.id)}
                              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/95 hover:bg-[#E31E2B] text-[#15182D] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                              aria-label={`Remove ${col.name}`}
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                            <span className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded bg-white/95 text-[#15182D] text-[10px] font-extrabold">
                              {col.college_type}
                            </span>
                          </div>

                          <div>
                            <Link
                              href={`/colleges/${col.slug}`}
                              className="font-display font-extrabold text-sm text-[#15182D] hover:text-[#E31E2B] transition-colors line-clamp-2 leading-snug block"
                            >
                              {col.name}
                            </Link>
                            <span className="text-[11px] text-[#687086] flex items-center gap-1 mt-1 truncate font-medium">
                              <MapPin className="w-3 h-3 text-[#E31E2B] shrink-0" />
                              <span className="truncate">
                                {col.city}, {col.state}
                              </span>
                            </span>
                          </div>

                          {/* Swap College Dropdown */}
                          {availableToAdd.length > 0 && (
                            <select
                              value=""
                              onChange={(e) => swapCollege(col.id, e.target.value)}
                              aria-label={`Swap ${col.name} with another college`}
                              className="w-full text-[11px] border border-[#E7E9F0] rounded-lg px-2.5 py-1.5 bg-[#FAFBFD] text-[#475569] font-semibold outline-none hover:border-[#15182D] cursor-pointer"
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

                  {/* Empty Slot to Add College (< 4) */}
                  {selectedColleges.length < 4 && (
                    <th className="p-4 w-56 align-middle bg-[#FAFBFD]/60">
                      <div className="border-2 border-dashed border-[#CBD5E1] hover:border-[#E31E2B] rounded-2xl p-4 text-center transition-all bg-white space-y-2.5">
                        <div className="w-9 h-9 rounded-full bg-red-50 text-[#E31E2B] flex items-center justify-center mx-auto">
                          <Plus className="w-5 h-5" />
                        </div>
                        <div className="text-xs font-extrabold text-[#15182D]">
                          Add College ({selectedColleges.length}/4)
                        </div>
                        {availableToAdd.length > 0 ? (
                          <select
                            onChange={(e) => e.target.value && addCollege(e.target.value)}
                            value=""
                            aria-label="Add a college to comparison"
                            className="w-full text-xs border border-[#CBD5E1] rounded-xl px-2.5 py-2 outline-none font-semibold bg-[#FAFBFD] text-[#15182D] cursor-pointer focus:border-[#E31E2B]"
                          >
                            <option value="">+ Choose from DB...</option>
                            {availableToAdd.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <Link
                            href="/colleges"
                            className="text-xs font-bold text-[#E31E2B] hover:underline inline-block"
                          >
                            Browse Directory
                          </Link>
                        )}
                      </div>
                    </th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E7E9F0] text-xs sm:text-sm">
                {/* 1. NIRF Rank */}
                <tr className="hover:bg-[#FAFBFD] transition-colors">
                  <td className="p-4 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                    NIRF National Rank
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
                        className="p-4 border-r border-[#E7E9F0] last:border-r-0"
                      >
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={cn(
                              "px-2.5 py-1 rounded-lg text-xs font-extrabold border",
                              isBest
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : col.nirf_rank
                                ? "bg-red-50 text-[#E31E2B] border-red-100"
                                : "bg-gray-50 text-[#687086] border-gray-200"
                            )}
                          >
                            {col.nirf_rank ? `#${col.nirf_rank} NIRF` : "Verified Campus"}
                          </span>
                          {isBest && (
                            <span className="text-[10px] font-extrabold text-emerald-700">
                              ★ Top Rank
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  {selectedColleges.length < 4 && <td className="p-4 bg-[#FAFBFD]/30" />}
                </tr>

                {/* 2. Average CTC */}
                <tr className="hover:bg-[#FAFBFD] transition-colors">
                  <td className="p-4 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                    Average Package (CTC)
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
                        className="p-4 border-r border-[#E7E9F0] last:border-r-0"
                      >
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={cn(
                              "font-extrabold text-sm sm:text-base",
                              isBest ? "text-emerald-600" : "text-[#15182D]"
                            )}
                          >
                            {col.average_placement
                              ? `₹${col.average_placement} LPA`
                              : "Placement Cell"}
                          </span>
                          {isBest && (
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold">
                              <Check className="w-3 h-3" /> Highest Avg
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  {selectedColleges.length < 4 && <td className="p-4 bg-[#FAFBFD]/30" />}
                </tr>

                {/* 3. Highest Package */}
                <tr className="hover:bg-[#FAFBFD] transition-colors">
                  <td className="p-4 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                    Highest Offer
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
                        className="p-4 border-r border-[#E7E9F0] last:border-r-0"
                      >
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={cn(
                              "font-extrabold",
                              isBest ? "text-[#E31E2B]" : "text-[#15182D]"
                            )}
                          >
                            {col.highest_placement
                              ? `₹${col.highest_placement} LPA`
                              : "Verified Offers"}
                          </span>
                          {isBest && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-extrabold">
                              ★ Peak Offer
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  {selectedColleges.length < 4 && <td className="p-4 bg-[#FAFBFD]/30" />}
                </tr>

                {/* 4. Program Track & Fees */}
                <tr className="hover:bg-[#FAFBFD] transition-colors">
                  <td className="p-4 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                    Program &amp; Fee Info
                  </td>
                  {selectedColleges.map((col) => {
                    const info = getCollegeProgramSummary(col);
                    return (
                      <td
                        key={col.id}
                        className="p-4 border-r border-[#E7E9F0] last:border-r-0"
                      >
                        <div className="font-bold text-[#15182D]">{info.fee}</div>
                        <div className="text-[11px] text-[#687086] truncate mt-0.5">
                          {info.tag}
                        </div>
                      </td>
                    );
                  })}
                  {selectedColleges.length < 4 && <td className="p-4 bg-[#FAFBFD]/30" />}
                </tr>

                {/* 5. Accreditation & Governance */}
                <tr className="hover:bg-[#FAFBFD] transition-colors">
                  <td className="p-4 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                    NAAC &amp; Ownership
                  </td>
                  {selectedColleges.map((col) => (
                    <td
                      key={col.id}
                      className="p-4 text-[#475569] font-medium border-r border-[#E7E9F0] last:border-r-0"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(col.naac_grade || col.accreditation_grade) && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-[#171B52] text-[11px] font-bold">
                            <Award className="w-3 h-3" />
                            NAAC {col.naac_grade || col.accreditation_grade}
                          </span>
                        )}
                        <span className="capitalize text-xs font-semibold text-[#15182D]">
                          {col.ownership_type || "Recognized"}
                        </span>
                      </div>
                    </td>
                  ))}
                  {selectedColleges.length < 4 && <td className="p-4 bg-[#FAFBFD]/30" />}
                </tr>

                {/* 6. Placement Rate & Entrance Exams */}
                <tr className="hover:bg-[#FAFBFD] transition-colors">
                  <td className="p-4 font-bold text-[#15182D] bg-[#FAFBFD] border-r border-[#E7E9F0]">
                    Placement % &amp; Exams
                  </td>
                  {selectedColleges.map((col) => {
                    const isBest =
                      highlightBest &&
                      winners.bestRate !== null &&
                      col.placement_percentage === winners.bestRate &&
                      selectedColleges.length > 1;
                    return (
                      <td
                        key={col.id}
                        className="p-4 border-r border-[#E7E9F0] last:border-r-0 space-y-1"
                      >
                        <div
                          className={cn(
                            "text-xs font-extrabold",
                            isBest ? "text-emerald-600" : "text-[#15182D]"
                          )}
                        >
                          {col.placement_percentage
                            ? `${col.placement_percentage}% Placed`
                            : "Active Placement Drive"}
                        </div>
                        <div className="text-[11px] text-[#687086] line-clamp-2">
                          {col.entrance_exams || "Direct Merit / National Cutoff"}
                        </div>
                      </td>
                    );
                  })}
                  {selectedColleges.length < 4 && <td className="p-4 bg-[#FAFBFD]/30" />}
                </tr>

                {/* 7. Actions Row */}
                <tr className="bg-[#FAFBFD]">
                  <td className="p-4 font-bold text-[#15182D] border-r border-[#E7E9F0]">
                    Explore &amp; Apply
                  </td>
                  {selectedColleges.map((col) => (
                    <td
                      key={col.id}
                      className="p-4 border-r border-[#E7E9F0] last:border-r-0"
                    >
                      <div className="flex flex-col gap-2">
                        <Link
                          href={`/colleges/${col.slug}`}
                          className="w-full py-2 px-3 rounded-xl bg-[#15182D] hover:bg-[#E31E2B] text-white text-xs font-bold transition-colors text-center flex items-center justify-center gap-1.5"
                        >
                          <span>Full Campus Profile</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            openModal(`Comparison Check (${activeProgram.shortLabel}): ${col.name}`)
                          }
                          className="w-full py-1.5 px-3 rounded-xl border border-[#E7E9F0] hover:border-[#E31E2B] bg-white text-[#E31E2B] text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Check Eligibility</span>
                        </button>
                      </div>
                    </td>
                  ))}
                  {selectedColleges.length < 4 && <td className="p-4" />}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
