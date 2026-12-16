"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Loader2,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { CollegeRow, getPublicCollegesAction } from "@/lib/college/actions";
import { getCollegeCoverImage } from "@/lib/discipline-meta";

interface CourseFilterOption {
  label: string;
  collegeType: string;
  keyword?: string;
}

const COURSE_OPTIONS: CourseFilterOption[] = [
  { label: "All Streams & Degrees", collegeType: "all" },
  { label: "B.Tech Computer Science (CSE)", collegeType: "Engineering", keyword: "computer" },
  { label: "B.Tech AI, Data Science & ECE", collegeType: "Engineering" },
  { label: "MBA / PGDM (Management)", collegeType: "Management" },
  { label: "MBBS / Medical & Healthcare", collegeType: "Medical" },
  { label: "BA LL.B / BBA LL.B (Law)", collegeType: "Law" },
  { label: "B.Des / Design & Architecture", collegeType: "Design" },
  { label: "Arts, Science & Commerce", collegeType: "Arts & Science" },
];

const LOCATION_OPTIONS = [
  { label: "All India (Pan-India)", state: "all" },
  { label: "Odisha (Bhubaneswar / Cuttack)", state: "Odisha" },
  { label: "Karnataka (Bengaluru)", state: "Karnataka" },
  { label: "Maharashtra (Pune / Mumbai)", state: "Maharashtra" },
  { label: "Telangana (Hyderabad)", state: "Telangana" },
  { label: "Gujarat (Ahmedabad)", state: "Gujarat" },
  { label: "Delhi NCR", state: "Delhi" },
  { label: "West Bengal (Kolkata)", state: "West Bengal" },
  { label: "Tamil Nadu (Chennai / Vellore)", state: "Tamil Nadu" },
];

const OWNERSHIP_OPTIONS = [
  { label: "All Recognized Campuses", value: "all" },
  { label: "Private Universities", value: "private" },
  { label: "Autonomous Institutes", value: "autonomous" },
  { label: "Deemed Universities", value: "deemed" },
];

const EXAM_OPTIONS = [
  { label: "Any Entrance / 12th Merit", value: "all" },
  { label: "JEE Main / BITSAT / OJEE", value: "JEE" },
  { label: "CAT / XAT / MAT / CMAT", value: "CAT" },
  { label: "NEET UG", value: "NEET" },
  { label: "CLAT / AILET", value: "CLAT" },
];

const BUDGET_OPTIONS = [
  { label: "Any Annual Tuition Budget", value: "all" },
  { label: "Under ₹2.0 Lakhs / yr", value: "under2" },
  { label: "₹2.0L – ₹5.0 Lakhs / yr", value: "2to5" },
  { label: "₹5.0L – ₹12.0 Lakhs / yr", value: "5to12" },
  { label: "Above ₹12.0 Lakhs / yr", value: "above12" },
];

export function FindIdealCollege() {
  const [selectedCourseLabel, setSelectedCourseLabel] = useState(COURSE_OPTIONS[1].label);
  const [selectedState, setSelectedState] = useState("all");
  const [selectedOwnership, setSelectedOwnership] = useState("all");
  const [selectedExam, setSelectedExam] = useState("all");
  const [selectedBudget, setSelectedBudget] = useState("all");

  const [results, setResults] = useState<CollegeRow[]>([]);
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const selectedCourseObj = useMemo(
    () => COURSE_OPTIONS.find((c) => c.label === selectedCourseLabel) || COURSE_OPTIONS[0],
    [selectedCourseLabel]
  );

  const directoryHref = useMemo(() => {
    const params = new URLSearchParams();
    if (selectedCourseObj.collegeType !== "all") {
      params.set("type", selectedCourseObj.collegeType);
    }
    if (selectedState !== "all") {
      params.set("state", selectedState);
    }
    if (selectedOwnership !== "all") {
      params.set("ownership", selectedOwnership);
    }
    const qs = params.toString();
    return qs ? `/colleges?${qs}` : "/colleges";
  }, [selectedCourseObj, selectedState, selectedOwnership]);

  const fetchMatchingColleges = useCallback(
    async (opts: {
      collegeType: string;
      state: string;
      ownership: string;
      exam: string;
      expandResults: boolean;
    }) => {
      setIsLoading(true);
      try {
        const res = await getPublicCollegesAction({
          collegeType: opts.collegeType !== "all" ? opts.collegeType : undefined,
          state: opts.state !== "all" ? opts.state : undefined,
          ownershipType: opts.ownership !== "all" ? opts.ownership : undefined,
          page: 1,
          pageSize: 24,
        });

        if (res.success) {
          let list = res.data.colleges || [];
          if (opts.exam !== "all" && list.length > 0) {
            const examMatches = list.filter((c) =>
              (c.entrance_exams || "").toLowerCase().includes(opts.exam.toLowerCase())
            );
            if (examMatches.length > 0) {
              list = examMatches;
            }
          }
          setResults(list);
          setTotalCount(
            opts.exam !== "all" && list.length !== res.data.colleges.length
              ? list.length
              : res.data.totalCount
          );
          if (opts.expandResults) {
            setHasSearched(true);
          }
        }
      } catch (err) {
        console.error("Failed to fetch matching colleges:", err);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Keep live match count accurate whenever filters change
  useEffect(() => {
    fetchMatchingColleges({
      collegeType: selectedCourseObj.collegeType,
      state: selectedState,
      ownership: selectedOwnership,
      exam: selectedExam,
      expandResults: hasSearched,
    });
  }, [
    selectedCourseObj.collegeType,
    selectedState,
    selectedOwnership,
    selectedExam,
    hasSearched,
    fetchMatchingColleges,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchMatchingColleges({
      collegeType: selectedCourseObj.collegeType,
      state: selectedState,
      ownership: selectedOwnership,
      exam: selectedExam,
      expandResults: true,
    });
    const el = document.getElementById("finder-results");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const handleResetFilters = () => {
    setSelectedCourseLabel(COURSE_OPTIONS[0].label);
    setSelectedState("all");
    setSelectedOwnership("all");
    setSelectedExam("all");
    setSelectedBudget("all");
  };

  return (
    <section
      id="finder"
      className="w-full py-5 sm:py-8 lg:py-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6"
    >
      {/* Filter Card */}
      <div className="bg-gradient-to-br from-[#171B52] via-[#10143E] to-[#171B52] rounded-2xl sm:rounded-[32px] p-4 sm:p-10 lg:p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E31E2B]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mb-4 sm:mb-8 space-y-1.5 sm:space-y-2">
          <span className="bg-white/10 text-[#FF8585] px-3 py-1 rounded-full text-[10.5px] sm:text-xs font-extrabold uppercase tracking-wider inline-block border border-white/10">
            Personalised College Discovery
          </span>
          <h2 className="font-display text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white drop-shadow-sm">
            Your Dream College Is Closer Than You Think
          </h2>
          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed max-w-2xl font-normal">
            Tell us about your academic interests, preferred location and budget. Explore college options that match your requirements.
          </p>
        </div>

        {/* Multi-parameter Filter Form (Opens real filtered colleges instead of popup modal) */}
        <form onSubmit={handleSubmit} className="relative z-10 space-y-3.5 sm:space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
            {/* Field 1: Preferred Course */}
            <div className="space-y-1 bg-white/5 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-white/10">
              <label htmlFor="finder-course" className="text-[11px] font-bold uppercase tracking-wider text-gray-300 block">
                Preferred Course / Stream
              </label>
              <select
                id="finder-course"
                value={selectedCourseLabel}
                onChange={(e) => setSelectedCourseLabel(e.target.value)}
                className="w-full bg-white text-[#15182D] rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold outline-none cursor-pointer"
              >
                {COURSE_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.label}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Field 2: Preferred Location */}
            <div className="space-y-1 bg-white/5 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-white/10">
              <label htmlFor="finder-location" className="text-[11px] font-bold uppercase tracking-wider text-gray-300 block">
                Preferred Location
              </label>
              <select
                id="finder-location"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full bg-white text-[#15182D] rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold outline-none cursor-pointer"
              >
                {LOCATION_OPTIONS.map((loc) => (
                  <option key={loc.state} value={loc.state}>
                    {loc.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Field 3: Budget Range */}
            <div className="space-y-1 bg-white/5 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-white/10">
              <label htmlFor="finder-budget" className="text-[11px] font-bold uppercase tracking-wider text-gray-300 block">
                Tuition Budget Range
              </label>
              <select
                id="finder-budget"
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                className="w-full bg-white text-[#15182D] rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold outline-none cursor-pointer"
              >
                {BUDGET_OPTIONS.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Field 4: Institution Ownership */}
            <div className="space-y-1 bg-white/5 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-white/10">
              <label htmlFor="finder-ownership" className="text-[11px] font-bold uppercase tracking-wider text-gray-300 block">
                Institution Type
              </label>
              <select
                id="finder-ownership"
                value={selectedOwnership}
                onChange={(e) => setSelectedOwnership(e.target.value)}
                className="w-full bg-white text-[#15182D] rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold outline-none cursor-pointer"
              >
                {OWNERSHIP_OPTIONS.map((own) => (
                  <option key={own.value} value={own.value}>
                    {own.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Field 5: Entrance Exam */}
            <div className="space-y-1 bg-white/5 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-white/10">
              <label htmlFor="finder-exam" className="text-[11px] font-bold uppercase tracking-wider text-gray-300 block">
                Entrance Exam Taken / Planning
              </label>
              <select
                id="finder-exam"
                value={selectedExam}
                onChange={(e) => setSelectedExam(e.target.value)}
                className="w-full bg-white text-[#15182D] rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold outline-none cursor-pointer"
              >
                {EXAM_OPTIONS.map((ex) => (
                  <option key={ex.value} value={ex.value}>
                    {ex.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit CTA — Displays filtered colleges inline instead of modal form */}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-white hover:bg-slate-100 w-full text-[#0F2A44] py-3 px-6 rounded-2xl font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 shadow-md transition-colors"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Finding Colleges...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>
                      Find Matching Colleges
                      {totalCount !== null ? ` (${totalCount})` : ""}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
          <p className="text-[11px] sm:text-xs text-gray-300 font-medium">
            Discover suitable institutions based on your academic profile and preferences.
          </p>
        </form>
      </div>

      {/* Inline Filtered Colleges Results Panel (Reflects exact selected filters) */}
      {hasSearched && (
        <div
          id="finder-results"
          className="bg-white rounded-2xl sm:rounded-3xl border border-[#E7E9F0] p-5 sm:p-8 shadow-sm space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#E31E2B]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filtered Results</span>
              </div>
              <h3 className="font-display text-lg sm:text-2xl font-extrabold text-[#15182D] mt-0.5">
                {results.length > 0
                  ? `${results.length} Matching Institution${results.length === 1 ? "" : "s"} Found`
                  : "No Exact Campus Match For Combined Filters"}
              </h3>
              <p className="text-xs text-[#687086] mt-0.5">
                {selectedCourseObj.collegeType !== "all" ? selectedCourseObj.collegeType : "All Streams"}
                {selectedState !== "all" ? ` • ${selectedState}` : " • All India"}
                {selectedOwnership !== "all" ? ` • ${selectedOwnership}` : ""}
                {selectedExam !== "all" ? ` • ${selectedExam}` : ""}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E7E9F0] hover:border-[#15182D] text-xs font-bold text-[#15182D] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#E31E2B]" />
                <span>Reset Filters</span>
              </button>

              <Link
                href={directoryHref}
                className="tactile-btn-red inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-bold"
              >
                <span>Open Full Filtered Directory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-72 rounded-2xl bg-gray-100 animate-pulse border border-gray-200"
                />
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-10 space-y-3 bg-[#FAFBFD] rounded-2xl border border-[#E7E9F0]">
              <Building2 className="w-9 h-9 text-gray-300 mx-auto" />
              <p className="text-sm font-bold text-[#15182D]">
                No published institutions matched that exact combination yet.
              </p>
              <p className="text-xs text-[#687086] max-w-md mx-auto">
                Try switching Location to &ldquo;All India&rdquo; or resetting Ownership to view all verified colleges in this stream.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedState("all");
                    setSelectedOwnership("all");
                    setSelectedExam("all");
                  }}
                  className="tactile-btn-red px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
                >
                  Show All {selectedCourseObj.collegeType !== "all" ? selectedCourseObj.collegeType : ""} Colleges
                </button>
                <Link
                  href="/colleges"
                  className="tactile-btn-white px-4 py-2 rounded-xl text-xs font-bold text-[#15182D]"
                >
                  Browse Full Directory
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {results.map((clg) => {
                const coverSrc = getCollegeCoverImage(clg.college_type, clg.cover_image_url);
                return (
                  <Link
                    key={clg.id}
                    href={`/colleges/${clg.slug}`}
                    className="bg-white rounded-2xl border border-[#E7E9F0] overflow-hidden hover:border-[#E31E2B]/40 hover:shadow-lg transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative h-40 w-full bg-[#15182D] overflow-hidden">
                        <Image
                          src={coverSrc}
                          alt={clg.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          {clg.nirf_rank && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-slate-950">
                              NIRF #{clg.nirf_rank}
                            </span>
                          )}
                          {clg.naac_grade && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500 text-white">
                              NAAC {clg.naac_grade}
                            </span>
                          )}
                        </div>
                        <div className="absolute bottom-2.5 left-3 right-3 text-[11px] text-white/95 font-medium flex items-center gap-1 min-w-0">
                          <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                          <span className="truncate">
                            {clg.city}, {clg.state}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 space-y-2">
                        <div className="flex items-center gap-2 text-[11px]">
                          <span className="font-bold text-[#15182D] bg-[#F1F3F7] px-2 py-0.5 rounded">
                            {clg.college_type}
                          </span>
                          {clg.ownership_type && (
                            <span className="text-[#687086] capitalize">
                              • {clg.ownership_type}
                            </span>
                          )}
                        </div>
                        <h4 className="font-display text-base font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors line-clamp-2 leading-snug">
                          {clg.name}
                        </h4>
                        {clg.short_description && (
                          <p className="text-xs text-[#687086] line-clamp-2 leading-relaxed">
                            {clg.short_description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-4">
                        <div>
                          <span className="text-[10px] text-[#687086] block">Avg CTC</span>
                          <span className="font-bold text-[#15182D]">
                            {clg.average_placement ? `₹${clg.average_placement} LPA` : "Verified"}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#687086] block">Highest</span>
                          <span className="font-bold text-emerald-600">
                            {clg.highest_placement ? `₹${clg.highest_placement} LPA` : "Top Offer"}
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 font-extrabold text-[#E31E2B]">
                        <span>View</span>
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
