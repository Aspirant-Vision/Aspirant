"use client";

import React, { useMemo, useState } from "react";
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
  Users,
  ShieldCheck,
  Phone,
  Sparkles,
  Target,
  Search,
  Calendar,
  Video,
  Award,
  IndianRupee,
  Landmark,
  ChevronDown,
  ChevronUp,
  X,
  Check,
  Compass,
  SlidersHorizontal,
  UserCheck,
  Layers,
  BadgeCheck,
} from "lucide-react";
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
  degreeBadge: string;
  title: string;
  duration: string;
  feeRange: string;
  avgOutcome: string;
  exams: string[];
  specializations: string[];
  mentorshipFocus: string;
  leadMentor: string;
  topCampuses: string[];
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
  { id: "management", label: "MBA / PGDM & BBA", shortLabel: "MBA & Mgmt", icon: <Briefcase className="w-4 h-4" /> },
  { id: "medical", label: "Medical & Allied", shortLabel: "Medical", icon: <Stethoscope className="w-4 h-4" /> },
  { id: "law", label: "Law & Legal", shortLabel: "Law", icon: <Scale className="w-4 h-4" /> },
  { id: "design", label: "Design & Architecture", shortLabel: "Design", icon: <Palette className="w-4 h-4" /> },
  { id: "commerce", label: "Commerce, IT & Science", shortLabel: "Commerce & IT", icon: <TrendingUp className="w-4 h-4" /> },
];

const PROGRAM_CATALOG: ProgramMentorship[] = [
  {
    id: "btech-cse",
    stream: "engineering",
    streamLabel: "Engineering & Tech",
    degreeBadge: "UG • 4 Years",
    title: "B.Tech in Computer Science & AI / ML",
    duration: "4 Years (8 Semesters)",
    feeRange: "₹6L – ₹18L Total",
    avgOutcome: "₹7.5 – ₹24 LPA",
    exams: ["JEE Main", "JEE Adv", "KIITEE", "BITSAT", "VITEEE"],
    specializations: ["Artificial Intelligence", "Data Science", "Cloud & DevOps", "Cyber Security"],
    mentorshipFocus: "Rank-to-branch mapping, JoSAA/state counselling strategy & ROI comparison across IITs, NITs and top private campuses.",
    leadMentor: "Dr. Anirban Roy",
    topCampuses: ["IIT Delhi", "NIT Rourkela", "KIIT University", "RVCE Bengaluru"],
    popular: true,
  },
  {
    id: "btech-core",
    stream: "engineering",
    streamLabel: "Engineering & Tech",
    degreeBadge: "UG • 4 Years",
    title: "B.Tech in ECE, Mechanical & Robotics",
    duration: "4 Years (8 Semesters)",
    feeRange: "₹4.5L – ₹15L Total",
    avgOutcome: "₹5.5 – ₹16 LPA",
    exams: ["JEE Main", "OJEE", "WBJEE", "COMEDK"],
    specializations: ["VLSI & Embedded", "Mechatronics", "EV Systems", "Industrial Automation"],
    mentorshipFocus: "Selecting core branches with strong PSU/semiconductor & hardware hiring tracks and dual-minor IT flexibility.",
    leadMentor: "Siddharth Mohanty",
    topCampuses: ["NIT Trichy", "COEP Pune", "SOA University", "CV Raman Global"],
  },
  {
    id: "mba-pgdm",
    stream: "management",
    streamLabel: "MBA / PGDM & BBA",
    degreeBadge: "PG • 2 Years",
    title: "MBA / PGDM (Finance, Marketing, Analytics)",
    duration: "2 Years Full-Time",
    feeRange: "₹8L – ₹25L Total",
    avgOutcome: "₹10 – ₹34 LPA",
    exams: ["CAT", "XAT", "SNAP", "NMAT", "CMAT"],
    specializations: ["Investment Banking", "Product Management", "Business Analytics", "Consulting"],
    mentorshipFocus: "Percentile shortlisting, GD-PI & WAT mock mentoring, ROI analysis between IIMs, XLRI, SIBM & AICTE PGDM schools.",
    leadMentor: "Meenakshi Iyer",
    topCampuses: ["IIM Ahmedabad", "XLRI", "SIBM Pune", "XIM Bhubaneswar"],
    popular: true,
  },
  {
    id: "bba-ipm",
    stream: "management",
    streamLabel: "MBA / PGDM & BBA",
    degreeBadge: "UG / Dual • 3–5 Years",
    title: "BBA & 5-Year Integrated MBA (IPM)",
    duration: "3 Years / 5 Years",
    feeRange: "₹3.5L – ₹18L Total",
    avgOutcome: "₹6 – ₹18 LPA",
    exams: ["IPMAT", "CUET", "NPAT", "SET"],
    specializations: ["Financial Markets", "Digital Business", "Entrepreneurship", "International Trade"],
    mentorshipFocus: "Guidance for direct-after-12th management tracks, IIM IPM interview prep and top metro BBA admissions.",
    leadMentor: "Meenakshi Iyer",
    topCampuses: ["IIM Indore", "NMIMS Mumbai", "Christ University", "Symbiosis Pune"],
  },
  {
    id: "mbbs",
    stream: "medical",
    streamLabel: "Medical & Allied",
    degreeBadge: "UG • 5.5 Years",
    title: "MBBS (All-India & State Quota Counselling)",
    duration: "4.5 Yrs + 1 Yr Internship",
    feeRange: "₹1L – ₹95L Total",
    avgOutcome: "₹9 – ₹28 LPA+",
    exams: ["NEET UG", "MCC AIQ", "State DME"],
    specializations: ["Clinical Medicine", "Surgical Pathways", "USMLE / NEXT Readiness"],
    mentorshipFocus: "Round-by-round MCC AIQ, deemed university & state domicile quota choice filling to prevent seat forfeiture.",
    leadMentor: "Dr. Nandini Kulkarni",
    topCampuses: ["AIIMS", "KIMS Bhubaneswar", "IMS & SUM", "KMC Manipal"],
    popular: true,
  },
  {
    id: "bpharm-allied",
    stream: "medical",
    streamLabel: "Medical & Allied",
    degreeBadge: "UG • 4 Years",
    title: "B.Pharm, Pharm.D & B.Sc Nursing",
    duration: "4 – 6 Years",
    feeRange: "₹2.8L – ₹9L Total",
    avgOutcome: "₹4 – ₹12 LPA",
    exams: ["OJEE", "NEET", "GPAT (PG)", "CUET"],
    specializations: ["Clinical Pharmacy", "Pharmacovigilance", "Critical Care Nursing", "Biotech"],
    mentorshipFocus: "High-demand healthcare alternatives with clear licensing, hospital tie-ups & international migration scopes.",
    leadMentor: "Dr. Nandini Kulkarni",
    topCampuses: ["ICT Mumbai", "Manipal COP", "SOA SPS", "Jamia Hamdard"],
  },
  {
    id: "ba-llb",
    stream: "law",
    streamLabel: "Law & Legal",
    degreeBadge: "Integrated • 5 Years",
    title: "BA LL.B / BBA LL.B (Hons.)",
    duration: "5 Years Integrated",
    feeRange: "₹5L – ₹18L Total",
    avgOutcome: "₹7 – ₹22 LPA",
    exams: ["CLAT", "AILET", "SLAT", "MH CET Law"],
    specializations: ["Corporate & M&A Law", "IP & Tech Law", "Constitutional Litigation", "Arbitration"],
    mentorshipFocus: "NLU preference order mapping, private law school scholarship tracks & Tier-1 law firm internship roadmaps.",
    leadMentor: "Adv. Raghavendra Sen",
    topCampuses: ["NLSIU Bengaluru", "NLU Delhi", "Symbiosis Law", "KIIT School of Law"],
  },
  {
    id: "bdes-barch",
    stream: "design",
    streamLabel: "Design & Architecture",
    degreeBadge: "UG • 4–5 Years",
    title: "B.Des (UI/UX, Product) & B.Arch",
    duration: "4 Yrs (B.Des) / 5 Yrs (B.Arch)",
    feeRange: "₹5L – ₹19L Total",
    avgOutcome: "₹6 – ₹20 LPA",
    exams: ["UCEED", "NID DAT", "NIFT", "NATA"],
    specializations: ["Product & UX Design", "Communication Design", "Fashion Tech", "Sustainable Architecture"],
    mentorshipFocus: "Portfolio critique, studio test preparation & choosing studio-first campuses with strong product design placements.",
    leadMentor: "Kavita Deshmukh",
    topCampuses: ["IIT Bombay IDC", "NID Ahmedabad", "NIFT Delhi", "MIT ID Pune"],
  },
  {
    id: "bca-mca-bcom",
    stream: "commerce",
    streamLabel: "Commerce, IT & Science",
    degreeBadge: "UG / PG • 3 Years",
    title: "BCA / MCA & B.Com (Hons.) with FinTech",
    duration: "3 Years (UG) / 2 Years (MCA)",
    feeRange: "₹2L – ₹7.5L Total",
    avgOutcome: "₹4.5 – ₹14 LPA",
    exams: ["CUET", "NIMCET", "OJEE MCA", "IPU CET"],
    specializations: ["Full-Stack Cloud", "FinTech & Accounting", "ACCA / CFA Integrated", "Data Analytics"],
    mentorshipFocus: "Smart high-ROI degree + certification pairings so graduates enter tech and finance roles without heavy debt.",
    leadMentor: "Siddharth Mohanty",
    topCampuses: ["NIT Warangal (MCA)", "Christ University", "SRCC / DU", "Loyola College"],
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
    experience: "14+ Years Exp.",
    sessionsCount: "6,400+ Sessions",
    rating: "4.9",
    languages: ["English", "Hindi", "Bengali"],
    expertise: ["JEE / JoSAA Counselling", "B.Tech CSE & AI ROI", "Private Univ. Merit"],
    bio: "Ex-admission panel advisor specializing in rank-to-branch optimization across IITs, NITs, IIITs, and top private technical universities.",
    availability: "Available Today • 3 Slots",
    accentClass: "from-blue-600 to-indigo-700",
  },
  {
    id: "c2",
    initials: "MI",
    name: "Meenakshi Iyer",
    title: "Lead MBA / PGDM & Career Strategist",
    domain: "management",
    domainLabel: "MBA / PGDM & BBA",
    experience: "11+ Years Exp.",
    sessionsCount: "5,100+ Sessions",
    rating: "4.9",
    languages: ["English", "Hindi", "Tamil"],
    expertise: ["CAT / XAT Shortlisting", "GD-PI-WAT Coaching", "MBA vs PGDM ROI"],
    bio: "Guided 1,800+ B-School admits into IIMs, XLRI, SIBM, XIMB, and high-placement corporate PGDM institutions across India.",
    availability: "Available Today • 2 Slots",
    accentClass: "from-[#E31E2B] to-[#9E111B]",
  },
  {
    id: "c3",
    initials: "NK",
    name: "Dr. Nandini Kulkarni",
    title: "Senior Medical & NEET Counselling Head",
    domain: "medical",
    domainLabel: "Medical & Allied",
    experience: "12+ Years Exp.",
    sessionsCount: "4,800+ Sessions",
    rating: "5.0",
    languages: ["English", "Hindi", "Marathi"],
    expertise: ["NEET AIQ & State Quota", "Deemed MBBS Budget Plan", "Allied Health Pathways"],
    bio: "Helps NEET aspirants decode cutoffs, bond rules, fee structures, and round-by-round choice locking without risking seat loss.",
    availability: "Next Slot • Tomorrow 11 AM",
    accentClass: "from-emerald-600 to-teal-700",
  },
  {
    id: "c4",
    initials: "RS",
    name: "Adv. Raghavendra Sen",
    title: "Law, Policy & Integrated Humanities Mentor",
    domain: "law",
    domainLabel: "Law & Legal",
    experience: "9+ Years Exp.",
    sessionsCount: "2,900+ Sessions",
    rating: "4.8",
    languages: ["English", "Hindi", "Odia"],
    expertise: ["CLAT / AILET Strategy", "5-Yr Integrated LL.B", "NLU vs Private Law"],
    bio: "Guides aspiring advocates and corporate counsel candidates on NLU preferences, scholarships, and moot-court rich campuses.",
    availability: "Available Today • 4 Slots",
    accentClass: "from-purple-600 to-violet-700",
  },
  {
    id: "c5",
    initials: "KD",
    name: "Kavita Deshmukh",
    title: "Design, UX & Architecture Advisor",
    domain: "design",
    domainLabel: "Design & Architecture",
    experience: "10+ Years Exp.",
    sessionsCount: "2,350+ Sessions",
    rating: "4.9",
    languages: ["English", "Hindi"],
    expertise: ["UCEED & NID Portfolios", "NATA / B.Arch", "Product & UI/UX Careers"],
    bio: "Mentors creative students on design portfolios, studio tests, and selecting accredited B.Des & B.Arch programs with strong studio placements.",
    availability: "Available Today • 2 Slots",
    accentClass: "from-rose-600 to-pink-700",
  },
  {
    id: "c6",
    initials: "SM",
    name: "Siddharth Mohanty",
    title: "Regional & High-ROI Campus Specialist",
    domain: "commerce",
    domainLabel: "Commerce, IT & Core",
    experience: "10+ Years Exp.",
    sessionsCount: "7,200+ Sessions",
    rating: "4.9",
    languages: ["English", "Hindi", "Odia"],
    expertise: ["OJEE / Direct Merit", "BCA, MCA & FinTech", "Scholarship & Fee Waivers"],
    bio: "Known for transparent fee negotiations, state counselling mastery in Odisha/East India, and matching budget-conscious families to accredited colleges.",
    availability: "Available Today • 5 Slots",
    accentClass: "from-slate-700 to-[#15182D]",
  },
];

const SESSION_PILLARS = [
  {
    step: "01",
    title: "Profile & Score Audit",
    desc: "We analyze your 10th/12th marks, entrance score or expected percentile, domicile eligibility, and target budget.",
    icon: <UserCheck className="w-5 h-5" />,
  },
  {
    step: "02",
    title: "Course & Branch Clarity",
    desc: "Compare overlapping programs honestly — B.Tech vs BCA, MBA vs PGDM, CSE vs AI-ML — before committing years and fees.",
    icon: <Compass className="w-5 h-5" />,
  },
  {
    step: "03",
    title: "Curated 6-College Shortlist",
    desc: "Receive 2 Dream, 2 Target, and 2 Safe accredited institutions with real placement medians, hostel costs, and scholarship odds.",
    icon: <Landmark className="w-5 h-5" />,
  },
  {
    step: "04",
    title: "Application & Seat Execution",
    desc: "Step-by-step support for forms, counselling choice-filling order, document checklists, and confirmed allotment.",
    icon: <CheckCircle2 className="w-5 h-5" />,
  },
];

const STUDENT_STORIES = [
  {
    name: "Rishabh Mishra",
    program: "B.Tech CSE • KIIT University",
    quote: "I was torn between a tier-3 local college and waiting for state counselling. Dr. Roy mapped my JEE + KIITEE options cleanly and helped me secure a tuition waiver.",
    tag: "Saved ₹2.4L in Fees",
  },
  {
    name: "Shreya Chatterjee",
    program: "PGDM Finance • SIBM Pune",
    quote: "Meenakshi ma'am's GD-PI mock sessions and honest ROI comparison between 5 B-schools gave me total clarity. Got converted in my top preference!",
    tag: "Converted Top Choice",
  },
  {
    name: "Aditya Pattnaik",
    program: "MBBS • KIMS Bhubaneswar",
    quote: "NEET counselling rules are super confusing with AIQ vs State rounds. Our mentor stayed on call through Round 2 choice locking so we didn't lose our seat.",
    tag: "Zero Counselling Errors",
  },
];

const MENTOR_FAQS = [
  {
    q: "Is the 1-on-1 Mentor Desk session really free?",
    a: "Yes. Initial profile evaluation, course selection guidance, college shortlisting, and fee comparison calls with our verified counselors are 100% free with zero hidden charges or obligation.",
  },
  {
    q: "What if I am confused between two completely different courses?",
    a: "That's exactly what Mentor Desk is built for! You can discuss B.Tech vs BCA, MBA vs PGDM, or Medical vs Allied Health careers. Your mentor breaks down syllabus difficulty, 5-year salary growth, and budget ROI side by side.",
  },
  {
    q: "Do mentors help with scholarships and education loans?",
    a: "Yes. Every shortlist includes merit scholarship thresholds, state/central fee-waiver schemes, and verified tuition breakdowns so families know the net cost before applying.",
  },
  {
    q: "How quickly will a counselor connect after I submit my preference?",
    a: "During working hours (9:30 AM – 8:00 PM IST), a domain-matched counselor connects within 15–30 minutes via your chosen mode (Phone, Video, or WhatsApp).",
  },
];

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export function MentorDeskClient() {
  // Interactive Hero Quick-Match Form (Frontend-only state)
  const [heroStream, setHeroStream] = useState<Exclude<StreamId, "all">>("engineering");
  const [heroProgram, setHeroProgram] = useState("B.Tech in Computer Science & AI / ML");
  const [heroMode, setHeroMode] = useState<"Phone Call" | "Video Session" | "WhatsApp Chat">("Phone Call");
  const [heroName, setHeroName] = useState("");
  const [heroPhone, setHeroPhone] = useState("");
  const [heroBudget, setHeroBudget] = useState("₹5L – ₹12L Total");
  const [heroSubmitted, setHeroSubmitted] = useState(false);

  // Program Catalog Filters
  const [activeStreamTab, setActiveStreamTab] = useState<StreamId>("all");
  const [programQuery, setProgramQuery] = useState("");

  // Counselor Domain Filter
  const [counselorFilter, setCounselorFilter] = useState<StreamId>("all");

  // FAQ Accordion
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Interactive Frontend-Only Booking Drawer / Modal
  const [bookingModal, setBookingModal] = useState<BookingModalState>({
    isOpen: false,
    programTitle: "",
    streamLabel: "",
    mentorName: "",
  });
  const [modalStudentName, setModalStudentName] = useState("");
  const [modalStudentPhone, setModalStudentPhone] = useState("");
  const [modalCity, setModalCity] = useState("");
  const [modalSlot, setModalSlot] = useState("Today • 5:00 PM");
  const [modalMode, setModalMode] = useState<"Video Call" | "Phone Call" | "WhatsApp">("Video Call");
  const [modalNotes, setModalNotes] = useState("");
  const [modalBooked, setModalBooked] = useState(false);

  // Filter programs for hero selector
  const heroProgramsForStream = useMemo(
    () => PROGRAM_CATALOG.filter((p) => p.stream === heroStream),
    [heroStream]
  );

  // Sync default program when stream changes in Hero Quick-Match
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

  // Filter catalog programs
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
        item.exams.some((e) => e.toLowerCase().includes(q)) ||
        item.topCampuses.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [activeStreamTab, programQuery]);

  // Filter counselors
  const filteredCounselors = useMemo(() => {
    if (counselorFilter === "all") return COUNSELORS;
    return COUNSELORS.filter((c) => c.domain === counselorFilter);
  }, [counselorFilter]);

  const openBookingModal = (opts: { programTitle?: string; streamLabel?: string; mentorName?: string }) => {
    setBookingModal({
      isOpen: true,
      programTitle: opts.programTitle || "General Course & College Shortlisting",
      streamLabel: opts.streamLabel || "All Streams",
      mentorName: opts.mentorName || matchedHeroMentor.name,
    });
    setModalBooked(false);
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroName.trim() || !heroPhone.trim()) return;
    setHeroSubmitted(true);
  };

  const handleModalBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalStudentName.trim() || !modalStudentPhone.trim()) return;
    setModalBooked(true);
  };

  return (
    <div className="bg-[#F7F8FC] min-h-screen text-[#15182D]">
      {/* ================================================================= */}
      {/* 1. EXECUTIVE SPLIT HERO + INSTANT FRONTEND MENTOR MATCHER          */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#111536] via-[#171B52] to-[#1E1B3A] text-white">
        {/* Subtle Architectural Grid & Glow */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-[#E31E2B]/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT CONTENT (7 COLS) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-bold text-white/95">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Aspirant Vision Mentor Desk • 100% Free 1-on-1 Advisory</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.1] tracking-tight">
                Personalized Mentorship for{" "}
                <span className="text-[#FF4D58]">Every Course, Program</span> &amp; Career Path.
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-white/75 leading-relaxed max-w-2xl">
                Unsure between B.Tech CSE, AI/ML, MBA vs PGDM, or NEET state vs AIQ rounds?
                Pair directly with a domain-specialist senior counselor for honest ROI comparisons,
                program roadmaps, and verified seat allotment support.
              </p>

              {/* Quick Trust Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {[
                  "Course & Specialization Mapping",
                  "Real Fee & Placement Audits",
                  "Scholarship & Loan Guidance",
                ].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.08] border border-white/10 text-xs font-semibold text-white/90"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    {pill}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#programs"
                  className="tactile-btn-red inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-bold"
                >
                  <span>Explore Course Mentorship</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#counselors"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-all"
                >
                  <Users className="w-4 h-4" />
                  <span>Meet Senior Counselors</span>
                </a>
              </div>
            </div>

            {/* RIGHT INTERACTIVE QUICK MENTOR MATCH CARD (5 COLS) */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 text-[#15182D] shadow-2xl border border-white/20">
                {!heroSubmitted ? (
                  <form onSubmit={handleHeroSubmit} className="space-y-4">
                    <div className="flex items-start justify-between gap-3 pb-3 border-b border-gray-100">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E31E2B]">
                          Instant Mentor Desk
                        </span>
                        <h2 className="text-base sm:text-lg font-extrabold text-[#15182D] mt-0.5">
                          Get Matched With a Course Counselor
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Live Today
                      </span>
                    </div>

                    {/* Stream Pill Grid */}
                    <div>
                      <label className="block text-[11px] font-bold text-[#687086] uppercase tracking-wider mb-1.5">
                        1. Select Your Desired Stream
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {STREAM_TABS.filter((t) => t.id !== "all").map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => handleHeroStreamChange(tab.id as Exclude<StreamId, "all">)}
                            className={cn(
                              "flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer",
                              heroStream === tab.id
                                ? "bg-red-50 border-[#E31E2B] text-[#E31E2B] shadow-2xs"
                                : "bg-[#F7F8FC] border-[#E7E9F0] text-[#687086] hover:text-[#15182D] hover:border-gray-300"
                            )}
                          >
                            {tab.icon}
                            <span className="truncate">{tab.shortLabel}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Desired Course / Program Dropdown */}
                    <div>
                      <label className="block text-[11px] font-bold text-[#687086] uppercase tracking-wider mb-1.5">
                        2. Desired Course / Program
                      </label>
                      <select
                        value={heroProgram}
                        onChange={(e) => setHeroProgram(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] text-[#15182D] outline-none focus:border-[#E31E2B] focus:bg-white transition-colors"
                      >
                        {heroProgramsForStream.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                        <option value="Undecided — Help Me Compare Options">
                          Undecided — Help Me Compare Options
                        </option>
                      </select>
                    </div>

                    {/* Budget & Connect Mode */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-bold text-[#687086] uppercase tracking-wider mb-1">
                          Budget Comfort
                        </label>
                        <select
                          value={heroBudget}
                          onChange={(e) => setHeroBudget(e.target.value)}
                          className="w-full px-2.5 py-2 text-xs font-semibold rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] text-[#15182D] outline-none focus:border-[#E31E2B]"
                        >
                          <option>Under ₹5L Total</option>
                          <option>₹5L – ₹12L Total</option>
                          <option>₹12L – ₹25L Total</option>
                          <option>Flexible / ROI Focused</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#687086] uppercase tracking-wider mb-1">
                          Session Mode
                        </label>
                        <select
                          value={heroMode}
                          onChange={(e) => setHeroMode(e.target.value as any)}
                          className="w-full px-2.5 py-2 text-xs font-semibold rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] text-[#15182D] outline-none focus:border-[#E31E2B]"
                        >
                          <option value="Phone Call">Phone Call</option>
                          <option value="Video Session">Video Session</option>
                          <option value="WhatsApp Chat">WhatsApp Chat</option>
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
                        placeholder="Your Full Name *"
                        className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] text-[#15182D] placeholder:text-[#687086] outline-none focus:border-[#E31E2B] focus:bg-white"
                      />
                      <input
                        type="tel"
                        required
                        value={heroPhone}
                        onChange={(e) => setHeroPhone(e.target.value)}
                        placeholder="Mobile / WhatsApp *"
                        className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] text-[#15182D] placeholder:text-[#687086] outline-none focus:border-[#E31E2B] focus:bg-white"
                      />
                    </div>

                    {/* Auto-Matched Counselor Preview Strip */}
                    <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#F7F8FC] border border-[#E7E9F0]">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={cn(
                            "w-9 h-9 rounded-xl bg-gradient-to-br text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-xs",
                            matchedHeroMentor.accentClass
                          )}
                        >
                          {matchedHeroMentor.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold text-[#687086] uppercase">
                            Suggested Lead Mentor
                          </div>
                          <div className="text-xs font-extrabold text-[#15182D] truncate">
                            {matchedHeroMentor.name}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-white border border-gray-200 text-[#15182D] shrink-0">
                        ★ {matchedHeroMentor.rating}
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="tactile-btn-red w-full py-3 rounded-xl text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Request Free Mentorship Session</span>
                    </button>

                    <p className="text-[10px] text-center text-[#687086] font-medium">
                      No spam calls • 100% free career guidance • Instant slot preview
                    </p>
                  </form>
                ) : (
                  /* Frontend-Only Interactive Confirmation Ticket */
                  <div className="py-4 space-y-4 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        Mentor Match Preview Ready
                      </span>
                      <h3 className="text-lg font-extrabold text-[#15182D] mt-2">
                        Session Scheduled, {heroName}!
                      </h3>
                      <p className="text-xs text-[#687086] mt-1">
                        Your mentorship preference has been queued for{" "}
                        <strong className="text-[#15182D]">{heroMode}</strong>.
                      </p>
                    </div>

                    <div className="text-left bg-[#F7F8FC] rounded-2xl border border-[#E7E9F0] p-4 space-y-2 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-[#687086]">Program Focus:</span>
                        <span className="font-bold text-[#15182D] text-right">{heroProgram}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#687086]">Assigned Mentor:</span>
                        <span className="font-bold text-[#E31E2B]">{matchedHeroMentor.name}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#687086]">Target Budget:</span>
                        <span className="font-bold text-[#15182D]">{heroBudget}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#687086]">Contact:</span>
                        <span className="font-bold text-[#15182D]">{heroPhone}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setHeroSubmitted(false)}
                      className="tactile-btn-white w-full py-2.5 rounded-xl text-xs font-bold text-[#15182D] cursor-pointer"
                    >
                      Modify Program or Book Another Session
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. FLOATING CREDIBILITY STATS BAR                                 */}
      {/* ================================================================= */}
      <section className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8">
        <div className="bg-white rounded-2xl border border-[#E7E9F0] shadow-lg p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { icon: <Users className="w-5 h-5 text-[#E31E2B]" />, val: "125+", sub: "Domain-Expert Counselors" },
            { icon: <GraduationCap className="w-5 h-5 text-[#E31E2B]" />, val: "50,000+", sub: "Students Mentored" },
            { icon: <Clock className="w-5 h-5 text-[#E31E2B]" />, val: "15 Mins", sub: "Avg Counselor Callback" },
            { icon: <ShieldCheck className="w-5 h-5 text-[#E31E2B]" />, val: "100% Free", sub: "Zero Advisory Charges" },
          ].map((stat) => (
            <div key={stat.sub} className="flex items-center gap-3.5">
              <div className="tactile-icon-box w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
                {stat.icon}
              </div>
              <div>
                <div className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] leading-none">
                  {stat.val}
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-[#687086] mt-1">
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. INTERACTIVE COURSE & PROGRAM MENTORSHIP CATALOG                */}
      {/* ================================================================= */}
      <section id="programs" className="scroll-mt-24 py-14 sm:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Course-Wise Mentorship</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D] tracking-tight">
              Choose Your Desired <span className="text-[#E31E2B]">Course &amp; Program</span>
            </h2>
            <p className="text-sm text-[#687086] max-w-2xl">
              Explore structured mentorship tracks across degrees. Every card shows typical fee slabs,
              entrance exams, career outcomes, and your dedicated counselor.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#687086] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={programQuery}
              onChange={(e) => setProgramQuery(e.target.value)}
              placeholder="Search B.Tech, MBA, MBBS, CLAT..."
              className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm rounded-xl border border-[#E7E9F0] bg-white text-[#15182D] placeholder:text-[#687086] outline-none focus:border-[#E31E2B] shadow-2xs"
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

        {/* Stream Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 scrollbar-none">
          {STREAM_TABS.map((tab) => {
            const active = activeStreamTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveStreamTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer",
                  active
                    ? "tactile-btn-red text-white"
                    : "tactile-pill text-[#687086] hover:text-[#15182D]"
                )}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Program Cards Grid */}
        {filteredPrograms.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center space-y-3">
            <SlidersHorizontal className="w-8 h-8 text-gray-300 mx-auto" />
            <h3 className="text-base font-bold text-[#15182D]">No matching programs found</h3>
            <p className="text-xs text-[#687086] max-w-md mx-auto">
              Can&apos;t see your exact niche specialization? Our senior counselors cover 120+ UG, PG &amp; diploma tracks.
            </p>
            <div className="flex justify-center gap-2 pt-2">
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
                Ask a Mentor Directly
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredPrograms.map((prog) => (
              <div
                key={prog.id}
                className="tactile-card rounded-2xl p-6 flex flex-col justify-between space-y-5 relative overflow-hidden"
              >
                <div className="space-y-4">
                  {/* Badges Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-red-50 text-[#E31E2B] border border-red-200/80 text-[10px] font-extrabold uppercase tracking-wide">
                      {prog.streamLabel}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {prog.popular && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold">
                          High Demand
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-md bg-[#F7F8FC] text-[#687086] border border-[#E7E9F0] text-[10px] font-bold">
                        {prog.degreeBadge}
                      </span>
                    </div>
                  </div>

                  {/* Title & Focus */}
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#15182D] leading-snug">
                      {prog.title}
                    </h3>
                    <p className="text-xs text-[#687086] leading-relaxed mt-2">
                      {prog.mentorshipFocus}
                    </p>
                  </div>

                  {/* Fee & Outcome Strip */}
                  <div className="grid grid-cols-2 gap-2.5 p-3 rounded-xl bg-[#F7F8FC] border border-[#E7E9F0]">
                    <div>
                      <div className="text-[10px] font-bold text-[#687086] uppercase flex items-center gap-1">
                        <IndianRupee className="w-3 h-3 text-[#E31E2B]" />
                        Fee Bracket
                      </div>
                      <div className="text-xs font-extrabold text-[#15182D] mt-0.5">
                        {prog.feeRange}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#687086] uppercase flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-emerald-600" />
                        Avg Package
                      </div>
                      <div className="text-xs font-extrabold text-emerald-700 mt-0.5">
                        {prog.avgOutcome}
                      </div>
                    </div>
                  </div>

                  {/* Specializations */}
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#687086] mb-1.5">
                      Covered Specializations
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {prog.specializations.map((spec) => (
                        <span
                          key={spec}
                          className="px-2 py-0.5 rounded-md bg-white border border-[#E7E9F0] text-[11px] font-semibold text-[#15182D]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Exams & Campuses */}
                  <div className="text-[11px] text-[#687086] space-y-1 pt-1 border-t border-gray-100">
                    <div className="truncate">
                      <strong className="text-[#15182D]">Exams:</strong> {prog.exams.join(", ")}
                    </div>
                    <div className="truncate">
                      <strong className="text-[#15182D]">Target Campuses:</strong>{" "}
                      {prog.topCampuses.join(" • ")}
                    </div>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="pt-2 flex items-center justify-between gap-3 border-t border-gray-100">
                  <div className="text-[11px]">
                    <span className="text-[#687086] block leading-tight">Lead Mentor</span>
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
                    <span>Get Mentorship</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ================================================================= */}
      {/* 4. MEET OUR SENIOR COUNSELORS (EXPERT ADVISORY PANEL)             */}
      {/* ================================================================= */}
      <section
        id="counselors"
        className="scroll-mt-24 py-14 sm:py-20 bg-white border-y border-[#E7E9F0]"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
                <Award className="w-3.5 h-3.5" />
                <span>Verified Mentorship Panel</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D] tracking-tight">
                Connect 1-on-1 With <span className="text-[#E31E2B]">Senior Counselors</span>
              </h2>
              <p className="text-sm text-[#687086] max-w-xl">
                Every Aspirant Vision mentor brings 9–14+ years of admission counselling experience
                across national entrance boards and campus placement cells.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {STREAM_TABS.slice(0, 5).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCounselorFilter(tab.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer",
                    counselorFilter === tab.id
                      ? "bg-[#15182D] text-white border-[#15182D]"
                      : "bg-[#F7F8FC] text-[#687086] border-[#E7E9F0] hover:text-[#15182D]"
                  )}
                >
                  {tab.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCounselors.map((mentor) => (
              <div
                key={mentor.id}
                className="bg-[#FAFBFD] hover:bg-white rounded-2xl border border-[#E7E9F0] hover:border-[#E31E2B]/30 p-6 transition-all hover:shadow-lg flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  {/* Profile Top */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={cn(
                          "w-12 h-12 rounded-2xl bg-gradient-to-br text-white font-display font-extrabold text-base flex items-center justify-center shrink-0 shadow-md",
                          mentor.accentClass
                        )}
                      >
                        {mentor.initials}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-display text-base font-extrabold text-[#15182D]">
                            {mentor.name}
                          </h3>
                          <BadgeCheck className="w-4 h-4 text-blue-600 shrink-0" />
                        </div>
                        <p className="text-xs font-semibold text-[#E31E2B]">{mentor.title}</p>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-[#687086] leading-relaxed">{mentor.bio}</p>

                  {/* Metrics Row */}
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E9F0] text-[#15182D]">
                      {mentor.experience}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E9F0] text-[#15182D]">
                      {mentor.sessionsCount}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 inline-flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      {mentor.rating}
                    </span>
                  </div>

                  {/* Expertise Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {mentor.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-white border border-[#E7E9F0] text-[11px] font-semibold text-[#15182D]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Availability & CTA */}
                <div className="pt-4 border-t border-gray-200/70 space-y-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      {mentor.availability}
                    </span>
                    <span className="text-[#687086] font-medium">
                      {mentor.languages.join(", ")}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openBookingModal({
                        programTitle: `${mentor.domainLabel} Advisory`,
                        streamLabel: mentor.domainLabel,
                        mentorName: mentor.name,
                      })
                    }
                    className="tactile-btn-white hover:border-[#E31E2B] hover:text-[#E31E2B] w-full py-2.5 rounded-xl text-xs font-bold text-[#15182D] flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Free 1-on-1 with {mentor.name.split(" ")[0]}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. WHAT YOUR MENTORSHIP SESSION COVERS (4-STEP BLUEPRINT)         */}
      {/* ================================================================= */}
      <section className="py-14 sm:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
            <Target className="w-3.5 h-3.5" />
            <span>Structured Mentorship Blueprint</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D]">
            Inside Your 20-Minute <span className="text-[#E31E2B]">Strategy Session</span>
          </h2>
          <p className="text-sm text-[#687086]">
            No scripted sales pitch — just a structured, data-backed evaluation tailored to your
            desired degree, entrance status, and family budget.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SESSION_PILLARS.map((pillar) => (
            <div
              key={pillar.step}
              className="bg-white rounded-2xl border border-[#E7E9F0] p-6 space-y-4 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-[#E31E2B] border border-red-200 flex items-center justify-center">
                  {pillar.icon}
                </div>
                <span className="font-display text-2xl font-extrabold text-gray-200">
                  {pillar.step}
                </span>
              </div>
              <h3 className="font-display text-base font-extrabold text-[#15182D]">
                {pillar.title}
              </h3>
              <p className="text-xs text-[#687086] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. STUDENT OUTCOMES & FAQ ACCORDION                               */}
      {/* ================================================================= */}
      <section className="py-14 sm:py-20 bg-white border-t border-[#E7E9F0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Student Mentorship Stories (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
                Real Mentorship Outcomes
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] mt-1">
                Students Guided Through Mentor Desk
              </h2>
            </div>

            <div className="space-y-4">
              {STUDENT_STORIES.map((story) => (
                <div
                  key={story.name}
                  className="bg-[#FAFBFD] rounded-2xl border border-[#E7E9F0] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-sm text-[#15182D]">{story.name}</div>
                      <div className="text-xs text-[#687086] font-medium">{story.program}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold">
                      {story.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#15182D]/85 leading-relaxed italic">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive FAQ (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
                Common Questions
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] mt-1">
                Mentor Desk FAQs
              </h2>
            </div>

            <div className="space-y-3">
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
      {/* 7. EXECUTIVE BOTTOM CTA                                           */}
      {/* ================================================================= */}
      <section className="py-12 sm:py-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#15182D] via-[#1C214A] to-[#281938] p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Dedicated Admission Mentorship • 2026–27 Intake</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Ready to Lock Your Course &amp; College Shortlist?
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Book a zero-cost 1-on-1 consultation with an Aspirant Vision senior mentor and walk away
              with a clear program roadmap, scholarship options, and entrance timeline.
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
              <span>Book Free Mentor Call</span>
            </button>
            <Link
              href="/colleges"
              className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Browse Colleges</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. FRONTEND-ONLY MENTOR SESSION BOOKING MODAL                     */}
      {/* ================================================================= */}
      {bookingModal.isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setBookingModal((prev) => ({ ...prev, isOpen: false }))}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-[#E7E9F0] relative max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBookingModal((prev) => ({ ...prev, isOpen: false }))}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {!modalBooked ? (
              <form onSubmit={handleModalBookSubmit} className="space-y-4">
                <div className="pr-8">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E31E2B]">
                    Free 1-on-1 Mentorship Booking
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-[#15182D] mt-1">
                    {bookingModal.programTitle}
                  </h3>
                  <p className="text-xs text-[#687086] mt-1">
                    Assigned Counselor:{" "}
                    <strong className="text-[#15182D]">{bookingModal.mentorName}</strong>
                  </p>
                </div>

                {/* Preferred Mode */}
                <div>
                  <label className="block text-[11px] font-bold text-[#687086] uppercase tracking-wider mb-1.5">
                    Consultation Mode
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["Video Call", "Phone Call", "WhatsApp"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setModalMode(mode)}
                        className={cn(
                          "py-2 px-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 cursor-pointer transition-all",
                          modalMode === mode
                            ? "bg-red-50 border-[#E31E2B] text-[#E31E2B]"
                            : "bg-[#F7F8FC] border-[#E7E9F0] text-[#687086] hover:text-[#15182D]"
                        )}
                      >
                        {mode === "Video Call" ? (
                          <Video className="w-3.5 h-3.5" />
                        ) : mode === "Phone Call" ? (
                          <Phone className="w-3.5 h-3.5" />
                        ) : (
                          <MessageCircle className="w-3.5 h-3.5" />
                        )}
                        <span>{mode}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-[11px] font-bold text-[#687086] uppercase tracking-wider mb-1.5">
                    Preferred Time Slot
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "Today • 5:00 PM",
                      "Today • 7:00 PM",
                      "Tomorrow • 11:30 AM",
                      "Tomorrow • 4:00 PM",
                    ].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setModalSlot(slot)}
                        className={cn(
                          "py-2 px-3 rounded-xl text-xs font-bold border text-left flex items-center justify-between cursor-pointer transition-all",
                          modalSlot === slot
                            ? "bg-[#15182D] text-white border-[#15182D]"
                            : "bg-[#F7F8FC] border-[#E7E9F0] text-[#15182D] hover:border-gray-300"
                        )}
                      >
                        <span>{slot}</span>
                        {modalSlot === slot && <Check className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Student Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#687086] mb-1">
                      Full Name <span className="text-[#E31E2B]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={modalStudentName}
                      onChange={(e) => setModalStudentName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-3 py-2 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#687086] mb-1">
                      Phone / WhatsApp <span className="text-[#E31E2B]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={modalStudentPhone}
                      onChange={(e) => setModalStudentPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#687086] mb-1">
                    City / State &amp; Entrance Status (Optional)
                  </label>
                  <input
                    type="text"
                    value={modalCity}
                    onChange={(e) => setModalCity(e.target.value)}
                    placeholder="e.g. Bhubaneswar • Appearing in JEE / CAT 2026"
                    className="w-full px-3 py-2 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#687086] mb-1">
                    Specific Questions for Counselor (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={modalNotes}
                    onChange={(e) => setModalNotes(e.target.value)}
                    placeholder="e.g. Comparing B.Tech CSE fees and scholarship eligibility..."
                    className="w-full px-3 py-2 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="tactile-btn-red w-full py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Confirm Free Mentorship Slot</span>
                </button>
              </form>
            ) : (
              <div className="py-4 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold uppercase tracking-wider">
                    Frontend Demo Preview Confirmed
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-[#15182D] mt-2">
                    Your Mentor Slot Is Reserved!
                  </h3>
                  <p className="text-xs text-[#687086] mt-1">
                    Thank you, <strong>{modalStudentName}</strong>. Here is your mentorship summary:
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
                    <span className="text-[#687086]">Counselor:</span>
                    <span className="font-bold text-[#E31E2B]">{bookingModal.mentorName}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#687086]">Mode &amp; Slot:</span>
                    <span className="font-bold text-[#15182D]">
                      {modalMode} • {modalSlot}
                    </span>
                  </div>
                  {modalCity && (
                    <div className="flex justify-between gap-2">
                      <span className="text-[#687086]">Location / Status:</span>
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
      )}
    </div>
  );
}
