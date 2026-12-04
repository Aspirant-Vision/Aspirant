"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  ArrowRight,
  Compass,
  Sparkles,
  Building2,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  BookOpen,
  Scale,
  Briefcase,
  Stethoscope,
  Cpu,
  PenTool,
  Lock,
  Quote,
  Clock,
  HeartHandshake,
  TrendingUp,
  Star,
  AlertTriangle,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import { cn } from "@/lib/utils";

interface TimelineChapter {
  year: string;
  chapter: string;
  title: string;
  subtitle: string;
  story: string;
  breakthrough: string;
  impactMetric: string;
  impactLabel: string;
  image: string;
}

const STORY_CHAPTERS: TimelineChapter[] = [
  {
    year: "2006",
    chapter: "Chapter 01 • The Spark",
    title: "One Desk in Bhubaneswar, Built Around Honest Advice",
    subtitle: "Where families walked in anxious and walked out with a clear plan.",
    story:
      "In 2006, engineering and management admissions were full of rumour mills, misleading brochures, and confusing state counselling rounds. Aspirant Vision opened its first advisory desk in Odisha with a simple rule: sit down with every student and their parents, check the real rank against real college data, and never charge a rupee for guidance.",
    breakthrough: "Zero-fee merit counselling & parent transparency workshops",
    impactMetric: "First 1,200+",
    impactLabel: "Families Guided Without Any Fee",
    image: "/images/auth/campus_library.jpg",
  },
  {
    year: "2013",
    chapter: "Chapter 02 • Data Over Brochures",
    title: "Auditing Cutoffs, Real Placements & Hidden Hostel Costs",
    subtitle: "Replacing flashy advertising claims with verified campus audits.",
    story:
      "Too many students discovered after paying semester fees that 'average packages' were inflated or accreditation was outdated. Our academic research desk began auditing official NIRF filings, NAAC grades, campus infrastructure, and recruiter records across India—turning messy PDFs into clear comparisons.",
    breakthrough: "Verified multi-college cutoff & ROI verification framework",
    impactMetric: "850+",
    impactLabel: "Corporate Recruiters Tracked",
    image: "/images/explore-by-goal-v2.webp",
  },
  {
    year: "2019",
    chapter: "Chapter 03 • Nationwide Network",
    title: "Direct University Partnerships & Zero-Donation Seats",
    subtitle: "Unlocking institutional merit scholarships up to 100% tuition waiver.",
    story:
      "Students from smaller towns needed direct access to premier campuses in Bengaluru, Delhi NCR, Pune, Mumbai, Hyderabad, and Eastern India without middlemen. We built direct, ethical university desk partnerships covering Engineering, MBA/PGDM, Medical, Law, and Design.",
    breakthrough: "Direct institutional quota & scholarship screening desks",
    impactMetric: "2,500+",
    impactLabel: "Verified NAAC & NIRF Partner Campuses",
    image: "/images/top_admission.webp",
  },
  {
    year: "2026",
    chapter: "Chapter 04 • Today & Next",
    title: "50,000+ Guided Journeys & Real-Time Student Portal",
    subtitle: "Data-driven shortlisting paired with live mentor accountability.",
    story:
      "Today, Aspirant Vision blends human empathy with instant digital tools—interactive program-by-program college comparisons, verified exam calendars, and a real-time Student Dashboard where every shortlisted campus and counsellor update lives transparently in one place.",
    breakthrough: "Real-time Student Portal + 1-on-1 domain mentors nationwide",
    impactMetric: "50,000+",
    impactLabel: "Students Successfully Placed & Admitted",
    image: "/images/auth/campus_modern.jpg",
  },
];

interface TurningPointStory {
  name: string;
  outcome: string;
  examBadge: string;
  ctcBadge: string;
  image: string;
  before: string;
  turningPoint: string;
  after: string;
  quote: string;
}

const TURNING_POINTS: TurningPointStory[] = [
  {
    name: "Priya Sharma",
    outcome: "IIT Delhi • B.Tech CSE",
    examBadge: "JEE Advanced AIR 412",
    ctcBadge: "Placed @ Microsoft (₹44 LPA)",
    image: "/images/ss_crops/student_1_highres.jpg",
    before: "Stuck choosing between top campuses vs right CSE specializations across multiple JoSAA mock rounds.",
    turningPoint: "Senior mentor mapped 5-year branch placement trends & built a risk-free choice-filling order.",
    after: "Locked IIT Delhi CSE cleanly in counselling and graduated into Microsoft.",
    quote:
      "My parents had 14 spreadsheets and zero clarity. One 20-minute session with Aspirant Vision changed everything.",
  },
  {
    name: "Rahul Mehta",
    outcome: "IIM Ahmedabad • MBA",
    examBadge: "CAT 99.4 Percentile",
    ctcBadge: "Placed @ McKinsey & Co (₹34 LPA)",
    image: "/images/ss_crops/student_2_highres.jpg",
    before: "Scored 99.4%ile in CAT but felt overwhelmed by IIM interview panels and true tuition-to-CTC ROI.",
    turningPoint: "Completed 1-on-1 mentor mock PIs & audited real finance vs consulting placement tracks.",
    after: "Converted flagship IIM Ahmedabad admit and secured a top consulting offer.",
    quote:
      "Generic forums give noise. My Aspirant Vision mentor gave me calm structure right before my IIM PI round.",
  },
  {
    name: "Ankita Patra",
    outcome: "KIIT University • AI & Data Science",
    examBadge: "50% Merit Fee Waiver",
    ctcBadge: "Placed @ Deloitte (₹12 LPA)",
    image: "/images/ss_crops/student_3_highres.jpg",
    before: "Family worried about inflated hostel quotes and hidden agency commissions from local brokers.",
    turningPoint: "Received a transparent campus fee sheet plus early merit scholarship screening in Odisha.",
    after: "Joined with a 50% merit tuition waiver, ₹0 advisory fee, and confirmed campus placement.",
    quote:
      "Having our counsellor walk my parents through every hostel detail and scholarship rule gave us complete peace of mind.",
  },
];

const CHARTER_PROMISES = [
  {
    num: "01",
    title: "₹0 Student Fee. Always.",
    desc: "We never charge students or families a single rupee for shortlisting, cutoffs, or counselling.",
  },
  {
    num: "02",
    title: "Zero Cold-Call Spam.",
    desc: "Your number is never sold to third-party call centers. One dedicated mentor owns your journey.",
  },
  {
    num: "03",
    title: "Audited Numbers Only.",
    desc: "Every fee, NIRF rank, NAAC grade, and placement stat is checked against statutory disclosures.",
  },
  {
    num: "04",
    title: "Stay Until Seat Lock.",
    desc: "We stay accountable through applications, scholarships, hostel allotment, and live status updates.",
  },
];

const DISCIPLINES = [
  {
    title: "Engineering & Tech",
    degrees: "B.Tech, M.Tech, B.E.",
    exams: "JEE Main, BITSAT, OJEE, VITEEE",
    icon: Cpu,
    href: "/colleges?type=Engineering",
  },
  {
    title: "Management & B-Schools",
    degrees: "MBA, PGDM, BBA",
    exams: "CAT, XAT, SNAP, NMAT, MAT",
    icon: Briefcase,
    href: "/mba",
  },
  {
    title: "Medical & Healthcare",
    degrees: "MBBS, BDS, B.Pharm",
    exams: "NEET UG, State Counselling",
    icon: Stethoscope,
    href: "/colleges?type=Medical",
  },
  {
    title: "Law & Legal Studies",
    degrees: "BA LL.B, BBA LL.B, LL.M",
    exams: "CLAT, AILET, SLAT",
    icon: Scale,
    href: "/colleges?type=Law",
  },
  {
    title: "Design & Architecture",
    degrees: "B.Des, B.Arch, Media",
    exams: "UCEED, NID, NATA, NIFT",
    icon: PenTool,
    href: "/colleges?type=Design",
  },
  {
    title: "Scholarships & Grants",
    degrees: "Merit Waivers & Aid",
    exams: "Up to 100% Tuition Relief",
    icon: Award,
    href: "/blogs",
  },
];

const HUB_CITIES = [
  { city: "Bhubaneswar (HQ)", role: "National Counselling Center" },
  { city: "Delhi NCR", role: "North India Engineering & MBA Desk" },
  { city: "Bengaluru", role: "Tech, Design & Research Corridor" },
  { city: "Mumbai & Pune", role: "Finance, Management & Auto Hub" },
  { city: "Hyderabad", role: "CS, Pharma & Biotech Campuses" },
  { city: "Chennai & Kolkata", role: "Premier Autonomous Institutions" },
];

export function AboutPageClient() {
  const { openModal } = useCounselingModal();
  const [activeYear, setActiveYear] = useState<string>(STORY_CHAPTERS[0].year);

  const currentChapter =
    STORY_CHAPTERS.find((c) => c.year === activeYear) || STORY_CHAPTERS[0];

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#15182D] overflow-x-clip w-full max-w-full">
      {/* ================================================================ */}
      {/* PROLOGUE: CINEMATIC DARK EDITORIAL OPENING                       */}
      {/* ================================================================ */}
      <section className="relative bg-[#0B102B] text-white overflow-x-clip pt-8 sm:pt-14 pb-12 sm:pb-20 border-b border-white/10">
        {/* Atmospheric backdrop glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 22%, rgba(227,30,43,0.22) 0%, transparent 48%), radial-gradient(circle at 86% 78%, rgba(56,189,248,0.12) 0%, transparent 45%)",
          }}
        />

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-amber-300">
                <HeartHandshake className="w-3.5 h-3.5 text-[#FF6B6B]" />
                <span>Our Story • Since 2006 in Bhubaneswar</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.1] tracking-tight">
                Every rank card holds a dream.{" "}
                <span className="text-[#FF5A65]">
                  No student should walk in blind.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl font-normal">
                We started Aspirant Vision with one stubborn belief: Indian students and parents deserve audited placement truths, clear cutoff logic, and real human mentors—never cold-call spam or paid college hype.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openModal("About Story Hero: Talk to a Mentor")}
                  className="tactile-btn-red text-white px-6 py-3 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Meet Your Admission Mentor</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#our-journey"
                  className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <span>Read Our 20-Year Story</span>
                </a>
              </div>

              {/* Quick Proof Strip */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 max-w-lg">
                <div>
                  <div className="font-display font-black text-xl sm:text-2xl text-white">
                    50,000+
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    Students Guided
                  </div>
                </div>
                <div>
                  <div className="font-display font-black text-xl sm:text-2xl text-amber-300">
                    2,500+
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    Audited Campuses
                  </div>
                </div>
                <div>
                  <div className="font-display font-black text-xl sm:text-2xl text-emerald-400">
                    ₹0 Fee
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    Always Free Advice
                  </div>
                </div>
              </div>
            </div>

            {/* Right Cinema Frame + Floating Real Quote Vignette */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-64 sm:h-[380px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#15182D]">
                <Image
                  src="/images/hero/students-hero.png"
                  alt="Aspirant Vision Students Celebrating Admission"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B102B] via-[#0B102B]/25 to-transparent" />

                {/* Floating Human Moment Card */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 bg-[#0F1538]/90 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 text-white">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#E31E2B] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Quote className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-slate-100 leading-snug italic">
                        &ldquo;After exam results, we were drowning in 14 counselling portals. One 20-minute session turned panic into a confirmed seat.&rdquo;
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] text-amber-300 font-bold">
                        <span>Priya Sharma</span>
                        <span className="text-white/40">•</span>
                        <span className="text-emerald-300">IIT Delhi (CSE)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Story Chapter Quick Jump Pills */}
          <div className="mt-8 sm:mt-10 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold mr-1">Chapters:</span>
            {[
              { label: "01. Why We Started", href: "#the-problem" },
              { label: "02. 2006–2026 Timeline", href: "#our-journey" },
              { label: "03. Real Turning Points", href: "#turning-points" },
              { label: "04. Zero-Fee Charter", href: "#our-charter" },
              { label: "05. Our Presence", href: "#footprint" },
            ].map((ch) => (
              <a
                key={ch.href}
                href={ch.href}
                className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-slate-200 font-semibold transition-colors"
              >
                {ch.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 1: THE BREAKING POINT (EMPATHY & HUMAN REALITY)          */}
      {/* ================================================================ */}
      <section
        id="the-problem"
        className="scroll-mt-24 py-10 sm:py-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[#E31E2B] font-extrabold text-xs uppercase tracking-widest block">
              Chapter 01 • The Breaking Point
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D] leading-tight tracking-tight">
              Why 7 out of 10 families still feel lost after results come out.
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Every May and June across India, lakhs of hardworking students finish JEE, NEET, CAT, CLAT, or board exams—only to enter an even harder maze: conflicting cutoff lists, sponsored university ads disguised as rankings, and phone numbers leaked to dozens of commission agents.
            </p>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-medium">
              We didn&apos;t build Aspirant Vision to be another lead form. We built it so a family in Cuttack, Patna, Jaipur, or Bengaluru gets the exact same honest institutional truth as an admissions insider.
            </p>

            {/* 3 Pain-to-Clarity Shifts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {[
                {
                  icon: AlertTriangle,
                  color: "text-amber-600 bg-amber-50",
                  title: "No Sponsored Hype",
                  desc: "Real NIRF & NAAC data comes first",
                },
                {
                  icon: Lock,
                  color: "text-emerald-600 bg-emerald-50",
                  title: "Zero Phone Leaks",
                  desc: "One mentor, private portal",
                },
                {
                  icon: ShieldCheck,
                  color: "text-[#E31E2B] bg-red-50",
                  title: "Zero Agency Cuts",
                  desc: "₹0 fee to any student",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="bg-white rounded-2xl border border-[#E7E9F0] p-3.5 shadow-2xs space-y-1.5"
                  >
                    <div
                      className={cn(
                        "w-8 h-8 rounded-xl flex items-center justify-center",
                        card.color
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-xs font-extrabold text-[#15182D]">
                      {card.title}
                    </div>
                    <p className="text-[11px] text-[#687086] leading-snug">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Editorial Framed Counseling Photo */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E7E9F0] shadow-xl bg-white p-2.5 sm:p-3.5">
              <div className="relative h-60 sm:h-80 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900">
                <Image
                  src="/images/blogs/guide-counselling.jpg"
                  alt="1-on-1 Student Admission Counseling"
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15182D]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E31E2B] text-white">
                      Personal Mentorship Desk
                    </span>
                    <p className="font-display font-bold text-sm sm:text-base text-white mt-1.5">
                      Real conversations with senior academic advisors—not scripted bots.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 2: 2006 -> 2026 INTERACTIVE CHRONOLOGICAL STORYLINE       */}
      {/* ================================================================ */}
      <section
        id="our-journey"
        className="scroll-mt-24 py-10 sm:py-16 bg-white border-y border-[#E7E9F0]"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7E9F0] pb-4 sm:pb-5">
            <div>
              <span className="text-[#E31E2B] font-extrabold text-xs uppercase tracking-widest block mb-1">
                Chapter 02 • Two Decades of Evolution
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
                How One Advisory Desk Grew Into a National Movement
              </h2>
            </div>
            <p className="text-xs text-[#687086] font-medium">
              Tap each milestone year to follow our journey from 2006 to 2026
            </p>
          </div>

          {/* Year Stepper Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
            {STORY_CHAPTERS.map((ch) => {
              const active = ch.year === currentChapter.year;
              return (
                <button
                  key={ch.year}
                  type="button"
                  onClick={() => setActiveYear(ch.year)}
                  className={cn(
                    "text-left p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden",
                    active
                      ? "bg-[#15182D] text-white border-[#15182D] shadow-lg"
                      : "bg-[#F7F8FC] text-[#15182D] border-[#E7E9F0] hover:border-[#E31E2B]/50"
                  )}
                >
                  {active && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#E31E2B]" />
                  )}
                  <div
                    className={cn(
                      "font-display font-black text-xl sm:text-2xl",
                      active ? "text-[#FF6B6B]" : "text-[#E31E2B]"
                    )}
                  >
                    {ch.year}
                  </div>
                  <div
                    className={cn(
                      "text-[11px] font-bold mt-0.5 truncate",
                      active ? "text-slate-200" : "text-[#15182D]"
                    )}
                  >
                    {ch.chapter.replace(/^Chapter \d+ • /, "")}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Story Stage */}
          <div className="rounded-2xl sm:rounded-3xl bg-[#F7F8FC] border border-[#E7E9F0] p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-6 relative h-56 sm:h-80 rounded-2xl overflow-hidden border border-[#E7E9F0] shadow-md bg-slate-900">
              <Image
                src={currentChapter.image}
                alt={currentChapter.title}
                fill
                sizes="(max-width: 1024px) 100vw, 580px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C102C]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg">
                <div className="font-display font-black text-xl text-[#E31E2B] leading-none">
                  {currentChapter.impactMetric}
                </div>
                <div className="text-[11px] font-bold text-[#15182D] mt-1">
                  {currentChapter.impactLabel}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#E31E2B] text-[11px] font-extrabold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {currentChapter.year} • {currentChapter.chapter}
                </span>
              </span>

              <h3 className="font-display text-xl sm:text-3xl font-extrabold text-[#15182D] leading-snug">
                {currentChapter.title}
              </h3>

              <p className="text-xs sm:text-sm font-bold text-[#171B52]">
                {currentChapter.subtitle}
              </p>

              <p className="text-sm text-[#475569] leading-relaxed">
                {currentChapter.story}
              </p>

              <div className="p-3.5 rounded-2xl bg-white border border-[#E7E9F0] flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#687086]">
                    Key Milestone
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#15182D]">
                    {currentChapter.breakthrough}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 3: REAL STUDENT TURNING POINTS (BEFORE -> AFTER ARCS)    */}
      {/* ================================================================ */}
      <section
        id="turning-points"
        className="scroll-mt-24 py-10 sm:py-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7E9F0] pb-4 sm:pb-5">
          <div>
            <span className="text-[#E31E2B] font-extrabold text-xs uppercase tracking-widest block mb-1">
              Chapter 03 • Proof In Human Journeys
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
              Three Real Turning Points — Beyond Mere Statistics
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#687086]">
            Before Confusion → Mentor Breakthrough → Confirmed Campus
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {TURNING_POINTS.map((story) => (
            <article
              key={story.name}
              className="tactile-card rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                {/* Student Identity Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border-2 border-[#E7E9F0] shrink-0">
                      <Image
                        src={story.image}
                        alt={story.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-extrabold text-base text-[#15182D] truncate">
                        {story.name}
                      </h3>
                      <p className="text-xs font-bold text-[#E31E2B] truncate">
                        {story.outcome}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="w-3 h-3 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>

                {/* Achievement Chips */}
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-red-50 text-[#E31E2B] border border-red-100 text-[10.5px] font-bold">
                    {story.examBadge}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10.5px] font-bold inline-flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {story.ctcBadge}
                  </span>
                </div>

                {/* Before -> Turning Point -> Outcome Story Arc */}
                <div className="space-y-2.5 bg-[#F7F8FC] rounded-2xl p-3.5 border border-[#E7E9F0] text-xs">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                      Before
                    </span>
                    <p className="text-[#475569] leading-snug mt-0.5">
                      {story.before}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-gray-200/70">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E31E2B] block">
                      Turning Point
                    </span>
                    <p className="text-[#15182D] font-semibold leading-snug mt-0.5">
                      {story.turningPoint}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-gray-200/70">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 block">
                      Result
                    </span>
                    <p className="text-[#15182D] font-medium leading-snug mt-0.5">
                      {story.after}
                    </p>
                  </div>
                </div>

                <blockquote className="text-xs text-[#475569] italic border-l-2 border-[#E31E2B] pl-3 leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
              </div>

              <button
                type="button"
                onClick={() => openModal(`Story Consultation (${story.outcome})`)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#15182D] hover:bg-black text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Plan a Journey Like This</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 4: THE ZERO-FEE MANIFESTO (HIGH-CONTRAST CHARTER)        */}
      {/* ================================================================ */}
      <section
        id="our-charter"
        className="scroll-mt-24 py-6 sm:py-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl bg-[#111538] text-white p-5 sm:p-10 lg:p-12 shadow-2xl border border-white/10 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#E31E2B]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                Chapter 04 • Our Unbreakable Charter
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                Four promises we never compromise on.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Whether your family chooses an IIT, IIM, NIT, KIIT, or regional college, our standards stay identical—grounded in ISO 9001:2015 aligned counselling governance.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openModal("About Charter: Book Free Guidance")}
                  className="tactile-btn-red text-white px-6 py-3 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Experience Transparent Guidance</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {CHARTER_PROMISES.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 sm:p-5 space-y-2 hover:bg-white/[0.09] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-black text-lg text-[#FF6B6B]">
                      {item.num}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 5: STREAMS, NATIONWIDE PRESENCE & LEADERSHIP DESK        */}
      {/* ================================================================ */}
      <section
        id="footprint"
        className="scroll-mt-24 py-10 sm:py-14 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >
        {/* Stream Coverage */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-[#E7E9F0] pb-4">
            <div>
              <span className="text-[#E31E2B] font-bold text-xs uppercase tracking-wider block mb-1">
                Chapter 05 • Domain Specialization
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
                Dedicated Mentors Across Every Major Stream
              </h2>
            </div>
            <Link
              href="/mentor-desk"
              className="text-xs font-bold text-[#E31E2B] hover:underline inline-flex items-center gap-1"
            >
              <span>Explore Mentor Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {DISCIPLINES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="tactile-card rounded-2xl p-4 sm:p-5 bg-white flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 text-[#E31E2B] flex items-center justify-center shrink-0 group-hover:bg-[#E31E2B] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#15182D] group-hover:text-[#E31E2B] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#171B52] mt-0.5">
                      {item.degrees}
                    </p>
                    <p className="text-[11px] text-[#687086] mt-1">{item.exams}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#E31E2B] shrink-0 mt-1 transition-colors" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Regional Footprint + Office Connect */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E7E9F0] shadow-sm p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[#E31E2B] font-bold text-xs uppercase tracking-wider block">
              — Rooted in Odisha, Serving All of India
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
              Regional Expertise Across Top Education Hubs
            </h2>
            <p className="text-xs sm:text-sm text-[#687086] leading-relaxed max-w-2xl">
              From our head office in Bhubaneswar to India&apos;s premier university corridors, our team tracks real seat availability, hostel quality, and regional counselling schedules nationwide.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {HUB_CITIES.map((hub) => (
                <div
                  key={hub.city}
                  className="p-3 rounded-xl bg-[#F7F8FC] border border-[#E7E9F0] flex items-center gap-2.5"
                >
                  <MapPin className="w-4 h-4 text-[#E31E2B] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#15182D] truncate">
                      {hub.city}
                    </div>
                    <div className="text-[11px] text-[#687086] truncate">
                      {hub.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-[#F7F8FC] border border-[#E7E9F0] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#E31E2B] text-white flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#15182D]">
                  Aspirant Vision Head Office
                </h3>
                <p className="text-[11px] text-[#687086] font-medium">
                  Admissions &amp; Student Support Desk
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-[#15182D] font-medium pt-1">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#E31E2B] shrink-0" />
                <span>Bhubaneswar, Odisha, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E31E2B] shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="font-bold hover:text-[#E31E2B] transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E31E2B] shrink-0" />
                <a
                  href="mailto:hello@aspirantvision.com"
                  className="hover:text-[#E31E2B] transition-colors"
                >
                  hello@aspirantvision.com
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => openModal("About Us: Request Office Callback")}
                className="tactile-btn-red flex-1 py-2.5 px-4 rounded-xl text-white text-xs font-bold cursor-pointer text-center"
              >
                Book Free Call
              </button>
              <a
                href="https://wa.me/919876543210?text=Hello%20Aspirant%20Vision,%20I%20would%20like%20to%20connect%20with%20an%20admission%20advisor."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* EPILOGUE: FINAL INVITATION BANNER                                */}
      {/* ================================================================ */}
      <section className="pt-2 pb-12 sm:pb-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl sm:rounded-[32px] bg-gradient-to-r from-[#9F0712] via-[#E31E2B] to-[#171B52] p-5 sm:p-10 text-white shadow-2xl overflow-hidden border border-white/15">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <div className="relative w-24 h-20 sm:w-32 sm:h-24 shrink-0">
                <Image
                  src="/images/ss_crops/grad_cap_cta.png"
                  alt="Aspirant Vision Admissions"
                  fill
                  sizes="128px"
                  className="object-contain"
                />
              </div>
              <div className="space-y-1.5 max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/15 text-[10.5px] font-bold uppercase tracking-wider text-white">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  <span>Write Your Next Chapter With Us</span>
                </div>
                <h2 className="font-display text-xl sm:text-3xl font-black text-white leading-tight">
                  Ready to Plan Your College Admission With Confidence?
                </h2>
                <p className="text-xs sm:text-sm text-white/85">
                  Sit down with a senior advisor and get your custom shortlist tailored to your rank, city, and budget.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => openModal("About Epilogue: Start Free Counselling")}
                className="tactile-btn-white w-full sm:w-auto px-6 py-3.5 rounded-full font-display font-extrabold text-xs sm:text-sm text-[#E31E2B] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start Free Counselling</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/exams"
                className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Exam Calendar</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
