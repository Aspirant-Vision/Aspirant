"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  Newspaper,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import type { SanityExamDocument } from "@/lib/exams/data";

interface EntranceExamTile {
  id: string;
  name: string;
  stream: string;
  image: string;
}

const ENTRANCE_EXAMS: EntranceExamTile[] = [
  { id: "cat", name: "CAT", stream: "Management (MBA / PGDM)", image: "/images/disciplines/management.jpg" },
  { id: "xat", name: "XAT", stream: "Management (MBA / PGDM)", image: "/images/featured_college.webp" },
  { id: "ojee", name: "OJEE", stream: "Engineering & Management", image: "/images/about/evo3.jpg" },
  { id: "jee-main", name: "JEE Main", stream: "Engineering (B.Tech / B.E.)", image: "/images/disciplines/engineering.jpg" },
  { id: "neet-ug", name: "NEET UG", stream: "Medical & Healthcare", image: "/images/disciplines/medical.jpg" },
  { id: "clat", name: "CLAT", stream: "Law (BA LL.B / LL.M)", image: "/images/disciplines/law.jpg" },
  { id: "bitsat", name: "BITSAT", stream: "Engineering (B.Tech)", image: "/images/about/evo4.jpg" },
  { id: "cuet", name: "CUET", stream: "UG & PG Programs", image: "/images/auth/campus_modern.jpg" },
  { id: "mat", name: "MAT", stream: "Management (MBA / PGDM)", image: "/images/blogs/guide-courses.jpg" },
  { id: "snap", name: "SNAP", stream: "Management (MBA)", image: "/images/feature_college.webp" },
  { id: "cmat", name: "CMAT", stream: "Management (MBA / PGDM)", image: "/images/auth/campus_library.jpg" },
  { id: "wbjee", name: "WBJEE", stream: "Engineering & Pharmacy", image: "/images/blogs/guide-college.jpg" },
];

const SHOWCASE_IMAGES = [
  {
    src: "/images/1 on 1.webp",
    title: "1-on-1 Exam Counselling",
    caption: "Shortlist colleges matched to your score",
  },
  {
    src: "/images/verified fee & cutoff.webp",
    title: "Verified Fee & Cutoff Clarity",
    caption: "Transparent guidance across campuses",
  },
  {
    src: "/images/end to end application.webp",
    title: "End-to-End Application Help",
    caption: "From form filling to admission formalities",
  },
];

export function MentorDeskClient({ exams = [] }: { exams?: SanityExamDocument[] }) {
  const [selectedExam, setSelectedExam] = useState<EntranceExamTile | null>(null);
  const [showModalForm, setShowModalForm] = useState(false);
  const [preFooterExamId, setPreFooterExamId] = useState<string>(ENTRANCE_EXAMS[0].id);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [score, setScore] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const matchedExamDoc = useMemo(() => {
    if (!selectedExam) return null;
    const key = selectedExam.id.toLowerCase();
    const label = selectedExam.name.toLowerCase();
    return (
      exams.find(
        (doc) =>
          doc.slug?.toLowerCase().includes(key) ||
          doc.shortName?.toLowerCase() === label ||
          doc.title?.toLowerCase().includes(label)
      ) || null
    );
  }, [selectedExam, exams]);

  const openExamModal = (exam: EntranceExamTile) => {
    setSelectedExam(exam);
    setShowModalForm(false);
    setErrorMessage(null);
    setIsSuccess(false);
  };

  const submitEnquiryForExam = async (exam: EntranceExamTile) => {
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
      const resolvedEmail =
        email.trim() || `applicant_${cleanPhone.replace(/[^0-9]/g, "")}@aspirantvision.lead`;

      const res = await submitPublicEnquiryAction({
        fullName: fullName.trim(),
        phone: cleanPhone,
        email: resolvedEmail,
        preferredLocation: "Mentor Desk",
        currentQualification: `${exam.name} (${exam.stream})`,
        enquiryMessage: `[Mentor Desk] Entrance Exam: ${exam.name} | Stream: ${exam.stream}${
          score.trim() ? ` | Score / Percentile: ${score.trim()}` : ""
        }`,
        source: "mentor_desk_exam_selector",
        landingPage: "/mentor-desk",
        consentStatus: true,
      });

      if (res.success) {
        setIsSuccess(true);
      } else {
        setErrorMessage(res.error?.message || "Could not submit your request. Please try again.");
      }
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedExam) return;
    await submitEnquiryForExam(selectedExam);
  };

  return (
    <div className="bg-[#F7F8FC] min-h-screen text-[#15182D]">
      {/* 1. CLEAN HERO */}
      <section className="relative overflow-hidden bg-neutral-900 text-white">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/Mentor Desk Hero.webp"
            alt="Mentor Desk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mentor Desk</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-[1.12] tracking-tight">
              Connect With a{" "}
              <span className="text-[#FF4D58]">Counsellor</span>
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Select your entrance exam below and share your details to get 1-on-1 college guidance.
            </p>
          </div>
        </div>
      </section>

      {/* 3. ENTRANCE EXAM SELECTOR */}
      <section className="py-10 sm:py-14 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D]">
            Select an Exam to Connect With a Counsellor
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {ENTRANCE_EXAMS.map((exam) => (
            <button
              key={exam.id}
              type="button"
              onClick={() => openExamModal(exam)}
              className="group bg-white rounded-2xl border border-[#E7E9F0] hover:border-[#E31E2B] overflow-hidden text-left transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-24 sm:h-28 w-full bg-slate-900 overflow-hidden">
                <Image
                  src={exam.image}
                  alt={exam.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                  <span className="font-display font-extrabold text-base sm:text-lg">
                    {exam.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#687086] truncate">
                  {exam.stream}
                </span>
                <span className="text-[11px] font-bold text-[#E31E2B] shrink-0">
                  Latest News
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. DUAL-PANEL PRE-FOOTER COUNSELLING CARD */}
      <section className="pb-12 sm:pb-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#E7E9F0] shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Panel: Visual + Copy */}
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[320px] bg-slate-900 flex items-end p-6 sm:p-8 text-white">
            <Image
              src="/images/vitaly-gariev-RqR2pnTpmHA-unsplash.jpg"
              alt="Student Counselling Session"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
            <div className="relative z-10 space-y-2 max-w-md">
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white">
                Need Help Choosing the Right College?
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Speak with a counsellor for clear advice on cutoffs, fees, and admissions.
              </p>
            </div>
          </div>

          {/* Right Panel: Clean Inline Form */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center bg-[#FAFBFD]">
            {!isSuccess ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const exam =
                    ENTRANCE_EXAMS.find((ex) => ex.id === preFooterExamId) || ENTRANCE_EXAMS[0];
                  submitEnquiryForExam(exam);
                }}
                className="space-y-3.5"
              >
                <div>
                  <h4 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D]">
                    Request a Callback
                  </h4>
                  <p className="text-xs text-[#687086] mt-0.5">
                    Share your details and our counsellor will reach out shortly.
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-[#E31E2B] text-xs font-semibold">
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>
                  <div className="relative">
                    <span className="text-xs font-bold text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 select-none">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile Number"
                      className="w-full pl-11 pr-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email (Optional)"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>
                  <select
                    value={preFooterExamId}
                    onChange={(e) => setPreFooterExamId(e.target.value)}
                    aria-label="Select entrance exam"
                    className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border border-[#E7E9F0] bg-white text-[#15182D] focus:border-[#E31E2B] outline-none cursor-pointer"
                  >
                    {ENTRANCE_EXAMS.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.name} — {ex.stream}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="tactile-btn-red w-full py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Connect With Counsellor</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-display text-lg font-extrabold text-[#15182D]">
                  Request Received!
                </h4>
                <p className="text-xs text-[#687086]">
                  Thank you, <strong>{fullName}</strong>. Our counsellor will connect with you shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. EXAM LATEST NEWS HERO CARD + COUNSELLOR FORM MODAL */}
      {selectedExam && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedExam(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-[#E7E9F0] relative overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Hero News Card Header */}
            <div className="relative bg-[#0F2A44] px-6 py-7 sm:px-8 sm:py-8 text-white overflow-hidden">
              <Image
                src={matchedExamDoc?.heroImage || selectedExam.image}
                alt={matchedExamDoc?.title || selectedExam.name}
                fill
                sizes="680px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A44]/95 via-[#0F2A44]/75 to-[#0F2A44]/40" />
              <button
                type="button"
                onClick={() => setSelectedExam(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative z-10 pr-8 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E31E2B] text-white text-[10px] font-extrabold uppercase tracking-wider">
                    <Newspaper className="w-3 h-3" />
                    <span>{matchedExamDoc?.status || "Latest Update"}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 text-slate-100 text-[10px] font-bold">
                    <GraduationCap className="w-3 h-3" />
                    <span>{matchedExamDoc?.streamLabel || selectedExam.stream}</span>
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {matchedExamDoc?.title || `${selectedExam.name} Latest News & Updates`}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              {!showModalForm ? (
                <>
                  {matchedExamDoc ? (
                    <div className="space-y-4">
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {matchedExamDoc.summary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="rounded-xl bg-[#F7F8FC] border border-[#E7E9F0] p-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#687086] block">
                            Exam Date
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-[#15182D] mt-0.5 block">
                            {matchedExamDoc.examDate}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[#F7F8FC] border border-[#E7E9F0] p-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#687086] block">
                            Application Deadline
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-[#E31E2B] mt-0.5 block">
                            {matchedExamDoc.deadline}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[#F7F8FC] border border-[#E7E9F0] p-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#687086] block">
                            Conducting Body
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-[#15182D] mt-0.5 block truncate">
                            {matchedExamDoc.conductingBody}
                          </span>
                        </div>
                      </div>

                      {matchedExamDoc.importantDates?.length > 0 && (
                        <div className="rounded-2xl border border-[#E7E9F0] divide-y divide-[#E7E9F0] overflow-hidden">
                          {matchedExamDoc.importantDates.slice(0, 3).map((d, i) => (
                            <div
                              key={`${d.event}-${i}`}
                              className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs bg-white"
                            >
                              <span className="font-semibold text-[#15182D] flex items-center gap-2 min-w-0">
                                <Calendar className="w-3.5 h-3.5 text-[#E31E2B] shrink-0" />
                                <span className="truncate">{d.event}</span>
                              </span>
                              <span className="font-bold text-[#0F2A44] shrink-0">
                                {d.date}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-[#F7F8FC] border border-[#E7E9F0] p-5 text-center space-y-1.5">
                      <p className="text-sm font-bold text-[#15182D]">
                        Latest {selectedExam.name} updates coming soon
                      </p>
                      <p className="text-xs text-[#687086]">
                        Connect with our counsellor to get verified {selectedExam.name} dates, cutoffs, and college shortlists.
                      </p>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
                    {matchedExamDoc?.slug && (
                      <Link
                        href={`/exams/${matchedExamDoc.slug}`}
                        className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-[#0F2A44] hover:bg-[#1a3a5c] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>View Full Exam Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowModalForm(true)}
                      className="tactile-btn-red w-full sm:flex-1 py-3 px-4 rounded-xl text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Talk to Counsellor</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : !isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {errorMessage && (
                    <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-[#E31E2B] text-xs font-semibold">
                      {errorMessage}
                    </div>
                  )}

                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>

                  <div className="relative">
                    <span className="text-xs font-bold text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 select-none">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile Number"
                      className="w-full pl-11 pr-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email (Optional)"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>

                  <div className="relative">
                    <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={score}
                      onChange={(e) => setScore(e.target.value)}
                      placeholder="Score / Percentile (Optional)"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="tactile-btn-red w-full py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Connect With Counsellor</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="py-3 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-lg font-extrabold text-[#15182D]">
                    Request Received!
                  </h4>
                  <p className="text-xs text-[#687086]">
                    Thank you, <strong>{fullName}</strong>. A counsellor for{" "}
                    <strong>{selectedExam.name}</strong> will connect with you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedExam(null)}
                    className="tactile-btn-red w-full py-2.5 rounded-xl text-white text-sm font-bold cursor-pointer"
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
