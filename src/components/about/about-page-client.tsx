"use client";

import React, { useState, useEffect, useRef } from "react";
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
  Clock,
  HeartHandshake,
  TrendingUp,
  Star,
  AlertTriangle,
  User,
  GraduationCap,
  Loader2,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { SubmissionSuccessView } from "@/components/ui/submission-success-view";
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
    chapter: "The Spark",
    title: "One Honest Desk in Bhubaneswar",
    subtitle: "Clarity without commission pressure.",
    story:
      "Started with one goal: match real student ranks with real college outcomes and guide parents transparently—at ₹0 fee.",
    breakthrough: "Zero-fee merit counselling workshops",
    impactMetric: "1,200+",
    impactLabel: "Early Families Guided",
    image: "/images/auth/campus_library.jpg",
  },
  {
    year: "2013",
    chapter: "Data Audit",
    title: "Verified Cutoffs & True Placements",
    subtitle: "Facts over brochure promises.",
    story:
      "Audited statutory NIRF filings, NAAC grades, and real recruiter CTCs across India so families compare facts, not ads.",
    breakthrough: "Verified ROI & fee comparison framework",
    impactMetric: "850+",
    impactLabel: "Recruiters Tracked",
    image: "/images/explore-by-goal-v2.webp",
  },
  {
    year: "2019",
    chapter: "National Reach",
    title: "2,500+ Partner Campuses & Aid",
    subtitle: "Ethical seats & merit waivers nationwide.",
    story:
      "Opened direct merit & scholarship desks spanning Delhi NCR, Bengaluru, Pune, Mumbai, Hyderabad, and Odisha.",
    breakthrough: "Up to 100% merit tuition waivers",
    impactMetric: "2,500+",
    impactLabel: "Verified Campuses",
    image: "/images/top_admission.webp",
  },
  {
    year: "2026",
    chapter: "Today & Next",
    title: "50,000+ Journeys & Live Portal",
    subtitle: "Human mentors backed by real-time tracking.",
    story:
      "Interactive program comparisons, verified exam calendars, and live counsellor updates inside every student's dashboard.",
    breakthrough: "Real-time Student Dashboard & CRM sync",
    impactMetric: "50,000+",
    impactLabel: "Students Guided",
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
    ctcBadge: "Microsoft • ₹44 LPA",
    image: "/images/ss_crops/student_1_highres.jpg",
    before: "Stuck choosing branches across multiple JoSAA rounds.",
    turningPoint: "Mentor mapped 5-year branch CTC & placement trends.",
    after: "Locked IIT Delhi CSE cleanly with zero guesswork.",
    quote: "One 20-minute session turned 14 spreadsheets into clarity.",
  },
  {
    name: "Rahul Mehta",
    outcome: "IIM Ahmedabad • MBA",
    examBadge: "CAT 99.4 Percentile",
    ctcBadge: "McKinsey • ₹34 LPA",
    image: "/images/ss_crops/student_2_highres.jpg",
    before: "Scored 99.4%ile in CAT but stressed over PI & ROI.",
    turningPoint: "Completed 1-on-1 mock PIs & audited finance tracks.",
    after: "Converted IIM Ahmedabad & top consulting placement.",
    quote: "My mentor gave me calm structure right before the PI round.",
  },
  {
    name: "Ankita Patra",
    outcome: "KIIT University • AI & DS",
    examBadge: "50% Merit Fee Waiver",
    ctcBadge: "Deloitte • ₹12 LPA",
    image: "/images/ss_crops/student_3_highres.jpg",
    before: "Parents feared hidden hostel & agency fee markups.",
    turningPoint: "Got verified fee sheet & early merit scholarship match.",
    after: "Secured 50% tuition waiver & ₹0 advisory cost.",
    quote: "Walking my parents through every fee rule gave us full trust.",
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [timelineProgress, setTimelineProgress] = useState(12);
  const [revealedCards, setRevealedCards] = useState<Record<number, boolean>>({ 0: true });
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timelineTrackRef = useRef<HTMLDivElement | null>(null);

  // Hero Simple Form State
  const [heroName, setHeroName] = useState("");
  const [heroPhone, setHeroPhone] = useState("");
  const [heroEmail, setHeroEmail] = useState("");
  const [heroProgram, setHeroProgram] = useState("Engineering (B.Tech / B.E.)");
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [heroSuccess, setHeroSuccess] = useState(false);
  const [heroError, setHeroError] = useState<string | null>(null);

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHeroError(null);

    const cleanPhone = heroPhone.replace(/[^\d+]/g, "").trim();
    if (cleanPhone.length < 10) {
      setHeroError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!heroName.trim()) {
      setHeroError("Please enter your full name.");
      return;
    }

    setHeroSubmitting(true);
    try {
      const email =
        heroEmail.trim() ||
        `about_${cleanPhone.replace(/[^0-9]/g, "")}@aspirantvision.lead`;
      const res = await submitPublicEnquiryAction({
        fullName: heroName.trim(),
        phone: cleanPhone,
        email,
        preferredLocation: "About Us Hero",
        currentQualification: heroProgram,
        enquiryMessage: `About Page Advisory Request | Program: ${heroProgram}`,
        source: "about_hero_callback",
        landingPage: "/about",
        consentStatus: true,
      });

      if (res.success) {
        setHeroSuccess(true);
      } else {
        setHeroError(res.error?.message || "Unable to submit right now.");
      }
    } catch (err: unknown) {
      setHeroError((err as Error)?.message || "An unexpected error occurred.");
    } finally {
      setHeroSubmitting(false);
    }
  };

  // Vertical scroll-sync observer for Chapter 02 side-by-side scrollytelling
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
          if (!Number.isNaN(idx) && entry.isIntersecting) {
            setActiveIndex(idx);
            setRevealedCards((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
          }
        });
      },
      {
        root: null,
        rootMargin: "-30% 0px -40% 0px",
        threshold: 0.15,
      }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
          if (!Number.isNaN(idx) && entry.isIntersecting) {
            setRevealedCards((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    cardRefs.current.forEach((el) => {
      if (el) {
        activeObserver.observe(el);
        revealObserver.observe(el);
      }
    });

    return () => {
      activeObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  // Continuous smooth vertical scroll-driven progress beam along the center timeline
  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId = 0;

    const updateProgress = () => {
      const container = timelineTrackRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Map scroll traversal from top entering 72% viewport down to bottom passing 45% viewport
      const startOffset = vh * 0.72;
      const totalTravel = rect.height + vh * 0.15;
      const raw = ((startOffset - rect.top) / totalTravel) * 100;
      const clamped = Math.max(6, Math.min(100, raw));
      setTimelineProgress(clamped);
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToStep = (idx: number) => {
    setActiveIndex(idx);
    setRevealedCards((prev) => ({ ...prev, [idx]: true }));
    const el = cardRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#15182D] overflow-x-clip w-full max-w-full">
      {/* ================================================================ */}
      {/* PROLOGUE: WHITE HERO WITH COMPANY DETAILS + CLEAN CALLBACK FORM  */}
      {/* ================================================================ */}
      <section className="relative bg-white text-[#15182D] overflow-x-clip pt-8 sm:pt-12 pb-10 sm:pb-14 border-b border-[#E7E9F0]">
        {/* Subtle Architectural Grid & Soft Accent Wash */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 8% 15%, rgba(227,30,43,0.05) 0%, transparent 40%), radial-gradient(circle at 92% 85%, rgba(23,27,82,0.05) 0%, transparent 45%), linear-gradient(to right, rgba(21,24,45,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(21,24,45,0.025) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
          }}
        />

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT (7 cols): Company Name, Short Description & Verified Credentials */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-[#E31E2B]">
                <HeartHandshake className="w-3.5 h-3.5 text-[#E31E2B]" />
                <span>Est. 2006 • ISO 9001:2015 Certified</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[#15182D] leading-[1.08] tracking-tight">
                Aspirant Vision{" "}
                <span className="block text-[#E31E2B] mt-1">
                  Educational Network.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl font-medium">
                Headquartered in <strong>Bhubaneswar, Odisha</strong>, we are India&apos;s transparent college admissions consultancy—helping students and families choose from 2,500+ AICTE &amp; UGC accredited campuses with audited placement truths and ₹0 advisory fees.
              </p>

              {/* 4 Company Proof Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-1">
                {[
                  { val: "50,000+", label: "Students Guided", tone: "text-[#15182D]" },
                  { val: "2,500+", label: "Partner Colleges", tone: "text-[#E31E2B]" },
                  { val: "20+ Yrs", label: "Advisory Legacy", tone: "text-[#171B52]" },
                  { val: "₹0 Fee", label: "Student Cost", tone: "text-emerald-600" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-3 sm:p-3.5 rounded-2xl bg-[#F7F8FC] border border-[#E7E9F0]"
                  >
                    <div className={cn("font-display font-black text-lg sm:text-2xl leading-none", item.tone)}>
                      {item.val}
                    </div>
                    <div className="text-[11px] text-[#687086] font-semibold mt-1">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct Company Details & Actions */}
              <div className="rounded-2xl bg-[#F7F8FC] border border-[#E7E9F0] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#15182D]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E31E2B] shrink-0" />
                    <span>Bhubaneswar, Odisha</span>
                  </span>
                  <a
                    href="tel:+919876543210"
                    className="inline-flex items-center gap-1.5 hover:text-[#E31E2B] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E31E2B] shrink-0" />
                    <span>+91 98765 43210</span>
                  </a>
                  <a
                    href="mailto:hello@aspirantvision.com"
                    className="inline-flex items-center gap-1.5 hover:text-[#E31E2B] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#E31E2B] shrink-0" />
                    <span>hello@aspirantvision.com</span>
                  </a>
                </div>

                <Link
                  href="/colleges"
                  className="text-xs font-extrabold text-[#E31E2B] hover:underline inline-flex items-center gap-1 shrink-0"
                >
                  <span>Browse Colleges</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* RIGHT (5 cols): Sleek Consultation Form With Visual Image Header */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-[#DCE1EC] shadow-2xl overflow-hidden">
                {/* Visual Campus & Student Header Banner */}
                <div className="relative h-32 sm:h-36 w-full bg-[#15182D] overflow-hidden">
                  <Image
                    src="/images/hero/students-hero.png"
                    alt="Aspirant Vision Student Mentorship"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C102C]/95 via-[#0C102C]/70 to-[#0C102C]/35" />

                  <div className="relative z-10 h-full p-5 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-300 drop-shadow-xs">
                        Free 1-on-1 Advisory
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/25 backdrop-blur-xs border border-emerald-400/40 text-emerald-200 text-[10px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        2026–27 Open
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display font-extrabold text-lg sm:text-xl text-white drop-shadow-xs">
                        Talk to a Senior Counsellor
                      </h2>
                      <p className="text-[11px] text-slate-200 mt-0.5">
                        Get verified cutoffs, fee details &amp; a personalized shortlist in 15 mins.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clean Form Body */}
                <div className="p-5 sm:p-6">
                  {heroSuccess ? (
                    <SubmissionSuccessView
                      compact={true}
                      title="Request Received!"
                      quote="A senior Aspirant Vision advisor will call you shortly with verified campus options."
                      onReset={() => {
                        setHeroSuccess(false);
                        setHeroName("");
                        setHeroPhone("");
                        setHeroEmail("");
                      }}
                      whatsappMessage={`Hello Aspirant Vision, I submitted an enquiry for ${heroProgram}.`}
                    />
                  ) : (
                    <form onSubmit={handleHeroSubmit} className="space-y-3">
                      {heroError && (
                        <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#E31E2B]">
                          {heroError}
                        </div>
                      )}

                      <div>
                        <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                          Student Full Name *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            required
                            value={heroName}
                            onChange={(e) => setHeroName(e.target.value)}
                            placeholder="Enter your name"
                            className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#CBD5E1] bg-[#FAFBFD] focus:bg-white focus:border-[#E31E2B] text-xs sm:text-sm font-medium outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                          WhatsApp / Mobile Number *
                        </label>
                        <div className="flex items-stretch rounded-xl border border-[#CBD5E1] bg-[#FAFBFD] focus-within:bg-white focus-within:border-[#E31E2B] overflow-hidden transition-colors">
                          <span className="inline-flex items-center px-3 bg-[#F1F5F9] border-r border-[#E2E8F0] text-xs font-extrabold text-[#15182D] select-none">
                            +91
                          </span>
                          <input
                            type="tel"
                            required
                            value={heroPhone}
                            onChange={(e) => setHeroPhone(e.target.value)}
                            placeholder="10-digit mobile number"
                            className="w-full h-10 px-3 bg-transparent text-xs sm:text-sm font-medium outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                            Target Program *
                          </label>
                          <div className="relative">
                            <GraduationCap className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <select
                              value={heroProgram}
                              onChange={(e) => setHeroProgram(e.target.value)}
                              className="w-full h-10 pl-9 pr-2 rounded-xl border border-[#CBD5E1] bg-[#FAFBFD] focus:bg-white focus:border-[#E31E2B] text-xs font-semibold text-[#15182D] outline-none cursor-pointer"
                            >
                              <option value="Engineering (B.Tech / B.E.)">B.Tech / Engg</option>
                              <option value="Management (MBA / PGDM)">MBA / PGDM</option>
                              <option value="Medical (MBBS / BDS)">MBBS / Medical</option>
                              <option value="Law (BA LL.B / CLAT)">Law / CLAT</option>
                              <option value="Design / BBA / BCA">BBA / BCA / Design</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                            Email (Optional)
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="email"
                              value={heroEmail}
                              onChange={(e) => setHeroEmail(e.target.value)}
                              placeholder="you@email.com"
                              className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#CBD5E1] bg-[#FAFBFD] focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none transition-colors"
                            />
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={heroSubmitting}
                        className="tactile-btn-red w-full h-11 rounded-xl text-white font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 mt-1"
                      >
                        {heroSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>Request Free Callback</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>

                      <div className="flex items-center justify-between gap-2 pt-1 text-[10.5px] text-[#687086] font-semibold">
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          100% Free • Zero Spam
                        </span>
                        <a
                          href="https://wa.me/919876543210?text=Hello%20Aspirant%20Vision,%20I%20would%20like%20free%20admission%20guidance."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-700 hover:underline inline-flex items-center gap-1 font-bold"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Story Chapter Quick Jump Pills */}
          <div className="mt-8 pt-5 border-t border-[#E7E9F0] flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#687086] font-bold mr-1">Read by Chapter:</span>
            {[
              { label: "01. 2006–2026 Timeline", href: "#our-journey" },
              { label: "02. Why We Exist", href: "#the-problem" },
              { label: "03. Real Turning Points", href: "#turning-points" },
              { label: "04. Zero-Fee Charter", href: "#our-charter" },
              { label: "05. Our Presence", href: "#footprint" },
            ].map((ch) => (
              <a
                key={ch.href}
                href={ch.href}
                className="px-3.5 py-1.5 rounded-full bg-[#F7F8FC] hover:bg-red-50 hover:text-[#E31E2B] border border-[#E7E9F0] hover:border-red-200 text-[#15182D] font-bold transition-colors"
              >
                {ch.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 1 (BELOW HERO): ALTERNATING SIDE-BY-SIDE SCROLL TIMELINE */}
      {/* ================================================================ */}
      <section
        id="our-journey"
        className="scroll-mt-24 py-10 sm:py-16 bg-[#F7F8FC] border-b border-[#E7E9F0]"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          {/* Header + Quick Year Jump Pills */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7E9F0] pb-4 sm:pb-6">
            <div>
              <span className="text-[#E31E2B] font-extrabold text-xs uppercase tracking-widest block mb-1">
                Two Decades of Evolution
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D] tracking-tight">
                How One Desk Grew Into a National Movement
              </h2>
            </div>

            <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#E7E9F0] shadow-2xs self-start md:self-auto">
              {STORY_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.year}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all duration-300 cursor-pointer",
                    activeIndex === idx
                      ? "bg-[#E31E2B] text-white shadow-xs scale-[1.03]"
                      : "text-[#687086] hover:text-[#15182D]"
                  )}
                >
                  {ch.year}
                </button>
              ))}
            </div>
          </div>

          {/* Alternating Left <-> Right Vertical Timeline with Live Scroll Progress Beam */}
          <div
            ref={timelineTrackRef}
            className="relative space-y-8 sm:space-y-12 pl-4 sm:pl-6 lg:pl-0 border-l-2 border-[#E2E6F0] lg:border-l-0"
          >
            {/* Static Background Spine (Desktop Center) */}
            <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-[3px] rounded-full bg-[#E2E6F0] pointer-events-none" />

            {/* Live Scroll-Driven Crimson Progress Beam + Glowing Head (Desktop Center) */}
            <div
              className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-8 w-[3px] rounded-full bg-gradient-to-b from-[#E31E2B] via-[#FF4D58] to-[#171B52] pointer-events-none transition-[height] duration-150 ease-out"
              style={{
                height: `calc(${timelineProgress}% - 32px)`,
                maxHeight: "calc(100% - 64px)",
              }}
            >
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#E31E2B] shadow-[0_0_14px_rgba(227,30,43,0.85)] ring-4 ring-red-200/80" />
            </div>

            {STORY_CHAPTERS.map((ch, idx) => {
              const isReversed = idx % 2 === 1;
              const isActive = activeIndex === idx;
              const isRevealed = Boolean(revealedCards[idx]);

              const contentCard = (
                <div
                  className={cn(
                    "relative overflow-hidden tactile-card rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-white border transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] space-y-3 will-change-transform",
                    isActive
                      ? "border-[#E31E2B]/65 shadow-xl ring-2 ring-[#E31E2B]/10"
                      : "border-[#E7E9F0] hover:border-[#E31E2B]/40 hover:shadow-lg",
                    isRevealed
                      ? "opacity-100 translate-x-0 translate-y-0 scale-100 blur-0"
                      : isReversed
                      ? "opacity-0 lg:translate-x-12 translate-y-6 lg:translate-y-0 scale-[0.97] blur-[1px]"
                      : "opacity-0 lg:-translate-x-12 translate-y-6 lg:translate-y-0 scale-[0.97] blur-[1px]"
                  )}
                >
                  {/* Subtle Architectural Year Watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-2 right-4 font-display font-black text-6xl sm:text-7xl tracking-tighter text-[#15182D]/[0.04]"
                  >
                    {ch.year}
                  </span>

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border transition-colors",
                        isActive
                          ? "bg-[#E31E2B] text-white border-[#E31E2B] shadow-2xs"
                          : "bg-red-50 text-[#E31E2B] border-red-200"
                      )}
                    >
                      <Clock className="w-3 h-3" />
                      {ch.year} • {ch.chapter}
                    </span>
                    <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full">
                      {ch.impactMetric} {ch.impactLabel}
                    </span>
                  </div>

                  <div className="relative z-10 pt-0.5">
                    <h3 className="font-display text-lg sm:text-2xl font-extrabold text-[#15182D] leading-snug">
                      {ch.title}
                    </h3>
                    <p className="text-xs font-bold text-[#171B52] mt-1">
                      {ch.subtitle}
                    </p>
                  </div>

                  <p className="relative z-10 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {ch.story}
                  </p>

                  <div className="relative z-10 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#15182D]">
                      <span className="w-6 h-6 rounded-lg bg-red-50 text-[#E31E2B] flex items-center justify-center shrink-0">
                        <Sparkles className="w-3.5 h-3.5" />
                      </span>
                      <span>{ch.breakthrough}</span>
                    </div>
                  </div>
                </div>
              );

              const mediaCard = (
                <div
                  style={{ transitionDelay: isRevealed ? "120ms" : "0ms" }}
                  className={cn(
                    "rounded-2xl sm:rounded-3xl bg-white p-2 sm:p-2.5 border transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-lg group will-change-transform",
                    isActive
                      ? "border-[#E31E2B]/45 shadow-xl"
                      : "border-[#E7E9F0]",
                    isRevealed
                      ? "opacity-100 translate-x-0 translate-y-0 scale-100 blur-0"
                      : isReversed
                      ? "opacity-0 lg:-translate-x-12 translate-y-6 lg:translate-y-0 scale-[0.96] blur-[1px]"
                      : "opacity-0 lg:translate-x-12 translate-y-6 lg:translate-y-0 scale-[0.96] blur-[1px]"
                  )}
                >
                  <div className="relative h-52 sm:h-64 lg:h-72 rounded-xl sm:rounded-2xl overflow-hidden bg-[#15182D]">
                    <Image
                      src={ch.image}
                      alt={ch.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className={cn(
                        "object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105",
                        isRevealed ? "scale-100" : "scale-110"
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B102B]/90 via-[#0B102B]/20 to-transparent" />

                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10.5px] font-extrabold text-[#15182D] shadow-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E31E2B]" />
                      <span>{ch.chapter}</span>
                    </div>

                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-3">
                      <span className="text-xs font-extrabold text-white bg-[#E31E2B] px-3 py-1 rounded-full shadow-sm">
                        Milestone {ch.year}
                      </span>
                      <div className="bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl text-right shadow-md">
                        <div className="font-display font-black text-base text-[#E31E2B] leading-none">
                          {ch.impactMetric}
                        </div>
                        <div className="text-[10px] font-bold text-[#15182D] mt-0.5">
                          {ch.impactLabel}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );

              return (
                <div
                  key={ch.year}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-step-index={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-16 items-center"
                >
                  {/* Mobile Left Timeline Dot */}
                  <span
                    className={cn(
                      "lg:hidden absolute -left-[23px] sm:-left-[31px] top-6 w-3.5 h-3.5 rounded-full border-2 border-white shadow-xs transition-colors",
                      isActive ? "bg-[#E31E2B]" : "bg-slate-300"
                    )}
                  />

                  {/* Desktop Horizontal Connector Arms Joining Opposing Cards */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "hidden lg:block absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-16 h-[2px] z-10 transition-colors duration-500 pointer-events-none",
                      isActive ? "bg-[#E31E2B]/65" : "bg-[#DCE1EC]"
                    )}
                  />

                  {/* Desktop Center Year Pill Node */}
                  <button
                    type="button"
                    onClick={() => scrollToStep(idx)}
                    aria-label={`Focus ${ch.year}`}
                    className={cn(
                      "hidden lg:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20 px-3 py-1.5 rounded-full items-center justify-center font-display text-xs font-black border-2 transition-all duration-500 ease-out cursor-pointer shadow-md",
                      isActive
                        ? "bg-[#E31E2B] text-white border-white scale-110 ring-4 ring-red-100"
                        : isRevealed
                        ? "bg-[#15182D] text-white border-white hover:bg-[#E31E2B]"
                        : "bg-white text-[#15182D] border-[#E7E9F0] hover:border-[#E31E2B]"
                    )}
                  >
                    {ch.year}
                  </button>

                  {/* Left Column (Col 1-6) */}
                  <div className={cn("lg:col-span-6", isReversed ? "lg:order-2" : "lg:order-1")}>
                    {contentCard}
                  </div>

                  {/* Right Column (Col 7-12 — Always Opposite!) */}
                  <div className={cn("lg:col-span-6", isReversed ? "lg:order-1" : "lg:order-2")}>
                    {mediaCard}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 2: THE BREAKING POINT (CONCISE & PUNCHY)                 */}
      {/* ================================================================ */}
      <section
        id="the-problem"
        className="scroll-mt-24 py-9 sm:py-14 bg-white border-b border-[#E7E9F0]"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-3.5">
            <span className="text-[#E31E2B] font-extrabold text-xs uppercase tracking-widest block">
              Chapter 02 • Why We Exist
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D] leading-tight tracking-tight">
              Why 7 out of 10 families still feel lost after results come out.
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed max-w-xl">
              After JEE, NEET, CAT, or boards, students face sponsored rankings, confusing cutoffs, and relentless cold calls. We replace that noise with audited college truths and one calm senior advisor.
            </p>

            {/* 3 Pain-to-Clarity Shifts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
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
                    className="tactile-card rounded-2xl border border-[#E7E9F0] p-3.5 space-y-1.5 bg-[#F7F8FC]"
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
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E7E9F0] shadow-xl bg-[#F7F8FC] p-2.5 sm:p-3.5">
              <div className="relative h-60 sm:h-80 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900">
                <Image
                  src="/images/blogs/guide-counselling.jpg"
                  alt="1-on-1 Student Admission Counseling"
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15182D]/85 via-transparent to-transparent" />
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
              className="tactile-card rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="space-y-4">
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

                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-red-50 text-[#E31E2B] border border-red-100 text-[10.5px] font-bold">
                    {story.examBadge}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10.5px] font-bold inline-flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {story.ctcBadge}
                  </span>
                </div>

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
