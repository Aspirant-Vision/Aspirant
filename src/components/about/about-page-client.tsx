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
  GraduationCap,
  Building2,
  Users,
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
  XCircle,
  Lock,
  Target,
  HeartHandshake,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import { cn } from "@/lib/utils";

interface StoryPillar {
  id: string;
  label: string;
  eyebrow: string;
  headline: string;
  body: string;
  highlights: string[];
  metricValue: string;
  metricLabel: string;
  image: string;
}

const STORY_PILLARS: StoryPillar[] = [
  {
    id: "mission",
    label: "Why We Started",
    eyebrow: "01 • STUDENT-FIRST ADVISORY",
    headline: "Built to Replace Admission Guesswork With Audited Clarity",
    body: "Choosing a university defines the next four decades of a student's life, yet families are routinely forced to rely on unverified brochure claims and biased middlemen. Aspirant Vision was founded to put transparent NIRF placement data, authentic fee breakups, and seasoned academic mentors directly in every aspirant's corner.",
    highlights: [
      "Founded in Bhubaneswar and trusted by families across all 28 Indian states",
      "Dedicated guidance desks for B.Tech, MBA/PGDM, MBBS, Law & Design",
      "Real-time application and enquiry tracking from your student portal",
    ],
    metricValue: "20+ Yrs",
    metricLabel: "Academic Advisory Legacy",
    image: "/images/why_Aspirantvision.webp",
  },
  {
    id: "verification",
    label: "Data Verification",
    eyebrow: "02 • AUDITED INSTITUTIONAL METRICS",
    headline: "Every Cutoff, Tuition Fee & CTC Is Verified Before It Goes Live",
    body: "Instead of copying inflated marketing numbers, our academic research team cross-checks statutory NAAC accreditation, NIRF filings, mandatory AICTE/UGC disclosures, and real campus recruiter lineups so your side-by-side college comparisons reflect reality.",
    highlights: [
      "Direct branch-wise tuition & hostel breakdowns with zero surprise charges",
      "Historical entrance exam cutoff ranges (JEE Main, CAT, NEET UG, CLAT, OJEE)",
      "Verified highest & median CTC placement benchmarks across 2,500+ colleges",
    ],
    metricValue: "2,500+",
    metricLabel: "Audited Partner Campuses",
    image: "/images/auth/campus_library.jpg",
  },
  {
    id: "charter",
    label: "Zero-Fee Charter",
    eyebrow: "03 • 100% ETHICAL ADMISSIONS",
    headline: "Zero Counseling Fees. Zero Middlemen. Full Student Transparency.",
    body: "Students and parents never pay Aspirant Vision a single rupee for college shortlisting, exam strategy, choice filling, or 1-on-1 senior mentorship. Our advisory operates through authorized institutional partnerships—guaranteeing zero capitation pressure and complete student data privacy.",
    highlights: [
      "₹0 advisory or application assistance fees charged to students",
      "Direct merit fee-waiver and scholarship eligibility screening",
      "Strict ISO 9001:2015 aligned counselling documentation standards",
    ],
    metricValue: "₹0",
    metricLabel: "Charged to Any Student",
    image: "/images/top_admission.webp",
  },
  {
    id: "ecosystem",
    label: "End-to-End Support",
    eyebrow: "04 • FROM SEARCH TO CONVOCATION",
    headline: "We Stay With You Until Your Seat & Hostel Are Confirmed",
    body: "From interpreting rank cards and preparing for MBA PI rounds to submitting merit scholarship proofs and locking university seats, your assigned senior counsellor walks every step alongside your family—backed by live updates in your personal dashboard.",
    highlights: [
      "15-minute response time from domain-specialized admission advisors",
      "Backup safety-seat planning alongside top dream campus applications",
      "Pre-campus hostel, bank loan & onboarding guidance after allotment",
    ],
    metricValue: "95%",
    metricLabel: "Top-Choice Seat Allotments",
    image: "/images/auth/campus_modern.jpg",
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
  const [activePillarId, setActivePillarId] = useState<string>(STORY_PILLARS[0].id);

  const activePillar =
    STORY_PILLARS.find((p) => p.id === activePillarId) || STORY_PILLARS[0];

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#15182D] overflow-x-clip w-full max-w-full">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative pt-8 sm:pt-14 pb-10 sm:pb-16 overflow-x-clip">
        {/* Subtle grid + radial atmospheric wash */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 18%, rgba(227,30,43,0.08) 0%, transparent 45%), radial-gradient(circle at 88% 22%, rgba(23,27,82,0.08) 0%, transparent 45%)",
          }}
        />

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-red-200/80 shadow-2xs text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
                <HeartHandshake className="w-3.5 h-3.5 text-[#E31E2B]" />
                <span>About Aspirant Vision • Since 2006</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#15182D] leading-[1.12] tracking-tight">
                Clarity Over Confusion.{" "}
                <span className="text-[#E31E2B]">
                  Admissions Built on Truth.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl font-medium">
                Aspirant Vision is India&apos;s student-first university advisory ecosystem. We combine verified NIRF/NAAC data, live cutoff matching, and 1-on-1 senior mentorship so students secure the right degree without guesswork or hidden advisory fees.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openModal("About Us: Book Senior Mentor Session")}
                  className="tactile-btn-red text-white px-6 py-3 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Speak With a Senior Mentor</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  href="/colleges"
                  className="tactile-btn-white text-[#15182D] px-5 py-3 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                >
                  <Compass className="w-4 h-4 text-[#E31E2B]" />
                  <span>Explore 2,500+ Colleges</span>
                </Link>
              </div>

              {/* Compact Trust Strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-semibold text-[#15182D]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  AICTE &amp; UGC Partner Campuses
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-600" />
                  ISO 9001:2015 Certified
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#171B52]" />
                  Zero Donation Policy
                </span>
              </div>
            </div>

            {/* Right Asymmetric Visual Bento Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-3 sm:gap-4 items-stretch">
                {/* Main Campus Image */}
                <div className="col-span-12 sm:col-span-8 relative h-56 sm:h-80 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E7E9F0] shadow-xl bg-[#15182D]">
                  <Image
                    src="/images/why_Aspirantvision.webp"
                    alt="Premier Academic Campus Partner - Aspirant Vision"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C102C]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E31E2B] text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
                      Verified Partner Network
                    </span>
                    <p className="font-display font-bold text-sm sm:text-base text-white leading-snug">
                      Direct merit guidance across IITs, IIMs, NITs &amp; India&apos;s top private universities.
                    </p>
                  </div>
                </div>

                {/* Stacked Secondary Visual + Stat Card */}
                <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-4">
                  <div className="relative h-36 sm:h-40 rounded-2xl overflow-hidden border border-[#E7E9F0] shadow-md bg-slate-900">
                    <Image
                      src="/images/auth/campus_library.jpg"
                      alt="University Academic Library"
                      fill
                      sizes="(max-width: 768px) 50vw, 240px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <div className="font-display font-extrabold text-sm text-white">
                        100% Verified
                      </div>
                      <div className="text-[10.5px] text-gray-200">
                        Fee &amp; Cutoff Audits
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#15182D] p-4 text-white flex flex-col justify-between shadow-md border border-white/10">
                    <div className="w-9 h-9 rounded-xl bg-white/10 text-amber-300 flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <div className="mt-2">
                      <div className="font-display font-black text-2xl sm:text-3xl text-white leading-none">
                        50,000+
                      </div>
                      <div className="text-[11px] text-gray-300 font-medium mt-1">
                        Students counselled across India with zero fees
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT METRICS RIBBON */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12">
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E7E9F0] shadow-sm p-4 sm:p-7 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:divide-x divide-gray-100">
          {[
            { value: "50,000+", label: "Students Guided", sub: "Across UG & PG streams" },
            { value: "2,500+", label: "Verified Campuses", sub: "NAAC & NIRF audited" },
            { value: "95%", label: "Allotment Accuracy", sub: "Preferred branch & college" },
            { value: "₹0", label: "Student Advisory Fee", sub: "100% free mentorship" },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col justify-center min-w-0",
                idx !== 0 ? "lg:pl-6" : ""
              )}
            >
              <div className="font-display font-black text-2xl sm:text-4xl text-[#15182D] tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#E31E2B] mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-[#687086] font-medium mt-0.5">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE PILLAR STORY & VERIFICATION WORKSPACE */}
      <section className="py-8 sm:py-14 bg-white border-y border-[#E7E9F0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7E9F0] pb-4 sm:pb-5">
            <div>
              <span className="text-[#E31E2B] font-bold text-xs uppercase tracking-wider block mb-1">
                — Inside Aspirant Vision
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
                How We Guide Every Admission Decision
              </h2>
            </div>

            {/* Interactive Pillar Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {STORY_PILLARS.map((pillar) => {
                const active = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarId(pillar.id)}
                    className={cn(
                      "px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer",
                      active
                        ? "tactile-btn-red text-white shadow-xs"
                        : "tactile-pill text-[#475569] hover:text-[#15182D]"
                    )}
                  >
                    {pillar.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Detail Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-6 relative h-56 sm:h-80 lg:h-[360px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E7E9F0] shadow-lg bg-slate-900">
              <Image
                src={activePillar.image}
                alt={activePillar.headline}
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C102C]/85 via-[#0C102C]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 flex items-end justify-between gap-3">
                <div className="bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-white">
                  <div className="font-display font-black text-xl sm:text-2xl text-[#E31E2B] leading-none">
                    {activePillar.metricValue}
                  </div>
                  <div className="text-[11px] font-bold text-[#15182D] mt-1">
                    {activePillar.metricLabel}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#E31E2B] border border-red-100 text-[11px] font-extrabold uppercase tracking-wider">
                <Target className="w-3.5 h-3.5" />
                <span>{activePillar.eyebrow}</span>
              </div>

              <h3 className="font-display text-xl sm:text-3xl font-extrabold text-[#15182D] leading-snug">
                {activePillar.headline}
              </h3>

              <p className="text-sm text-[#475569] leading-relaxed">
                {activePillar.body}
              </p>

              <div className="space-y-2.5 pt-1">
                {activePillar.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F7F8FC] border border-[#E7E9F0]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-[#15182D]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY ASPIRANT VISION vs GENERIC AGGREGATORS */}
      <section className="py-8 sm:py-14 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10 space-y-2">
          <span className="text-[#E31E2B] font-bold text-xs uppercase tracking-wider block">
            — The Aspirant Vision Standard
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
            Why Families Trust Us Over Random Portals
          </h2>
          <p className="text-xs sm:text-sm text-[#687086]">
            A clear contrast between automated spam directories and accountable 1-on-1 mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Typical Aggregators */}
          <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#E7E9F0] p-5 sm:p-8 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#687086]">
                Typical Lead Aggregators
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[10px] font-bold">
                Unverified
              </span>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-[#687086]">
              {[
                "Sell student phone numbers to dozens of cold callers",
                "Highlight paid sponsored rankings instead of real NIRF data",
                "No guidance after form fill on cutoffs, loans, or scholarships",
                "Hidden processing charges or third-party seat markups",
              ].map((line) => (
                <div key={line} className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Aspirant Vision Way */}
          <div className="rounded-2xl sm:rounded-3xl bg-[#15182D] text-white border border-white/10 p-5 sm:p-8 space-y-4 shadow-xl relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-44 h-44 bg-[#E31E2B]/20 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Aspirant Vision Advisory
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold">
                Verified &amp; Free
              </span>
            </div>
            <div className="relative z-10 space-y-3 text-xs sm:text-sm text-gray-200">
              {[
                "One dedicated senior counsellor assigned to your profile — zero spam",
                "Real-time application & status tracker inside your Student Dashboard",
                "Audited branch-wise cutoffs, fee waivers & placement ROI comparisons",
                "Direct institutional merit & quota allotments with ₹0 student fee",
              ].map((line) => (
                <div key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. DISCIPLINES & ACADEMIC COVERAGE */}
      <section className="py-8 sm:py-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-3 border-b border-[#E7E9F0] pb-4">
          <div>
            <span className="text-[#E31E2B] font-bold text-xs uppercase tracking-wider block mb-1">
              — Academic Coverage
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
              Specialized Desks for Every Stream
            </h2>
          </div>
          <Link
            href="/mentor-desk"
            className="text-xs font-bold text-[#E31E2B] hover:underline inline-flex items-center gap-1"
          >
            <span>Visit Mentor Desk</span>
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
                className="tactile-card rounded-2xl p-4 sm:p-6 bg-white flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-2xl bg-red-50 border border-red-100 text-[#E31E2B] flex items-center justify-center shrink-0 group-hover:bg-[#E31E2B] group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold text-base text-[#15182D] group-hover:text-[#E31E2B] transition-colors">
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
      </section>

      {/* 6. PAN-INDIA NETWORK & DIRECT CONTACT DESK */}
      <section className="py-8 sm:py-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E7E9F0] shadow-sm p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[#E31E2B] font-bold text-xs uppercase tracking-wider block">
              — Nationwide Footprint
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
              Rooted in Odisha, Guiding Aspirants Across India
            </h2>
            <p className="text-xs sm:text-sm text-[#687086] leading-relaxed max-w-2xl">
              Whether you are targeting top NITs/IITs, eastern residential campuses like KIIT &amp; SOA, or premier B-Schools across Bengaluru, Pune, Mumbai, and Delhi NCR, our regional advisors maintain verified seat and cutoff intelligence nationwide.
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

          {/* Direct Contact Card */}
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

      {/* 7. FINAL CONVERSION BANNER */}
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
                  <span>Session 2026–27 Admissions Open</span>
                </div>
                <h2 className="font-display text-xl sm:text-3xl font-black text-white leading-tight">
                  Ready to Plan Your College Admission With Confidence?
                </h2>
                <p className="text-xs sm:text-sm text-white/85">
                  Get a personalized shortlist matching your exam rank, preferred city, and tuition budget.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => openModal("About Us: Bottom Conversion CTA")}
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
