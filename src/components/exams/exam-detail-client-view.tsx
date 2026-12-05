"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  BookOpen,
  FileText,
  GraduationCap,
  TrendingUp,
  MapPin,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Globe,
  Layers,
  Sparkles,
  Phone,
  Link2,
  Award,
  FileCheck,
} from "lucide-react";
import { SanityExamDocument } from "@/lib/exams/data";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import { BlogContentRenderer } from "@/components/blogs/portable-text-renderer";
import { cn } from "@/lib/utils";

interface ExamDetailClientViewProps {
  exam: SanityExamDocument;
  otherExams: SanityExamDocument[];
}

function getHostnameLabel(url: string): string {
  try {
    if (!url.startsWith("http")) return url;
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ExamDetailClientView({ exam, otherExams }: ExamDetailClientViewProps) {
  const { openModal } = useCounselingModal();
  const [activeTab, setActiveTab] = useState("overview");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const isManualScrollRef = useRef(false);
  const manualTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const navTabs = useMemo(
    () => [
      { id: "overview", label: "Overview" },
      { id: "dates", label: "Important Dates" },
      { id: "eligibility", label: "Eligibility" },
      { id: "pattern", label: "Pattern & Syllabus" },
      { id: "cutoffs", label: "Cutoff Trends" },
      { id: "colleges", label: "Accepting Colleges" },
      { id: "resources", label: "Official Links & FAQs" },
    ],
    []
  );

  useEffect(() => {
    const sectionIds = navTabs.map((t) => t.id);
    const handleScroll = () => {
      if (isManualScrollRef.current) return;
      const triggerLine = Math.min(220, window.innerHeight * 0.32);
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = id;
        }
      }
      setActiveTab((prev) => (prev !== current ? current : prev));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navTabs]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    const btn = navEl.querySelector<HTMLElement>(`[data-tab-id="${activeTab}"]`);
    if (btn) {
      const targetLeft = btn.offsetLeft - navEl.clientWidth / 2 + btn.offsetWidth / 2;
      navEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [activeTab]);

  useEffect(() => {
    return () => {
      if (manualTimeoutRef.current) clearTimeout(manualTimeoutRef.current);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    isManualScrollRef.current = true;
    if (manualTimeoutRef.current) clearTimeout(manualTimeoutRef.current);
    manualTimeoutRef.current = setTimeout(() => {
      isManualScrollRef.current = false;
    }, 750);

    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 136;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const officialLinkItems = [
    {
      label: "Official Examination Portal",
      href: exam.officialLinks.officialPortal,
      domain: getHostnameLabel(exam.officialLinks.officialPortal),
      desc: "Official bulletin, public notices & announcements",
    },
    {
      label: "Online Application & Admit Card",
      href: exam.officialLinks.registrationPortal,
      domain: getHostnameLabel(exam.officialLinks.registrationPortal),
      desc: "Candidate registration, login & scorecard access",
    },
    {
      label: "Information Brochure & Syllabus",
      href: exam.officialLinks.syllabusPdf,
      domain: getHostnameLabel(exam.officialLinks.syllabusPdf),
      desc: "Complete syllabus modules & marking guidelines",
    },
    {
      label: "Counselling & Seat Allotment Portal",
      href: exam.officialLinks.counselingPortal,
      domain: getHostnameLabel(exam.officialLinks.counselingPortal),
      desc: "Choice filling, cutoff rounds & seat confirmation",
    },
  ];

  // Subject weightage visual colors (restrained corporate palette)
  const proportionColors = [
    "bg-[#15182D]",
    "bg-[#E31E2B]",
    "bg-amber-500",
    "bg-emerald-600",
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FC] pb-20 text-[#15182D]">
      {/* ================================================================= */}
      {/* 1. EXECUTIVE SPLIT HERO WITH DEDICATED EXAM PHOTOGRAPHY           */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden bg-white border-b border-[#E7E9F0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* LEFT: Exam Authority, Title & Quick Portals (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#15182D] text-white text-[11px] font-bold">
                  {exam.streamLabel}
                </span>
                <span
                  className={cn(
                    "px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider border",
                    exam.status === "APPLICATIONS OPEN"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : exam.status === "CLOSING SOON"
                      ? "bg-amber-50 text-amber-800 border-amber-200"
                      : "bg-red-50 text-[#E31E2B] border-red-200"
                  )}
                >
                  {exam.status}
                </span>
                <span className="text-xs font-semibold text-[#687086]">
                  • {exam.conductingBody}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#15182D] leading-[1.12] tracking-tight">
                {exam.title}
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
                {exam.summary}
              </p>

              {/* Key Snapshot Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-[#FAFBFD] border border-[#E7E9F0]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#687086] block">
                    Form Deadline
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#E31E2B] mt-0.5 block">
                    {exam.deadline}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAFBFD] border border-[#E7E9F0]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#687086] block">
                    Exam Schedule
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#15182D] mt-0.5 block">
                    {exam.examDate}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAFBFD] border border-[#E7E9F0]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#687086] block">
                    Mode
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#15182D] mt-0.5 block truncate">
                    {exam.examMode}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAFBFD] border border-[#E7E9F0]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#687086] block">
                    Total Marks
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#15182D] mt-0.5 block truncate">
                    {exam.totalMarks}
                  </span>
                </div>
              </div>

              {/* Primary Official Portal & Counselling CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={exam.officialLinks.officialPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn-red inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-xs sm:text-sm font-bold"
                >
                  <Globe className="w-4 h-4" />
                  <span>Official Website ({getHostnameLabel(exam.officialLinks.officialPortal)})</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={exam.officialLinks.counselingPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn-white inline-flex items-center gap-2 px-4 py-3 rounded-xl text-[#15182D] text-xs sm:text-sm font-bold"
                >
                  <span>Counselling Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#687086]" />
                </a>

                <button
                  type="button"
                  onClick={() => openModal(`Exam Guidance & College Mapping: ${exam.shortName}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#F4F6FA] hover:bg-gray-200/70 text-[#15182D] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E31E2B]" />
                  <span>Talk to Mentor</span>
                </button>
              </div>
            </div>

            {/* RIGHT: Dedicated High-Resolution Exam Visual Showcase (5 cols) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-[#E7E9F0] shadow-md bg-[#15182D] aspect-[16/11]">
                <Image
                  src={exam.heroImage}
                  alt={exam.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1028]/90 via-[#0B1028]/25 to-transparent" />

                {/* Floating Calendar Badge */}
                <div className="absolute top-4 right-4 w-14 rounded-xl overflow-hidden border border-white/30 bg-white text-center shadow-lg">
                  <div className="bg-[#E31E2B] text-white text-[10px] font-extrabold py-0.5 uppercase tracking-wider">
                    {exam.month}
                  </div>
                  <div className="font-display text-xl font-extrabold text-[#15182D] py-1 leading-none">
                    {exam.day}
                  </div>
                  <div className="text-[9px] font-bold text-[#687086] bg-gray-50 py-0.5 border-t border-gray-100">
                    {exam.year}
                  </div>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B74]">
                    {exam.academicCycle}
                  </div>
                  <div className="font-display text-base sm:text-lg font-extrabold leading-tight">
                    {exam.shortName} Complete Admission Dossier
                  </div>
                  <div className="text-xs text-white/80 flex items-center gap-3 pt-0.5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      {exam.duration}
                    </span>
                    <span>•</span>
                    <span>{exam.frequency}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. STICKY IN-PAGE NAVIGATION (Dropdown on mobile, tabs on desktop)*/}
      {/* ================================================================= */}
      <div className="sticky top-[60px] sm:top-[68px] z-30 bg-white/95 backdrop-blur-md border-b border-[#E7E9F0] shadow-xs">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 py-2 sm:py-0">
          {/* Mobile Section Dropdown */}
          <div className="sm:hidden flex-1 min-w-0">
            <select
              value={activeTab}
              onChange={(e) => scrollToSection(e.target.value)}
              aria-label="Jump to exam section"
              className="w-full px-3 py-2 rounded-xl border border-[#E7E9F0] bg-[#FAFBFD] text-xs font-bold text-[#15182D] outline-none focus:border-[#E31E2B]"
            >
              {navTabs.map((tab) => (
                <option key={tab.id} value={tab.id}>
                  {tab.label}
                </option>
              ))}
            </select>
          </div>

          <nav
            ref={navRef}
            className="hidden sm:flex flex-wrap items-center gap-1.5 py-2.5 text-xs font-bold"
          >
            {navTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-tab-id={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={cn(
                    "px-3.5 py-2 rounded-xl transition-all cursor-pointer shrink-0",
                    active
                      ? "bg-[#15182D] text-white shadow-xs"
                      : "text-[#687086] hover:text-[#15182D] hover:bg-[#F7F8FC]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <Link
            href="/exams"
            className="hidden md:inline-flex items-center gap-1 text-xs font-bold text-[#E31E2B] hover:text-[#B5121B] shrink-0"
          >
            <span>All Exams</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 3. MAIN CONTENT GRID (8 + 4 COLS WITH WORKING STICKY SIDEBAR)     */}
      {/* ================================================================= */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT MAIN CONTENT (8 COLS) */}
          <div className="lg:col-span-8 space-y-7 min-w-0">
            {/* OVERVIEW */}
            <section
              id="overview"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-6 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#E31E2B]" />
                  <span>Overview &amp; Key Specifications</span>
                </h2>
                <span className="text-xs font-semibold text-[#687086]">
                  {exam.conductingBody}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {exam.overviewDetails}
              </p>

              {/* 2-Col Specification Table */}
              <div className="rounded-2xl border border-[#E7E9F0] overflow-hidden bg-white">
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y divide-[#E7E9F0]">
                  {[
                    { label: "Conducting Authority", value: exam.conductingBody },
                    { label: "Frequency", value: exam.frequency },
                    { label: "Examination Mode", value: exam.examMode },
                    { label: "Test Duration", value: exam.duration },
                    { label: "Total Marks", value: exam.totalMarks },
                    { label: "Question Languages", value: exam.languages },
                    { label: "Application Fee", value: exam.applicationFee },
                    { label: "Academic Cycle", value: exam.academicCycle },
                  ].map((row, idx) => (
                    <div
                      key={row.label}
                      className={cn(
                        "px-4 py-3 flex items-center justify-between gap-4",
                        idx % 2 === 0 && "sm:border-r sm:border-[#E7E9F0]"
                      )}
                    >
                      <span className="text-xs font-medium text-[#687086] shrink-0">
                        {row.label}
                      </span>
                      <span className="text-xs font-bold text-[#15182D] text-right">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preparation Takeaways */}
              {exam.preparationHighlights.length > 0 && (
                <div className="pt-1 space-y-2.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#15182D]">
                    Strategic Preparation Insights
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {exam.preparationHighlights.map((tip, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E7E9F0] text-xs text-[#15182D] font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* IMPORTANT DATES */}
            <section
              id="dates"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-5 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#E31E2B]" />
                    <span>Important Dates &amp; Schedule</span>
                  </h2>
                  <p className="text-xs text-[#687086] mt-0.5">
                    Registration milestones, admit card release, exam days, and counselling schedule.
                  </p>
                </div>
                <a
                  href={exam.officialLinks.registrationPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#E31E2B] hover:underline inline-flex items-center gap-1"
                >
                  <span>Check Official Calendar</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="rounded-2xl border border-[#E7E9F0] divide-y divide-[#E7E9F0] overflow-hidden">
                {exam.importantDates.map((d, idx) => (
                  <div
                    key={idx}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FAFBFD] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#F4F6FA] border border-[#E7E9F0] text-[11px] font-bold text-[#15182D] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#15182D]">
                        {d.event}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 pl-9 sm:pl-0">
                      <span className="text-xs font-extrabold text-[#15182D]">{d.date}</span>
                      <span
                        className={cn(
                          "px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border",
                          d.status === "Live Now"
                            ? "bg-red-50 text-[#E31E2B] border-red-200"
                            : d.status === "Completed"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-[#F4F6FA] text-[#687086] border-[#E7E9F0]"
                        )}
                      >
                        {d.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ELIGIBILITY CRITERIA */}
            <section
              id="eligibility"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-5 shadow-2xs"
            >
              <div className="pb-3 border-b border-gray-100">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#E31E2B]" />
                  <span>Eligibility Criteria</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Qualifying Examination", val: exam.eligibility.qualification },
                  { label: "Minimum Aggregate Marks", val: exam.eligibility.minMarks },
                  { label: "Age Limit", val: exam.eligibility.ageLimit },
                  { label: "Attempts Allowed", val: exam.eligibility.attempts },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0] space-y-1.5"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#687086] block">
                      {item.label}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#15182D] leading-snug block">
                      {item.val}
                    </span>
                  </div>
                ))}
              </div>

              {exam.eligibility.notes && (
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E7E9F0] text-xs text-[#475569] flex items-start gap-2.5">
                  <FileCheck className="w-4 h-4 text-[#E31E2B] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#15182D]">Important Note: </strong>
                    <span>{exam.eligibility.notes}</span>
                  </div>
                </div>
              )}
            </section>

            {/* EXAM PATTERN & SYLLABUS */}
            <section
              id="pattern"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-6 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#E31E2B]" />
                  <span>Exam Pattern &amp; Syllabus Breakdown</span>
                </h2>
                <a
                  href={exam.officialLinks.syllabusPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#E31E2B] hover:underline inline-flex items-center gap-1"
                >
                  <span>Official Syllabus PDF</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Pattern Table */}
              <div className="overflow-x-auto rounded-2xl border border-[#E7E9F0]">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-[#FAFBFD] text-[11px] font-bold text-[#687086] uppercase tracking-wider border-b border-[#E7E9F0]">
                      <th className="px-4 py-3 text-left">Section / Subject</th>
                      <th className="px-4 py-3 text-left">Questions</th>
                      <th className="px-4 py-3 text-left">Max Marks</th>
                      <th className="px-4 py-3 text-left">Marking Scheme</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {exam.examPattern.map((sec, i) => (
                      <tr key={i} className="hover:bg-[#FAFBFD]">
                        <td className="px-4 py-3.5 font-bold text-[#15182D] text-xs sm:text-sm flex items-center gap-2">
                          <span
                            className={cn(
                              "w-2 h-2 rounded-full shrink-0",
                              proportionColors[i % proportionColors.length]
                            )}
                          />
                          {sec.section}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#475569]">{sec.questions}</td>
                        <td className="px-4 py-3.5 font-extrabold text-[#E31E2B] text-xs sm:text-sm">
                          {sec.marks}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#687086]">{sec.markingScheme}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Syllabus Modules with Pill Topics */}
              <div className="space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#15182D]">
                  Subject-Wise Syllabus &amp; Weightage
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {exam.syllabus.map((mod, idx) => (
                    <div
                      key={mod.subject}
                      className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0] space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-gray-200/70">
                        <span className="font-display font-extrabold text-sm text-[#15182D]">
                          {mod.subject}
                        </span>
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded-md text-[10px] font-bold text-white",
                            proportionColors[idx % proportionColors.length]
                          )}
                        >
                          {mod.weightage}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {mod.topics.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E9F0] text-[11px] font-medium text-[#15182D]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CUTOFF TRENDS */}
            <section
              id="cutoffs"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-5 shadow-2xs"
            >
              <div className="pb-3 border-b border-gray-100">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#E31E2B]" />
                  <span>Expected Cutoff &amp; Qualifying Benchmarks</span>
                </h2>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-[#E7E9F0]">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-[#FAFBFD] text-[11px] font-bold text-[#687086] uppercase tracking-wider border-b border-[#E7E9F0]">
                      <th className="px-4 py-3 text-left">Category / Target Tier</th>
                      <th className="px-4 py-3 text-left">Target Marks / Score</th>
                      <th className="px-4 py-3 text-left">Percentile / Rank Benchmark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {exam.cutoffTrends.map((c, i) => (
                      <tr key={i} className="hover:bg-[#FAFBFD]">
                        <td className="px-4 py-3.5 font-bold text-[#15182D] text-xs sm:text-sm">
                          {c.category}
                        </td>
                        <td className="px-4 py-3.5 font-extrabold text-[#E31E2B] text-xs sm:text-sm">
                          {c.score}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="px-2.5 py-1 rounded-lg bg-[#FAFBFD] border border-[#E7E9F0] text-xs font-bold text-[#15182D]">
                            {c.percentile}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ACCEPTING COLLEGES WITH CAMPUS THUMBNAILS */}
            <section
              id="colleges"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-5 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#E31E2B]" />
                  <span>Top Accepting Institutions</span>
                </h2>
                <Link
                  href="/colleges"
                  className="text-xs font-bold text-[#E31E2B] hover:underline flex items-center gap-1"
                >
                  <span>Browse All Colleges</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {exam.acceptingColleges.map((col) => (
                  <Link
                    key={col.name}
                    href={col.collegeHref}
                    className="rounded-2xl bg-[#FAFBFD] hover:bg-white border border-[#E7E9F0] hover:border-[#E31E2B]/40 transition-all hover:shadow-sm overflow-hidden flex items-stretch group"
                  >
                    {col.image && (
                      <div className="relative w-24 sm:w-28 bg-[#15182D] shrink-0 overflow-hidden">
                        <Image
                          src={col.image}
                          alt={col.name}
                          fill
                          sizes="120px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-4 flex-1 min-w-0 flex flex-col justify-between space-y-2">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E31E2B] block truncate">
                          {col.highlight}
                        </span>
                        <h3 className="font-display font-bold text-sm text-[#15182D] group-hover:text-[#E31E2B] transition-colors mt-0.5 leading-snug">
                          {col.name}
                        </h3>
                      </div>
                      <div className="flex items-center justify-between text-xs text-[#687086]">
                        <span className="flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 text-[#E31E2B] shrink-0" />
                          <span className="truncate">{col.location}</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#15182D] group-hover:text-[#E31E2B] shrink-0" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* OFFICIAL LINKS & FAQS */}
            <section
              id="resources"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-6 shadow-2xs"
            >
              <div className="pb-3 border-b border-gray-100">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                  <Link2 className="w-5 h-5 text-[#E31E2B]" />
                  <span>Official Links &amp; Candidate FAQs</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {officialLinkItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-[#FAFBFD] hover:bg-white border border-[#E7E9F0] hover:border-[#E31E2B]/40 transition-all flex items-center justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-[#15182D] group-hover:text-[#E31E2B] transition-colors truncate">
                        {item.label}
                      </div>
                      <div className="text-[11px] font-semibold text-[#E31E2B]/90 truncate mt-0.5">
                        {item.domain}
                      </div>
                      <div className="text-[11px] text-[#687086] truncate mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#687086] group-hover:text-[#E31E2B] shrink-0" />
                  </a>
                ))}
              </div>

              {Array.isArray(exam.richEditorialBody) && exam.richEditorialBody.length > 0 && (
                <div className="pt-2 border-t border-[#F1F3F7]">
                  <BlogContentRenderer sanityBody={exam.richEditorialBody} />
                </div>
              )}

              {exam.faqs.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#15182D]">
                    Frequently Asked Questions
                  </h3>
                  {exam.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={faq.question}
                        className="rounded-2xl border border-[#E7E9F0] bg-[#FAFBFD] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between gap-3 p-4 text-left cursor-pointer"
                        >
                          <span className="text-xs sm:text-sm font-bold text-[#15182D]">
                            {faq.question}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[#E31E2B] shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#687086] shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 text-xs text-[#687086] leading-relaxed border-t border-gray-100 pt-3">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* RIGHT STICKY SIDEBAR (4 COLS — NOW FLOATS SMOOTHLY!) */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-32">
            {/* Counselling Card */}
            <div className="bg-white rounded-2xl border border-[#E7E9F0] p-6 shadow-xs space-y-4">
              <div className="space-y-1">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E31E2B]">
                  1-on-1 Rank &amp; College Mapping
                </span>
                <h3 className="font-display text-lg font-extrabold text-[#15182D]">
                  Target Colleges for {exam.shortName}
                </h3>
                <p className="text-xs text-[#687086] leading-relaxed">
                  Share your expected score or percentile to get a realistic 6-college shortlist, fee estimate, and backup plan.
                </p>
              </div>

              <button
                type="button"
                onClick={() => openModal(`College Shortlist via ${exam.shortName}`)}
                className="tactile-btn-red w-full py-3 rounded-xl text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Get Free College Shortlist</span>
              </button>
            </div>

            {/* Official Portals Box */}
            <div className="bg-white rounded-2xl border border-[#E7E9F0] p-6 space-y-3">
              <h3 className="text-xs font-extrabold text-[#15182D] uppercase tracking-wider flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#E31E2B]" />
                <span>Official Exam Websites</span>
              </h3>
              <div className="divide-y divide-gray-100 text-xs">
                {officialLinkItems.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 flex items-center justify-between gap-2 text-[#15182D] hover:text-[#E31E2B] transition-colors group"
                  >
                    <div className="min-w-0">
                      <div className="font-bold truncate">{link.label}</div>
                      <div className="text-[10px] text-[#687086] group-hover:text-[#E31E2B]/80 truncate">
                        {link.domain}
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" />
                  </a>
                ))}
              </div>
            </div>

            {/* Application Document Checklist */}
            <div className="bg-white rounded-2xl border border-[#E7E9F0] p-6 space-y-3">
              <h3 className="text-xs font-extrabold text-[#15182D] uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#E31E2B]" />
                <span>Application Checklist</span>
              </h3>
              <ul className="space-y-2 text-xs text-[#475569]">
                {[
                  "Class 10 & 12 Marksheets / Roll Number",
                  "Government Photo ID (Aadhaar / Passport)",
                  "Recent Passport Photo & Scanned Signature",
                  "Category / EWS / PwD Certificate (if applicable)",
                ].map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Exams */}
            <div className="bg-white rounded-2xl border border-[#E7E9F0] p-6 space-y-3">
              <h3 className="text-xs font-extrabold text-[#15182D] uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#E31E2B]" />
                <span>Other Entrance Exams</span>
              </h3>
              <div className="space-y-2.5">
                {otherExams.slice(0, 4).map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/exams/${rel.slug}`}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAFBFD] hover:bg-white border border-[#E7E9F0] hover:border-[#E31E2B]/40 transition-all group"
                  >
                    <div className="relative w-12 h-10 rounded-lg overflow-hidden shrink-0 bg-[#15182D]">
                      <Image
                        src={rel.heroImage}
                        alt={rel.shortName}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-extrabold text-[#15182D] group-hover:text-[#E31E2B] truncate">
                        {rel.shortName}
                      </div>
                      <div className="text-[10px] text-[#687086] truncate">{rel.examDate}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#E31E2B] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
