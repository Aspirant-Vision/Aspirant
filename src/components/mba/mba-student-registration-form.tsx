"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CheckSquare,
  GraduationCap,
  Loader2,
  MapPin,
  Send,
  User,
  X,
} from "lucide-react";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { SubmissionSuccessView } from "@/components/ui/submission-success-view";
import { cn } from "@/lib/utils";

const INDIAN_STATES_LIST = [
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

const STUDY_LOCATIONS = [
  "Bhubaneswar",
  "Bangalore",
  "Pune",
  "Kolkata",
  "Hyderabad",
  "Chennai",
  "Delhi",
  "Other",
] as const;

const COURSES = ["MBA", "PGDM"] as const;

function SectionBar({
  icon: Icon,
  title,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2.5 bg-[#0F2A44] text-white rounded-lg overflow-hidden">
      <div className="bg-[#E31E2B] px-3 py-2.5 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-white" />
      </div>
      <span className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider pr-4">
        {title}
      </span>
    </div>
  );
}

export function MbaStudentRegistrationForm({
  inModal = false,
  onClose,
}: {
  inModal?: boolean;
  onClose?: () => void;
} = {}) {
  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other" | "">("");
  const [mobile, setMobile] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [currentCollege, setCurrentCollege] = useState("");
  const [selectedCourses, setSelectedCourses] = useState<string[]>(["MBA"]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [otherLocation, setOtherLocation] = useState("");
  const [preferredUniversity, setPreferredUniversity] = useState("");
  const [declaration, setDeclaration] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleItem = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    setList(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  const resetForm = () => {
    setFullName("");
    setGender("");
    setMobile("");
    setWhatsapp("");
    setEmail("");
    setGuardianName("");
    setGuardianPhone("");
    setStateName("");
    setCity("");
    setCurrentCollege("");
    setSelectedCourses(["MBA"]);
    setSelectedLocations([]);
    setOtherLocation("");
    setPreferredUniversity("");
    setDeclaration(false);
    setErrorMsg(null);
    setIsSubmitted(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanPhone = mobile.replace(/\D/g, "");
    if (!fullName.trim()) {
      setErrorMsg("Please enter student full name.");
      return;
    }
    if (cleanPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!stateName.trim() || !city.trim()) {
      setErrorMsg("Please select your state and enter your city.");
      return;
    }
    if (selectedCourses.length === 0) {
      setErrorMsg("Please select MBA, PGDM, or both.");
      return;
    }
    if (!declaration) {
      setErrorMsg("Please accept the Student Declaration to submit.");
      return;
    }

    setIsSubmitting(true);
    try {
      const locs = selectedLocations
        .map((l) => (l === "Other" && otherLocation.trim() ? `Other (${otherLocation.trim()})` : l))
        .join(", ");

      const details = [
        `Courses: ${selectedCourses.join(", ")}`,
        gender ? `Gender: ${gender}` : "",
        whatsapp.trim() ? `WhatsApp: ${whatsapp.trim()}` : "",
        guardianName.trim() ? `Parent/Guardian: ${guardianName.trim()}` : "",
        guardianPhone.trim() ? `Guardian Contact: ${guardianPhone.trim()}` : "",
        currentCollege.trim() ? `Current School/College: ${currentCollege.trim()}` : "",
        locs ? `Preferred Study Locations: ${locs}` : "",
        preferredUniversity.trim() ? `Preferred University: ${preferredUniversity.trim()}` : "",
        `State: ${stateName.trim()}`,
        `City: ${city.trim()}`,
      ]
        .filter(Boolean)
        .join(" | ");

      const res = await submitPublicEnquiryAction({
        fullName: fullName.trim(),
        phone: cleanPhone,
        email: email.trim() || `student_${cleanPhone}@aspirantvision.lead`,
        preferredLocation: `${city.trim()}, ${stateName.trim()}`,
        currentQualification: currentCollege.trim() || selectedCourses.join(" / "),
        enquiryMessage: `[MBA/PGDM Student Registration Form] ${details}`,
        source: "mba_student_registration_form",
        landingPage: "/mba",
        consentStatus: true,
      });

      if (!res.success) {
        setErrorMsg(res.error?.message || "Unable to submit right now. Please try again.");
      } else {
        setIsSubmitted(true);
      }
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const card = (
    <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* LEFT PANEL: Full-Height Student Typing Cover Image */}
      <div className="relative lg:col-span-5 min-h-[260px] lg:min-h-full bg-neutral-900 overflow-hidden">
        <Image
          src="/images/mba/student_typing.jpg"
          alt="Student filling out registration form on laptop"
          fill
          sizes="(max-width: 1024px) 100vw, 480px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/35" />

        <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between">
          <div className="inline-flex items-center gap-2.5 bg-white/95 backdrop-blur-sm rounded-xl px-3.5 py-2 w-fit shadow-md">
            <Image
              src="/images/logo/aspirant_vision_real_logo.png"
              alt="Aspirant Vision"
              width={120}
              height={32}
              className="h-7 w-auto object-contain"
            />
          </div>

          <div className="space-y-2 pt-16">
            <div className="h-1 w-10 rounded-full bg-[#E31E2B]" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase leading-tight drop-shadow-sm">
              Student Registration Form
            </h2>
            <p className="text-xs sm:text-sm font-medium text-amber-300 italic">
              Start Your Journey Towards a Successful Career
            </p>
            <p className="text-xs text-white/85 leading-relaxed pt-1 max-w-xs">
              Share your details once to receive tailored MBA &amp; PGDM college options and admission support.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Form Body */}
      <div className="relative lg:col-span-7 p-5 sm:p-8">
        {inModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration form"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-100 hover:bg-[#0F2A44] text-slate-600 hover:text-white border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
            {isSubmitted ? (
              <SubmissionSuccessView
                title="Registration Submitted!"
                quote="Thank you for registering with Aspirant Vision. Our advisor will reach out to you shortly with matching MBA & PGDM options."
                onReset={resetForm}
                whatsappMessage={`Hello Aspirant Vision, I just submitted my Student Registration Form for ${selectedCourses.join(
                  " / "
                )}.`}
              />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-[#C81420] font-semibold">
                    {errorMsg}
                  </div>
                )}

                {/* 1. STUDENT PERSONAL INFORMATION */}
                <div className="space-y-4">
                  <SectionBar icon={User} title="Student Personal Information" />

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-7">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Student Full Name <span className="text-[#E31E2B]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>

                    <div className="md:col-span-5">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Gender
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(["Male", "Female", "Other"] as const).map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setGender(g)}
                            className={cn(
                              "py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer",
                              gender === g
                                ? "bg-[#0F2A44] text-white border-[#0F2A44]"
                                : "bg-[#FAFBFD] text-slate-700 border-slate-200 hover:border-[#0F2A44]/40"
                            )}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Student Mobile Number <span className="text-[#E31E2B]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit mobile number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        placeholder="Same or alternate WhatsApp"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Email Address <span className="text-[#E31E2B]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="student@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Parent / Guardian Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter parent or guardian name"
                        value={guardianName}
                        onChange={(e) => setGuardianName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Parent / Guardian Contact
                      </label>
                      <input
                        type="tel"
                        placeholder="10-digit number"
                        value={guardianPhone}
                        onChange={(e) => setGuardianPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        State <span className="text-[#E31E2B]">*</span>
                      </label>
                      <select
                        required
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="w-full pl-3.5 pr-8 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none cursor-pointer transition-colors"
                      >
                        <option value="">Select State</option>
                        {INDIAN_STATES_LIST.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        City <span className="text-[#E31E2B]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Currently Studied School / College Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your current college or school name"
                      value={currentCollege}
                      onChange={(e) => setCurrentCollege(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* 2. COURSE INTERESTED IN (ONLY MBA & PGDM) */}
                <div className="space-y-4">
                  <SectionBar icon={GraduationCap} title="Course Interested In" />

                  <div className="grid grid-cols-2 gap-3.5 max-w-md">
                    {COURSES.map((course) => {
                      const active = selectedCourses.includes(course);
                      return (
                        <button
                          key={course}
                          type="button"
                          onClick={() => toggleItem(selectedCourses, setSelectedCourses, course)}
                          className={cn(
                            "flex items-center gap-3 px-4 py-3.5 rounded-xl border text-sm font-bold transition-all cursor-pointer",
                            active
                              ? "bg-[#0F2A44] text-white border-[#0F2A44] shadow-sm"
                              : "bg-[#FAFBFD] text-slate-800 border-slate-200 hover:border-[#0F2A44]/40"
                          )}
                        >
                          <span
                            className={cn(
                              "w-4 h-4 rounded border flex items-center justify-center shrink-0 text-[10px]",
                              active
                                ? "bg-[#E31E2B] border-[#E31E2B] text-white"
                                : "bg-white border-slate-300"
                            )}
                          >
                            {active ? "✓" : ""}
                          </span>
                          <span>{course}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. ADMISSION PREFERENCES (NO ENTRANCE EXAM) */}
                <div className="space-y-4">
                  <SectionBar icon={MapPin} title="Admission Preferences" />

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2">
                      Preferred Study Location
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {STUDY_LOCATIONS.map((loc) => {
                        const active = selectedLocations.includes(loc);
                        return (
                          <button
                            key={loc}
                            type="button"
                            onClick={() =>
                              toggleItem(selectedLocations, setSelectedLocations, loc)
                            }
                            className={cn(
                              "flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer",
                              active
                                ? "bg-[#0F2A44]/10 text-[#0F2A44] border-[#0F2A44]"
                                : "bg-[#FAFBFD] text-slate-700 border-slate-200 hover:border-[#0F2A44]/40"
                            )}
                          >
                            <span
                              className={cn(
                                "w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 text-[9px]",
                                active
                                  ? "bg-[#0F2A44] border-[#0F2A44] text-white"
                                  : "bg-white border-slate-300"
                              )}
                            >
                              {active ? "✓" : ""}
                            </span>
                            <span className="truncate">{loc}</span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedLocations.includes("Other") && (
                      <input
                        type="text"
                        placeholder="Specify other preferred city"
                        value={otherLocation}
                        onChange={(e) => setOtherLocation(e.target.value)}
                        className="mt-2.5 w-full sm:w-72 px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Preferred University / Institution
                    </label>
                    <input
                      type="text"
                      placeholder="Enter preferred college or university (optional)"
                      value={preferredUniversity}
                      onChange={(e) => setPreferredUniversity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* 4. STUDENT DECLARATION */}
                <div className="space-y-3">
                  <SectionBar icon={CheckSquare} title="Student Declaration" />

                  <label className="flex items-start gap-3 p-4 rounded-xl bg-[#FAFBFD] border border-slate-200 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      checked={declaration}
                      onChange={(e) => setDeclaration(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#E31E2B] focus:ring-[#E31E2B]"
                    />
                    <span className="text-xs sm:text-[13px] text-slate-600 leading-relaxed italic">
                      I hereby declare that the information provided above is true and correct to the best of my knowledge. I agree to receive career guidance and admission-related assistance from Aspirant Vision India via call, SMS, WhatsApp or email.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#E31E2B] hover:bg-[#c81420] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 shadow-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Registration...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Registration Form</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
  );

  if (inModal) {
    return card;
  }

  return (
    <section className="py-12 sm:py-16 bg-[#F4F6FA] border-b border-[#E7E9F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">{card}</div>
    </section>
  );
}
