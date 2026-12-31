"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  X,
  GraduationCap,
  Loader2,
  AlertCircle,
  Building2,
  MapPin,
  User,
  Mail,
  Award,
  ShieldCheck,
  Clock,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { SubmissionSuccessView } from "@/components/ui/submission-success-view";

interface CounselingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCollege?: string;
  backgroundImageUrl?: string | null;
  logoUrl?: string | null;
  preselectedCourse?: string | null;
  courseOptions?: string[] | null;
  collectMarks?: boolean;
  redirectUrl?: string | null;
  applicationLink?: string | null;
}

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

type AreaKey =
  | "management"
  | "medical"
  | "pharmacy"
  | "law"
  | "design"
  | "it"
  | "engineering"
  | "ug"
  | "scholarship"
  | "general";

interface AreaProfile {
  key: AreaKey;
  badge: string;
  headerTitle: string;
  headerImage: string;
  defaultCourse: string;
  scoreLabel: string;
  scorePlaceholder: string;
}

const AREA_PROFILES: Record<AreaKey, AreaProfile> = {
  management: {
    key: "management",
    badge: "Management • 2027–28",
    headerTitle: "Explore MBA & PGDM Colleges",
    headerImage: "/images/disciplines/management.jpg",
    defaultCourse: "MBA / PGDM Specializations",
    scoreLabel: "Graduation % / Exam Percentile (Optional)",
    scorePlaceholder: "e.g. 74% Grad or 92%ile CAT / XAT",
  },
  medical: {
    key: "medical",
    badge: "Medical • NEET UG",
    headerTitle: "Medical & Allied Health Admissions",
    headerImage: "/images/disciplines/medical.jpg",
    defaultCourse: "Medical / MBBS / BDS / Allied",
    scoreLabel: "12th PCB % / NEET Score (Optional)",
    scorePlaceholder: "e.g. 88% PCB or 610/720 NEET UG",
  },
  pharmacy: {
    key: "pharmacy",
    badge: "Pharmacy • Healthcare",
    headerTitle: "Pharmacy & Life Sciences Advisory",
    headerImage: "/images/disciplines/pharmacy.jpg",
    defaultCourse: "Pharmacy (B.Pharm / M.Pharm)",
    scoreLabel: "12th Score / State CET Rank (Optional)",
    scorePlaceholder: "e.g. 80% Class 12 or OJEE Rank",
  },
  law: {
    key: "law",
    badge: "Legal Studies • CLAT",
    headerTitle: "Law & Integrated LL.B Admissions",
    headerImage: "/images/disciplines/law.jpg",
    defaultCourse: "Integrated Law (BA LLB / BBA LLB)",
    scoreLabel: "12th Score / CLAT Rank (Optional)",
    scorePlaceholder: "e.g. 85% Class 12 or CLAT AIR",
  },
  design: {
    key: "design",
    badge: "Design & Architecture",
    headerTitle: "Design & Architecture Portfolio Desk",
    headerImage: "/images/disciplines/design.jpg",
    defaultCourse: "Design & Architecture (B.Des / B.Arch)",
    scoreLabel: "12th % / UCEED / NATA Score (Optional)",
    scorePlaceholder: "e.g. Portfolio ready or UCEED / NATA",
  },
  it: {
    key: "it",
    badge: "Computer Applications & IT",
    headerTitle: "BCA / MCA & Tech Admissions",
    headerImage: "/images/disciplines/engineering.jpg",
    defaultCourse: "BCA / MCA Software",
    scoreLabel: "12th / Graduation % or Exam (Optional)",
    scorePlaceholder: "e.g. 82% Boards or NIMCET",
  },
  engineering: {
    key: "engineering",
    badge: "Engineering • 2027–27",
    headerTitle: "B.Tech & Engineering Admissions",
    headerImage: "/images/disciplines/engineering.jpg",
    defaultCourse: "B.Tech Computer Science (CSE)",
    scoreLabel: "12th PCM % / JEE / CET Rank (Optional)",
    scorePlaceholder: "e.g. 84% PCM or 92%ile JEE Main",
  },
  ug: {
    key: "ug",
    badge: "Undergraduate Admissions",
    headerTitle: "BBA / B.Com / B.Sc Advisory",
    headerImage: "/images/blogs/guide-courses.jpg",
    defaultCourse: "Undergraduate (BBA / B.Com / B.Sc)",
    scoreLabel: "12th Board % / CUET Score (Optional)",
    scorePlaceholder: "e.g. 85% Class 12 or CUET score",
  },
  scholarship: {
    key: "scholarship",
    badge: "Scholarships & Aid",
    headerTitle: "Merit Scholarships & Fee Concessions",
    headerImage: "/images/blogs/guide-college.jpg",
    defaultCourse: "",
    scoreLabel: "Board / Entrance Score (Optional)",
    scorePlaceholder: "e.g. 90% Class 12 or Exam %ile",
  },
  general: {
    key: "general",
    badge: "Session 2027–27",
    headerTitle: "Personal Admission & Merit Guidance",
    headerImage: "/images/blogs/guide-counselling.jpg",
    defaultCourse: "",
    scoreLabel: "Latest Score / Entrance Rank (Optional)",
    scorePlaceholder: "e.g. 85% Boards or Entrance Score",
  },
};

const STANDARD_PROGRAMS = [
  "B.Tech Computer Science (CSE)",
  "B.Tech AI & Data Science",
  "B.Tech Core (Mechanical / Civil / Electrical)",
  "MBA / PGDM Specializations",
  "BCA / MCA Software",
  "Medical / MBBS / BDS / Allied",
  "Integrated Law (BA LLB / BBA LLB)",
  "Pharmacy (B.Pharm / M.Pharm)",
  "Design & Architecture (B.Des / B.Arch)",
  "Undergraduate (BBA / B.Com / B.Sc)",
  "Need Program Guidance",
];

interface ResolvedModalContext {
  college: string;
  course: string;
  city: string;
  area: AreaProfile;
}

function detectAreaKey(combinedText: string, pathname: string): AreaKey {
  const txt = `${combinedText} ${pathname}`.toLowerCase();

  if (
    /\b(mba|pgdm|iim|isb|xlri|sibm|nmims|great lakes|tapmi|bimtech|welingkar|ksom|fore|jaipuria|b-school|bschool|xat|cat|nmat|snap|cmat|fintech|marketing & digital|business analytics|supply chain|human resources)\b/.test(
      txt
    )
  ) {
    return "management";
  }
  if (/\b(pharma|pharmacy|b\.pharm|m\.pharm)\b/.test(txt)) {
    return "pharmacy";
  }
  if (/\b(medical|mbbs|bds|neet|allied health|nursing|clinical)\b/.test(txt)) {
    return "medical";
  }
  if (/\b(law|llb|ll\.b|clat|ailet|lsat|nlu|legal)\b/.test(txt)) {
    return "law";
  }
  if (/\b(design|b\.des|b\.arch|architecture|uceed|nid|nift|nata)\b/.test(txt)) {
    return "design";
  }
  if (/\b(bca|mca|computer application)\b/.test(txt)) {
    return "it";
  }
  if (
    /\b(engineering|b\.tech|btech|b\.e\.|jee|bitsat|ojee|rvce|rv college|iit|nit|cv raman|centurion|kiit|computer science|ai & data science|cse)\b/.test(
      txt
    )
  ) {
    return "engineering";
  }
  if (/\b(bba|b\.com|b\.sc|arts & science|undergraduate)\b/.test(txt)) {
    return "ug";
  }
  if (/\b(scholarship|loan|financial aid|fee concession|waiver)\b/.test(txt)) {
    return "scholarship";
  }
  return "general";
}

function normalizeToStandardCourse(rawCourse: string, areaKey: AreaKey): string {
  const trimmed = rawCourse.trim();
  if (!trimmed) return AREA_PROFILES[areaKey].defaultCourse;

  const lower = trimmed.toLowerCase();
  if (lower.includes("ai") && (lower.includes("b.tech") || lower.includes("data"))) {
    return "B.Tech AI & Data Science";
  }
  if (lower.includes("computer science") || /\bcse\b/.test(lower)) {
    return "B.Tech Computer Science (CSE)";
  }
  if (lower.includes("mechanical") || lower.includes("civil") || lower.includes("electrical")) {
    return "B.Tech Core (Mechanical / Civil / Electrical)";
  }
  if (lower.includes("mba") || lower.includes("pgdm")) {
    return trimmed; // Preserve exact MBA specialization or label if specific
  }
  if (lower.includes("bca") || lower.includes("mca")) {
    return "BCA / MCA Software";
  }
  if (lower.includes("mbbs") || lower.includes("bds") || lower.includes("medical")) {
    return "Medical / MBBS / BDS / Allied";
  }
  if (lower.includes("llb") || lower.includes("ll.b") || lower.includes("law")) {
    return "Integrated Law (BA LLB / BBA LLB)";
  }
  if (lower.includes("pharm")) {
    return "Pharmacy (B.Pharm / M.Pharm)";
  }
  if (lower.includes("design") || lower.includes("arch") || lower.includes("b.des")) {
    return "Design & Architecture (B.Des / B.Arch)";
  }
  if (lower.includes("bba") || lower.includes("b.com") || lower.includes("b.sc")) {
    return "Undergraduate (BBA / B.Com / B.Sc)";
  }
  if (lower === "engineering") return "B.Tech Computer Science (CSE)";
  if (lower === "management") return "MBA / PGDM Specializations";
  return trimmed;
}

function resolveModalContext(rawTrigger?: string, pathname = "/"): ResolvedModalContext {
  const trimmed = (rawTrigger || "").trim();
  let college = "";
  let explicitCourse = "";
  let city = "";

  // Extract optional discipline hint embedded inside parens like "Admission Enquiry (Management): X"
  const parenTypeMatch = trimmed.match(
    /^\s*(?:Admission (?:Enquiry|Guidance|& Cutoff Alerts)|Notice Enquiry) \(([^)]+)\):\s*(.+)$/i
  );
  let extractedTypeHint = "";
  if (parenTypeMatch) {
    extractedTypeHint = parenTypeMatch[1].trim();
    college = parenTypeMatch[2].trim();
  } else if (/^Comparison Check \(([^)]+)\):\s*(.+)$/i.test(trimmed)) {
    const m = trimmed.match(/^Comparison Check \(([^)]+)\):\s*(.+)$/i);
    if (m) {
      explicitCourse = m[1].trim();
      college = m[2].trim();
    }
  } else if (/^Apply (.+?) for (.+)$/i.test(trimmed)) {
    const m = trimmed.match(/^Apply (.+?) for (.+)$/i);
    if (m) {
      college = m[1].trim();
      explicitCourse = m[2].trim();
    }
  } else if (/^(Course Guidance|Course Admission):\s*/i.test(trimmed)) {
    explicitCourse = trimmed.replace(/^(Course Guidance|Course Admission):\s*/i, "").trim();
  } else if (/^Stream:\s*/i.test(trimmed)) {
    explicitCourse = trimmed.replace(/^Stream:\s*/i, "").trim();
  } else if (/^MBA Specialization Counselling:\s*/i.test(trimmed)) {
    const spec = trimmed.replace(/^MBA Specialization Counselling:\s*/i, "").trim();
    explicitCourse = `MBA (${spec})`;
  } else if (/^Education Hub:\s*/i.test(trimmed)) {
    city = trimmed.replace(/^Education Hub:\s*/i, "").trim();
  } else if (/^(Apply for MBA \/ PGDM|MBA Cutoff Inquiry):\s*/i.test(trimmed)) {
    college = trimmed.replace(/^(Apply for MBA \/ PGDM|MBA Cutoff Inquiry):\s*/i, "").trim();
    explicitCourse = "MBA / PGDM Specializations";
  } else {
    const genericLocations = [
      "bhubaneswar",
      "bhubaneswar & odisha",
      "delhi",
      "delhi ncr",
      "bangalore",
      "bangalore & karnataka",
      "mumbai",
      "mumbai & pune",
      "pune",
      "kolkata",
      "hyderabad",
      "chennai",
    ];
    const genericPhrases = [
      "apply now",
      "apply",
      "free consultation",
      "sticky vertical consultation tab",
      "admission journey banner",
      "ready to start your journey cta banner",
      "50,000+ guided students showcase",
      "admission roadmap guide",
      "placement report download",
      "directory sidebar direct evaluation",
      "all courses & streams",
      "all course catalogs",
      "all educational articles",
      "all educational hubs across india",
      "blogs",
      "why aspirant vision - expert guidance",
      "college comparison",
      "detailed comparison tool",
      "add custom college to compare",
      "full entrance exam calendar",
      "placement & recruiters report",
      "career & placement strategy call",
      "career stream mapping session",
      "1-on-1 mba direct admission call",
      "mba fast-track application 2027",
      "mba entrance exam guidance",
      "mba colleges shortlisting assistance",
      "mba / pgdm profile evaluation",
      "scholarship & loan counselling",
    ];

    if (genericLocations.includes(trimmed.toLowerCase())) {
      city = trimmed;
    } else if (trimmed && !genericPhrases.includes(trimmed.toLowerCase())) {
      const cleaned = trimmed
        .replace(
          /^(Admission Guidance:\s*|Admission Enquiry:\s*|Admission & Cutoff Alerts:\s*|Apply for Seat:\s*|Apply:\s*|View College:\s*|Compare:\s*|Notice Enquiry:\s*|Exam Guidance & College Mapping:\s*|College Shortlist via\s*|Exam Advisory:\s*|Claim Scholarship:\s*|Scholarship Enquiry:\s*|Success Story:\s*|Recruiter Details:\s*|Article:\s*|Financial Aid:\s*)/i,
          ""
        )
        .trim();

      if (cleaned.includes(" — ")) {
        college = cleaned.split(" — ")[0].trim();
      } else if (cleaned.includes(" - ")) {
        const parts = cleaned.split(" - ");
        college = parts[0].trim();
        explicitCourse = parts[1]?.trim() || "";
      } else if (!/exam|blog|guide|roadmap|scholarship/i.test(trimmed)) {
        college = cleaned;
      } else {
        explicitCourse = cleaned;
      }
    }
  }

  // Extract ?type= / ?category= hints when on catalog routes
  let urlTypeHint = "";
  if (typeof window !== "undefined") {
    const sp = new URLSearchParams(window.location.search);
    urlTypeHint = sp.get("type") || sp.get("category") || "";
  }

  const areaKey = detectAreaKey(
    `${trimmed} ${extractedTypeHint} ${explicitCourse} ${college} ${urlTypeHint}`,
    pathname
  );
  const area = AREA_PROFILES[areaKey];

  const resolvedCourse = explicitCourse
    ? normalizeToStandardCourse(explicitCourse, areaKey)
    : area.defaultCourse;

  return { college, course: resolvedCourse, city, area };
}

export function CounselingModal({
  isOpen,
  onClose,
  initialCollege = "",
  backgroundImageUrl = null,
  logoUrl = null,
  preselectedCourse = null,
  courseOptions = null,
  collectMarks = false,
  redirectUrl = null,
  applicationLink = null,
}: CounselingModalProps) {
  const pathname = usePathname() || "/";
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const context = useMemo(
    () => resolveModalContext(initialCollege, pathname),
    [initialCollege, pathname]
  );

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: context.city || "",
    state: "",
    marks10th: "",
    marks12th: "",
    gradMarks: "",
    interestedCollege: context.college || "",
    interestedCourse: context.course || "",
    consent: true,
    honeypot: "",
  });

  const hasCollegeCourseOptions = Array.isArray(courseOptions) && courseOptions.length > 0;

  // Always refresh modal context & desired program cleanly whenever opened or trigger changes
  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setErrorMessage(null);
    const resolvedInitialCourse = preselectedCourse
      ? preselectedCourse
      : hasCollegeCourseOptions
      ? courseOptions.includes(context.course)
        ? context.course
        : courseOptions.length === 1
        ? courseOptions[0]
        : ""
      : context.course || "";
    setFormData((prev) => ({
      ...prev,
      city: context.city || prev.city,
      interestedCollege: context.college || "",
      interestedCourse: resolvedInitialCourse,
    }));
  }, [isOpen, context.city, context.college, context.course, preselectedCourse, hasCollegeCourseOptions, courseOptions]);

  // When opened on a college page with its own courses, show ONLY that college's courses
  const selectOptions = useMemo(() => {
    if (hasCollegeCourseOptions) {
      const list = [...courseOptions];
      if (preselectedCourse && !list.includes(preselectedCourse)) {
        list.unshift(preselectedCourse);
      }
      return list;
    }
    const list = [...STANDARD_PROGRAMS];
    if (formData.interestedCourse && !list.includes(formData.interestedCourse)) {
      list.unshift(formData.interestedCourse);
    }
    return list;
  }, [hasCollegeCourseOptions, courseOptions, preselectedCourse, formData.interestedCourse]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanPhone = formData.phone.replace(/[^\d+]/g, "").trim();
    if (cleanPhone.length < 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!formData.name.trim()) {
      setErrorMessage("Please enter your official full name.");
      return;
    }

    if (!formData.city.trim()) {
      setErrorMessage("Please enter your city.");
      return;
    }

    if (!formData.state.trim()) {
      setErrorMessage("Please select your state.");
      return;
    }

    if (collectMarks && (!formData.marks10th.trim() || !formData.marks12th.trim())) {
      setErrorMessage("Please enter both your 10th and 12th marks.");
      return;
    }

    if (!redirectUrl && !collectMarks && !formData.interestedCourse) {
      setErrorMessage("Please select your target program / stream.");
      return;
    }

    setIsSubmitting(true);

    try {
      const urlParams =
        typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
      const utmSource = urlParams?.get("utm_source") || null;
      const utmMedium = urlParams?.get("utm_medium") || null;
      const utmCampaign = urlParams?.get("utm_campaign") || null;
      const landingPage = typeof window !== "undefined" ? window.location.pathname : "/";
      const referringPage = typeof document !== "undefined" ? document.referrer : null;
      const combinedLocation = [formData.city.trim(), formData.state.trim()].filter(Boolean).join(", ");

      const marksSummary = collectMarks
        ? ` | 10th: ${formData.marks10th.trim()} | 12th: ${formData.marks12th.trim()}${
            formData.gradMarks.trim() ? ` | Latest/Grad: ${formData.gradMarks.trim()}` : ""
          }`
        : "";

      const res = await submitPublicEnquiryAction({
        fullName: formData.name.trim(),
        email: formData.email.trim(),
        phone: cleanPhone,
        preferredLocation: combinedLocation || context.city || "India",
        currentQualification: collectMarks
          ? `10th: ${formData.marks10th.trim()}, 12th: ${formData.marks12th.trim()}`
          : undefined,
        enquiryMessage: `College: ${formData.interestedCollege || "Open to counseling"} | Program: ${
          formData.interestedCourse || (collectMarks ? "MBA / PGDM" : "General")
        } | State: ${formData.state.trim()} | City: ${formData.city.trim()}${marksSummary}${
          redirectUrl ? ` | Action: Official Website Visit` : ""
        }`,
        consentStatus: formData.consent,
        source: redirectUrl
          ? "official_website_gate"
          : collectMarks
          ? "mba_enquiry_form"
          : initialCollege
          ? `modal_${initialCollege.slice(0, 30)}`
          : "website_modal",
        landingPage,
        referringPage,
        utmSource,
        utmMedium,
        utmCampaign,
        honeypot: formData.honeypot,
      });

      if (!res.success) {
        setErrorMessage(
          res.error?.message ||
            "Unable to register your enquiry right now. Please message our admissions desk directly on WhatsApp."
        );
      } else {
        setSubmitted(true);
        if (redirectUrl && typeof window !== "undefined") {
          window.open(redirectUrl, "_blank", "noopener,noreferrer");
        }
      }
    } catch (err: unknown) {
      console.error("[CounselingModal] Submission caught error:", err);
      setErrorMessage(
        "An unexpected error occurred. Please chat with our counselor on WhatsApp directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resolvedHeaderImage = backgroundImageUrl || "/images/modal/counsellor_cover.jpg";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-gray-100 overflow-hidden text-[#15182D] flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Domain-Specific Simple Visual Header Banner */}
        <div
          className={`relative ${logoUrl ? "h-32 sm:h-36" : "h-24 sm:h-28"} w-full shrink-0 overflow-hidden bg-[#15182D]`}
        >
          <Image
            src={resolvedHeaderImage}
            alt={context.college || context.area.headerTitle}
            fill
            sizes="520px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />

          <div className="relative z-10 h-full px-5 py-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0 space-y-2">
              {logoUrl && (
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white p-1.5 shadow-md border border-white/40 relative overflow-hidden shrink-0">
                  <Image
                    src={logoUrl}
                    alt={`${context.college || "College"} logo`}
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </div>
              )}
              {context.college ? (
                <div className="space-y-0.5">
                  <h2 className="font-display text-base sm:text-lg font-extrabold text-white leading-tight truncate">
                    {context.college}
                  </h2>
                  {redirectUrl ? (
                    <p className="text-[11px] text-amber-300 font-semibold truncate">
                      Submit details to visit official website
                    </p>
                  ) : preselectedCourse ? (
                    <p className="text-[11px] text-amber-300 font-semibold truncate">
                      Applying for: {preselectedCourse}
                    </p>
                  ) : null}
                </div>
              ) : (
                <div className="space-y-0.5">
                  <h2 className="font-display text-base sm:text-lg font-extrabold text-white leading-tight truncate">
                    {context.area.headerTitle}
                  </h2>
                  <p className="text-[11px] text-white/80 truncate">
                    {context.city
                      ? `Regional desk for ${context.city}`
                      : "Find colleges that match your goals"}
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#15182D] flex items-center justify-center transition-colors shrink-0 cursor-pointer border border-white/25"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto overflow-x-hidden p-4 sm:p-5 flex-1 space-y-3.5">
          {submitted ? (
            <div className="space-y-4">
              <SubmissionSuccessView
                title={redirectUrl ? "Redirecting to Official Website..." : "Thank You!"}
                quote={
                  redirectUrl
                    ? `Your details are confirmed. Opening ${context.college || "the official college website"} in a new tab.`
                    : "Your request has been received. Our senior advisor will reach out to you shortly."
                }
                applicationLink={applicationLink}
                onClose={() => {
                  setSubmitted(false);
                  onClose();
                }}
                whatsappMessage={`Hello Aspirant Vision, I just submitted my enquiry for ${
                  formData.interestedCollege || formData.city || formData.interestedCourse
                }.`}
              />
              {redirectUrl && (
                <a
                  href={redirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn-red text-white w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                >
                  <span>Proceed to Official Website</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {errorMessage && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2 text-xs text-[#E31E2B]">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="font-bold block">Admissions Notice</span>
                    <span>{errorMessage}</span>
                  </div>
                </div>
              )}

              {/* Anti-spam Honeypot */}
              <input
                type="text"
                name="user_note"
                value={formData.honeypot}
                onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Personal Details Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-1">
                    Student Full Name <span className="text-[#E31E2B]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formData.name} placeholder="Full Name"
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E31E2B]/10 focus:border-[#E31E2B] text-xs sm:text-[13px] outline-none transition-all bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-1">
                    WhatsApp Mobile Number <span className="text-[#E31E2B]">*</span>
                  </label>
                  <div className="relative">
                    <span className="text-xs font-bold text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 select-none">
                      +91
                    </span>
                    <input
                      type="tel" placeholder="Mobile Number"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E31E2B]/10 focus:border-[#E31E2B] text-xs sm:text-[13px] outline-none transition-all bg-white font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-1">
                  Email Address <span className="text-[#E31E2B]">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E31E2B]/10 focus:border-[#E31E2B] text-xs sm:text-[13px] outline-none transition-all bg-white"
                  />
                </div>
              </div>

              {/* State & City Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-1">
                    State <span className="text-[#E31E2B]">*</span>
                  </label>
                  <select
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E31E2B]/10 focus:border-[#E31E2B] text-xs sm:text-[13px] outline-none transition-all bg-white font-medium text-gray-800 cursor-pointer"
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
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-1">
                    City <span className="text-[#E31E2B]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="Enter City"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E31E2B]/10 focus:border-[#E31E2B] text-xs sm:text-[13px] outline-none transition-all bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Marks Section (shown for MBA / PGDM & Associated College Enquiry Forms) */}
              {collectMarks && (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-1">
                        10th Marks (%) <span className="text-[#E31E2B]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 88%"
                        value={formData.marks10th}
                        onChange={(e) => setFormData({ ...formData, marks10th: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E31E2B]/10 focus:border-[#E31E2B] text-xs sm:text-[13px] outline-none transition-all bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-1">
                        12th Marks (%) <span className="text-[#E31E2B]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 84%"
                        value={formData.marks12th}
                        onChange={(e) => setFormData({ ...formData, marks12th: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E31E2B]/10 focus:border-[#E31E2B] text-xs sm:text-[13px] outline-none transition-all bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-1">
                      Graduation / Latest Marks (%) <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 76% or 8.0 CGPA"
                      value={formData.gradMarks}
                      onChange={(e) => setFormData({ ...formData, gradMarks: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E31E2B]/10 focus:border-[#E31E2B] text-xs sm:text-[13px] outline-none transition-all bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Academic Target Row — Hidden when a specific course was already clicked, collecting marks, or redirecting to official website */}
              {!preselectedCourse && !redirectUrl && !collectMarks && (
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-1">
                    Target Program / Stream <span className="text-[#E31E2B]">*</span>
                  </label>
                  <div className="relative">
                    <GraduationCap className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      required
                      value={formData.interestedCourse}
                      onChange={(e) =>
                        setFormData({ ...formData, interestedCourse: e.target.value })
                      }
                      className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E31E2B]/10 focus:border-[#E31E2B] text-xs sm:text-[13px] outline-none transition-all bg-white font-semibold text-gray-800 cursor-pointer"
                    >
                      <option value="">Select Desired Program...</option>
                      {selectOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Consent Checkbox */}
              <label className="flex items-start gap-2.5 text-[11px] text-gray-500 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-0.5 rounded border-gray-300 text-[#E31E2B] focus:ring-[#E31E2B]"
                />
                <span>
                  I authorize senior academic counsellors to share verified cutoff &amp; admission
                  updates via WhatsApp &amp; Call.
                </span>
              </label>

              {/* Submit CTA */}
              <div className="pt-1.5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="tactile-btn-red text-white w-full py-3 px-6 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 shadow-md transition-all"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Registering Counselling Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Instant WhatsApp Alternative */}
              <div className="text-center pt-1">
                <a
                  href={`https://wa.me/919938362938?text=Hello%20Aspirant%20Vision,%20I%20would%20like%20guidance%20for%20admission%20into%20${encodeURIComponent(
                    formData.interestedCollege || formData.city || formData.interestedCourse || "Programs"
                  )}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11.5px] font-semibold text-emerald-700 bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-200/60 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Prefer a quick chat? Connect on WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
