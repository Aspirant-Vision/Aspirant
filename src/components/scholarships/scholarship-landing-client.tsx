"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  HeartHandshake,
  Loader2,
  MapPin,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
  Mail,
  Building2,
  Calendar,
  BookOpen,
} from "lucide-react";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { SubmissionSuccessView } from "@/components/ui/submission-success-view";
import { cn } from "@/lib/utils";

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi NCR",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Chandigarh",
  "Puducherry",
  "Other",
];

const EDUCATION_LEVELS = [
  "Class 12 (Passed / Appearing)",
  "Undergraduate Final Year",
  "Graduate (Completed)",
  "Diploma Holder",
  "Working Professional",
];

const COURSE_OPTIONS = [
  "MBA / PGDM",
  "B.Tech / Engineering",
  "BBA / B.Com / B.Sc",
  "BCA / MCA",
  "Medical / Pharmacy / Allied",
  "Law (BA LL.B / LL.M)",
  "Design & Architecture",
  "Other / Not Sure Yet",
];

const INCOME_BRACKETS = [
  "Below ₹3 Lakh / yr",
  "₹3 Lakh – ₹6 Lakh / yr",
  "₹6 Lakh – ₹10 Lakh / yr",
  "Above ₹10 Lakh / yr",
  "Prefer not to say",
];

const SCHOLARSHIP_TYPES = [
  "Merit-Based Scholarship",
  "Need-Based Financial Aid",
  "Women in Education Grant",
  "Sports & Cultural Award",
  "General Scholarship Assessment",
];

const BENEFITS = [
  {
    icon: Award,
    title: "Real Tuition Relief",
    desc: "Fee waivers from 15% up to 100% on eligible programs.",
  },
  {
    icon: HeartHandshake,
    title: "Honest Guidance",
    desc: "One-on-one help matching your profile to real schemes.",
  },
  {
    icon: Building2,
    title: "Trusted Partner Colleges",
    desc: "Apply across verified campuses in India.",
  },
  {
    icon: ShieldCheck,
    title: "No Document Upload",
    desc: "Just share your basic academic details — simple and quick.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Share your details",
    desc: "Fill out the quick form with your academic score and goal.",
  },
  {
    n: "02",
    title: "Eligibility check",
    desc: "Our team reviews matching merit and need-based schemes.",
  },
  {
    n: "03",
    title: "Talk to an advisor",
    desc: "Get clear fee breakdowns and college options on a call.",
  },
  {
    n: "04",
    title: "Claim your waiver",
    desc: "Complete admission formalities with your scholarship applied.",
  },
];

const FAQS = [
  {
    q: "Do I need to upload any documents right now?",
    a: "No. This form only asks for your basic contact and academic details. You can share documents later directly with the college when you confirm admission.",
  },
  {
    q: "Who can apply for these scholarships?",
    a: "Any student applying for undergraduate or postgraduate programs (MBA, PGDM, B.Tech, BBA, Medical, Law, or Design) can apply for an eligibility check.",
  },
  {
    q: "Is there any fee to apply through Aspirant Vision?",
    a: "No. Checking your scholarship eligibility and speaking with our advisor is completely free.",
  },
  {
    q: "How soon will someone reach out to me?",
    a: "Usually within a few working hours after you submit your details.",
  },
];

interface ScholarshipItem {
  id: string;
  name: string;
  slug?: string | null;
  category?: string | null;
  scholarship_amount?: number | null;
  application_deadline?: string | null;
  description?: string | null;
  eligibility?: string | null;
  colleges?: { name?: string | null; city?: string | null; state?: string | null } | null;
}

interface ScholarshipLandingClientProps {
  scholarships: ScholarshipItem[];
  colleges: Array<{ id: string; name: string; city?: string | null; state?: string | null; logo_url?: string | null }>;
}

export function ScholarshipLandingClient({
  scholarships,
  colleges,
}: ScholarshipLandingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Versatile Data-Only Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSchemeName, setSelectedSchemeName] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [educationLevel, setEducationLevel] = useState(EDUCATION_LEVELS[0]);
  const [marks10th, setMarks10th] = useState("");
  const [marks12th, setMarks12th] = useState("");
  const [gradScore, setGradScore] = useState("");
  const [targetCourse, setTargetCourse] = useState(COURSE_OPTIONS[0]);
  const [scholarshipType, setScholarshipType] = useState(SCHOLARSHIP_TYPES[0]);
  const [preferredCollege, setPreferredCollege] = useState("");
  const [incomeBracket, setIncomeBracket] = useState(INCOME_BRACKETS[4]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    for (const s of scholarships) {
      if (s.category && s.category.trim()) set.add(s.category.trim());
    }
    return Array.from(set);
  }, [scholarships]);

  const filteredScholarships = useMemo(() => {
    if (selectedCategory === "All") return scholarships;
    return scholarships.filter(
      (s) => (s.category || "").trim().toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [scholarships, selectedCategory]);

  const openApplyModal = (schemeTitle = "") => {
    setSelectedSchemeName(schemeTitle);
    if (schemeTitle) {
      setScholarshipType(schemeTitle);
    } else {
      setScholarshipType(SCHOLARSHIP_TYPES[0]);
    }
    setErrorMsg(null);
    setIsSuccess(false);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanPhone = phone.replace(/[^\d+]/g, "").trim();
    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (cleanPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!city.trim() || !stateName.trim()) {
      setErrorMsg("Please enter your city and select your state.");
      return;
    }
    if (!marks10th.trim() || !marks12th.trim()) {
      setErrorMsg("Please enter both your 10th and 12th marks.");
      return;
    }

    setIsSubmitting(true);
    try {
      const combinedLocation = `${city.trim()}, ${stateName.trim()}`;
      const details = [
        `Scholarship: ${selectedSchemeName || scholarshipType}`,
        `Course: ${targetCourse}`,
        `Education: ${educationLevel}`,
        `10th Marks: ${marks10th.trim()}`,
        `12th Marks: ${marks12th.trim()}`,
        gradScore.trim() ? `Graduation/Latest: ${gradScore.trim()}` : "",
        preferredCollege.trim() ? `Preferred College: ${preferredCollege.trim()}` : "",
        `Family Income: ${incomeBracket}`,
        `Location: ${combinedLocation}`,
      ]
        .filter(Boolean)
        .join(" | ");

      const res = await submitPublicEnquiryAction({
        fullName: fullName.trim(),
        phone: cleanPhone,
        email:
          email.trim() || `scholar_${cleanPhone.replace(/[^0-9]/g, "")}@aspirantvision.lead`,
        preferredLocation: combinedLocation,
        currentQualification: `${educationLevel} (10th: ${marks10th.trim()}, 12th: ${marks12th.trim()})`,
        enquiryMessage: `[Scholarship Application] ${details}`,
        source: "scholarships_page",
        landingPage: "/scholarships",
        consentStatus: true,
      });

      if (!res.success) {
        setErrorMsg(res.error?.message || "Unable to submit right now. Please try again.");
      } else {
        setIsSuccess(true);
      }
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#15182D] overflow-x-clip">
      {/* ============================================================ */}
      {/* 1. HERO SECTION (Clean background image, no blue shadow)     */}
      {/* ============================================================ */}
      <section className="relative bg-neutral-900 text-white overflow-hidden">
        <Image
          src="/images/scholarships/hero_campus_dusk.jpg"
          alt="University campus at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/35 backdrop-blur-sm border border-white/25 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Aspirant Vision • Scholarships 2027</span>
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-white tracking-tight leading-[1.06] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                Your Dream Degree.
                <br />
                Real Support.
                <br />
                <span className="text-[#FF4D58]">Zero Barriers.</span>
              </h1>

              <p className="text-sm sm:text-base text-white/95 max-w-xl leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                Apply for merit scholarships and tuition fee waivers across trusted colleges in India. Just share your basic details — no document upload required.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openApplyModal()}
                  className="px-6 py-3.5 rounded-xl bg-[#E31E2B] hover:bg-[#c81420] text-white text-sm font-bold inline-flex items-center gap-2 shadow-lg cursor-pointer transition-colors"
                >
                  <span>Apply for Scholarship</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#schemes"
                  className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/35 text-white text-sm font-semibold transition-colors"
                >
                  Browse Schemes
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 max-w-md border-t border-white/25">
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    100%
                  </div>
                  <div className="text-[11px] text-white/85 mt-0.5">Up to full waiver</div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    No Docs
                  </div>
                  <div className="text-[11px] text-white/85 mt-0.5">Data-only form</div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    Free
                  </div>
                  <div className="text-[11px] text-white/85 mt-0.5">Eligibility check</div>
                </div>
              </div>
            </div>

            {/* Right Clean Graduate Portrait Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[420px] aspect-[4/3] rounded-3xl overflow-hidden border-2 border-white/40 shadow-2xl">
                <Image
                  src="/images/scholarships/graduate_portrait.jpg"
                  alt="Indian university graduate smiling with diploma"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 text-[#15182D] shadow-lg flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E31E2B]">
                      Merit &amp; Need-Based
                    </p>
                    <p className="font-display font-bold text-xs sm:text-sm">
                      2027–28 Applications Open
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. SIMPLE TRUST STRIP                                        */}
      {/* ============================================================ */}
      <div className="bg-white border-b border-[#E7E9F0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm font-semibold text-[#15182D]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#E31E2B] shrink-0" />
            <span>Quick 2-minute form</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#E31E2B] shrink-0" />
            <span>No document upload needed</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#E31E2B] shrink-0" />
            <span>Verified partner colleges</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#E31E2B] shrink-0" />
            <span>Zero hidden fees</span>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. HUMANIZED OVERVIEW + BENEFITS CARD                        */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E31E2B]">
              — About The Programme
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#15182D] tracking-tight leading-tight">
              A scholarship that supports your ambition.
            </h2>
            <p className="text-sm sm:text-base text-[#687086] leading-relaxed max-w-lg">
              Good talent shouldn&apos;t pause because of high tuition fees. Tell us where you want to study and how you&apos;ve performed so far — we&apos;ll help match you with real waivers and grants.
            </p>

            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#E7E9F0] shadow-sm">
              <Image
                src="/images/scholarships/students_commons.jpg"
                alt="Students collaborating on campus"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl border border-[#E7E9F0] p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#E31E2B]">
                  What You Get
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#15182D] mt-1">
                  Simple, honest support
                </h3>
              </div>

              <div className="space-y-4">
                {BENEFITS.map((b) => {
                  const Icon = b.icon;
                  return (
                    <div
                      key={b.title}
                      className="flex items-start gap-4 p-3.5 rounded-2xl bg-[#F7F8FC] border border-[#E7E9F0]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-red-50 text-[#E31E2B] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-sm text-[#15182D]">
                          {b.title}
                        </h4>
                        <p className="text-xs text-[#687086] mt-0.5 leading-relaxed">
                          {b.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex items-center justify-between gap-4 border-t border-gray-100">
                <span className="text-xs text-[#687086] font-medium">
                  No paperwork upfront
                </span>
                <button
                  type="button"
                  onClick={() => openApplyModal()}
                  className="text-xs sm:text-sm font-bold text-[#E31E2B] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Check Eligibility</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. LIVE SCHOLARSHIP SCHEMES (MANAGED FROM /admin/scholarships) */}
      {/* ============================================================ */}
      <section
        id="schemes"
        className="scroll-mt-24 bg-white border-y border-[#E7E9F0] py-14 sm:py-16"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E31E2B]">
                — Open Schemes
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight mt-1">
                Available Scholarships
              </h2>
            </div>

            {categories.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer",
                      selectedCategory === cat
                        ? "bg-[#0F2A44] text-white border-[#0F2A44]"
                        : "bg-[#F7F8FC] text-[#475569] border-[#E7E9F0] hover:border-[#0F2A44]/40"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredScholarships.length === 0 ? (
            <div className="rounded-3xl border border-[#E7E9F0] bg-[#F7F8FC] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-xl">
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#E31E2B] flex items-center justify-center shrink-0 border border-red-100">
                  <Award className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#15182D]">
                    General Scholarship Assessment is Open
                  </h3>
                  <p className="text-xs sm:text-sm text-[#687086] leading-relaxed">
                    Share your 10th &amp; 12th marks and preferred course — we&apos;ll match you with active tuition waivers across our partner colleges.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openApplyModal("General Scholarship Assessment")}
                className="px-6 py-3 rounded-xl bg-[#E31E2B] hover:bg-[#c81420] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer shrink-0 transition-colors shadow-md"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredScholarships.map((s) => (
                <div
                  key={s.id}
                  className="rounded-2xl border border-[#E7E9F0] bg-[#FAFBFD] hover:bg-white hover:border-[#0F2A44]/35 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-[#E31E2B] text-[10px] font-bold uppercase tracking-wider border border-red-100">
                        {s.category || "Scholarship"}
                      </span>
                      {s.application_deadline && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#687086]">
                          <Calendar className="w-3 h-3" />
                          {new Date(s.application_deadline).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-base sm:text-lg text-[#15182D] leading-snug">
                      {s.name}
                    </h3>

                    {s.colleges?.name && (
                      <p className="text-xs font-medium text-[#0F2A44] flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{s.colleges.name}</span>
                      </p>
                    )}

                    {(s.description || s.eligibility) && (
                      <p className="text-xs text-[#687086] line-clamp-2 leading-relaxed">
                        {s.description || s.eligibility}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-gray-200/70 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#687086] font-semibold block">
                        Award Value
                      </span>
                      <span className="font-display font-extrabold text-sm text-emerald-700">
                        {s.scholarship_amount && s.scholarship_amount > 0
                          ? `₹${Number(s.scholarship_amount).toLocaleString("en-IN")}`
                          : "Fee Waiver"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openApplyModal(s.name)}
                      className="px-4 py-2 rounded-xl bg-[#E31E2B] hover:bg-[#c81420] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. SCHOLARSHIP TRACKS (Editorial Photo Cards)                */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#E31E2B]">
            — Two Ways To Qualify
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight mt-1">
            Find the support that fits your story
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Merit-Based Scholarships */}
          <div className="group bg-white rounded-3xl border border-[#E7E9F0] overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col">
            <div className="relative h-60 sm:h-64 w-full overflow-hidden">
              <Image
                src="/images/scholarships/merit_library_study.jpg"
                alt="Student studying in a modern university library"
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#0F2A44] text-[11px] font-bold shadow-sm">
                Merit-Based
              </span>
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#15182D]">
                  Rewarding strong academics
                </h3>
                <p className="text-sm text-[#687086] leading-relaxed">
                  Performed well in 10th, 12th, or graduation? You could qualify for merit waivers ranging from 15% up to 100% of tuition fees.
                </p>
              </div>
              <div className="pt-2 flex items-center justify-between border-t border-gray-100">
                <span className="text-xs font-semibold text-[#687086]">
                  10th &amp; 12th marks considered
                </span>
                <button
                  type="button"
                  onClick={() => openApplyModal("Merit-Based Scholarship")}
                  className="text-xs sm:text-sm font-bold text-[#E31E2B] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Apply for Merit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Need-Based & Guided Support */}
          <div className="group bg-white rounded-3xl border border-[#E7E9F0] overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col">
            <div className="relative h-60 sm:h-64 w-full overflow-hidden">
              <Image
                src="/images/scholarships/counselor_mentorship.jpg"
                alt="Academic counselor guiding a student"
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#0F2A44] text-[11px] font-bold shadow-sm">
                Need-Based &amp; Guided
              </span>
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#15182D]">
                  Real guidance for your budget
                </h3>
                <p className="text-sm text-[#687086] leading-relaxed">
                  Speak with an advisor who listens to your family&apos;s budget and helps you discover genuine fee concessions and flexible payment options.
                </p>
              </div>
              <div className="pt-2 flex items-center justify-between border-t border-gray-100">
                <span className="text-xs font-semibold text-[#687086]">
                  1-on-1 free consultation
                </span>
                <button
                  type="button"
                  onClick={() => openApplyModal("Need-Based Financial Aid")}
                  className="text-xs sm:text-sm font-bold text-[#E31E2B] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Apply for Aid</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5B. PARTNER COLLEGES STRIP (COMPACT)                         */}
      {/* ============================================================ */}
      {colleges.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E31E2B]">
                — Partner Campuses
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight mt-1">
                Explore your dream colleges
              </h2>
            </div>
            <Link
              href="/colleges"
              className="text-xs font-bold text-[#0F2A44] hover:text-[#E31E2B] inline-flex items-center gap-1 shrink-0"
            >
              <span>All colleges</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div
            className={cn(
              "grid grid-cols-1 sm:grid-cols-2 gap-4",
              colleges.length <= 3
                ? "lg:grid-cols-3"
                : colleges.length === 4
                ? "lg:grid-cols-4"
                : "lg:grid-cols-5"
            )}
          >
            {colleges.slice(0, 5).map((col) => (
              <div
                key={col.id}
                className="bg-white rounded-2xl border border-[#E7E9F0] hover:border-[#0F2A44]/35 p-5 flex items-center justify-between gap-4 transition-all hover:shadow-md"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-[#F7F8FC] border border-[#E7E9F0] relative overflow-hidden flex items-center justify-center shrink-0">
                    {col.logo_url ? (
                      <Image
                        src={col.logo_url}
                        alt={col.name}
                        fill
                        sizes="48px"
                        className="object-contain p-1.5"
                      />
                    ) : (
                      <Building2 className="w-5 h-5 text-[#0F2A44]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-[#15182D] truncate leading-snug">
                      {col.name}
                    </p>
                    {col.city && (
                      <p className="text-xs text-[#687086] mt-0.5 truncate">{col.city}</p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPreferredCollege(col.name);
                    openApplyModal(`Scholarship at ${col.name}`);
                  }}
                  className="px-3.5 py-2 rounded-lg bg-red-50 hover:bg-[#E31E2B] text-[#E31E2B] hover:text-white text-xs font-bold cursor-pointer shrink-0 transition-colors"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* 6. 4-STEP FLOW                                               */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#E31E2B]">
            — How It Works
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight mt-1">
            From your first form to your fee waiver.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((st) => (
            <div
              key={st.n}
              className="bg-white rounded-2xl border border-[#E7E9F0] p-5 space-y-2.5"
            >
              <span className="inline-flex w-8 h-8 rounded-lg bg-[#0F2A44] text-white text-xs font-extrabold items-center justify-center">
                {st.n}
              </span>
              <h3 className="font-display font-bold text-sm sm:text-base text-[#15182D]">
                {st.title}
              </h3>
              <p className="text-xs text-[#687086] leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6B. WHO CAN APPLY (ELIGIBILITY SNAPSHOT)                     */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="bg-white rounded-3xl border border-[#E7E9F0] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E31E2B]">
                — Who Can Apply
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#15182D] tracking-tight mt-1">
                Open to students across streams
              </h2>
            </div>
            <span className="text-xs text-[#687086] font-medium">
              UG, PG, MBA, Engineering &amp; more
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: GraduationCap,
                title: "Class 12 Students",
                desc: "Passed or appearing in 2027 board exams.",
              },
              {
                icon: Users,
                title: "Graduates & MBA",
                desc: "Planning MBA, PGDM, or master's programs.",
              },
              {
                icon: Award,
                title: "High Scorers",
                desc: "Strong 10th & 12th marks boost waiver odds.",
              },
              {
                icon: HeartHandshake,
                title: "Deserving Families",
                desc: "Need-based fee relief for lower-income homes.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-[#F7F8FC] border border-[#E7E9F0] space-y-2"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E7E9F0] text-[#0F2A44] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-bold text-sm text-[#15182D]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#687086] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. CRIMSON CTA BANNER                                        */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="rounded-3xl bg-gradient-to-r from-[#C81420] to-[#E31E2B] text-white p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/80">
              Take The Next Step
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Ready to check your scholarship eligibility?
            </h2>
            <p className="text-xs sm:text-sm text-white/90">
              No document uploads. Share your details once and hear back from our team.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openApplyModal()}
            className="px-6 py-3.5 rounded-xl bg-[#0F2A44] hover:bg-[#1a3a5c] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-md"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. BALANCED 2-COLUMN FAQ SECTION (All closed by default)     */}
      {/* ============================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E31E2B]">
              — FAQ
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight leading-tight">
              Questions, answered.
            </h2>
            <p className="text-sm text-[#687086] leading-relaxed">
              Quick answers before you submit your details. Still unsure? Reach out after filling the form and an advisor will guide you.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={cn(
                    "bg-white rounded-2xl border transition-all overflow-hidden",
                    isOpen
                      ? "border-[#E31E2B]/40 shadow-sm"
                      : "border-[#E7E9F0] hover:border-gray-300"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display font-bold text-sm sm:text-[15px] text-[#15182D]">
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors",
                        isOpen
                          ? "bg-red-50 text-[#E31E2B]"
                          : "bg-[#F7F8FC] text-[#687086]"
                      )}
                    >
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-[#687086] leading-relaxed border-t border-gray-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 9. VERSATILE DATA-ONLY SCHOLARSHIP APPLICATION MODAL         */}
      {/* ============================================================ */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-gray-100 overflow-hidden text-[#15182D] flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header (Clean campus photo, neutral dark scrim) */}
            <div className="relative h-24 sm:h-28 w-full shrink-0 overflow-hidden bg-neutral-900">
              <Image
                src="/images/scholarships/hero_campus_dusk.jpg"
                alt="Scholarship Application"
                fill
                sizes="620px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/55" />

              <div className="relative z-10 h-full px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    No Document Upload Required
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-white leading-tight truncate mt-0.5">
                    {selectedSchemeName || "Scholarship Application"}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#15182D] flex items-center justify-center transition-colors shrink-0 cursor-pointer border border-white/30"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-5 sm:p-6 flex-1">
              {isSuccess ? (
                <SubmissionSuccessView
                  title="Application Submitted!"
                  quote="Thank you! Our team will review your details and contact you with matching scholarship options."
                  onClose={() => {
                    setIsSuccess(false);
                    setIsModalOpen(false);
                  }}
                  whatsappMessage={`Hello Aspirant Vision, I just applied for ${
                    selectedSchemeName || scholarshipType
                  } (${targetCourse}).`}
                />
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-[#C81420] font-semibold">
                      {errorMsg}
                    </div>
                  )}

                  {/* Group 1: Personal & Location */}
                  <div className="space-y-3">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#687086]">
                      Personal Details
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            required
                            placeholder="Full Name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          WhatsApp / Mobile *
                        </label>
                        <div className="flex rounded-xl border border-gray-200 bg-[#FAFBFD] focus-within:bg-white focus-within:border-[#0F2A44] overflow-hidden">
                          <span className="px-2.5 py-2.5 text-xs font-bold text-gray-500 bg-gray-100 border-r border-gray-200 flex items-center">
                            +91
                          </span>
                          <input
                            type="tel"
                            required
                            placeholder="10-digit number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-3 py-2.5 text-xs sm:text-sm outline-none bg-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          City *
                        </label>
                        <div className="relative">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            required
                            placeholder="Enter City"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          State *
                        </label>
                        <select
                          required
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          className="w-full pl-3 pr-8 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white cursor-pointer"
                        >
                          <option value="">Select State</option>
                          {INDIAN_STATES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Group 2: Academic Marks (10th, 12th, Latest) */}
                  <div className="space-y-3 pt-3 border-t border-gray-100">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#687086]">
                      Academic Details
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          10th Marks (%) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 88%"
                          value={marks10th}
                          onChange={(e) => setMarks10th(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          12th Marks (%) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 84%"
                          value={marks12th}
                          onChange={(e) => setMarks12th(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Current Education *
                        </label>
                        <select
                          required
                          value={educationLevel}
                          onChange={(e) => setEducationLevel(e.target.value)}
                          className="w-full pl-3 pr-8 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white cursor-pointer"
                        >
                          {EDUCATION_LEVELS.map((lvl) => (
                            <option key={lvl} value={lvl}>
                              {lvl}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Graduation % / CGPA{" "}
                          <span className="font-normal text-gray-400">(optional)</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 78% or 8.1 CGPA"
                          value={gradScore}
                          onChange={(e) => setGradScore(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Group 3: Preferences */}
                  <div className="space-y-3 pt-3 border-t border-gray-100">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#687086]">
                      Scholarship Preference
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Preferred Course *
                        </label>
                        <select
                          required
                          value={targetCourse}
                          onChange={(e) => setTargetCourse(e.target.value)}
                          className="w-full pl-3 pr-8 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white cursor-pointer"
                        >
                          {COURSE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Scholarship Category *
                        </label>
                        <select
                          required
                          value={scholarshipType}
                          onChange={(e) => setScholarshipType(e.target.value)}
                          className="w-full pl-3 pr-8 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white cursor-pointer"
                        >
                          {selectedSchemeName && !SCHOLARSHIP_TYPES.includes(selectedSchemeName) && (
                            <option value={selectedSchemeName}>{selectedSchemeName}</option>
                          )}
                          {SCHOLARSHIP_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Preferred College{" "}
                          <span className="font-normal text-gray-400">(optional)</span>
                        </label>
                        <input
                          type="text"
                          placeholder="College name if decided"
                          value={preferredCollege}
                          onChange={(e) => setPreferredCollege(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Family Income Bracket
                        </label>
                        <select
                          value={incomeBracket}
                          onChange={(e) => setIncomeBracket(e.target.value)}
                          className="w-full pl-3 pr-8 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-[#0F2A44] bg-[#FAFBFD] focus:bg-white cursor-pointer"
                        >
                          {INCOME_BRACKETS.map((inc) => (
                            <option key={inc} value={inc}>
                              {inc}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-[#E31E2B] hover:bg-[#c81420] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 shadow-md transition-colors mt-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Scholarship Application</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-gray-500 flex items-center justify-center gap-1.5 pt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>No document uploads needed. Your data stays private.</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
