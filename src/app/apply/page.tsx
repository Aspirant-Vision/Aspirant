"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  GraduationCap,
  Headphones,
  Loader2,
  Mail,
  MapPin,
  Quote,
  Search,
  ShieldCheck,
  Star,
  User,
} from "lucide-react";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { SubmissionSuccessView } from "@/components/ui/submission-success-view";
import { MbaStudentRegistrationForm } from "@/components/mba/mba-student-registration-form";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const PROGRAMS = [
  {
    id: "ug",
    label: "Undergraduate",
    image: "/images/apply/ug.jpg",
    blurb: "Build strong foundations in engineering, business, and technology.",
    courses: ["B.Tech CSE", "B.Tech AI & Data Science", "BBA", "BCA", "B.Sc Nursing", "BA LL.B"],
  },
  {
    id: "pg",
    label: "Postgraduate",
    image: "/images/apply/pg.jpg",
    blurb: "Advance your career with management and specialised master's programs.",
    courses: ["MBA", "PGDM", "M.Tech", "MCA", "M.Sc Data Science", "LL.M"],
  },
  {
    id: "medical",
    label: "Medical & Pharmacy",
    image: "/images/apply/medical.jpg",
    blurb: "Explore recognised medical, dental, and pharmacy colleges.",
    courses: ["MBBS", "BDS", "B.Pharm", "Pharm.D", "BPT", "B.Sc MLT"],
  },
  {
    id: "design",
    label: "Design & Creative",
    image: "/images/apply/design.jpg",
    blurb: "Turn creative ideas into careers in design, media, and architecture.",
    courses: ["B.Des", "B.Arch", "Mass Communication", "Animation & VFX", "Fashion Design", "Hotel Management"],
  },
];

const STATS = [
  { value: 2500, suffix: "+", label: "Partner Campuses" },
  { value: 50000, suffix: "+", label: "Students Guided" },
  { value: 20, suffix: "+", label: "Years Experience" },
  { value: 28, suffix: "", label: "States Covered" },
];

const TRUST_ITEMS = [
  "NAAC Accredited",
  "NIRF Ranked",
  "AICTE Approved",
  "UGC Recognised",
  "NMC Recognised",
  "BCI Approved",
  "COA Approved",
  "ISO 9001:2015",
];

const STEPS = [
  { icon: Search, title: "Share your goals", desc: "Tell us your course, score, and preferred city." },
  { icon: Headphones, title: "Talk to a counsellor", desc: "Get a shortlist with verified fees and cutoffs." },
  { icon: FileText, title: "Apply on time", desc: "We help with forms, documents, and deadlines." },
  { icon: GraduationCap, title: "Get enrolled", desc: "Finish formalities and get campus-ready." },
];

const CAMPUS_LIFE = [
  { src: "/images/apply/life1.jpg", title: "Modern Campuses", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/apply/life2.jpg", title: "Libraries & Research", span: "" },
  { src: "/images/apply/life3.jpg", title: "Smart Classrooms", span: "" },
  { src: "/images/apply/life4.jpg", title: "Graduation Day", span: "" },
  { src: "/images/apply/life5.jpg", title: "Peer Learning", span: "" },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    college: "BITS Pilani • B.Tech CSE",
    quote:
      "I had five tabs of cutoff sheets open and no idea where to start. One call later, I had a clear shortlist and a plan.",
  },
  {
    name: "Rahul Mehta",
    college: "XLRI Jamshedpur • MBA",
    quote:
      "My counsellor helped me compare B-schools honestly and prepare for interviews. I walked in calm and confident.",
  },
  {
    name: "Ankita Patra",
    college: "KIIT University • AI & DS",
    quote:
      "My parents were worried about hidden fees. Seeing the official fee structure upfront gave us full trust.",
  },
];

const FAQS = [
  {
    q: "Who can apply through Aspirant Vision?",
    a: "Any student who has completed or is appearing for Class 12 or graduation can apply for UG, PG, medical, law, or design programs.",
  },
  {
    q: "Which entrance exams do you guide for?",
    a: "We guide students for JEE Main, NEET UG, CAT, XAT, CLAT, OJEE, BITSAT, CUET, MAT, CMAT, and more.",
  },
  {
    q: "How soon will a counsellor contact me?",
    a: "Usually within a few working hours after you submit the application form.",
  },
  {
    q: "Can you help with documents and counselling rounds?",
    a: "Yes. We help you prepare documents, track deadlines, and understand each counselling round.",
  },
];

/* ------------------------------------------------------------------ */
/* HELPERS                                                             */
/* ------------------------------------------------------------------ */

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function ApplyLandingPage() {
  const [activeProgram, setActiveProgram] = useState(PROGRAMS[0].id);
  const [isProgramPaused, setIsProgramPaused] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("Engineering (B.Tech / M.Tech)");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const steps = useInView<HTMLDivElement>(0.3);
  const programTrackRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (isProgramPaused) return;
    const t = setInterval(() => {
      setActiveProgram((prev) => {
        const idx = PROGRAMS.findIndex((p) => p.id === prev);
        return PROGRAMS[(idx + 1) % PROGRAMS.length].id;
      });
    }, 3500);
    return () => clearInterval(t);
  }, [isProgramPaused]);

  useEffect(() => {
    if (!steps.inView) return;
    const t = setInterval(() => {
      setActiveStep((p) => (p + 1) % STEPS.length);
    }, 2200);
    return () => clearInterval(t);
  }, [steps.inView]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const cleanPhone = phone.replace(/[^\d+]/g, "").trim();
    if (!fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (cleanPhone.length < 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }
    setIsSubmitting(true);
    try {
      const combinedLocation = [city.trim(), stateName.trim()].filter(Boolean).join(", ");
      const res = await submitPublicEnquiryAction({
        fullName: fullName.trim(),
        phone: cleanPhone,
        email:
          email.trim() || `applicant_${cleanPhone.replace(/[^0-9]/g, "")}@aspirantvision.lead`,
        preferredLocation: combinedLocation || "All India",
        currentQualification: course,
        enquiryMessage: `[Apply Landing Page] Course: ${course} | City: ${city.trim() || "Not specified"} | State: ${stateName.trim() || "Not specified"}`,
        source: "apply_landing_page",
        landingPage: "/apply",
        consentStatus: true,
      });
      if (res.success) setSubmitted(true);
      else setErrorMessage(res.error?.message || "Unable to submit. Please try again.");
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const program = PROGRAMS.find((p) => p.id === activeProgram) || PROGRAMS[0];
  const testimonial = TESTIMONIALS[activeTestimonial];

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#15182D] overflow-x-clip">
      <style>{`
        @keyframes av-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes av-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes av-kenburns { from { transform: scale(1); } to { transform: scale(1.08); } }
        .av-marquee { animation: av-marquee 28s linear infinite; }
        .av-float { animation: av-float 5s ease-in-out infinite; }
        .av-float-delay { animation: av-float 6s ease-in-out 1.2s infinite; }
        .av-kenburns { animation: av-kenburns 18s ease-out forwards; }
      `}</style>

      {/* ============================================================ */}
      {/* 1. HERO                                                      */}
      {/* ============================================================ */}
      <section id="apply-form" className="relative text-white overflow-hidden scroll-mt-20">
        <div className="absolute inset-0">
          <Image
            src="/images/apply/hero.jpg"
            alt="Students on a university campus"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center av-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Admissions open for 2027–28
                </span>
              </Reveal>

              <Reveal delay={100}>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight">
                  Your college journey
                  <br />
                  <span className="text-amber-300">starts here.</span>
                </h1>
              </Reveal>

              <Reveal delay={200}>
                <p className="text-sm sm:text-lg text-slate-200 max-w-xl leading-relaxed">
                  Find the right course and college, compare real fees and cutoffs, and apply with a counsellor by your side.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <div className="flex -space-x-2">
                    {["PS", "RM", "AP", "SK"].map((i, idx) => (
                      <span
                        key={i}
                        className="w-9 h-9 rounded-full border-2 border-white/80 flex items-center justify-center text-[11px] font-bold text-white"
                        style={{ background: ["#0F2A44", "#1F4E79", "#2E6B9E", "#B45309"][idx] }}
                      >
                        {i}
                      </span>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-300">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5">Trusted by 50,000+ students</p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-5 relative">
              <Reveal delay={150}>
                <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden text-[#15182D] max-w-md lg:ml-auto border border-gray-200/80">
                  <div className="relative bg-[#0F2A44] px-6 py-5 text-white overflow-hidden">
                    <Image
                      src="/images/apply/form-header.jpg"
                      alt="Counselling Desk"
                      fill
                      sizes="450px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A44]/95 via-[#0F2A44]/75 to-[#0F2A44]/40" />
                    <div className="relative z-10">
                      <h2 className="font-display font-bold text-lg text-white">Start your application</h2>
                      <p className="text-xs text-slate-200 mt-0.5">Takes less than a minute.</p>
                    </div>
                  </div>
                  <div className="p-6 pt-5">
                    {submitted ? (
                      <SubmissionSuccessView
                        compact={true}
                        title="Application received!"
                        quote="Our counsellor will reach out shortly with matching colleges."
                        onReset={() => setSubmitted(false)}
                        whatsappMessage={`Hello Aspirant Vision, I just applied for ${course}.`}
                      />
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-3">
                        {errorMessage && (
                          <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                            {errorMessage}
                          </div>
                        )}
                        <div className="relative">
                          <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            required
                            placeholder="Full Name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-gray-200 focus:border-[#0F2A44] focus:ring-4 focus:ring-[#0F2A44]/10 outline-none text-sm bg-[#FAFBFD] focus:bg-white transition-all"
                          />
                        </div>
                        <div className="flex rounded-xl border border-gray-200 bg-[#FAFBFD] focus-within:bg-white focus-within:border-[#0F2A44] focus-within:ring-4 focus-within:ring-[#0F2A44]/10 overflow-hidden transition-all">
                          <span className="px-3 text-xs font-bold text-gray-500 border-r border-gray-200 bg-gray-50 flex items-center">
                            +91
                          </span>
                          <input
                            type="tel"
                            required
                            placeholder="Mobile Number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-3 py-3 outline-none text-sm bg-transparent"
                          />
                        </div>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="email"
                            placeholder="Email Address (optional)"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-gray-200 focus:border-[#0F2A44] focus:ring-4 focus:ring-[#0F2A44]/10 outline-none text-sm bg-[#FAFBFD] focus:bg-white transition-all"
                          />
                        </div>
                        <div className="relative">
                          <GraduationCap className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            aria-label="Program"
                            className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-xs sm:text-sm bg-[#FAFBFD] cursor-pointer"
                          >
                            <option value="Engineering (B.Tech / M.Tech)">Engineering</option>
                            <option value="Management (MBA / PGDM)">Management</option>
                            <option value="Medical & Allied Health">Medical</option>
                            <option value="Law (BA LL.B / LL.M)">Law</option>
                            <option value="Design & Architecture">Design</option>
                          </select>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <select
                              required
                              value={stateName}
                              onChange={(e) => setStateName(e.target.value)}
                              aria-label="State"
                              className="w-full px-3 py-3 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-xs sm:text-sm bg-[#FAFBFD] cursor-pointer"
                            >
                              <option value="">State</option>
                              {[
                                "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi NCR",
                                "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
                                "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
                                "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
                                "Uttar Pradesh", "Uttarakhand", "West Bengal", "Chandigarh", "Puducherry", "Other",
                              ].map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="relative">
                            <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="text"
                              required
                              placeholder="City"
                              value={city}
                              onChange={(e) => setCity(e.target.value)}
                              className="w-full pl-9 pr-2 py-3 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-sm bg-[#FAFBFD]"
                            />
                          </div>
                        </div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="group w-full py-3.5 rounded-xl bg-[#0F2A44] hover:bg-[#1a3a5c] text-white text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-[#0F2A44]/20"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Submitting...</span>
                            </>
                          ) : (
                            <>
                              <span>Submit Application</span>
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </>
                          )}
                        </button>
                        <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 pt-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          Your details stay private
                        </p>
                      </form>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. TRUST MARQUEE                                             */}
      {/* ============================================================ */}
      <div className="bg-white border-b border-[#E7E9F0] py-4 overflow-hidden">
        <div className="flex w-max av-marquee">
          {[...TRUST_ITEMS, ...TRUST_ITEMS].map((t, i) => (
            <div key={i} className="flex items-center gap-2 px-8 text-sm font-semibold text-gray-500 whitespace-nowrap">
              <ShieldCheck className="w-4 h-4 text-[#0F2A44]" />
              {t}
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. ANIMATED STATS                                            */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="h-full">
              <div className="h-full bg-white rounded-xl sm:rounded-2xl border border-gray-200/80 p-3.5 sm:p-6 shadow-xs text-center lg:text-left hover:shadow-md transition-shadow flex flex-col justify-center">
                <div className="font-display text-2xl sm:text-4xl font-bold text-[#0F2A44] tracking-tight">
                  <CountUp value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 h-0.5 w-8 sm:w-10 bg-amber-400 rounded-full mx-auto lg:mx-0" />
                <div className="text-[11px] sm:text-sm text-[#687086] mt-1.5 font-medium">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. PROGRAMS — AUTO-SHUFFLING STACKED CARD DECK               */}
      {/* ============================================================ */}
      <section
        ref={programTrackRef}
        className="relative bg-white border-y border-[#E7E9F0]"
      >
        <div
          className="py-14 sm:py-18 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8"
          onMouseEnter={() => setIsProgramPaused(true)}
          onMouseLeave={() => setIsProgramPaused(false)}
        >
          <Reveal>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F2A44]">Programs</span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#15182D] mt-2 tracking-tight">
                  Find a program that fits you
                </h2>
              </div>
              <span className="text-xs font-medium text-gray-500">
                Auto-shuffling • Click any track to inspect
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-2.5">
              {PROGRAMS.map((p, idx) => {
                const active = p.id === activeProgram;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveProgram(p.id)}
                    className={`w-full text-left p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 cursor-pointer ${
                      active
                        ? "bg-[#0F2A44] border-[#0F2A44] text-white shadow-lg"
                        : "bg-white border-gray-200 hover:border-[#0F2A44]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-3">
                        <span
                          className={`text-xs font-bold ${
                            active ? "text-amber-300" : "text-gray-400"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="font-display font-bold text-base sm:text-lg">{p.label}</span>
                      </span>
                      <ChevronRight
                        className={`w-5 h-5 transition-transform ${active ? "translate-x-1 text-amber-300" : "text-gray-400"}`}
                      />
                    </div>
                    <div
                      className={`grid transition-all duration-500 ${
                        active ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <p className="overflow-hidden text-sm text-slate-300">{p.blurb}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Auto-Shuffling 3D Stacked Card Deck */}
            <div className="lg:col-span-7 relative h-[320px] sm:h-[440px]">
              {PROGRAMS.map((p, idx) => {
                const activeIdx = PROGRAMS.findIndex((item) => item.id === activeProgram);
                const offset = (idx - activeIdx + PROGRAMS.length) % PROGRAMS.length;
                const isFront = offset === 0;
                const translateY = offset * 12;
                const scale = 1 - offset * 0.04;
                const opacity = offset === 0 ? 1 : offset === 1 ? 0.75 : offset === 2 ? 0.45 : 0;
                return (
                  <div
                    key={p.id}
                    onClick={() => setActiveProgram(p.id)}
                    style={{
                      transform: `translateY(${translateY}px) scale(${scale})`,
                      zIndex: PROGRAMS.length - offset,
                      opacity,
                    }}
                    className={`absolute inset-x-0 top-0 h-[285px] sm:h-[390px] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 shadow-2xl border border-white/15 transition-all duration-700 ease-out cursor-pointer ${
                      isFront ? "pointer-events-auto" : "pointer-events-auto"
                    }`}
                  >
                    <Image
                      src={p.image}
                      alt={p.label}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
                    <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between text-white">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
                          0{idx + 1} • {p.label}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                          {p.label}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {p.courses.map((c) => (
                            <span
                              key={`${p.id}-${c}`}
                              className="px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-semibold"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                        <Link
                          href="/courses"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-amber-300 hover:text-white transition-colors"
                        >
                          View all {p.label.toLowerCase()} courses
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. ADMISSION JOURNEY — ANIMATED TIMELINE                     */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F2A44]">How it works</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
              Four steps to your admission
            </h2>
          </div>
        </Reveal>

        <div ref={steps.ref} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === activeStep;
            const isDone = i < activeStep;
            return (
              <div
                key={s.title}
                onClick={() => setActiveStep(i)}
                className={`relative rounded-2xl bg-white p-4 sm:p-6 border transition-all duration-700 ease-out cursor-pointer ${
                  isActive
                    ? "border-[#0F2A44]/40 shadow-xl -translate-y-1.5"
                    : "border-gray-200/90 shadow-xs hover:border-gray-300"
                }`}
              >
                {/* Smooth Top Progress Bar */}
                <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden mb-5">
                  <div
                    className={`h-full bg-[#0F2A44] rounded-full transition-all duration-700 ease-out ${
                      isActive || isDone ? "w-full" : "w-0"
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
                      isActive
                        ? "bg-[#0F2A44] text-white scale-105 shadow-md"
                        : isDone
                        ? "bg-[#0F2A44]/90 text-white"
                        : "bg-[#0F2A44]/5 text-[#0F2A44]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full transition-colors duration-500 ${
                      isActive
                        ? "bg-amber-400 text-[#15182D]"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    Step 0{i + 1}
                  </span>
                </div>

                <h3
                  className={`font-display font-bold text-lg transition-colors duration-300 ${
                    isActive ? "text-[#0F2A44]" : "text-[#15182D]"
                  }`}
                >
                  {s.title}
                </h3>
                <p className="text-sm text-[#687086] mt-1.5 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5B. FULL STUDENT REGISTRATION FORM (PDF) */}
      <MbaStudentRegistrationForm mode="all" />

      {/* ============================================================ */}
      {/* 6. CAMPUS LIFE — BENTO GALLERY                               */}
      {/* ============================================================ */}
      <section className="bg-[#F7F8FC] text-[#15182D] py-12 sm:py-16 border-t border-[#E7E9F0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F2A44]">Campus life</span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#15182D] mt-2 tracking-tight">
                  See where you could be next year
                </h2>
              </div>
              <Link
                href="/colleges"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0F2A44] text-white text-sm font-semibold hover:bg-[#1a3a5c] transition-colors"
              >
                Explore colleges <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-3 sm:gap-4 md:h-[460px]">
            {CAMPUS_LIFE.map((c, i) => (
              <Reveal key={c.title} delay={i * 80} className={`${c.span} h-32 sm:h-44 md:h-full`}>
                <div className="group relative w-full h-full rounded-2xl overflow-hidden bg-slate-900">
                  <Image
                    src={c.src}
                    alt={c.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="relative z-10 h-full flex items-end p-4">
                    <span className="font-display font-bold text-sm sm:text-base text-white drop-shadow-xs">
                      {c.title}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6B. ENTRANCE EXAMS WE GUIDE FOR                              */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <Reveal>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F2A44]">
                Entrance Exams
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
                Exams &amp; counselling we support
              </h2>
            </div>
            <Link
              href="/exams"
              className="text-sm font-semibold text-[#0F2A44] hover:underline inline-flex items-center gap-1"
            >
              View all exams <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              img: "/images/apply/exam1.jpg",
              tag: "Engineering",
              title: "JEE Main, BITSAT & State CETs",
              desc: "Rank-based branch shortlisting and JoSAA / state counselling.",
            },
            {
              img: "/images/apply/exam2.jpg",
              tag: "Management",
              title: "CAT, XAT, CMAT & MAT",
              desc: "B-school comparisons, GD/PI prep, and ROI guidance.",
            },
            {
              img: "/images/apply/exam3.jpg",
              tag: "Medical & Law",
              title: "NEET UG & CLAT",
              desc: "All-India & state quota counselling and NLU shortlisting.",
            },
          ].map((ex, i) => (
            <Reveal key={ex.title} delay={i * 100}>
              <div className="group relative rounded-2xl overflow-hidden h-44 sm:h-64 bg-slate-900">
                <Image
                  src={ex.img}
                  alt={ex.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />
                <div className="relative z-10 h-full p-6 flex flex-col justify-end text-white">
                  <span className="inline-block self-start px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[11px] font-semibold mb-2">
                    {ex.tag}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white">{ex.title}</h3>
                  <p className="text-xs text-slate-200 mt-1">{ex.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6C. POPULAR STUDY DESTINATIONS                               */}
      {/* ============================================================ */}
      <section className="bg-white border-y border-[#E7E9F0] py-14 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F2A44]">
                Education Hubs
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
                Popular study destinations
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                img: "/images/apply/city1.jpg",
                region: "North India",
                city: "Delhi NCR",
                sub: "Engineering, Management & Law hubs",
              },
              {
                img: "/images/apply/city2.jpg",
                region: "South India",
                city: "Bengaluru & Karnataka",
                sub: "Tech, Research & Design campuses",
              },
              {
                img: "/images/apply/city3.jpg",
                region: "East India",
                city: "Bhubaneswar & Odisha",
                sub: "Fast-growing university corridor",
              },
            ].map((hub, i) => (
              <Reveal key={hub.city} delay={i * 100}>
                <Link
                  href="/colleges"
                  className="group relative block rounded-2xl overflow-hidden h-44 sm:h-64 bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <Image
                    src={hub.img}
                    alt={hub.city}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15" />
                  <div className="relative z-10 h-full p-6 flex flex-col justify-between text-white">
                    <span className="self-start px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[10px] font-semibold uppercase tracking-wider">
                      {hub.region}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white">{hub.city}</h3>
                      <p className="text-xs text-slate-200 mt-1">{hub.sub}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 mt-3 group-hover:translate-x-1 transition-transform">
                        Explore campuses <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. WHY US — IMAGE + FEATURE LIST                             */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/3] lg:aspect-[4/5] rounded-3xl overflow-hidden">
                <Image src="/images/apply/why.jpg" alt="Student studying" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white rounded-2xl shadow-xl p-5 w-56 av-float">
                <div className="flex items-center gap-2 text-[#0F2A44]">
                  <Building2 className="w-5 h-5" />
                  <span className="font-display font-bold text-2xl">2,500+</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">colleges compared on fees, rankings, and placements</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F2A44]">Why Aspirant Vision</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
                Guidance that feels personal
              </h2>
              <p className="text-sm sm:text-base text-[#687086] mt-3 max-w-lg">
                We keep things simple: honest information, one counsellor who knows your story, and help at every step.
              </p>
            </Reveal>

            <div className="mt-8 space-y-5">
              {[
                { icon: ShieldCheck, title: "Real numbers only", desc: "Official fees, cutoffs, and placement records—no guesswork." },
                { icon: Headphones, title: "One counsellor, start to finish", desc: "Someone who remembers your goals and answers your calls." },
                { icon: BookOpen, title: "Help with every form", desc: "From applications to documents to counselling rounds." },
              ].map((f, i) => {
                const Icon = f.icon;
                return (
                  <Reveal key={f.title} delay={i * 120}>
                    <div className="flex gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-sm transition-all">
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-[#0F2A44] text-white flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base">{f.title}</h3>
                        <p className="text-sm text-[#687086] mt-0.5">{f.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. STUDENTS SPEAK — ROTATING SPOTLIGHT                       */}
      {/* ============================================================ */}
      <section className="bg-white border-y border-[#E7E9F0] py-10 sm:py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F2A44]">Students speak</span>
            <Quote className="w-9 h-9 text-amber-400 mx-auto mt-3" />
          </Reveal>

          <div className="relative min-h-[100px] sm:min-h-[84px] mt-3">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className={`absolute inset-0 transition-all duration-700 ${
                  i === activeTestimonial ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                <p className="font-display text-lg sm:text-xl font-medium leading-relaxed text-[#15182D]">
                  “{t.quote}”
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <div className="font-display font-bold text-base text-[#15182D]">{testimonial.name}</div>
            <div className="text-xs text-[#687086]">{testimonial.college}</div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-5">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => setActiveTestimonial((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="w-10 h-10 rounded-full border border-gray-200 hover:bg-[#0F2A44] hover:text-white hover:border-[#0F2A44] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === activeTestimonial ? "w-8 bg-[#0F2A44]" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next"
              onClick={() => setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length)}
              className="w-10 h-10 rounded-full border border-gray-200 hover:bg-[#0F2A44] hover:text-white hover:border-[#0F2A44] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 9. FAQ                                                       */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F2A44]">FAQ</span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#15182D] mt-2 tracking-tight">
                Questions before you apply?
              </h2>
              <p className="text-sm text-[#687086] mt-2">
                Still unsure? Talk to us—we&apos;re happy to help.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-8 space-y-2.5">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={f.q} delay={i * 60}>
                  <div className={`rounded-2xl border transition-all ${open ? "border-[#0F2A44] bg-white shadow-xs" : "border-gray-200 bg-white hover:border-gray-300"}`}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-md bg-[#0F2A44]/5 text-[#0F2A44] text-[11px] font-bold flex items-center justify-center shrink-0">
                          0{i + 1}
                        </span>
                        <span className="font-display font-semibold text-sm sm:text-base text-[#15182D]">{f.q}</span>
                      </span>
                      <ChevronDown className={`w-4 h-4 shrink-0 text-[#0F2A44] transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>
                    <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <p className="overflow-hidden px-5 pl-14 text-sm text-[#687086] leading-relaxed">
                        <span className="block pb-4">{f.a}</span>
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 10. FINAL CTA — FULL-BLEED IMAGE                             */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <Reveal>
          <div className="relative rounded-3xl overflow-hidden min-h-[220px] sm:min-h-[280px] flex items-center">
            <Image src="/images/apply/cta.jpg" alt="Student ready for college" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F2A44]/95 via-[#0F2A44]/85 to-[#0F2A44]/40" />
            <div className="relative z-10 p-6 sm:p-12 max-w-xl text-white">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Ready to take the first step?
              </h2>
              <p className="text-sm sm:text-base text-slate-200 mt-3">
                Share your details and a counsellor will call you with a shortlist that fits.
              </p>
              <a
                href="#apply-form"
                className="group inline-flex items-center gap-2 mt-6 px-6 py-3.5 rounded-xl bg-white text-[#0F2A44] text-sm font-bold hover:bg-amber-300 transition-colors"
              >
                Apply Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
