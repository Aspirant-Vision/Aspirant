"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck,
  GraduationCap,
  IndianRupee,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { SubmissionSuccessView } from "@/components/ui/submission-success-view";
import { CollegeProgramItem } from "@/lib/college/extras";
import { getCollegeCoverImage } from "@/lib/discipline-meta";

interface CollegeApplyClientProps {
  college: any;
  programOptions: string[];
  programs: CollegeProgramItem[];
}

const INDIAN_STATES_LIST = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi NCR",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Chandigarh", "Puducherry", "Other",
];

export function CollegeApplyClient({
  college,
  programOptions,
  programs,
}: CollegeApplyClientProps) {
  const heroBg = college.cover_image_url || getCollegeCoverImage(college.college_type);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [selectedProgram, setSelectedProgram] = useState(programOptions[0] || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);
    try {
      const cleanPhone = phone.replace(/\D/g, "");
      const safeEmail = email.trim() || `${cleanPhone || "applicant"}@aspirantvision.local`;
      const combinedLocation = [city.trim(), stateName.trim()].filter(Boolean).join(", ");
      const res = await submitPublicEnquiryAction({
        fullName: fullName.trim(),
        phone: cleanPhone || phone.trim(),
        email: safeEmail,
        interestedCollegeId: college.id,
        preferredLocation: combinedLocation || college.city || college.state || "India",
        enquiryMessage: `College Apply Landing: ${college.name} | Program: ${
          selectedProgram || college.college_type || "General Admission"
        } | City: ${city.trim() || "N/A"} | State: ${stateName.trim() || "N/A"}`,
        source: `college_apply_${college.slug}`,
        landingPage: `/colleges/${college.slug}/apply`,
        consentStatus: true,
      });
      if (!res.success) {
        setErrorMsg(res.error?.message || "Could not submit your application. Please try again.");
      } else {
        setIsSuccess(true);
      }
    } catch {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      {/* 1. HERO LANDING SECTION WITH COLLEGE'S OWN BACKGROUND IMAGE */}
      <section className="relative w-full min-h-[560px] lg:min-h-[620px] flex items-center overflow-hidden bg-[#0F172A]">
        <Image
          src={heroBg}
          alt={college.name}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1224]/92 via-[#0B1224]/80 to-[#0B1224]/65" />

        <div className="relative z-10 w-full max-w-[1480px] mx-auto px-3 sm:px-5 lg:px-6 py-10 sm:py-14">
          <Link
            href={`/colleges/${college.slug}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {college.name}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT: College Identity & Highlights (7 cols) */}
            <div className="lg:col-span-7 space-y-5 text-white">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Admissions Open • 2027–28</span>
                </span>
                {college.college_type && (
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-slate-100">
                    {college.college_type}
                  </span>
                )}
                {college.naac_grade && (
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-xs font-bold text-emerald-200">
                    NAAC {college.naac_grade}
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
                Apply to {college.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm sm:text-base text-slate-200 font-medium">
                {(college.city || college.state) && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>{[college.city, college.state].filter(Boolean).join(", ")}</span>
                  </span>
                )}
                {college.established_year && (
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>Estd. {college.established_year}</span>
                  </span>
                )}
                {college.affiliation && (
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>{college.affiliation}</span>
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {college.short_description ||
                  `Submit your application enquiry for ${college.name} to receive verified program fees, eligibility checks, scholarship options, and priority admission guidance.`}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-2xl">
                <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-3.5">
                  <div className="text-xs text-slate-300 font-medium">Programs Offered</div>
                  <div className="font-display font-extrabold text-lg sm:text-xl text-white mt-0.5">
                    {programOptions.length > 0 ? `${programOptions.length} Courses` : college.college_type}
                  </div>
                </div>
                <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-3.5">
                  <div className="text-xs text-slate-300 font-medium">Average Package</div>
                  <div className="font-display font-extrabold text-lg sm:text-xl text-white mt-0.5">
                    {college.average_placement ? `₹${college.average_placement} LPA` : "Placement Cell"}
                  </div>
                </div>
                <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-3.5 col-span-2 sm:col-span-1">
                  <div className="text-xs text-slate-300 font-medium">Admission Support</div>
                  <div className="font-display font-extrabold text-lg sm:text-xl text-emerald-300 mt-0.5">
                    Direct Merit Desk
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Dedicated College Application Form (5 cols) */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200/90 shadow-2xl overflow-hidden text-[#15182D] max-w-lg lg:ml-auto">
                <div className="bg-[#0F2A44] px-6 py-4 text-white">
                  <h2 className="font-display font-bold text-lg sm:text-xl text-white">
                    Application Form
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                    {college.name} • 2027–28 Session
                  </p>
                </div>

                <div className="p-5 sm:p-6">
                  {isSuccess ? (
                    <SubmissionSuccessView
                      compact={true}
                      title="Application Enquiry Received!"
                      quote={`Our senior advisor will contact you shortly with fee structure & admission steps for ${college.name}.`}
                      onReset={() => {
                        setIsSuccess(false);
                        setFullName("");
                        setPhone("");
                        setEmail("");
                        setCity("");
                        setStateName("");
                      }}
                      whatsappMessage={`Hello Aspirant Vision, I applied for ${selectedProgram || college.college_type} at ${college.name}.`}
                    />
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {errorMsg && (
                        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-[#C81420] text-xs sm:text-sm font-semibold">
                          {errorMsg}
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="apply-full-name"
                          className="block text-xs font-bold text-gray-700 mb-1"
                        >
                          Full Name *
                        </label>
                        <div className="relative flex items-center">
                          <User className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                          <input
                            id="apply-full-name"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Enter your full name"
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-sm bg-[#FAFBFD] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="apply-phone"
                          className="block text-xs font-bold text-gray-700 mb-1"
                        >
                          WhatsApp / Mobile Number *
                        </label>
                        <div className="flex items-center rounded-xl border border-gray-200 focus-within:border-[#0F2A44] bg-[#FAFBFD] focus-within:bg-white overflow-hidden">
                          <span className="px-3 py-2.5 text-sm font-bold text-gray-600 bg-gray-100 border-r border-gray-200">
                            +91
                          </span>
                          <input
                            id="apply-phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="10-digit mobile number"
                            className="w-full px-3 py-2.5 outline-none text-sm bg-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="apply-email"
                          className="block text-xs font-bold text-gray-700 mb-1"
                        >
                          Email Address <span className="text-gray-400 font-normal">(Optional)</span>
                        </label>
                        <div className="relative flex items-center">
                          <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                          <input
                            id="apply-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-sm bg-[#FAFBFD] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="apply-program"
                          className="block text-xs font-bold text-gray-700 mb-1"
                        >
                          Select Program at {college.name} *
                        </label>
                        <div className="relative flex items-center">
                          <GraduationCap className="w-4 h-4 text-gray-500 absolute left-3.5 pointer-events-none" />
                          <select
                            id="apply-program"
                            required
                            value={selectedProgram}
                            onChange={(e) => setSelectedProgram(e.target.value)}
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-sm font-semibold bg-[#FAFBFD] focus:bg-white cursor-pointer"
                          >
                            {programOptions.length > 0 ? (
                              programOptions.map((prog) => (
                                <option key={prog} value={prog}>
                                  {prog}
                                </option>
                              ))
                            ) : (
                              <option value="General Admission">General Admission</option>
                            )}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="apply-city"
                            className="block text-xs font-bold text-gray-700 mb-1"
                          >
                            City *
                          </label>
                          <div className="relative flex items-center">
                            <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                            <input
                              id="apply-city"
                              type="text"
                              required
                              value={city}
                              onChange={(e) => setCity(e.target.value)}
                              placeholder="Enter your city"
                              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-sm bg-[#FAFBFD] focus:bg-white"
                            />
                          </div>
                        </div>
                        <div>
                          <label
                            htmlFor="apply-state"
                            className="block text-xs font-bold text-gray-700 mb-1"
                          >
                            State *
                          </label>
                          <select
                            id="apply-state"
                            required
                            value={stateName}
                            onChange={(e) => setStateName(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-sm bg-[#FAFBFD] focus:bg-white cursor-pointer"
                          >
                            <option value="">Select State</option>
                            {INDIAN_STATES_LIST.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 rounded-xl bg-[#E31E2B] hover:bg-[#c81420] text-white text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 shadow-md"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting Application...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Application</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>

                      <div className="flex items-center justify-center gap-1.5 text-xs text-gray-500 pt-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        <span>Your details stay private &amp; confidential</span>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AVAILABLE PROGRAMS AT THIS COLLEGE */}
      {programs.length > 0 && (
        <section className="max-w-[1480px] mx-auto px-3 sm:px-5 lg:px-6 py-10 sm:py-12">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C81420]">
              Programs Available at {college.name}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] mt-1">
              Courses, Duration &amp; Fee Overview
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {programs.map((prog, idx) => (
              <div
                key={`${prog.title}-${idx}`}
                className="bg-white rounded-2xl border border-[#E7E9F0] p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-red-50 text-[#C81420] text-xs font-bold border border-red-100">
                      {prog.degreeType || "Program"}
                    </span>
                    {prog.duration && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600">
                        <Clock className="w-3.5 h-3.5" />
                        {prog.duration}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#15182D] leading-snug">
                    {prog.title}
                  </h3>
                  {prog.specialization && (
                    <p className="text-sm text-gray-600 leading-relaxed">
                      <strong className="text-[#15182D]">Specializations:</strong>{" "}
                      {prog.specialization}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-sm">
                  <div className="inline-flex items-center gap-1 font-bold text-[#15182D]">
                    <IndianRupee className="w-4 h-4 text-[#C81420]" />
                    <span>{prog.fee || "Contact for Fee"}</span>
                  </div>
                  {prog.seats && (
                    <div className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600">
                      <Users className="w-3.5 h-3.5" />
                      <span>{prog.seats} Seats</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. SIMPLE 3-STEP ADMISSION SUPPORT */}
      <section className="max-w-[1480px] mx-auto px-3 sm:px-5 lg:px-6 pb-12">
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E7E9F0] p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-[#C81420] flex items-center justify-center shrink-0">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#15182D]">
                  1. Submit Your Course Preference
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Choose from the programs offered at {college.name} and share your score.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0F2A44] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#15182D]">
                  2. Eligibility &amp; Fee Verification
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  A senior advisor confirms cutoffs, scholarships, and total fee breakdown.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#15182D]">
                  3. Guided Admission &amp; Seat Confirmation
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Complete application forms, interviews, and document verification smoothly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
