"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { SubmissionSuccessView } from "@/components/ui/submission-success-view";

const PROGRAM_TABS = [
  {
    id: "ug",
    label: "Undergraduate",
    courses: [
      "B.Tech Computer Science & Engineering",
      "B.Tech AI & Data Science",
      "BBA (Bachelor of Business Administration)",
      "BCA (Bachelor of Computer Applications)",
      "B.Sc Nursing & Allied Health",
      "BA LL.B / BBA LL.B (Integrated Law)",
    ],
  },
  {
    id: "pg",
    label: "Postgraduate",
    courses: [
      "MBA (Finance, Marketing, HR, Analytics)",
      "PGDM (AICTE Approved)",
      "M.Tech (CSE, VLSI, Structural)",
      "MCA (Master of Computer Applications)",
      "M.Sc Biotechnology & Data Science",
      "LL.M (Corporate & Constitutional Law)",
    ],
  },
  {
    id: "medical",
    label: "Medical & Pharmacy",
    courses: [
      "MBBS (NMC Recognized)",
      "BDS (Dental Surgery)",
      "B.Pharm (Bachelor of Pharmacy)",
      "Pharm.D (Doctor of Pharmacy)",
      "BPT (Physiotherapy)",
      "B.Sc Medical Lab Technology",
    ],
  },
  {
    id: "diploma",
    label: "Design & Diploma",
    courses: [
      "B.Des (UI/UX, Product, Fashion)",
      "B.Arch (Architecture)",
      "Polytechnic Diploma (CSE, Mech, Civil)",
      "Hotel Management & Culinary Arts",
      "Journalism & Mass Communication",
      "Animation & Visual Effects",
    ],
  },
];

const STATS = [
  { value: "2,500+", label: "Partner Campuses" },
  { value: "50,000+", label: "Students Guided" },
  { value: "20+", label: "Years Experience" },
  { value: "100%", label: "Verified Data" },
];

const STEPS = [
  {
    num: "01",
    title: "Submit Enquiry",
    desc: "Share your preferred course, exam score, and city.",
  },
  {
    num: "02",
    title: "Get Shortlist",
    desc: "Receive matched colleges with verified fees and cutoffs.",
  },
  {
    num: "03",
    title: "Apply & Track",
    desc: "Complete applications and document checks on time.",
  },
  {
    num: "04",
    title: "Confirm Seat",
    desc: "Lock your admission with full clarity on every step.",
  },
];

export default function ApplyLandingPage() {
  const [activeTab, setActiveTab] = useState("ug");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("Engineering (B.Tech / M.Tech)");
  const [city, setCity] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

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
      const res = await submitPublicEnquiryAction({
        fullName: fullName.trim(),
        phone: cleanPhone,
        email: email.trim() || `applicant_${cleanPhone.replace(/[^0-9]/g, "")}@aspirantvision.lead`,
        preferredLocation: city.trim() || "All India",
        currentQualification: course,
        enquiryMessage: `[Apply Landing Page] Course: ${course} | City: ${city.trim() || "Not specified"}`,
        source: "apply_landing_page",
        landingPage: "/apply",
        consentStatus: true,
      });

      if (res.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(res.error || "Unable to submit. Please try again.");
      }
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentTab = PROGRAM_TABS.find((t) => t.id === activeTab) || PROGRAM_TABS[0];

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#15182D]">
      {/* 1. SPLIT HERO WITH INLINE APPLICATION FORM */}
      <section
        id="apply-form"
        className="relative bg-slate-900 text-white overflow-hidden"
      >
        <Image
          src="/images/colleges-hero.jpg"
          alt="University Campus"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/25" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Narrative & Highlights */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Admissions Open 2027–28</span>
              </span>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.12] tracking-tight">
                Apply to Top Colleges Across India With Confidence
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
                Compare verified fees, NIRF rankings, and entrance cutoffs across 2,500+ universities—and get personalised guidance from our counsellors.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 max-w-xl">
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                  <Award className="w-5 h-5 text-amber-300 mb-1.5" />
                  <div className="text-xs font-bold text-white">NAAC &amp; NIRF</div>
                  <div className="text-[11px] text-slate-300">Verified rankings</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                  <Building2 className="w-5 h-5 text-emerald-300 mb-1.5" />
                  <div className="text-xs font-bold text-white">2,500+ Campuses</div>
                  <div className="text-[11px] text-slate-300">Pan-India options</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                  <ShieldCheck className="w-5 h-5 text-sky-300 mb-1.5" />
                  <div className="text-xs font-bold text-white">Clear Guidance</div>
                  <div className="text-[11px] text-slate-300">Dedicated support</div>
                </div>
              </div>
            </div>

            {/* Right: Inline Application Form */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden text-[#15182D] max-w-md lg:ml-auto border border-gray-200/80">
                <div className="bg-[#0A192F] px-6 py-4 text-white">
                  <h2 className="font-display font-bold text-lg text-white">
                    Start Your Application
                  </h2>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Share your details for college shortlisting &amp; counselling
                  </p>
                </div>

                <div className="p-5 sm:p-6">
                  {submitted ? (
                    <SubmissionSuccessView
                      compact={true}
                      title="Application Logged!"
                      quote="Our counsellor will reach out shortly with matching colleges and fee details."
                      onReset={() => setSubmitted(false)}
                      whatsappMessage={`Hello Aspirant Vision, I just applied for ${course}.`}
                    />
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3.5">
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
                          placeholder="Full Name *"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-xs sm:text-sm bg-[#FAFBFD] focus:bg-white"
                        />
                      </div>

                      <div className="flex rounded-xl border border-gray-200 bg-[#FAFBFD] focus-within:bg-white focus-within:border-[#0F2A44] overflow-hidden">
                        <span className="px-3 py-2.5 text-xs font-bold text-gray-500 border-r border-gray-200 bg-gray-50 flex items-center">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          placeholder="Mobile Number *"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3 py-2.5 outline-none text-xs sm:text-sm bg-transparent"
                        />
                      </div>

                      <div className="relative">
                        <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="email"
                          placeholder="Email Address (Optional)"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-xs sm:text-sm bg-[#FAFBFD] focus:bg-white"
                        />
                      </div>

                      <div className="relative">
                        <GraduationCap className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={course}
                          onChange={(e) => setCourse(e.target.value)}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-xs sm:text-sm bg-[#FAFBFD] focus:bg-white cursor-pointer"
                        >
                          <option value="Engineering (B.Tech / M.Tech)">Engineering (B.Tech / M.Tech)</option>
                          <option value="Management (MBA / PGDM)">Management (MBA / PGDM)</option>
                          <option value="Medical & Allied Health">Medical &amp; Allied Health</option>
                          <option value="Law (BA LL.B / LL.M)">Law (BA LL.B / LL.M)</option>
                          <option value="Design & Architecture">Design &amp; Architecture</option>
                        </select>
                      </div>

                      <div className="relative">
                        <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          placeholder="Preferred City / State"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-xs sm:text-sm bg-[#FAFBFD] focus:bg-white"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 rounded-xl bg-[#0F2A44] hover:bg-[#1a3a5c] text-white text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Application</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS RIBBON */}
      <div className="bg-[#0A192F] text-white border-t border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 divide-x divide-white/10 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {s.value}
                </div>
                <div className="text-xs text-slate-300 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. PROGRAMS EXPLORER */}
      <section className="py-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#15182D]">
            Programs &amp; Streams Available
          </h2>
          <p className="text-xs sm:text-sm text-[#687086] mt-1">
            Explore accredited degree programs across India&apos;s leading universities.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {PROGRAM_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#0F2A44] text-white"
                  : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentTab.courses.map((item) => (
            <div
              key={item}
              className="p-4 rounded-xl bg-white border border-gray-200/90 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-[#0F2A44]/5 text-[#0F2A44] flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#15182D]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 4-STEP ADMISSION PROCESS */}
      <section className="py-10 bg-white border-y border-[#E7E9F0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#15182D]">
                Simple 4-Step Admission Process
              </h2>
            </div>
            <Link
              href="/colleges"
              className="text-xs font-semibold text-[#0F2A44] hover:underline inline-flex items-center gap-1"
            >
              <span>Browse Colleges</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((s) => (
              <div
                key={s.num}
                className="p-5 rounded-2xl bg-[#FAFBFD] border border-gray-200/90 space-y-2"
              >
                <span className="inline-flex w-8 h-8 rounded-full bg-[#0F2A44] text-white text-xs font-bold items-center justify-center">
                  {s.num}
                </span>
                <h3 className="font-display font-bold text-base text-[#15182D]">
                  {s.title}
                </h3>
                <p className="text-xs text-[#687086] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY APPLY WITH US */}
      <section className="py-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#15182D]">
            Why Students Choose Aspirant Vision
          </h2>
          <p className="text-xs sm:text-sm text-[#687086] mt-1">
            Structured support from shortlisting to final admission.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: ShieldCheck,
              title: "Verified Cutoffs & Fees",
              desc: "Compare official tuition, hostel costs, and previous-year cutoffs before applying.",
            },
            {
              icon: CheckCircle2,
              title: "Dedicated Counsellor",
              desc: "Get personalised guidance matched to your entrance score, budget, and city.",
            },
            {
              icon: Phone,
              title: "End-to-End Tracking",
              desc: "Stay updated on form deadlines, document checks, and counselling rounds.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white border border-gray-200/90 space-y-3 hover:shadow-sm transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0F2A44]/5 text-[#0F2A44] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-[#15182D]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#687086] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. STUDENTS SPEAK */}
      <section className="py-10 bg-white border-t border-[#E7E9F0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#15182D]">
              Students Speak
            </h2>
            <p className="text-xs sm:text-sm text-[#687086] mt-1">
              Hear from students who found their right college with Aspirant Vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                name: "Priya Sharma",
                college: "BITS Pilani • B.Tech CSE",
                quote: "Comparing branch cutoffs and fees in one place made my decision clear and stress-free.",
              },
              {
                name: "Rahul Mehta",
                college: "XLRI Jamshedpur • MBA",
                quote: "The counsellor helped me shortlist the right B-schools and prepare for my interviews.",
              },
              {
                name: "Ankita Patra",
                college: "KIIT University • AI & DS",
                quote: "Walking my parents through the official fee structure gave us complete confidence.",
              },
            ].map((s) => (
              <div
                key={s.name}
                className="p-6 rounded-2xl bg-[#FAFBFD] border border-gray-200/90 space-y-3"
              >
                <p className="text-xs sm:text-[13px] text-[#4B5563] leading-relaxed">
                  &ldquo;{s.quote}&rdquo;
                </p>
                <div className="pt-2 border-t border-gray-200/70">
                  <div className="font-display font-bold text-sm text-[#15182D]">
                    {s.name}
                  </div>
                  <div className="text-[11px] text-[#687086]">{s.college}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CTA */}
      <section className="pb-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0F2A44] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Ready to Start Your Admission?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Fill out the application form above to connect with our counsellors.
            </p>
          </div>
          <a
            href="#apply-form"
            className="px-6 py-3 rounded-xl bg-white text-[#0F2A44] hover:bg-slate-100 text-xs sm:text-sm font-bold transition-colors shrink-0 inline-flex items-center gap-2"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
