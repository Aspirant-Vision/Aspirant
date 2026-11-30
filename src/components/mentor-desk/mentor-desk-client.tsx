"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Stethoscope,
  Briefcase,
  Scale,
  Palette,
  Code2,
  FlaskConical,
  Landmark,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Star,
  Clock,
  Users,
  ShieldCheck,
  Phone,
  Sparkles,
  BookOpen,
  TrendingUp,
  Target,
  Heart,
  Zap,
  ChevronRight,
  MapPin,
  Award,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

/* ------------------------------------------------------------------ */
/*  STATIC DATA (frontend-only, no backend)                            */
/* ------------------------------------------------------------------ */

interface MentorStream {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
  tagline: string;
  programs: string[];
  topColleges: string[];
  avgSalary: string;
  entranceExams: string[];
  mentorCount: number;
}

const MENTOR_STREAMS: MentorStream[] = [
  {
    id: "engineering",
    label: "Engineering & Technology",
    icon: <Code2 className="w-5 h-5" />,
    color: "text-blue-700",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    tagline: "Build the future with B.Tech, M.Tech & beyond",
    programs: ["B.Tech Computer Science", "B.Tech Mechanical", "B.Tech Electronics", "M.Tech AI/ML", "B.Tech Civil", "B.Tech Biotechnology"],
    topColleges: ["IIT Delhi", "NIT Trichy", "BITS Pilani", "KIIT University", "VIT Vellore"],
    avgSalary: "₹6–32 LPA",
    entranceExams: ["JEE Main", "JEE Advanced", "BITSAT", "KIITEE", "OJEE"],
    mentorCount: 24,
  },
  {
    id: "medical",
    label: "Medical & Healthcare",
    icon: <Stethoscope className="w-5 h-5" />,
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    tagline: "Save lives — MBBS, BDS, Nursing & paramedical paths",
    programs: ["MBBS", "BDS", "B.Pharm", "BAMS", "BHMS", "BSc Nursing", "BPT Physiotherapy"],
    topColleges: ["AIIMS Delhi", "CMC Vellore", "JIPMER", "KIMS Bhubaneswar", "SCB Medical"],
    avgSalary: "₹8–50 LPA",
    entranceExams: ["NEET UG", "NEET PG", "AIIMS INI-CET"],
    mentorCount: 18,
  },
  {
    id: "management",
    label: "Management & Business",
    icon: <Briefcase className="w-5 h-5" />,
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    tagline: "Lead organizations — MBA, PGDM, BBA & executive programs",
    programs: ["MBA General", "MBA Finance", "MBA Marketing", "PGDM", "BBA", "Executive MBA"],
    topColleges: ["IIM Ahmedabad", "IIM Bangalore", "XLRI", "ISB Hyderabad", "SIBM Pune"],
    avgSalary: "₹10–62 LPA",
    entranceExams: ["CAT", "XAT", "MAT", "SNAP", "CMAT"],
    mentorCount: 20,
  },
  {
    id: "law",
    label: "Law & Legal Studies",
    icon: <Scale className="w-5 h-5" />,
    color: "text-purple-700",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    tagline: "Defend justice — BA LLB, LLM & corporate law",
    programs: ["BA LLB (5-year)", "BBA LLB", "LLB (3-year)", "LLM", "Diploma in Cyber Law"],
    topColleges: ["NLU Delhi", "NLSIU Bangalore", "NALSAR Hyderabad", "KIIT Law School"],
    avgSalary: "₹5–25 LPA",
    entranceExams: ["CLAT", "AILET", "LSAT India", "MH CET Law"],
    mentorCount: 12,
  },
  {
    id: "design",
    label: "Design & Architecture",
    icon: <Palette className="w-5 h-5" />,
    color: "text-rose-700",
    bgColor: "bg-rose-50",
    borderColor: "border-rose-200",
    tagline: "Create experiences — B.Des, B.Arch, UX & Fashion",
    programs: ["B.Des Industrial Design", "B.Arch", "B.Des Fashion", "B.Des Communication", "M.Des UX/UI"],
    topColleges: ["NID Ahmedabad", "IIT Bombay IDC", "NIFT Delhi", "SPA Delhi", "CEPT Ahmedabad"],
    avgSalary: "₹4–20 LPA",
    entranceExams: ["UCEED", "NATA", "NID DAT", "NIFT Entrance"],
    mentorCount: 10,
  },
  {
    id: "science",
    label: "Science & Research",
    icon: <FlaskConical className="w-5 h-5" />,
    color: "text-cyan-700",
    bgColor: "bg-cyan-50",
    borderColor: "border-cyan-200",
    tagline: "Explore discoveries — BSc, MSc, PhD & integrated programs",
    programs: ["BSc Physics", "BSc Chemistry", "BSc Mathematics", "MSc Data Science", "Integrated MSc", "PhD Programs"],
    topColleges: ["IISc Bangalore", "IIT Kharagpur", "JNU Delhi", "BHU Varanasi", "Jadavpur University"],
    avgSalary: "₹4–18 LPA",
    entranceExams: ["JAM", "NEST", "KVPY", "CUET"],
    mentorCount: 14,
  },
  {
    id: "commerce",
    label: "Commerce & Finance",
    icon: <TrendingUp className="w-5 h-5" />,
    color: "text-orange-700",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    tagline: "Master money — B.Com, CA, CS & financial analytics",
    programs: ["B.Com Hons", "BBA Finance", "CA Foundation", "CS Professional", "CFA", "M.Com"],
    topColleges: ["SRCC Delhi", "LSR Delhi", "Christ University", "Loyola College", "St. Xavier's Kolkata"],
    avgSalary: "₹5–22 LPA",
    entranceExams: ["CUET", "DU JAT", "IPU CET", "CA Foundation"],
    mentorCount: 16,
  },
  {
    id: "arts",
    label: "Arts & Humanities",
    icon: <BookOpen className="w-5 h-5" />,
    color: "text-indigo-700",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
    tagline: "Shape narratives — BA, MA, Journalism & Social Sciences",
    programs: ["BA English", "BA Political Science", "BA Psychology", "MA Economics", "BJMC", "BSW Social Work"],
    topColleges: ["JNU Delhi", "Presidency Kolkata", "Fergusson Pune", "Loyola Chennai", "Miranda House Delhi"],
    avgSalary: "₹3–15 LPA",
    entranceExams: ["CUET", "JNU Entrance", "BHU UET"],
    mentorCount: 11,
  },
];

const MENTOR_HIGHLIGHTS = [
  { icon: <Users className="w-5 h-5" />, stat: "125+", label: "Verified Mentors" },
  { icon: <Star className="w-5 h-5" />, stat: "50,000+", label: "Students Guided" },
  { icon: <Clock className="w-5 h-5" />, stat: "15 min", label: "Avg Response Time" },
  { icon: <ShieldCheck className="w-5 h-5" />, stat: "100%", label: "Free Sessions" },
];

const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Pick Your Stream",
    desc: "Choose the domain you're interested in — engineering, medical, management, or any other field.",
    icon: <Target className="w-6 h-6" />,
  },
  {
    step: 2,
    title: "Connect with a Mentor",
    desc: "Get matched with a verified counselor who specializes in your chosen stream and career goals.",
    icon: <MessageCircle className="w-6 h-6" />,
  },
  {
    step: 3,
    title: "Get Your Roadmap",
    desc: "Receive a personalized admission plan — college shortlist, entrance strategy, application timeline, and fee structure.",
    icon: <Zap className="w-6 h-6" />,
  },
];

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export function MentorDeskClient() {
  const { openModal } = useCounselingModal();
  const [activeStream, setActiveStream] = useState<string>("engineering");

  const selectedStream = MENTOR_STREAMS.find((s) => s.id === activeStream) || MENTOR_STREAMS[0];

  return (
    <main className="bg-[#FAFBFD] min-h-screen">
      {/* ============================================================= */}
      {/*  HERO                                                          */}
      {/* ============================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#15182D] via-[#1E2345] to-[#2A1F3D] text-white">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-bold text-white/90">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Free 1-on-1 Mentorship — No Charges, No Obligations</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.1] tracking-tight">
              Your Personal{" "}
              <span className="bg-gradient-to-r from-[#FF6B6B] via-[#E31E2B] to-[#FF4757] bg-clip-text text-transparent">
                Mentor Desk
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/70 font-medium leading-relaxed max-w-2xl">
              Get paired with a dedicated career counselor who knows your stream inside out.
              From college shortlisting to admission strategy — your mentor handles it all.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => openModal("Mentor Desk — Book Free Session")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E31E2B] hover:bg-[#c91824] text-white text-sm font-bold transition-all shadow-lg shadow-red-900/30"
              >
                <Phone className="w-4 h-4" />
                Book Free Mentor Session
              </button>
              <a
                href="#streams"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold transition-all border border-white/15"
              >
                Explore Streams
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Stats Row */}
          <div className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl">
            {MENTOR_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="flex items-center gap-3 p-3 sm:p-4 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-sm">
                <div className="p-2 rounded-xl bg-white/10 text-white/80">
                  {item.icon}
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-white leading-none">{item.stat}</div>
                  <div className="text-[11px] text-white/50 font-medium mt-0.5">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================= */}
      {/*  HOW IT WORKS                                                  */}
      {/* ============================================================= */}
      <section className="py-14 sm:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10 sm:mb-14">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D]">
            How <span className="text-[#E31E2B]">Mentor Desk</span> Works
          </h2>
          <p className="text-sm text-gray-500 font-medium max-w-lg mx-auto">
            Three simple steps to get personalized guidance from India&apos;s top academic counselors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.step} className="relative group">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-4 hover:shadow-lg hover:border-gray-300 transition-all h-full">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E31E2B] text-white flex items-center justify-center font-extrabold text-sm shadow-sm">
                    {item.step}
                  </div>
                  <div className="p-2 rounded-xl bg-gray-100 text-gray-600">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#15182D]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
              {/* Connector arrow (desktop only) */}
              {item.step < 3 && (
                <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-gray-300">
                  <ChevronRight className="w-6 h-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================= */}
      {/*  STREAM EXPLORER (the main interactive section)                */}
      {/* ============================================================= */}
      <section id="streams" className="scroll-mt-20 py-14 sm:py-20 bg-white border-y border-gray-100">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D]">
              Choose Your <span className="text-[#E31E2B]">Stream</span>
            </h2>
            <p className="text-sm text-gray-500 font-medium max-w-lg mx-auto">
              Select a domain below to see programs, top colleges, entrance exams, and get matched with the right mentor.
            </p>
          </div>

          {/* Stream Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-10">
            {MENTOR_STREAMS.map((stream) => (
              <button
                key={stream.id}
                onClick={() => setActiveStream(stream.id)}
                className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  activeStream === stream.id
                    ? `${stream.bgColor} ${stream.color} ${stream.borderColor} shadow-sm`
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {stream.icon}
                <span className="hidden sm:inline">{stream.label}</span>
                <span className="sm:hidden">{stream.label.split(" ")[0]}</span>
              </button>
            ))}
          </div>

          {/* Stream Detail Card */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* LEFT — Programs & Info (3 cols) */}
            <div className="lg:col-span-3 space-y-6">
              {/* Stream Header */}
              <div className={`rounded-2xl border ${selectedStream.borderColor} ${selectedStream.bgColor} p-6 sm:p-8`}>
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-2xl bg-white/80 ${selectedStream.color} shadow-sm`}>
                    {selectedStream.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-lg sm:text-xl font-extrabold ${selectedStream.color}`}>
                      {selectedStream.label}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{selectedStream.tagline}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-3 text-xs font-semibold text-gray-500">
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {selectedStream.mentorCount} Mentors Available
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        Avg Package: {selectedStream.avgSalary}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Programs Grid */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h4 className="text-sm font-bold text-[#15182D] flex items-center gap-2 mb-4">
                  <GraduationCap className="w-4 h-4 text-[#E31E2B]" />
                  Popular Programs & Courses
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedStream.programs.map((prog) => (
                    <button
                      key={prog}
                      onClick={() => openModal(`Mentor Desk: ${prog} Guidance`)}
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 hover:bg-[#FEF2F2] hover:border-red-200 transition-all text-left group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-gray-300 group-hover:text-[#E31E2B] transition-colors shrink-0" />
                        <span className="text-xs font-semibold text-gray-700 group-hover:text-[#15182D]">{prog}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#E31E2B] transition-colors shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Entrance Exams */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h4 className="text-sm font-bold text-[#15182D] flex items-center gap-2 mb-4">
                  <BookOpen className="w-4 h-4 text-[#E31E2B]" />
                  Key Entrance Exams
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStream.entranceExams.map((exam) => (
                    <span
                      key={exam}
                      className="px-3 py-1.5 rounded-lg bg-gray-100 border border-gray-200 text-xs font-bold text-gray-700"
                    >
                      {exam}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — Top Colleges & CTA Sidebar (2 cols) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Top Colleges */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h4 className="text-sm font-bold text-[#15182D] flex items-center gap-2 mb-4">
                  <Landmark className="w-4 h-4 text-[#E31E2B]" />
                  Top Colleges in this Stream
                </h4>
                <div className="space-y-2">
                  {selectedStream.topColleges.map((college, i) => (
                    <div
                      key={college}
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-100"
                    >
                      <span className="w-6 h-6 rounded-lg bg-[#E31E2B]/10 text-[#E31E2B] flex items-center justify-center text-[10px] font-extrabold shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-xs font-semibold text-gray-800 truncate">{college}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href={`/colleges?type=${encodeURIComponent(selectedStream.label.split(" ")[0])}`}
                  className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#E31E2B] hover:text-red-700 transition-colors"
                >
                  View All {selectedStream.label.split(" ")[0]} Colleges
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Mentor CTA Card */}
              <div className="bg-gradient-to-br from-[#15182D] to-[#1E2345] rounded-2xl p-6 text-white space-y-4">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-400" />
                  <h4 className="text-sm font-bold">Talk to a Mentor</h4>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Our {selectedStream.label} mentors will evaluate your profile,
                  suggest the best-fit colleges, and create a complete admission
                  strategy — absolutely free.
                </p>
                <div className="space-y-2.5">
                  <button
                    onClick={() => openModal(`Mentor Desk: ${selectedStream.label} Counselling`)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#E31E2B] hover:bg-[#c91824] text-white text-xs font-bold transition-all shadow-lg shadow-red-900/30"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Get Free Guidance Now
                  </button>
                  <button
                    onClick={() => openModal(`Mentor Desk: ${selectedStream.label} WhatsApp`)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-all border border-white/15"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Chat on WhatsApp
                  </button>
                </div>
                <div className="flex items-center gap-2 pt-1 text-[10px] text-white/40 font-medium">
                  <ShieldCheck className="w-3 h-3" />
                  <span>No fees • No obligation • Verified counselors</span>
                </div>
              </div>

              {/* Quick Features */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-3">
                <h4 className="text-sm font-bold text-[#15182D]">What Your Mentor Covers</h4>
                {[
                  "College shortlisting based on your rank & budget",
                  "Branch/specialization selection guidance",
                  "Complete fee structure & scholarship info",
                  "Application deadline tracking",
                  "Document checklist & preparation",
                  "Seat allotment & admission confirmation",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs text-gray-600 font-medium leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================= */}
      {/*  BOTTOM CTA BANNER                                             */}
      {/* ============================================================= */}
      <section className="py-14 sm:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E31E2B] via-[#D41920] to-[#B5121B] p-8 sm:p-14 text-white">
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/[0.06]" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/[0.04]" />

          <div className="relative z-10 max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Completely Free — No Hidden Charges</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight">
              Still confused about your career path?
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-lg">
              Book a free 15-minute call with a senior mentor. They&apos;ll analyze your academic
              profile, suggest the right stream, and map out your entire admission journey.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => openModal("Mentor Desk — Career Guidance Call")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#E31E2B] text-sm font-bold shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all"
              >
                <Phone className="w-4 h-4" />
                Book Free Call
              </button>
              <Link
                href="/#journey"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/15 hover:bg-white/20 text-white text-sm font-semibold transition-all border border-white/20"
              >
                View Admission Roadmap
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
