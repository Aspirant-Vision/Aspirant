"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  Stethoscope,
  Briefcase,
  Scale,
  Palette,
  Code2,
  TrendingUp,
  BookOpen,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Star,
  Clock,
  Calendar,
  Users,
  ShieldCheck,
  Phone,
  Sparkles,
  Search,
  ChevronDown,
  ChevronUp,
  X,
  Compass,
  SlidersHorizontal,
  UserCheck,
  Layers,
  BadgeCheck,
  Landmark,
  User,
  MapPin,
  Loader2,
} from "lucide-react";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  TYPES & FRONTEND-ONLY DATA                                         */
/* ------------------------------------------------------------------ */

type StreamId =
  | "all"
  | "engineering"
  | "medical"
  | "management"
  | "law"
  | "design"
  | "commerce";

interface ProgramMentorship {
  id: string;
  stream: Exclude<StreamId, "all">;
  streamLabel: string;
  duration: string;
  title: string;
  feeRange: string;
  avgOutcome: string;
  exams: string[];
  specializations: string[];
  mentorshipFocus: string;
  leadMentor: string;
  popular?: boolean;
}

interface CounselorProfile {
  id: string;
  initials: string;
  name: string;
  title: string;
  domain: Exclude<StreamId, "all">;
  domainLabel: string;
  experience: string;
  sessionsCount: string;
  rating: string;
  languages: string[];
  expertise: string[];
  bio: string;
  availability: string;
  accentClass: string;
}

interface BookingModalState {
  isOpen: boolean;
  programTitle: string;
  streamLabel: string;
  mentorName: string;
}

const STREAM_TABS: Array<{
  id: StreamId;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
}> = [
  { id: "all", label: "All Streams", shortLabel: "All", icon: <Layers className="w-4 h-4" /> },
  { id: "engineering", label: "Engineering & Tech", shortLabel: "Engineering", icon: <Code2 className="w-4 h-4" /> },
  { id: "management", label: "MBA / PGDM & BBA", shortLabel: "MBA / PGDM", icon: <Briefcase className="w-4 h-4" /> },
  { id: "medical", label: "Medical & Allied", shortLabel: "Medical", icon: <Stethoscope className="w-4 h-4" /> },
  { id: "law", label: "Law & Legal", shortLabel: "Law", icon: <Scale className="w-4 h-4" /> },
  { id: "design", label: "Design & Arch", shortLabel: "Design", icon: <Palette className="w-4 h-4" /> },
  { id: "commerce", label: "Commerce & IT", shortLabel: "Commerce", icon: <TrendingUp className="w-4 h-4" /> },
];

const PROGRAM_CATALOG: ProgramMentorship[] = [
  {
    id: "btech-cse",
    stream: "engineering",
    streamLabel: "Engineering & Tech",
    duration: "4 Years • B.Tech",
    title: "Computer Science, AI & Machine Learning",
    feeRange: "₹6L – ₹18L",
    avgOutcome: "₹7.5 – ₹24 LPA",
    exams: ["JEE Main", "KIITEE", "BITSAT"],
    specializations: ["AI & ML", "Data Science", "Cloud & DevOps"],
    mentorshipFocus:
      "Rank-to-branch mapping, state counselling strategy & ROI comparison across top public and private universities.",
    leadMentor: "Dr. Anirban Roy",
    popular: true,
  },
  {
    id: "btech-core",
    stream: "engineering",
    streamLabel: "Engineering & Tech",
    duration: "4 Years • B.Tech",
    title: "Electronics, Mechanical & Robotics",
    feeRange: "₹4.5L – ₹15L",
    avgOutcome: "₹5.5 – ₹16 LPA",
    exams: ["JEE Main", "OJEE", "WBJEE"],
    specializations: ["VLSI & Embedded", "EV Systems", "Robotics"],
    mentorshipFocus:
      "Choosing core branches with strong semiconductor, PSU & IT-minor career pathways.",
    leadMentor: "Siddharth Mohanty",
  },
  {
    id: "mba-pgdm",
    stream: "management",
    streamLabel: "MBA / PGDM",
    duration: "2 Years • PG",
    title: "MBA / PGDM (Finance, Marketing, Analytics)",
    feeRange: "₹8L – ₹25L",
    avgOutcome: "₹10 – ₹34 LPA",
    exams: ["CAT", "XAT", "SNAP"],
    specializations: ["Finance", "Product Mgmt", "Business Analytics"],
    mentorshipFocus:
      "Percentile shortlisting, GD-PI & WAT prep, and transparent ROI audits across leading AICTE PGDM & MBA schools.",
    leadMentor: "Meenakshi Iyer",
    popular: true,
  },
  {
    id: "bba-ipm",
    stream: "management",
    streamLabel: "Management",
    duration: "3–5 Years • UG",
    title: "BBA & 5-Year Integrated MBA (IPM)",
    feeRange: "₹3.5L – ₹18L",
    avgOutcome: "₹6 – ₹18 LPA",
    exams: ["IPMAT", "CUET", "SET"],
    specializations: ["FinTech", "Digital Business", "Entrepreneurship"],
    mentorshipFocus:
      "Direct-after-12th management tracks, IPM interview mentoring & top metro BBA admissions.",
    leadMentor: "Meenakshi Iyer",
  },
  {
    id: "mbbs",
    stream: "medical",
    streamLabel: "Medical",
    duration: "5.5 Years • MBBS",
    title: "MBBS (All-India & State Quota Counselling)",
    feeRange: "₹1L – ₹95L",
    avgOutcome: "Clinical Track",
    exams: ["NEET UG", "MCC AIQ", "State DME"],
    specializations: ["Deemed Universities", "Private Medical", "NEET Choice Filling"],
    mentorshipFocus:
      "Round-by-round MCC AIQ, deemed university budget planning & state quota choice locking.",
    leadMentor: "Dr. Nandini Kulkarni",
    popular: true,
  },
  {
    id: "bpharm-allied",
    stream: "medical",
    streamLabel: "Allied Health",
    duration: "4 Years • UG",
    title: "B.Pharm, Pharm.D & B.Sc Nursing",
    feeRange: "₹2.8L – ₹9L",
    avgOutcome: "₹4 – ₹12 LPA",
    exams: ["OJEE", "NEET", "CUET"],
    specializations: ["Clinical Pharmacy", "Critical Care", "Biotech"],
    mentorshipFocus:
      "High-demand healthcare alternatives with hospital tie-ups, licensing clarity & global scope.",
    leadMentor: "Dr. Nandini Kulkarni",
  },
  {
    id: "ba-llb",
    stream: "law",
    streamLabel: "Law & Legal",
    duration: "5 Years • Integrated",
    title: "BA LL.B / BBA LL.B (Hons.)",
    feeRange: "₹5L – ₹18L",
    avgOutcome: "₹7 – ₹22 LPA",
    exams: ["CLAT", "AILET", "SLAT"],
    specializations: ["Corporate Law", "IP & Tech Law", "Arbitration"],
    mentorshipFocus:
      "NLU preference order mapping, private law school scholarships & Tier-1 law firm internship roadmaps.",
    leadMentor: "Adv. Raghavendra Sen",
  },
  {
    id: "bdes-barch",
    stream: "design",
    streamLabel: "Design & Arch",
    duration: "4–5 Years • UG",
    title: "B.Des (UI/UX, Product) & B.Arch",
    feeRange: "₹5L – ₹19L",
    avgOutcome: "₹6 – ₹20 LPA",
    exams: ["UCEED", "NID DAT", "NATA"],
    specializations: ["UI/UX Design", "Product Design", "Architecture"],
    mentorshipFocus:
      "Portfolio critique, studio test preparation & choosing studio-first campuses with strong design placements.",
    leadMentor: "Kavita Deshmukh",
  },
  {
    id: "bca-mca-bcom",
    stream: "commerce",
    streamLabel: "Commerce & IT",
    duration: "2–3 Years • UG/PG",
    title: "BCA / MCA & B.Com (Hons.) FinTech",
    feeRange: "₹2L – ₹7.5L",
    avgOutcome: "₹4.5 – ₹14 LPA",
    exams: ["CUET", "NIMCET", "OJEE"],
    specializations: ["Full-Stack Cloud", "FinTech", "ACCA / Analytics"],
    mentorshipFocus:
      "High-ROI degree and skill-certification pairings to break into software and finance without heavy tuition debt.",
    leadMentor: "Siddharth Mohanty",
  },
];

const COUNSELORS: CounselorProfile[] = [
  {
    id: "c1",
    initials: "AR",
    name: "Dr. Anirban Roy",
    title: "Principal Engineering & Tech Mentor",
    domain: "engineering",
    domainLabel: "Engineering & Tech",
    experience: "14+ Yrs Exp",
    sessionsCount: "6,400+ Sessions",
    rating: "4.9",
    languages: ["English", "Hindi", "Bengali"],
    expertise: ["JEE & JoSAA Counselling", "B.Tech CSE ROI"],
    bio: "Specializes in rank-to-branch optimization across premier public and private technical universities.",
    availability: "Available Today",
    accentClass: "from-blue-600 to-indigo-700",
  },
  {
    id: "c2",
    initials: "MI",
    name: "Meenakshi Iyer",
    title: "Lead MBA / PGDM Strategist",
    domain: "management",
    domainLabel: "MBA / PGDM",
    experience: "11+ Yrs Exp",
    sessionsCount: "5,100+ Sessions",
    rating: "4.9",
    languages: ["English", "Hindi", "Tamil"],
    expertise: ["CAT / XAT Shortlisting", "GD-PI Coaching"],
    bio: "Guided 1,800+ admits into XLRI, SIBM, XIMB, and high-placement corporate PGDM programs.",
    availability: "Available Today",
    accentClass: "from-[#E31E2B] to-[#9E111B]",
  },
  {
    id: "c3",
    initials: "NK",
    name: "Dr. Nandini Kulkarni",
    title: "Medical & NEET Counselling Head",
    domain: "medical",
    domainLabel: "Medical & Allied",
    experience: "12+ Yrs Exp",
    sessionsCount: "4,800+ Sessions",
    rating: "5.0",
    languages: ["English", "Hindi", "Marathi"],
    expertise: ["NEET AIQ & State Quota", "Deemed Budget Plan"],
    bio: "Helps NEET aspirants decode cutoffs, bond rules, fee structures, and round-by-round choice locking.",
    availability: "Next Slot: Tomorrow",
    accentClass: "from-emerald-600 to-teal-700",
  },
  {
    id: "c4",
    initials: "RS",
    name: "Adv. Raghavendra Sen",
    title: "Law & Policy Mentor",
    domain: "law",
    domainLabel: "Law & Legal",
    experience: "9+ Yrs Exp",
    sessionsCount: "2,900+ Sessions",
    rating: "4.8",
    languages: ["English", "Hindi", "Odia"],
    expertise: ["CLAT / AILET Strategy", "NLU vs Private Law"],
    bio: "Guides aspiring corporate counsel and litigators on NLU preferences, scholarships, and moot-court campuses.",
    availability: "Available Today",
    accentClass: "from-purple-600 to-violet-700",
  },
  {
    id: "c5",
    initials: "KD",
    name: "Kavita Deshmukh",
    title: "Design, UX & Architecture Advisor",
    domain: "design",
    domainLabel: "Design & Arch",
    experience: "10+ Yrs Exp",
    sessionsCount: "2,350+ Sessions",
    rating: "4.9",
    languages: ["English", "Hindi"],
    expertise: ["UCEED & NID Portfolios", "Product & UX Careers"],
    bio: "Mentors creative applicants on design portfolios, studio tests, and accredited B.Des & B.Arch admissions.",
    availability: "Available Today",
    accentClass: "from-rose-600 to-pink-700",
  },
  {
    id: "c6",
    initials: "SM",
    name: "Siddharth Mohanty",
    title: "High-ROI Campus & Fee Specialist",
    domain: "commerce",
    domainLabel: "Commerce & IT",
    experience: "10+ Yrs Exp",
    sessionsCount: "7,200+ Sessions",
    rating: "4.9",
    languages: ["English", "Hindi", "Odia"],
    expertise: ["OJEE & Direct Merit", "Scholarship Waivers"],
    bio: "Trusted for transparent fee breakdowns, state counselling support, and budget-aligned college shortlists.",
    availability: "Available Today",
    accentClass: "from-slate-700 to-[#15182D]",
  },
];

const SESSION_PILLARS = [
  {
    step: "01",
    title: "Profile & Score Audit",
    desc: "Evaluate 10th/12th marks, entrance score, domicile eligibility, and target budget.",
    icon: <UserCheck className="w-5 h-5" />,
  },
  {
    step: "02",
    title: "Course & Branch Clarity",
    desc: "Compare overlapping paths honestly — B.Tech vs BCA, MBA vs PGDM, CSE vs AI-ML.",
    icon: <Compass className="w-5 h-5" />,
  },
  {
    step: "03",
    title: "Curated 6-College Shortlist",
    desc: "Get 2 Dream, 2 Target, and 2 Safe accredited options with verified fee & median CTC data.",
    icon: <Landmark className="w-5 h-5" />,
  },
  {
    step: "04",
    title: "Application & Seat Plan",
    desc: "Timeline reminders, counselling choice-filling order, and scholarship application help.",
    icon: <CheckCircle2 className="w-5 h-5" />,
  },
];

const STUDENT_STORIES = [
  {
    name: "Rishabh Mishra",
    program: "B.Tech CSE • KIIT University",
    quote:
      "Dr. Roy mapped my JEE and KIITEE options cleanly and helped me apply for a merit tuition waiver on time.",
    tag: "Saved ₹2.4L in Fees",
  },
  {
    name: "Shreya Chatterjee",
    program: "PGDM Finance • SIBM Pune",
    quote:
      "Meenakshi ma'am's GD-PI mock sessions and honest ROI comparison across 5 B-schools made my final call effortless.",
    tag: "Converted Top Choice",
  },
  {
    name: "Aditya Pattnaik",
    program: "MBBS • KIMS Bhubaneswar",
    quote:
      "NEET AIQ vs State round rules are stressful — our mentor guided Round 2 choice locking so we never risked a seat.",
    tag: "Zero Counselling Errors",
  },
];

const MENTOR_FAQS = [
  {
    q: "Is the 1-on-1 Mentor Desk session really free?",
    a: "Yes. Initial profile evaluation, course comparison, college shortlisting, and fee breakdown calls with our verified counselors are 100% free with zero obligation.",
  },
  {
    q: "What if I am confused between two completely different courses?",
    a: "That's exactly what Mentor Desk is built for. Your mentor breaks down syllabus rigor, 5-year salary growth, and budget ROI side by side.",
  },
  {
    q: "Do mentors help with scholarships and fee-waiver schemes?",
    a: "Yes. Every personalized shortlist highlights merit scholarship slabs, state/central fee waivers, and total 4-year net cost.",
  },
  {
    q: "How soon does a counselor connect after booking?",
    a: "During working hours (9:30 AM – 8:00 PM IST), a domain-matched counselor connects within 15–30 minutes via your chosen mode.",
  },
];

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export function MentorDeskClient() {
  // Interactive Hero Quick-Match Form (Frontend-only state)
  const [heroStream, setHeroStream] = useState<Exclude<StreamId, "all">>("engineering");
  const [heroProgram, setHeroProgram] = useState("Computer Science, AI & Machine Learning");
  const [heroName, setHeroName] = useState("");
  const [heroPhone, setHeroPhone] = useState("");
  const [heroEmail, setHeroEmail] = useState("");
  const [heroSubmitted, setHeroSubmitted] = useState(false);

  // Program Catalog Filters
  const [activeStreamTab, setActiveStreamTab] = useState<StreamId>("all");
  const [programQuery, setProgramQuery] = useState("");

  // Counselor Domain Filter
  const [counselorFilter, setCounselorFilter] = useState<StreamId>("all");

  // FAQ Accordion
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // Interactive Stream / Program Guidance Modal
  const [bookingModal, setBookingModal] = useState<BookingModalState>({
    isOpen: false,
    programTitle: "",
    streamLabel: "",
    mentorName: "",
  });
  const [modalStudentName, setModalStudentName] = useState("");
  const [modalStudentPhone, setModalStudentPhone] = useState("");
  const [modalCity, setModalCity] = useState("");
  const [modalSubmitting, setModalSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [modalBooked, setModalBooked] = useState(false);

  const heroProgramsForStream = useMemo(
    () => PROGRAM_CATALOG.filter((p) => p.stream === heroStream),
    [heroStream]
  );

  const handleHeroStreamChange = (newStream: Exclude<StreamId, "all">) => {
    setHeroStream(newStream);
    const firstMatch = PROGRAM_CATALOG.find((p) => p.stream === newStream);
    if (firstMatch) setHeroProgram(firstMatch.title);
    setHeroSubmitted(false);
  };

  const matchedHeroMentor = useMemo(
    () => COUNSELORS.find((c) => c.domain === heroStream) || COUNSELORS[0],
    [heroStream]
  );

  const filteredPrograms = useMemo(() => {
    const q = programQuery.trim().toLowerCase();
    return PROGRAM_CATALOG.filter((item) => {
      const streamMatch = activeStreamTab === "all" || item.stream === activeStreamTab;
      if (!streamMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.streamLabel.toLowerCase().includes(q) ||
        item.specializations.some((s) => s.toLowerCase().includes(q)) ||
        item.exams.some((e) => e.toLowerCase().includes(q))
      );
    });
  }, [activeStreamTab, programQuery]);

  const filteredCounselors = useMemo(() => {
    if (counselorFilter === "all") return COUNSELORS;
    return COUNSELORS.filter((c) => c.domain === counselorFilter);
  }, [counselorFilter]);

  const openBookingModal = (opts: { programTitle?: string; streamLabel?: string; mentorName?: string }) => {
    setBookingModal({
      isOpen: true,
      programTitle: opts.programTitle || "Course & College Shortlisting",
      streamLabel: opts.streamLabel || "All Streams",
      mentorName: opts.mentorName || matchedHeroMentor.name,
    });
    setModalError(null);
    setModalBooked(false);
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroName.trim() || !heroPhone.trim()) return;
    setHeroSubmitted(true);
  };

  const handleModalBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);

    const cleanPhone = modalStudentPhone.replace(/[^\d+]/g, "").trim();
    if (!modalStudentName.trim()) {
      setModalError("Please enter your full name.");
      return;
    }
    if (cleanPhone.length < 10) {
      setModalError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setModalSubmitting(true);
    try {
      const email = `applicant_${cleanPhone.replace(/[^0-9]/g, "")}@aspirantvision.lead`;
      const res = await submitPublicEnquiryAction({
        fullName: modalStudentName.trim(),
        phone: cleanPhone,
        email,
        preferredLocation: modalCity.trim() || "Mentor Desk",
        currentQualification: bookingModal.programTitle,
        enquiryMessage: `[Mentor Desk] Stream: ${bookingModal.streamLabel} | Program: ${bookingModal.programTitle} | Mentor: ${bookingModal.mentorName}${modalCity.trim() ? ` | Info: ${modalCity.trim()}` : ""}`,
        source: "mentor_desk_program_modal",
        landingPage: "/mentor-desk",
        consentStatus: true,
      });

      if (res.success) {
        setModalBooked(true);
      } else {
        setModalError(res.error?.message || "Could not submit your request. Please try again.");
      }
    } catch {
      setModalError("Something went wrong. Please try again.");
    } finally {
      setModalSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F7F8FC] min-h-screen text-[#15182D]">
      {/* ================================================================= */}
      {/* 1. CLEAN, UNCLUTTERED EDITORIAL HERO                              */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden bg-neutral-900 text-white">
        {/* Crisp Natural Campus Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/auth/campus_modern.jpg"
            alt="Premier University Campus Lawn"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT HERO COPY (7 COLS — BREATHABLE & FOCUSED) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Mentor Desk • Free 1-on-1 Advisory</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[50px] font-extrabold text-white leading-[1.12] tracking-tight">
                Personalized Mentorship for{" "}
                <span className="text-[#FF4D58]">Your Career Path.</span>
              </h1>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-lg">
                Connect directly with domain specialists for transparent fee audits, entrance
                strategies, and verified B.Tech, MBA, MBBS &amp; Law shortlists.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#programs"
                  className="tactile-btn-red inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-bold"
                >
                  <span>Explore Program Tracks</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#counselors"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/85 hover:text-white transition-colors"
                >
                  <Users className="w-4 h-4 text-[#FF4D58]" />
                  <span>Meet Our Counselors</span>
                </a>
              </div>
            </div>

            {/* RIGHT MINIMAL QUICK CONNECT CARD (5 COLS — CLEAN WHITE SURFACE) */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 text-[#15182D] shadow-2xl border border-[#E7E9F0] max-w-md lg:ml-auto">
                {!heroSubmitted ? (
                  <form onSubmit={handleHeroSubmit} className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#15182D]">
                          Quick Counselor Match
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Live Now
                      </span>
                    </div>

                    {/* Clean Stream & Program Selectors */}
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#687086] mb-1">
                          Stream
                        </label>
                        <select
                          value={heroStream}
                          onChange={(e) =>
                            handleHeroStreamChange(e.target.value as Exclude<StreamId, "all">)
                          }
                          className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border border-gray-300 bg-[#F8FAFC] text-[#15182D] outline-none focus:border-[#E31E2B] focus:bg-white transition-colors"
                        >
                          {STREAM_TABS.filter((t) => t.id !== "all").map((tab) => (
                            <option key={tab.id} value={tab.id}>
                              {tab.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#687086] mb-1">
                          Course / Program
                        </label>
                        <select
                          value={heroProgram}
                          onChange={(e) => setHeroProgram(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border border-gray-300 bg-[#F8FAFC] text-[#15182D] outline-none focus:border-[#E31E2B] focus:bg-white transition-colors"
                        >
                          {heroProgramsForStream.map((p) => (
                            <option key={p.id} value={p.title}>
                              {p.title}
                            </option>
                          ))}
                          <option value="Undecided — Help Me Compare">
                            Undecided — Help Me Compare
                          </option>
                        </select>
                      </div>
                    </div>

                    {/* Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        value={heroName}
                        onChange={(e) => setHeroName(e.target.value)}
                        placeholder="Full Name *"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-[#F8FAFC] text-[#15182D] placeholder:text-[#687086] outline-none focus:border-[#E31E2B] focus:bg-white font-medium"
                      />
                      <input
                        type="tel"
                        required
                        value={heroPhone}
                        onChange={(e) => setHeroPhone(e.target.value)}
                        placeholder="Mobile Number *"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-[#F8FAFC] text-[#15182D] placeholder:text-[#687086] outline-none focus:border-[#E31E2B] focus:bg-white font-medium"
                      />
                    </div>

                    {/* Email */}
                    <input
                      type="email"
                      value={heroEmail}
                      onChange={(e) => setHeroEmail(e.target.value)}
                      placeholder="Email Address (Optional)"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-[#F8FAFC] text-[#15182D] placeholder:text-[#687086] outline-none focus:border-[#E31E2B] focus:bg-white font-medium"
                    />

                    <button
                      type="submit"
                      className="tactile-btn-red w-full py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Book Free 1-on-1 Call</span>
                    </button>
                  </form>
                ) : (
                  <div className="py-3 space-y-4 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        Frontend Preview Confirmed
                      </span>
                      <h3 className="text-lg font-extrabold text-[#15182D] mt-2">
                        Request Logged, {heroName}!
                      </h3>
                    </div>
                    <div className="text-left bg-[#F7F8FC] rounded-xl border border-[#E7E9F0] p-3.5 space-y-1.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-[#687086]">Program:</span>
                        <span className="font-bold text-[#15182D] text-right">{heroProgram}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#687086]">Mentor:</span>
                        <span className="font-bold text-[#E31E2B]">{matchedHeroMentor.name}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#687086]">Phone:</span>
                        <span className="font-bold text-[#15182D]">{heroPhone}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHeroSubmitted(false)}
                      className="tactile-btn-white w-full py-2.5 rounded-xl text-xs font-bold text-[#15182D] cursor-pointer"
                    >
                      Check Another Program
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. CLEAN CREDIBILITY METRICS BAR                                  */}
      {/* ================================================================= */}
      <section className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 -mt-7">
        <div className="bg-white rounded-2xl border border-[#E7E9F0] shadow-md px-5 py-4 sm:px-8 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { icon: <Users className="w-5 h-5 text-[#E31E2B]" />, val: "125+", sub: "Verified Mentors" },
            { icon: <GraduationCap className="w-5 h-5 text-[#E31E2B]" />, val: "50,000+", sub: "Students Guided" },
            { icon: <Clock className="w-5 h-5 text-[#E31E2B]" />, val: "15 Mins", sub: "Avg Connect Time" },
            { icon: <ShieldCheck className="w-5 h-5 text-[#E31E2B]" />, val: "100% Free", sub: "Zero Advisory Fee" },
          ].map((stat) => (
            <div key={stat.sub} className="flex items-center gap-3">
              <div className="tactile-icon-box w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                {stat.icon}
              </div>
              <div>
                <div className="font-display text-lg font-extrabold text-[#15182D] leading-none">
                  {stat.val}
                </div>
                <div className="text-xs font-medium text-[#687086] mt-0.5">{stat.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. CLEAN COURSE & PROGRAM MENTORSHIP EXPLORER                     */}
      {/* ================================================================= */}
      <section id="programs" className="scroll-mt-24 py-14 sm:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
              Course-Wise Mentorship
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D] tracking-tight">
              Choose Your <span className="text-[#E31E2B]">Program Track</span>
            </h2>
            <p className="text-sm text-[#687086] max-w-xl">
              Compare typical tuition brackets, career outcomes, and entrance exams with dedicated domain guidance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <select
              value={activeStreamTab}
              onChange={(e) => setActiveStreamTab(e.target.value as (typeof STREAM_TABS)[number]["id"])}
              aria-label="Filter by stream"
              className="w-full sm:w-52 px-3 py-2.5 text-xs sm:text-sm font-bold rounded-xl border border-[#E7E9F0] bg-white text-[#15182D] outline-none focus:border-[#E31E2B] cursor-pointer"
            >
              {STREAM_TABS.map((tab) => (
                <option key={tab.id} value={tab.id}>
                  {tab.label}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64 lg:w-72">
              <Search className="w-4 h-4 text-[#687086] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={programQuery}
                onChange={(e) => setProgramQuery(e.target.value)}
                placeholder="Filter course or exam..."
                className="w-full pl-10 pr-8 py-2.5 text-xs sm:text-sm rounded-xl border border-[#E7E9F0] bg-white text-[#15182D] placeholder:text-[#687086] outline-none focus:border-[#E31E2B]"
              />
              {programQuery && (
                <button
                  type="button"
                  onClick={() => setProgramQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700"
                  aria-label="Clear filter"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Minimalist Program Grid */}
        {filteredPrograms.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center space-y-3">
            <SlidersHorizontal className="w-7 h-7 text-gray-300 mx-auto" />
            <h3 className="text-base font-bold text-[#15182D]">No matching programs found</h3>
            <p className="text-xs text-[#687086]">
              Reset filters or ask our counselors about custom UG/PG specializations.
            </p>
            <div className="flex justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setActiveStreamTab("all");
                  setProgramQuery("");
                }}
                className="tactile-btn-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    programTitle: programQuery || "Custom Course Inquiry",
                    streamLabel: "Custom Advisory",
                  })
                }
                className="tactile-btn-red px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
              >
                Ask a Mentor
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredPrograms.map((prog) => {
              const StreamIcon =
                prog.stream === "engineering"
                  ? Code2
                  : prog.stream === "management"
                  ? Briefcase
                  : prog.stream === "medical"
                  ? Stethoscope
                  : prog.stream === "law"
                  ? Scale
                  : prog.stream === "design"
                  ? Palette
                  : BookOpen;

              return (
                <div
                  key={prog.id}
                  className="bg-white rounded-3xl border border-[#E7E9F0] hover:border-[#E31E2B]/40 overflow-hidden transition-all hover:shadow-xl flex flex-col justify-between group"
                >
                  {/* Top Visual Header */}
                  <div className="bg-gradient-to-br from-[#F7F8FC] via-white to-red-50/40 px-6 pt-5 pb-4 border-b border-[#E7E9F0]/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-[#15182D] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#E31E2B] transition-colors">
                        <StreamIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E31E2B] block truncate">
                          {prog.streamLabel}
                        </span>
                        <span className="text-[11px] font-semibold text-[#687086]">
                          {prog.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3.5">
                      <div>
                        <h3 className="font-display text-lg font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-snug">
                          {prog.title}
                        </h3>
                        <p className="text-xs text-[#687086] leading-relaxed mt-1.5">
                          {prog.mentorshipFocus}
                        </p>
                      </div>

                      {/* Clean Hairline Metrics */}
                      <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-[#F7F8FC] border border-[#E7E9F0]/80">
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#687086]">
                            Fee Bracket
                          </div>
                          <div className="text-sm font-extrabold text-[#15182D] mt-0.5">
                            {prog.feeRange}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#687086]">
                            Avg Outcome
                          </div>
                          <div className="text-sm font-extrabold text-emerald-700 mt-0.5">
                            {prog.avgOutcome}
                          </div>
                        </div>
                      </div>

                      {/* Specializations + Exams */}
                      <div className="flex flex-wrap gap-1.5">
                        {prog.specializations.map((spec) => (
                          <span
                            key={spec}
                            className="px-2.5 py-1 rounded-lg bg-[#F7F8FC] border border-[#E7E9F0] text-[11px] font-semibold text-[#15182D]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>

                      <div className="text-[11px] text-[#687086]">
                        <span className="font-semibold text-[#15182D]">Exams:</span>{" "}
                        {prog.exams.join(" • ")}
                      </div>
                    </div>

                    {/* Clean Footer */}
                    <div className="pt-3.5 border-t border-gray-100 flex items-center justify-between gap-3">
                      <div className="text-xs">
                        <span className="text-[#687086] block text-[10px]">Mentor</span>
                        <span className="font-bold text-[#15182D]">{prog.leadMentor}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openBookingModal({
                            programTitle: prog.title,
                            streamLabel: prog.streamLabel,
                            mentorName: prog.leadMentor,
                          })
                        }
                        className="tactile-btn-red px-4 py-2 rounded-xl text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        <span>Get Guidance</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ================================================================= */}
      {/* 4. DUAL-PANEL ADVISORY SHOWCASE (IMAGE + CONTENT)                 */}
      {/* ================================================================= */}
      <section
        id="counselors"
        className="scroll-mt-24 py-12 sm:py-16 lg:py-20 bg-white border-y border-[#E7E9F0]"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Panel: Visual Image aligned to panel height */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-full rounded-3xl overflow-hidden border border-[#E7E9F0] shadow-lg bg-slate-900">
                <Image
                  src="/images/why_Aspirantvision.webp"
                  alt="Senior Academic Advisory Panel"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 border border-white shadow-md">
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#E31E2B]">
                      Verified Advisory Panel
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#15182D]">
                      1-on-1 Guidance Across All Major Streams
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold shrink-0">
                    100% Free
                  </span>
                </div>
              </div>
            </div>

            {/* Right Panel: Clean Content + Inline Form */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-[#F7F8FC] rounded-3xl border border-[#E7E9F0] p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#E31E2B] text-xs font-bold uppercase tracking-wider">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  <span>Verified Advisory Panel</span>
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight leading-tight">
                  Honest Guidance From{" "}
                  <span className="text-[#E31E2B]">Senior Academic Advisors</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#687086] leading-relaxed">
                  Speak directly with experienced domain advisors to compare cutoffs, verify fees, and shortlist colleges that fit your goals.
                </p>
              </div>

              {!heroSubmitted ? (
                <form onSubmit={handleHeroSubmit} className="bg-white rounded-2xl border border-[#E7E9F0] p-4 sm:p-5 space-y-3 shadow-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={heroName}
                      onChange={(e) => setHeroName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={heroPhone}
                      onChange={(e) => setHeroPhone(e.target.value)}
                      placeholder="Mobile / WhatsApp *"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={heroStream}
                      onChange={(e) =>
                        handleHeroStreamChange(e.target.value as Exclude<StreamId, "all">)
                      }
                      aria-label="Select stream"
                      className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none cursor-pointer"
                    >
                      {STREAM_TABS.filter((t) => t.id !== "all").map((tab) => (
                        <option key={tab.id} value={tab.id}>
                          {tab.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="tactile-btn-red w-full py-2.5 px-4 rounded-xl text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Request Free Callback</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="bg-white rounded-2xl border border-emerald-200 p-5 text-center space-y-2">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 mx-auto" />
                  <div className="text-sm font-extrabold text-[#15182D]">
                    Request Received, {heroName}!
                  </div>
                  <p className="text-xs text-[#687086]">
                    Our advisor will connect with you shortly regarding {heroProgram}.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. 4-STEP MENTORSHIP SESSION BLUEPRINT                            */}
      {/* ================================================================= */}
      <section className="py-14 sm:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-1.5 mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
            How It Works
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D]">
            Inside Your Free <span className="text-[#E31E2B]">Strategy Session</span>
          </h2>
          <p className="text-sm text-[#687086]">
            Four structured milestones covered in every 20-minute 1-on-1 call.
          </p>
        </div>

        <div className="relative">
          {/* Subtle Desktop Connector Line */}
          <div className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#E31E2B]/20 via-[#E31E2B]/50 to-[#E31E2B]/20 pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {SESSION_PILLARS.map((pillar) => (
              <div
                key={pillar.step}
                className="group bg-white rounded-3xl border border-[#E7E9F0] p-6 space-y-3.5 hover:-translate-y-1.5 hover:shadow-xl hover:border-[#E31E2B]/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#E31E2B] border border-red-100 flex items-center justify-center group-hover:bg-[#E31E2B] group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-xs">
                    {pillar.icon}
                  </div>
                  <span className="font-display text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F7F8FC] text-[#E31E2B] border border-[#E7E9F0] group-hover:bg-[#15182D] group-hover:text-white transition-colors duration-300">
                    Step {pillar.step}
                  </span>
                </div>
                <h3 className="font-display text-base font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#687086] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. OUTCOMES & FAQ                                                 */}
      {/* ================================================================= */}
      <section className="py-14 sm:py-16 bg-white border-t border-[#E7E9F0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
              Student Outcomes
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D]">
              Guided Through Mentor Desk
            </h2>

            <div className="space-y-3.5 pt-1">
              {STUDENT_STORIES.map((story) => (
                <div
                  key={story.name}
                  className="bg-[#FAFBFD] hover:bg-white rounded-2xl border border-[#E7E9F0] hover:border-[#E31E2B]/30 p-5 space-y-3 transition-all hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-red-50 border border-red-100 text-[#E31E2B] flex items-center justify-center shrink-0">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-[#15182D]">{story.name}</div>
                        <div className="text-xs text-[#687086] font-medium">{story.program}</div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold">
                      {story.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#15182D]/85 leading-relaxed italic bg-white rounded-xl p-3 border border-[#E7E9F0]/70">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
              Quick Answers
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D]">
              Mentor Desk FAQs
            </h2>

            <div className="space-y-2.5 pt-1">
              {MENTOR_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-[#E7E9F0] bg-[#FAFBFD] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 p-4 text-left cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#15182D]">
                        {faq.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#E31E2B] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#687086] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-xs text-[#687086] leading-relaxed border-t border-gray-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. CLEAN BOTTOM CTA                                               */}
      {/* ================================================================= */}
      <section className="py-12 sm:py-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#15182D] p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF4D58]">
              2026–27 Admissions Open
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Need Help Finalizing Your Course or College?
            </h2>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              Reserve a free 1-on-1 mentor call and get a personalized program roadmap with verified fee comparisons.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                openBookingModal({
                  programTitle: "Complete Course & Admission Roadmap",
                  streamLabel: "1-on-1 Advisory",
                })
              }
              className="tactile-btn-red px-6 py-3.5 rounded-xl text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Book Free Call</span>
            </button>
            <Link
              href="/colleges"
              className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Explore Colleges</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. SIMPLE DEDICATED STREAM / PROGRAM GUIDANCE MODAL               */}
      {/* ================================================================= */}
      {bookingModal.isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setBookingModal((prev) => ({ ...prev, isOpen: false }))}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-[#E7E9F0] relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dedicated Program / Stream Header */}
            <div className="relative bg-gradient-to-br from-[#15182D] via-[#1C2140] to-[#3B0F1A] px-6 py-5 text-white">
              <button
                type="button"
                onClick={() => setBookingModal((prev) => ({ ...prev, isOpen: false }))}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-8 space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E31E2B] text-white text-[10px] font-extrabold uppercase tracking-wider">
                  <GraduationCap className="w-3 h-3" />
                  <span>{bookingModal.streamLabel}</span>
                </span>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-white leading-snug">
                  {bookingModal.programTitle}
                </h3>
                <p className="text-xs text-slate-300">
                  Dedicated guidance with{" "}
                  <strong className="text-white">{bookingModal.mentorName}</strong>
                </p>
              </div>
            </div>

            <div className="p-6">
              {!modalBooked ? (
                <form onSubmit={handleModalBookSubmit} className="space-y-4">
                  {modalError && (
                    <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-[#E31E2B] text-xs font-semibold">
                      {modalError}
                    </div>
                  )}

                  {/* Selected Stream / Program Confirmation Chip */}
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F7F8FC] border border-[#E7E9F0] text-xs">
                    <span className="text-[#687086] font-semibold shrink-0">Selected Track:</span>
                    <span className="font-bold text-[#15182D] truncate">
                      {bookingModal.programTitle}
                    </span>
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#15182D] uppercase tracking-wider mb-1.5">
                      Full Name <span className="text-[#E31E2B]">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={modalStudentName}
                        onChange={(e) => setModalStudentName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm font-medium rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] focus:ring-2 focus:ring-[#E31E2B]/15 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Mobile / WhatsApp Number */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#15182D] uppercase tracking-wider mb-1.5">
                      Mobile / WhatsApp Number <span className="text-[#E31E2B]">*</span>
                    </label>
                    <div className="relative">
                      <span className="text-xs font-bold text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 select-none">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        value={modalStudentPhone}
                        onChange={(e) => setModalStudentPhone(e.target.value)}
                        placeholder="98765 43210"
                        className="w-full pl-11 pr-3.5 py-2.5 text-sm font-medium rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] focus:ring-2 focus:ring-[#E31E2B]/15 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* City & Exam / Qualification (Optional) */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#15182D] uppercase tracking-wider mb-1.5">
                      City &amp; Entrance Exam / Score (Optional)
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={modalCity}
                        onChange={(e) => setModalCity(e.target.value)}
                        placeholder="e.g. Bhubaneswar • JEE / CAT / 12th Marks"
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm font-medium rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] focus:ring-2 focus:ring-[#E31E2B]/15 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={modalSubmitting}
                    className="tactile-btn-red w-full py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 shadow-md"
                  >
                    {modalSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Get Free Guidance</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-[#687086] text-center font-medium">
                    No obligation to apply • Personalised college guidance
                  </p>
                </form>
              ) : (
                <div className="py-3 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#15182D]">
                      Request Received!
                    </h3>
                    <p className="text-xs text-[#687086] mt-1">
                      Thank you, <strong>{modalStudentName}</strong>. Our advisor will reach out regarding:
                    </p>
                  </div>

                  <div className="text-left bg-[#F7F8FC] rounded-2xl border border-[#E7E9F0] p-4 space-y-2 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#687086]">Program:</span>
                      <span className="font-bold text-[#15182D] text-right">
                        {bookingModal.programTitle}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#687086]">Stream:</span>
                      <span className="font-bold text-[#E31E2B]">{bookingModal.streamLabel}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#687086]">Advisor:</span>
                      <span className="font-bold text-[#15182D]">{bookingModal.mentorName}</span>
                    </div>
                    {modalCity && (
                      <div className="flex justify-between gap-2">
                        <span className="text-[#687086]">Location / Exam:</span>
                        <span className="font-bold text-[#15182D]">{modalCity}</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setBookingModal((prev) => ({ ...prev, isOpen: false }))}
                    className="tactile-btn-red w-full py-3 rounded-xl text-white text-sm font-bold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
