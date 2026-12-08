"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";

interface EntranceExamTile {
  id: string;
  name: string;
  stream: string;
  image: string;
}

const ENTRANCE_EXAMS: EntranceExamTile[] = [
  { id: "cat", name: "CAT", stream: "Management (MBA / PGDM)", image: "/images/disciplines/management.jpg" },
  { id: "xat", name: "XAT", stream: "Management (MBA / PGDM)", image: "/images/disciplines/management.jpg" },
  { id: "ojee", name: "OJEE", stream: "Engineering & Management", image: "/images/disciplines/engineering.jpg" },
  { id: "jee-main", name: "JEE Main", stream: "Engineering (B.Tech / B.E.)", image: "/images/disciplines/engineering.jpg" },
  { id: "neet-ug", name: "NEET UG", stream: "Medical & Healthcare", image: "/images/disciplines/medical.jpg" },
  { id: "clat", name: "CLAT", stream: "Law (BA LL.B / LL.M)", image: "/images/disciplines/law.jpg" },
  { id: "bitsat", name: "BITSAT", stream: "Engineering (B.Tech)", image: "/images/disciplines/engineering.jpg" },
  { id: "cuet", name: "CUET", stream: "UG & PG Programs", image: "/images/disciplines/arts.jpg" },
  { id: "mat", name: "MAT", stream: "Management (MBA / PGDM)", image: "/images/disciplines/management.jpg" },
  { id: "snap", name: "SNAP", stream: "Management (MBA)", image: "/images/disciplines/management.jpg" },
  { id: "cmat", name: "CMAT", stream: "Management (MBA / PGDM)", image: "/images/disciplines/management.jpg" },
  { id: "wbjee", name: "WBJEE", stream: "Engineering & Pharmacy", image: "/images/disciplines/engineering.jpg" },
];

const SHOWCASE_IMAGES = [
  {
    src: "/images/explore-by-goal-v2.webp",
    title: "1-on-1 Exam Counselling",
    caption: "Shortlist colleges matched to your score",
  },
  {
    src: "/images/why_Aspirantvision.webp",
    title: "Verified Fee & Cutoff Clarity",
    caption: "Transparent guidance across campuses",
  },
  {
    src: "/images/top_admission.webp",
    title: "End-to-End Application Help",
    caption: "From form filling to admission formalities",
  },
];

export function MentorDeskClient() {
  const [selectedExam, setSelectedExam] = useState<EntranceExamTile | null>(null);
  const [preFooterExamId, setPreFooterExamId] = useState<string>(ENTRANCE_EXAMS[0].id);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [score, setScore] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const openExamModal = (exam: EntranceExamTile) => {
    setSelectedExam(exam);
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
            src="/images/vitaly-gariev-RqR2pnTpmHA-unsplash.jpg"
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

      {/* 2. VISUAL SHOWCASE IMAGES */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SHOWCASE_IMAGES.map((item) => (
            <div
              key={item.title}
              className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-white/80 shadow-md bg-slate-900 group"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <div className="font-display font-bold text-sm sm:text-base leading-snug">
                  {item.title}
                </div>
                <div className="text-[11px] text-white/80 mt-0.5">{item.caption}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ENTRANCE EXAM SELECTOR */}
      <section className="py-10 sm:py-14 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
            Choose Your Entrance Exam
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] mt-1">
            Select an Exam to Connect With a Counsellor
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {ENTRANCE_EXAMS.map((exam) => (
            <button
              key={exam.id}
              type="button"
              onClick={() => openExamModal(exam)}
              className="group bg-white rounded-2xl border border-[#E7E9F0] hover:border-[#E31E2B] overflow-hidden text-left transition-all hover:shadow-lg cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-24 sm:h-28 w-full bg-slate-900 overflow-hidden">
                <Image
                  src={exam.image}
                  alt={exam.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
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
                  Connect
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
              src="/images/why_Aspirantvision.webp"
              alt="Counselling Advisory"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />
            <div className="relative z-10 space-y-2.5 max-w-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E31E2B] text-white text-[10px] font-extrabold uppercase tracking-wider">
                1-on-1 Advisory
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                Not Sure Which Exam or College Fits You?
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Get free, unbiased guidance on cutoffs, fees, and college shortlisting.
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
                    Request a Free Callback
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
                      placeholder="Full Name *"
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
                      placeholder="Mobile / WhatsApp *"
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
                      placeholder="Email Address (Optional)"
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

      {/* 5. SIMPLE EXAM COUNSELLOR FORM MODAL */}
      {selectedExam && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedExam(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-[#E7E9F0] relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Exam Header */}
            <div className="relative bg-gradient-to-br from-[#15182D] via-[#1C2140] to-[#3B0F1A] px-6 py-5 text-white">
              <button
                type="button"
                onClick={() => setSelectedExam(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-8 space-y-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E31E2B] text-white text-[10px] font-extrabold uppercase tracking-wider">
                  <GraduationCap className="w-3 h-3" />
                  <span>{selectedExam.stream}</span>
                </span>
                <h3 className="font-display text-xl font-extrabold text-white">
                  {selectedExam.name} Counselling
                </h3>
              </div>
            </div>

            <div className="p-6">
              {!isSuccess ? (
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
                      placeholder="Full Name *"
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
                      placeholder="Mobile / WhatsApp Number *"
                      className="w-full pl-11 pr-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address (Optional)"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-[#E7E9F0] bg-[#F7F8FC] focus:bg-white focus:border-[#E31E2B] outline-none"
                    />
                  </div>

                  <div className="relative">
                    <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={score}
                      onChange={(e) => setScore(e.target.value)}
                      placeholder={`${selectedExam.name} Score / Percentile (Optional)`}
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
