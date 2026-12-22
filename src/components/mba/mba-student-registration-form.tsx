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

const MBA_COURSES = ["MBA", "PGDM"] as const;
const ALL_COURSES = [
  "B.Tech",
  "BBA",
  "BCA",
  "B.Com",
  "LAW",
  "MBA",
  "MCA",
  "M.Tech",
  "PGDM",
  "Other",
] as const;

const ENTRANCE_EXAMS = [
  "JEE Main",
  "OJEE",
  "CAT",
  "MAT",
  "XAT",
  "CMAT",
  "CUET",
  "NEET",
  "CLAT",
  "Other",
] as const;

function SectionBar({
  icon: Icon,
  title,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2.5 bg-[#0F2A44] text-white rounded-lg overflow-hidden">
      <div className="bg-[#E31E2B] px-2.5 py-1.5 flex items-center justify-center shrink-0">
        <Icon className="w-3.5 h-3.5 text-white" />
      </div>
      <span className="text-[11px] font-extrabold uppercase tracking-wider pr-3">
        {title}
      </span>
    </div>
  );
}

export function MbaStudentRegistrationForm({
  inModal = false,
  mode = "mba",
  onClose,
}: {
  inModal?: boolean;
  mode?: "mba" | "all";
  onClose?: () => void;
} = {}) {
  const isAllMode = mode === "all";
  const courseList = isAllMode ? ALL_COURSES : MBA_COURSES;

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
  const [address, setAddress] = useState("");
  const [selectedCourses, setSelectedCourses] = useState<string[]>(isAllMode ? [] : ["MBA"]);
  const [otherCourse, setOtherCourse] = useState("");
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [otherLocation, setOtherLocation] = useState("");
  const [preferredUniversity, setPreferredUniversity] = useState("");
  const [selectedExams, setSelectedExams] = useState<string[]>([]);
  const [otherExam, setOtherExam] = useState("");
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
    setAddress("");
    setSelectedCourses(isAllMode ? [] : ["MBA"]);
    setOtherCourse("");
    setSelectedLocations([]);
    setOtherLocation("");
    setPreferredUniversity("");
    setSelectedExams([]);
    setOtherExam("");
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
      setErrorMsg(
        isAllMode ? "Please select at least one course." : "Please select MBA, PGDM, or both."
      );
      return;
    }
    if (!declaration) {
      setErrorMsg("Please accept the Student Declaration to submit.");
      return;
    }

    setIsSubmitting(true);
    try {
      const coursesText = selectedCourses
        .map((c) => (c === "Other" && otherCourse.trim() ? `Other (${otherCourse.trim()})` : c))
        .join(", ");
      const locs = selectedLocations
        .map((l) => (l === "Other" && otherLocation.trim() ? `Other (${otherLocation.trim()})` : l))
        .join(", ");
      const examsText = selectedExams
        .map((ex) => (ex === "Other" && otherExam.trim() ? `Other (${otherExam.trim()})` : ex))
        .join(", ");

      const details = [
        `Courses: ${coursesText}`,
        gender ? `Gender: ${gender}` : "",
        whatsapp.trim() ? `WhatsApp: ${whatsapp.trim()}` : "",
        guardianName.trim() ? `Parent/Guardian: ${guardianName.trim()}` : "",
        guardianPhone.trim() ? `Guardian Contact: ${guardianPhone.trim()}` : "",
        currentCollege.trim() ? `Current School/College: ${currentCollege.trim()}` : "",
        isAllMode && address.trim() ? `Address: ${address.trim()}` : "",
        locs ? `Preferred Study Locations: ${locs}` : "",
        preferredUniversity.trim() ? `Preferred University: ${preferredUniversity.trim()}` : "",
        isAllMode && examsText ? `Entrance Exams: ${examsText}` : "",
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
        currentQualification: currentCollege.trim() || coursesText,
        enquiryMessage: isAllMode
          ? `[Student Registration Form] ${details}`
          : `[MBA/PGDM Student Registration Form] ${details}`,
        source: isAllMode ? "apply_student_registration_form" : "mba_student_registration_form",
        landingPage: isAllMode ? "/apply" : "/mba",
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
    <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:items-start">
      {/* LEFT PANEL: Fixed-Height Student Typing Cover Image (never shifts on toggle) */}
      <div className="relative lg:col-span-5 h-[260px] sm:h-[300px] lg:h-[620px] lg:sticky lg:top-24 bg-neutral-900 overflow-hidden">
        <Image
          src="/images/mba/student_typing.jpg"
          alt="Student filling out enquiry form on laptop"
          fill
          sizes="(max-width: 1024px) 100vw, 480px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/35" />

        <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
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
              Enquiry Form
            </h2>
            <p className="text-xs sm:text-sm font-medium text-amber-300 italic">
              Start Your Journey Towards a Successful Career
            </p>
            <p className="text-xs text-white/85 leading-relaxed pt-1 max-w-xs">
              {isAllMode
                ? "Share your details once to receive tailored college options and admission support across India."
                : "Share your details once to receive tailored MBA & PGDM college options and admission support."}
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Form Body */}
      <div className="relative lg:col-span-7 p-4 sm:p-5">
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
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-[#C81420] font-semibold">
                    {errorMsg}
                  </div>
                )}

                {/* 1. STUDENT PERSONAL INFORMATION */}
                <div className="space-y-2">
                  <SectionBar icon={User} title="Student Personal Information" />

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
                    <div className="md:col-span-7">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                        Student Full Name <span className="text-[#E31E2B]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>

                    <div className="md:col-span-5">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                        Gender
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(["Male", "Female", "Other"] as const).map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setGender(g)}
                            className={cn(
                              "py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer",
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                        Student Mobile Number <span className="text-[#E31E2B]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit mobile number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        placeholder="Same or alternate WhatsApp"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                        Email Address <span className="text-[#E31E2B]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="student@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                        Parent / Guardian Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter parent or guardian name"
                        value={guardianName}
                        onChange={(e) => setGuardianName(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                        Parent / Guardian Contact
                      </label>
                      <input
                        type="tel"
                        placeholder="10-digit number"
                        value={guardianPhone}
                        onChange={(e) => setGuardianPhone(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                        State <span className="text-[#E31E2B]">*</span>
                      </label>
                      <select
                        required
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="w-full pl-3 pr-7 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none cursor-pointer transition-colors"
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
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                        City <span className="text-[#E31E2B]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                      Currently Studied School / College Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your current college or school name"
                      value={currentCollege}
                      onChange={(e) => setCurrentCollege(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                    />
                  </div>

                  {isAllMode && (
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                        Address
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your residential address (optional)"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                      />
                    </div>
                  )}
                </div>

                {/* 2. COURSE INTERESTED IN */}
                <div className="space-y-2">
                  <SectionBar icon={GraduationCap} title="Course Interested In" />

                  <div
                    className={cn(
                      "grid gap-2",
                      isAllMode ? "grid-cols-2 sm:grid-cols-5" : "grid-cols-2 max-w-sm"
                    )}
                  >
                    {courseList.map((course) => {
                      const active = selectedCourses.includes(course);
                      return (
                        <button
                          key={course}
                          type="button"
                          onClick={() => toggleItem(selectedCourses, setSelectedCourses, course)}
                          className={cn(
                            "flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition-all cursor-pointer",
                            active
                              ? "bg-[#0F2A44] text-white border-[#0F2A44] shadow-sm"
                              : "bg-[#FAFBFD] text-slate-800 border-slate-200 hover:border-[#0F2A44]/40"
                          )}
                        >
                          <span
                            className={cn(
                              "w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 text-[9px]",
                              active
                                ? "bg-[#E31E2B] border-[#E31E2B] text-white"
                                : "bg-white border-slate-300"
                            )}
                          >
                            {active ? "✓" : ""}
                          </span>
                          <span className="truncate">{course}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isAllMode && selectedCourses.includes("Other") && (
                    <input
                      type="text"
                      placeholder="Specify other course"
                      value={otherCourse}
                      onChange={(e) => setOtherCourse(e.target.value)}
                      className="w-full sm:w-64 px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none"
                    />
                  )}
                </div>

                {/* 3. ADMISSION PREFERENCES (NO ENTRANCE EXAM) */}
                <div className="space-y-2">
                  <SectionBar icon={MapPin} title="Admission Preferences" />

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Preferred Study Location
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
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
                              "flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer",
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
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-0.5">
                      Preferred University / Institution
                    </label>
                    <input
                      type="text"
                      placeholder="Enter preferred college or university (optional)"
                      value={preferredUniversity}
                      onChange={(e) => setPreferredUniversity(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none transition-colors"
                    />
                  </div>

                  {isAllMode && (
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Entrance Examination
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {ENTRANCE_EXAMS.map((exam) => {
                          const active = selectedExams.includes(exam);
                          return (
                            <button
                              key={exam}
                              type="button"
                              onClick={() => toggleItem(selectedExams, setSelectedExams, exam)}
                              className={cn(
                                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer",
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
                              <span className="truncate">{exam}</span>
                            </button>
                          );
                        })}
                      </div>

                      {selectedExams.includes("Other") && (
                        <input
                          type="text"
                          placeholder="Specify other entrance exam"
                          value={otherExam}
                          onChange={(e) => setOtherExam(e.target.value)}
                          className="mt-2 w-full sm:w-64 px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAFBFD] focus:bg-white focus:border-[#0F2A44] outline-none"
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* 4. STUDENT DECLARATION */}
                <div className="space-y-2">
                  <SectionBar icon={CheckSquare} title="Student Declaration" />

                  <label className="flex items-start gap-3 p-2.5 rounded-lg bg-[#FAFBFD] border border-slate-200 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      checked={declaration}
                      onChange={(e) => setDeclaration(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#E31E2B] focus:ring-[#E31E2B]"
                    />
                    <span className="text-[11px] text-slate-600 leading-snug italic">
                      I hereby declare that the information provided above is true and correct to the best of my knowledge. I agree to receive career guidance and admission-related assistance from Aspirant Vision India via call, SMS, WhatsApp or email.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-5 rounded-xl bg-[#E31E2B] hover:bg-[#c81420] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 shadow-lg"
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
    <section className="py-8 sm:py-10 bg-[#F4F6FA] border-b border-[#E7E9F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">{card}</div>
    </section>
  );
}
