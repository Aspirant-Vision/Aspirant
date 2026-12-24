"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Loader2,
  ShieldCheck,
  User,
  GraduationCap,
  MessageCircle,
  BookOpen,
  Award,
  Building2,
  MapPin,
} from "lucide-react";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { SubmissionSuccessView } from "@/components/ui/submission-success-view";
import { cn } from "@/lib/utils";

interface MinimalLeadFormProps {
  badge: string;
  title: string;
  subtitle: string;
  buttonLabel?: string;
  supportingText?: string;
  trustPoints?: string[];
  extraFields?: "exam_score" | "preferred_college";
  backgroundImage?: string;
  source: string;
  defaultCourse?: string;
  className?: string;
}

const STREAM_OPTIONS = [
  "Engineering (B.Tech / M.Tech)",
  "Management (BBA / MBA / PGDM)",
  "Healthcare (MBBS / BDS / Pharmacy)",
  "Law (Integrated BA LL.B / LL.B)",
  "Design & Architecture (B.Des / B.Arch)",
  "Commerce & Finance (B.Com / M.Com)",
  "Science & Humanities (B.Sc / M.Sc)",
];

const INDIAN_STATES_LIST = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi NCR",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Chandigarh", "Puducherry", "Other",
];

export function MinimalLeadForm({
  badge,
  title,
  subtitle,
  buttonLabel = "Get Free Guidance",
  supportingText,
  trustPoints = [
    "No obligation to apply",
    "Personalised college guidance",
    "Response from the counselling team",
  ],
  extraFields,
  backgroundImage,
  source,
  defaultCourse = "Engineering (B.Tech / M.Tech)",
  className,
}: MinimalLeadFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [course, setCourse] = useState(defaultCourse);
  const [entranceExam, setEntranceExam] = useState("");
  const [examScore, setExamScore] = useState("");
  const [preferredCollege, setPreferredCollege] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanPhone = phone.replace(/[^\d+]/g, "").trim();
    if (cleanPhone.length < 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    setIsSubmitting(true);
    try {
      const email = `applicant_${cleanPhone.replace(/[^0-9]/g, "")}@aspirantvision.lead`;

      const extraDetails = [
        extraFields === "exam_score" && entranceExam.trim()
          ? `Exam: ${entranceExam.trim()}`
          : "",
        extraFields === "exam_score" && examScore.trim()
          ? `Score / Percentile: ${examScore.trim()}`
          : "",
        extraFields === "preferred_college" && preferredCollege.trim()
          ? `Preferred College: ${preferredCollege.trim()}`
          : "",
      ]
        .filter(Boolean)
        .join(" | ");

      const combinedLocation = [city.trim(), stateName.trim()].filter(Boolean).join(", ");

      const res = await submitPublicEnquiryAction({
        fullName: fullName.trim(),
        phone: cleanPhone,
        email,
        preferredLocation: combinedLocation || preferredCollege.trim() || "Website Fast Form",
        currentQualification: course,
        enquiryMessage: `[${title}] Preferred Course: ${course}${
          combinedLocation ? ` | Location: ${combinedLocation}` : ""
        }${extraDetails ? ` | ${extraDetails}` : ""} | Source: ${source}`,
        source,
        landingPage: typeof window !== "undefined" ? window.location.pathname : "/",
        consentStatus: true,
        honeypot,
      });

      if (res.success) {
        setIsSuccess(true);
      } else {
        setErrorMessage(res.error?.message || "Failed to submit. Please try again or WhatsApp our desk.");
      }
    } catch (err: unknown) {
      setErrorMessage((err as Error)?.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={cn("py-3 sm:py-6 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full", className)}>
      <div className="relative overflow-hidden bg-white rounded-2xl sm:rounded-3xl border border-[#E7E9F0] p-3.5 sm:p-6 lg:p-7 shadow-xs">
        {backgroundImage && (
          <div className="absolute inset-0 z-0 pointer-events-none">
            <Image
              src={backgroundImage}
              alt={title}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/70 to-white/55" />
          </div>
        )}
        <div className="relative z-10">
        {/* Minimal Impressive Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 sm:gap-4 mb-3.5 sm:mb-5 pb-3 sm:pb-4 border-b border-gray-100">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-50 text-[#C81420] text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-wider border border-red-100 mb-1.5">
              <Sparkles className="w-3 h-3 text-[#C81420]" />
              <span>{badge}</span>
            </div>
            <h3 className="font-display text-base sm:text-xl lg:text-2xl font-extrabold text-[#15182D] tracking-tight">
              {title}
            </h3>
          </div>
          <p className="text-[11.5px] sm:text-sm text-[#687086] max-w-xl font-medium leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Minimalist 1-Row Form */}
        {isSuccess ? (
          <SubmissionSuccessView
            compact={true}
            title="Thank You!"
            quote="Your inquiry has been received. Our senior advisor will connect with you shortly."
            onReset={() => {
              setIsSuccess(false);
              setFullName("");
              setPhone("");
            }}
            whatsappMessage={`Hello Aspirant Vision, I just submitted my details for ${course}.`}
          />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {errorMessage && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-[#E31E2B] text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            {/* Anti-spam honeypot */}
            <input
              type="text"
              name="honeypot"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
              {/* Field 1: Full Name */}
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  required
                  aria-label="Full Name"
                  value={fullName} placeholder="Full Name"
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium rounded-xl border border-gray-200 bg-[#F7F8FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] transition-all shadow-inner"
                />
              </div>

              {/* Field 2: Mobile Number */}
              <div className="relative">
                <span className="text-xs font-bold text-gray-600 absolute left-3.5 top-1/2 -translate-y-1/2 select-none">
                  +91
                </span>
                <input
                  type="tel" placeholder="Mobile Number"
                  aria-label="Mobile Number"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-11 pr-3.5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium rounded-xl border border-gray-200 bg-[#F7F8FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] transition-all shadow-inner"
                />
              </div>

              {/* Field 3: State */}
              <div className="relative">
                <select
                  required
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  aria-label="State"
                  className="w-full px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold rounded-xl border border-gray-200 bg-[#F7F8FC] focus:bg-white text-gray-800 outline-none cursor-pointer shadow-inner"
                >
                  <option value="">Select State</option>
                  {INDIAN_STATES_LIST.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {/* Field 4: City */}
              <div className="relative">
                <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  required
                  aria-label="City"
                  value={city}
                  placeholder="City"
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium rounded-xl border border-gray-200 bg-[#F7F8FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] transition-all shadow-inner"
                />
              </div>

              {/* Field 5: Preferred Course */}
              <div className="relative">
                <GraduationCap className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  aria-label="Preferred Course"
                  className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold rounded-xl border border-gray-200 bg-[#F7F8FC] focus:bg-white text-gray-800 outline-none cursor-pointer shadow-inner"
                >
                  {STREAM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Optional Fields for Entrance Examination & Score / Percentile */}
              {extraFields === "exam_score" && (
                <>
                  <div className="relative">
                    <BookOpen className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      aria-label="Entrance Exam"
                      value={entranceExam} placeholder="Entrance Exam"
                      onChange={(e) => setEntranceExam(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium rounded-xl border border-gray-200 bg-[#F7F8FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] transition-all shadow-inner"
                    />
                  </div>
                  <div className="relative">
                    <Award className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      aria-label="Score or Percentile"
                      value={examScore} placeholder="Score / Percentile"
                      onChange={(e) => setExamScore(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium rounded-xl border border-gray-200 bg-[#F7F8FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] transition-all shadow-inner"
                    />
                  </div>
                </>
              )}

              {/* Optional Field for Preferred College */}
              {extraFields === "preferred_college" && (
                <div className="relative">
                  <Building2 className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    aria-label="Preferred College or Location"
                    value={preferredCollege} placeholder="Preferred College / Location"
                    onChange={(e) => setPreferredCollege(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium rounded-xl border border-gray-200 bg-[#F7F8FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] transition-all shadow-inner"
                  />
                </div>
              )}

              {/* Submit Button (compact, right-aligned) */}
              <div
                className={cn(
                  "flex items-center justify-end",
                  extraFields === "exam_score"
                    ? ""
                    : extraFields === "preferred_college"
                    ? "sm:col-span-2 lg:col-span-2"
                    : "sm:col-span-2 lg:col-span-3"
                )}
              >
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="tactile-btn-red text-white w-full sm:w-auto py-2.5 px-6 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 shadow-md whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>{buttonLabel}</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0" />
                    </>
                  )}
                </button>
              </div>
            </div>

          </form>
        )}
        </div>
      </div>
    </section>
  );
}
