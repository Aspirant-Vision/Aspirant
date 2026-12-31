"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Building2,
  Award,
  Globe,
  Phone,
  Mail,
  CheckCircle2,
  Sparkles,
  Layers,
  FileCheck,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Clock,
  IndianRupee,
  Search,
  ArrowRight,
  MessageCircle,
  BookOpen,
  Users,
  Loader2,
  Bell,
  BellRing,
  Calendar,
  BadgeCheck,
  UserCheck,
  Bookmark,
  Wifi,
  Library,
  Dumbbell,
  Microscope,
  Utensils,
  Bus,
  HeartPulse,
  Briefcase,
  Landmark,
  Info,
  User,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import { CounselingTriggerButton } from "@/components/colleges/counseling-trigger-button";
import { submitPublicEnquiryAction } from "@/lib/crm/actions";
import { SubmissionSuccessView } from "@/components/ui/submission-success-view";
import { getCollegeCoverImage, getCollegeDisciplineMeta } from "@/lib/discipline-meta";
import {
  extractCollegeExtras,
  CollegeProgramItem,
  DetailedFacilityItem,
  FACILITY_CATEGORIES,
} from "@/lib/college/extras";
import { cn } from "@/lib/utils";

import {
  toggleCollegeShortlistAction,
  getStudentShortlistedCollegeIdsAction,
} from "@/lib/student/actions";

interface CollegeDetailClientViewProps {
  college: any;
  offeredCourses: any[];
  scholarships: any[];
  relatedColleges: any[];
}

interface CollegeNoticeItem {
  id: string;
  category: "Admissions" | "Exams & Cutoffs" | "Fees & Aid" | "General";
  badge: string;
  badgeTone: "red" | "emerald" | "amber" | "blue";
  dateLabel: string;
  title: string;
  summary: string;
  isUrgent?: boolean;
}

function resolveFacilityFallbackImage(
  title: string,
  category: string,
  gallery: string[],
  coverUrl: string | null | undefined,
  collegeType: string | null | undefined,
  index: number
): string {
  const lower = `${title} ${category}`.toLowerCase();
  if (lower.includes("library") || lower.includes("book") || lower.includes("digital")) {
    return "/images/auth/campus_library.jpg";
  }
  if (lower.includes("lab") || lower.includes("research") || lower.includes("workshop")) {
    return "/images/disciplines/engineering.jpg";
  }
  if (lower.includes("seminar") || lower.includes("auditorium") || lower.includes("placement")) {
    return "/images/disciplines/management.jpg";
  }
  if (gallery.length > 0) {
    return gallery[index % gallery.length];
  }
  if (lower.includes("campus") || lower.includes("hostel") || lower.includes("sport")) {
    const fallbacks = ["/images/apply/life1.jpg", "/images/apply/life2.jpg", "/images/apply/life3.jpg", "/images/apply/life5.jpg"]; return fallbacks[index % fallbacks.length];
  }
  return ["/images/apply/life1.jpg", "/images/apply/life2.jpg", "/images/apply/life3.jpg", "/images/apply/life5.jpg"][index % 4];
}

function getFacilityDefaultDetail(name: string): {
  category: string;
  specs: string;
  description: string;
} {
  const lower = name.toLowerCase();
  if (lower.includes("library")) {
    return {
      category: "Library & Digital",
      specs: "Digital E-Journals • Quiet Study Zones • Wi-Fi Access",
      description:
        "Equipped with academic reference volumes, national/international e-journals, research databases, and dedicated individual & collaborative reading halls.",
    };
  }
  if (lower.includes("lab") || lower.includes("research")) {
    return {
      category: "Academics & Labs",
      specs: "Industry-Standard Equipment • Practical Sessions",
      description:
        "Modern departmental laboratories designed for hands-on experimentation, capstone research projects, and industry-aligned skill training.",
    };
  }
  if (lower.includes("hostel") || lower.includes("cafe") || lower.includes("food")) {
    return {
      category: "Hostel & Dining",
      specs: "24x7 Security • Furnished Rooms • Hygienic Mess",
      description:
        "Safe, supervised residential blocks and hygienic dining facilities offering balanced meals, study desks, laundry support, and round-the-clock power backup.",
    };
  }
  if (lower.includes("sport") || lower.includes("gym")) {
    return {
      category: "Sports & Wellness",
      specs: "Outdoor Courts • Indoor Fitness • Coaching Support",
      description:
        "Dedicated athletic grounds, indoor sports arenas, and modern fitness facilities promoting student health, inter-college tournaments, and recreation.",
    };
  }
  return {
    category: "Campus Amenities",
    specs: "Student-First Access • Verified Infrastructure",
    description: `${name} available across the campus to support daily academic, residential, and co-curricular student needs.`,
  };
}

const TOP_RECRUITERS_LIST = [
  "Microsoft",
  "Amazon",
  "Google",
  "Deloitte",
  "TCS Digital",
  "Infosys",
  "Wipro",
  "Cognizant",
  "Accenture",
  "Tata Motors",
  "L&T",
  "HDFC Bank",
  "ICICI Bank",
];

const INDIAN_STATES_LIST = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi NCR",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Chandigarh", "Puducherry", "Other",
];

function getFacilityIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("wi-fi") || lower.includes("wifi") || lower.includes("internet"))
    return <Wifi className="w-4 h-4 text-[#0F2A44] shrink-0" />;
  if (lower.includes("library")) return <Library className="w-4 h-4 text-[#0F2A44] shrink-0" />;
  if (lower.includes("sport") || lower.includes("gym"))
    return <Dumbbell className="w-4 h-4 text-[#0F2A44] shrink-0" />;
  if (lower.includes("lab") || lower.includes("research"))
    return <Microscope className="w-4 h-4 text-[#0F2A44] shrink-0" />;
  if (lower.includes("cafe") || lower.includes("food") || lower.includes("mess"))
    return <Utensils className="w-4 h-4 text-[#0F2A44] shrink-0" />;
  if (lower.includes("transport") || lower.includes("bus"))
    return <Bus className="w-4 h-4 text-[#0F2A44] shrink-0" />;
  if (lower.includes("medical") || lower.includes("hospital") || lower.includes("health"))
    return <HeartPulse className="w-4 h-4 text-[#0F2A44] shrink-0" />;
  if (lower.includes("placement") || lower.includes("incubation"))
    return <Briefcase className="w-4 h-4 text-[#0F2A44] shrink-0" />;
  if (lower.includes("hostel")) return <Building2 className="w-4 h-4 text-[#0F2A44] shrink-0" />;
  return <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />;
}

export function CollegeDetailClientView({
  college,
  offeredCourses,
  scholarships,
  relatedColleges,
}: CollegeDetailClientViewProps) {
  const router = useRouter();
  const { openModal } = useCounselingModal();
  const [isShortlisted, setIsShortlisted] = useState(false);
  const [isTogglingShortlist, setIsTogglingShortlist] = useState(false);

  useEffect(() => {
    let active = true;
    getStudentShortlistedCollegeIdsAction().then((res) => {
      if (active && res.success) {
        setIsShortlisted(res.data.includes(college.id));
      }
    });
    return () => {
      active = false;
    };
  }, [college.id]);

  const handleToggleShortlist = async () => {
    setIsTogglingShortlist(true);
    try {
      const res = await toggleCollegeShortlistAction(college.id);
      if (!res.success) {
        if (res.error?.code === "UNAUTHORIZED") {
          router.push(`/login?next=${encodeURIComponent(`/colleges/${college.slug}`)}`);
        }
        return;
      }
      setIsShortlisted(res.data.shortlisted);
    } finally {
      setIsTogglingShortlist(false);
    }
  };

  // Active in-page tab + scroll-spy lock when smoothly scrolling via click
  const [activeTab, setActiveTab] = useState("overview");
  const isManualScrollRef = useRef(false);
  const manualScrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navBarRef = useRef<HTMLDivElement>(null);

  // Courses filtering & search (covers both catalog courses and admin-added programs)
  const [degreeFilter, setDegreeFilter] = useState("all");
  const [schoolFilter, setSchoolFilter] = useState("all");
  const [courseSearch, setCourseSearch] = useState("");

  // Notification category filter
  const [noticeFilter, setNoticeFilter] = useState<
    "All" | "Admissions" | "Exams & Cutoffs" | "Fees & Aid" | "General"
  >("All");

  // Facility category filter
  const [facilityFilter, setFacilityFilter] = useState<string>("All");

  // Extract structured extras stored in ranking_information (plus legacy fallbacks)
  const collegeExtras = useMemo(() => extractCollegeExtras(college), [college]);
  const adminPrograms: CollegeProgramItem[] = collegeExtras.programs;
  const collegeProgramOptions = useMemo(() => {
    const names: string[] = [];
    const seen = new Set<string>();
    for (const cc of offeredCourses) {
      const n = (cc.courses?.name || cc.course_name_override || "").trim();
      if (n && !seen.has(n.toLowerCase())) {
        seen.add(n.toLowerCase());
        names.push(n);
      }
    }
    for (const p of adminPrograms) {
      const n = (p.title || "").trim();
      if (n && !seen.has(n.toLowerCase())) {
        seen.add(n.toLowerCase());
        names.push(n);
      }
    }
    return names;
  }, [offeredCourses, adminPrograms]);

  const activeRecruiters =
    collegeExtras.topRecruiters.length > 0 ? collegeExtras.topRecruiters : TOP_RECRUITERS_LIST;

  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadCity, setLeadCity] = useState("");
  const [leadState, setLeadState] = useState("");
  const [leadCourse, setLeadCourse] = useState(collegeProgramOptions[0] || "");
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);

  const disciplineMeta = getCollegeDisciplineMeta(college.college_type);
  const facilities = useMemo(
    () =>
      Array.isArray(college.facilities) && college.facilities.length > 0
        ? (college.facilities as string[])
        : [
            "Wi-Fi Enabled Campus",
            "Central Digital Library",
            "Separate Boys & Girls Hostels",
            "Modern Laboratories",
            "Dedicated Placement Cell",
            "Sports & Student Activity Center",
          ],
    [college.facilities]
  );
  const hasCustomFacilities =
    (Array.isArray(college.facilities) && college.facilities.length > 0) ||
    collegeExtras.detailedFacilities.length > 0;
  const highlights = Array.isArray(college.highlights) ? (college.highlights as string[]) : [];
  const gallery = useMemo(
    () => (Array.isArray(college.gallery_images) ? (college.gallery_images as string[]) : []),
    [college.gallery_images]
  );

  // Build visual showcase facility cards (prioritizes admin-entered detailedFacilities with photos)
  const showcaseFacilities: DetailedFacilityItem[] = useMemo(() => {
    if (collegeExtras.detailedFacilities.length > 0) {
      return collegeExtras.detailedFacilities.map((df, idx) => ({
        ...df,
        imageUrl:
          df.imageUrl ||
          resolveFacilityFallbackImage(
            df.title,
            df.category,
            gallery,
            college.cover_image_url,
            college.college_type,
            idx
          ),
      }));
    }

    return facilities.slice(0, 4).map((fac, idx) => {
      const defaults = getFacilityDefaultDetail(fac);
      return {
        title: fac,
        category: defaults.category,
        capacityOrSpecs: defaults.specs,
        description: defaults.description,
        imageUrl: resolveFacilityFallbackImage(
          fac,
          defaults.category,
          gallery,
          college.cover_image_url,
          college.college_type,
          idx
        ),
      };
    });
  }, [collegeExtras.detailedFacilities, facilities, gallery, college.cover_image_url, college.college_type]);

  const filteredShowcaseFacilities = useMemo(() => {
    if (facilityFilter === "All") return showcaseFacilities;
    return showcaseFacilities.filter((f) => f.category === facilityFilter);
  }, [showcaseFacilities, facilityFilter]);

  const totalProgramsCount = offeredCourses.length + adminPrograms.length;

  // Entrance exams pills
  const parsedExams = useMemo(() => {
    if (!college.entrance_exams || typeof college.entrance_exams !== "string") return [];
    return college.entrance_exams
      .split(/[,|/;]+/)
      .map((s: string) => s.trim())
      .filter(Boolean);
  }, [college.entrance_exams]);

  // Dynamic college notifications & official updates built from college record
  const collegeNotifications: CollegeNoticeItem[] = useMemo(() => {
    const updatedDate = college.updated_at
      ? new Date(college.updated_at).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "Updated Recently";

    const statusText =
      college.admission_status === "closing_soon"
        ? "Closing Soon"
        : college.admission_status === "upcoming"
        ? "Upcoming Cycle"
        : college.admission_status === "closed"
        ? "Cycle Closed"
        : "Applications Open";

    const statusTone: CollegeNoticeItem["badgeTone"] =
      college.admission_status === "closing_soon"
        ? "red"
        : college.admission_status === "upcoming"
        ? "amber"
        : college.admission_status === "closed"
        ? "blue"
        : "emerald";

    const items: CollegeNoticeItem[] = [
      {
        id: "admission-cycle",
        category: "Admissions",
        badge: statusText,
        badgeTone: statusTone,
        dateLabel: updatedDate,
        title: `${college.name} — 2027–27 Admission Counselling & Seat Allotment`,
        summary:
          college.admission_start_date || college.admission_end_date
            ? `Admission window: ${college.admission_start_date || "Open Now"} to ${
                college.admission_end_date || "Until Seats Fill"
              }. Merit screening and branch counseling active.`
            : "Online application screening, document verification, and 1-on-1 merit seat counseling are currently active for 2027–27 intake.",
        isUrgent: college.admission_status === "open" || college.admission_status === "closing_soon",
      },
      {
        id: "exam-cutoff",
        category: "Exams & Cutoffs",
        badge: "Cutoff Alert",
        badgeTone: "amber",
        dateLabel: "2027–27 Cycle",
        title:
          parsedExams.length > 0
            ? `Accepted Scorecards: ${parsedExams.join(", ")}`
            : `${college.college_type || "Academic"} Entrance & Merit Screening Update`,
        summary:
          parsedExams.length > 0
            ? `Candidates appearing in ${parsedExams.join(
                ", "
              )} can request expected rank-to-branch cutoff mapping and counselling round guidance.`
            : "Merit list shortlisting considers qualifying academic percentages alongside national/state entrance scores where applicable.",
      },
      {
        id: "fees-aid",
        category: "Fees & Aid",
        badge: scholarships.length > 0 ? `${scholarships.length} Aid Schemes` : "Fee Disclosure",
        badgeTone: "blue",
        dateLabel: "Verified Structure",
        title:
          totalProgramsCount > 0
            ? `Updated Fee Schedule & ${totalProgramsCount} Listed Programs Available`
            : "Tuition Fee Breakdown & Merit Scholarship Concessions",
        summary:
          scholarships.length > 0
            ? `${scholarships.length} scholarship and tuition concession schemes are available for eligible applicants. Check fee eligibility before application lock.`
            : "Complete annual tuition breakdown, hostel options, and merit-based fee concession eligibility can be reviewed with the admissions desk.",
      },
    ];

    if (college.nirf_rank || college.naac_grade || college.other_rankings) {
      items.push({
        id: "accreditation-update",
        category: "Admissions",
        badge: "Verified Standing",
        badgeTone: "emerald",
        dateLabel: "Institutional Audit",
        title: `Accreditation & Ranking Confirmation${
          college.nirf_rank ? ` (NIRF #${college.nirf_rank})` : ""
        }`,
        summary: `${
          college.naac_grade ? `NAAC ${college.naac_grade} accredited. ` : ""
        }${college.other_rankings ? `${college.other_rankings}. ` : ""}${
          college.recognition_details || "Recognized degree programs verified for the current academic session."
        }`,
      });
    }

    const customItems: CollegeNoticeItem[] = collegeExtras.notifications.map((n, idx) => ({
      id: `custom-${idx}`,
      category: n.category || "Admissions",
      badge: n.badge || "Official Update",
      badgeTone: n.isUrgent ? "red" : "emerald",
      dateLabel: n.dateLabel || updatedDate,
      title: n.title,
      summary: n.summary,
      isUrgent: n.isUrgent,
    }));

    return [...customItems, ...items];
  }, [college, collegeExtras.notifications, parsedExams, scholarships.length, totalProgramsCount]);

  const filteredNotices = useMemo(() => {
    if (noticeFilter === "All") return collegeNotifications;
    return collegeNotifications.filter((n) => n.category === noticeFilter);
  }, [collegeNotifications, noticeFilter]);

  // Filter catalog offered courses
  const filteredCourses = offeredCourses.filter((cc) => {
    const c = cc.courses;
    if (!c) return false;
    const nameMatch =
      !courseSearch.trim() ||
      c.name.toLowerCase().includes(courseSearch.toLowerCase()) ||
      c.stream?.toLowerCase().includes(courseSearch.toLowerCase());

    const degreeMatch =
      degreeFilter === "all" ||
      (degreeFilter === "ug" &&
        (c.degree_type === "Bachelors" ||
          c.degree_type?.includes("UG") ||
          c.name.startsWith("B."))) ||
      (degreeFilter === "pg" &&
        (c.degree_type === "Masters" ||
          c.degree_type?.includes("PG") ||
          c.name.startsWith("M.") ||
          c.name.includes("MBA"))) ||
      (degreeFilter === "diploma" &&
        (c.degree_type === "Diploma" || c.name.includes("Diploma")));

    return nameMatch && degreeMatch;
  });

  // School-wise program categorization list
  const availableSchools = useMemo(() => {
    const schools = new Set<string>();
    for (const prog of adminPrograms) {
      if (prog.school && prog.school.trim()) {
        schools.add(prog.school.trim());
      }
    }
    return Array.from(schools);
  }, [adminPrograms]);

  // Filter admin-added programs with the exact same degree/school/search controls
  const filteredAdminPrograms = adminPrograms.filter((prog) => {
    const q = courseSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      prog.title.toLowerCase().includes(q) ||
      prog.degreeType.toLowerCase().includes(q) ||
      (prog.school || "").toLowerCase().includes(q) ||
      (prog.specialization || "").toLowerCase().includes(q);

    const matchesSchool =
      schoolFilter === "all" ||
      (prog.school || "").trim().toLowerCase() === schoolFilter.toLowerCase();

    const deg = prog.degreeType.toLowerCase();
    const matchesDegree =
      degreeFilter === "all" ||
      (degreeFilter === "ug" &&
        (deg.startsWith("b.") || deg === "bba" || deg === "ba" || deg === "mbbs" || deg === "llb")) ||
      (degreeFilter === "pg" &&
        (deg.startsWith("m.") || deg === "mba" || deg === "pgdm" || deg === "llm" || deg === "md" || deg === "ma")) ||
      (degreeFilter === "diploma" && (deg.includes("diploma") || deg.includes("certificate")));

    return matchesSearch && matchesDegree && matchesSchool;
  });

  // Navigation tabs configuration
  const navTabs = useMemo(() => {
    const tabs: Array<{
      id: string;
      label: string;
      badge?: number;
      isLive?: boolean;
    }> = [
      { id: "overview", label: "Overview" },
      {
        id: "courses",
        label: "Programs & Fees",
        badge: totalProgramsCount,
      },
      { id: "admissions", label: "Admissions 2027" },
      { id: "placements", label: "Placements & Recruiters" },
      { id: "facilities", label: "Campus Facilities" },
    ];
    if (scholarships.length > 0) {
      tabs.push({ id: "scholarships", label: "Tuition Aid", badge: scholarships.length });
    }
    if (gallery.length > 0) {
      tabs.push({ id: "gallery", label: "Photos" });
    }
    tabs.push({
      id: "updates",
      label: "Notifications",
      badge: collegeNotifications.length,
      isLive: true,
    });
    return tabs;
  }, [collegeNotifications.length, totalProgramsCount, scholarships.length, gallery.length]);

  // Automatic Scroll-Spy: updates activeTab smoothly as user scrolls down or up
  useEffect(() => {
    const sectionIds = navTabs.map((t) => t.id);

    const handleScroll = () => {
      if (isManualScrollRef.current) return;

      // Activation line positioned comfortably below the fixed TopNavBar + sticky sub-nav
      const triggerLine = Math.min(220, window.innerHeight * 0.32);
      let currentSection = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          currentSection = id;
        }
      }

      setActiveTab((prev) => (prev !== currentSection ? currentSection : prev));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navTabs]);

  // Keep active tab button centered inside horizontal nav bar ONLY (never affects vertical page scroll)
  useEffect(() => {
    const navEl = navBarRef.current;
    if (!navEl) return;
    const activeBtn = navEl.querySelector<HTMLElement>(`[data-tab-id="${activeTab}"]`);
    if (activeBtn) {
      const targetLeft =
        activeBtn.offsetLeft - navEl.clientWidth / 2 + activeBtn.offsetWidth / 2;
      navEl.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }
  }, [activeTab]);

  useEffect(() => {
    return () => {
      if (manualScrollTimeoutRef.current) clearTimeout(manualScrollTimeoutRef.current);
    };
  }, []);

  const handleSidebarSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError(null);

    const clean = leadPhone.replace(/[^\d+]/g, "").trim();
    if (clean.length < 10) {
      setLeadError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!leadName.trim()) {
      setLeadError("Please enter your name.");
      return;
    }

    setIsSubmittingLead(true);
    try {
      const email = `lead_${clean.replace(/[^0-9]/g, "")}@aspirantvision.in`;
      const combinedLocation = [leadCity.trim(), leadState.trim()].filter(Boolean).join(", ");
      const res = await submitPublicEnquiryAction({
        fullName: leadName.trim(),
        phone: clean,
        email,
        interestedCollegeId: college.id,
        preferredLocation: combinedLocation || college.city || "Direct Profile Form",
        enquiryMessage: `Direct Application: ${college.name} | Target: ${leadCourse}${
          combinedLocation ? ` | Location: ${combinedLocation}` : ""
        }`,
        source: `college_profile_${college.slug}`,
        landingPage: `/colleges/${college.slug}`,
        consentStatus: true,
      });

      if (res.success) {
        setLeadSuccess(true);
      } else {
        setLeadError(res.error?.message || "Failed to submit. Please chat on WhatsApp.");
      }
    } catch (err: any) {
      setLeadError(err?.message || "An unexpected error occurred.");
    } finally {
      setIsSubmittingLead(false);
    }
  };

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    isManualScrollRef.current = true;
    if (manualScrollTimeoutRef.current) clearTimeout(manualScrollTimeoutRef.current);
    manualScrollTimeoutRef.current = setTimeout(() => {
      isManualScrollRef.current = false;
    }, 750);

    const element = document.getElementById(id);
    if (element) {
      const offset = 136;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Structured Fact Sheet Items from College DB Record
  const institutionalFacts = useMemo(() => {
    const facts: Array<{ label: string; value: string }> = [];
    if (college.college_type) facts.push({ label: "Institution Category", value: college.college_type });
    if (college.ownership_type) facts.push({ label: "Ownership / Governance", value: college.ownership_type });
    if (college.established_year)
      facts.push({ label: "Established Year", value: String(college.established_year) });
    if (college.affiliation) facts.push({ label: "University Affiliation", value: college.affiliation });
    if (college.accreditation_body || college.accreditation) {
      facts.push({
        label: "Accreditation",
        value: [college.accreditation_body, college.accreditation_grade || college.accreditation]
          .filter(Boolean)
          .join(" — "),
      });
    }
    if (college.naac_grade) facts.push({ label: "NAAC Grade", value: college.naac_grade });
    if (college.nirf_rank) facts.push({ label: "NIRF Standing", value: `#${college.nirf_rank} All-India` });
    if (college.other_rankings) facts.push({ label: "Other National Rankings", value: college.other_rankings });
    facts.push({
      label: "Campus Location",
      value: [college.city, college.state, college.country || "India"].filter(Boolean).join(", "),
    });
    return facts;
  }, [college]);

  return (
    <div className="min-h-screen bg-[#F7F8FC] pb-24">
      {/* 1. FULL-BLEED EDITORIAL HERO */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <Image
          src={getCollegeCoverImage(college.college_type, college.cover_image_url)}
          alt={college.name}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />

        <div className="relative z-10 max-w-[1480px] mx-auto px-3 sm:px-5 lg:px-6 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT: College Identity & CTAs (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0 shadow-md overflow-hidden relative">
                  {college.logo_url ? (
                    <Image
                      src={college.logo_url}
                      alt={college.name}
                      fill
                      sizes="80px"
                      className="object-contain p-1.5"
                    />
                  ) : (
                    <span className="font-display font-extrabold text-2xl text-[#0F2A44]">
                      {college.name.charAt(0)}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold">
                    {college.college_type}
                  </span>
                  {college.ownership_type && (
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200 text-xs font-medium">
                      {college.ownership_type}
                    </span>
                  )}
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.12] tracking-tight">
                {college.name}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-200 font-medium">
                <span className="flex items-center gap-1.5 text-white font-semibold">
                  <MapPin className="w-4 h-4 text-amber-300" />
                  {college.city}, {college.state}
                </span>
                {college.established_year && (
                  <>
                    <span className="text-white/30">•</span>
                    <span>Estd. {college.established_year}</span>
                  </>
                )}
                {college.affiliation && (
                  <>
                    <span className="text-white/30">•</span>
                    <span>{college.affiliation}</span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openModal(college.name, {
                      imageUrl: getCollegeCoverImage(college.college_type, college.cover_image_url),
                      logoUrl: college.logo_url,
                      courseOptions: collegeProgramOptions,
                      applicationLink: collegeExtras.applicationLink,
                    })
                  }
                  className="bg-white text-[#0F2A44] hover:bg-slate-100 text-sm sm:text-base font-bold px-6 py-3 rounded-xl cursor-pointer shadow-md inline-flex items-center gap-2 transition-colors"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {college.website_url && (
                  <button
                    type="button"
                    onClick={() =>
                      openModal(college.name, {
                        imageUrl: getCollegeCoverImage(college.college_type, college.cover_image_url),
                        logoUrl: college.logo_url,
                        courseOptions: collegeProgramOptions,
                        redirectUrl: college.website_url,
                      })
                    }
                    className="px-5 py-3 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Official Website</span>
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT: Inline Enquiry Form Card (5 cols) */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-2xl overflow-hidden text-[#15182D] max-w-md lg:ml-auto">
                <div className="relative bg-[#0F2A44] px-5 py-4 text-white overflow-hidden">
                  <Image
                    src={getCollegeCoverImage(college.college_type, college.cover_image_url)}
                    alt={college.name}
                    fill
                    sizes="420px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A44]/95 via-[#0F2A44]/75 to-[#0F2A44]/40" />
                  <div className="relative z-10">
                    <h2 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                      {college.name}
                    </h2>
                    <p className="text-[11px] text-slate-200 mt-0.5">
                      Request official fee structure &amp; admission guidance
                    </p>
                  </div>
                </div>
                <div className="p-5 sm:p-6">
                  {leadSuccess ? (
                    <SubmissionSuccessView
                      compact={true}
                      title="Request Confirmed!"
                      quote="Our advisor will share fee & cutoff details shortly."
                      applicationLink={collegeExtras.applicationLink}
                      onReset={() => setLeadSuccess(false)}
                      whatsappMessage={`Hello Aspirant Vision, I just checked admission eligibility for ${college.name}.`}
                    />
                  ) : (
                    <form onSubmit={handleSidebarSubmit} className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={leadName} placeholder="Full Name"
                          onChange={(e) => setLeadName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-xs sm:text-sm bg-[#FAFBFD] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                          WhatsApp / Mobile *
                        </label>
                        <div className="flex rounded-xl border border-gray-200 bg-[#FAFBFD] focus-within:bg-white focus-within:border-[#0F2A44] overflow-hidden">
                          <span className="px-3 py-2.5 text-xs font-bold text-gray-500 border-r border-gray-200 bg-gray-50 flex items-center">
                            +91
                          </span>
                          <input
                            type="tel"
                            required
                            value={leadPhone} placeholder="Mobile Number"
                            onChange={(e) => setLeadPhone(e.target.value)}
                            className="w-full px-3 py-2.5 outline-none text-xs sm:text-sm bg-transparent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                          Program
                        </label>
                        <select
                          value={leadCourse}
                          onChange={(e) => setLeadCourse(e.target.value)}
                          aria-label="Program"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-sm bg-[#FAFBFD] focus:bg-white cursor-pointer"
                        >
                          {collegeProgramOptions.length > 0 ? (
                            collegeProgramOptions.map((prog) => (
                              <option key={prog} value={prog}>
                                {prog}
                              </option>
                            ))
                          ) : (
                            <option value="General Admission">General Admission</option>
                          )}
                        </select>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                            State *
                          </label>
                          <select
                            required
                            value={leadState}
                            onChange={(e) => setLeadState(e.target.value)}
                            aria-label="State"
                            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-xs sm:text-sm bg-[#FAFBFD] focus:bg-white cursor-pointer"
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
                          <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                            City *
                          </label>
                          <input
                            type="text"
                            required
                            value={leadCity}
                            placeholder="City"
                            onChange={(e) => setLeadCity(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-[#0F2A44] outline-none text-xs sm:text-sm bg-[#FAFBFD] focus:bg-white"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmittingLead}
                        className="w-full py-3 rounded-xl bg-[#0F2A44] hover:bg-[#1a3a5c] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70"
                      >
                        <span>{isSubmittingLead ? "Submitting..." : "Submit Application"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DARK NAVY STATS BAR (Auto-expands evenly without gaps) */}
      <div className="bg-[#0A192F] border-t border-white/10 text-white">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-5 lg:px-6 py-5">
          {(() => {
            const statCards: Array<{
              label: string;
              value: string;
              sub: string;
              subClass?: string;
            }> = [
              {
                label: "NIRF India Ranking",
                value: college.nirf_rank ? `#${college.nirf_rank}` : "Ranked",
                sub: college.nirf_rank ? "Ministry of Education" : "Recognised Institution",
              },
              ...(college.average_placement
                ? [
                    {
                      label: "Average CTC",
                      value: `₹${college.average_placement} LPA`,
                      sub: college.placement_percentage
                        ? `${college.placement_percentage}% Placement Rate`
                        : "Verified Placement Data",
                      subClass: "text-emerald-300 font-medium",
                    },
                  ]
                : []),
              {
                label: "Programs Offered",
                value: totalProgramsCount > 0 ? `${totalProgramsCount} Courses` : college.college_type || "Multi-Stream",
                sub: college.ownership_type || "Recognised Programs",
              },
              {
                label: college.established_year ? "Established" : "Campus Location",
                value: college.established_year
                  ? String(college.established_year)
                  : [college.city, college.state].filter(Boolean).join(", ") || "India",
                sub: college.established_year
                  ? [college.city, college.state].filter(Boolean).join(", ") || "India"
                  : college.country || "India",
              },
            ];

            return (
              <div className="grid grid-cols-2 md:grid-flow-col md:auto-cols-fr gap-4 sm:gap-6 divide-y sm:divide-y-0 md:divide-x divide-white/15">
                {statCards.map((card, i) => (
                  <div
                    key={card.label}
                    className={cn(
                      "flex flex-col justify-between pt-2 sm:pt-0",
                      i === 0 ? "md:pl-2" : "md:pl-6"
                    )}
                  >
                    <span className="text-[10px] font-semibold text-slate-300 uppercase tracking-wider">
                      {card.label}
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                      {card.value}
                    </span>
                    <span className={cn("text-[10px] text-slate-300 mt-0.5", card.subClass)}>
                      {card.sub}
                    </span>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </div>

      {/* 4. STICKY IN-PAGE NAVIGATION BAR (Mobile dropdown + desktop tabs — zero horizontal scroll) */}
      <div className="sticky top-[60px] sm:top-[68px] z-30 bg-white/95 backdrop-blur-md border-y border-[#E7E9F0] shadow-xs mt-6">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-3 py-2 sm:py-0">
          {/* Mobile Section Switcher Dropdown */}
          <div className="sm:hidden flex-1 min-w-0">
            <select
              value={activeTab}
              onChange={(e) => scrollToSection(e.target.value)}
              aria-label="Jump to college section"
              className="w-full px-3 py-2 rounded-xl border border-[#E7E9F0] bg-[#FAFBFD] text-xs font-bold text-[#15182D] outline-none focus:border-[#E31E2B]"
            >
              {navTabs.map((tab) => (
                <option key={tab.id} value={tab.id}>
                  {tab.label}
                  {tab.badge !== undefined ? ` (${tab.badge})` : ""}
                </option>
              ))}
            </select>
          </div>

          <nav
            ref={navBarRef}
            className="hidden sm:flex flex-wrap items-center gap-1.5 py-2.5 text-xs font-bold"
          >
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-tab-id={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={cn(
                    "px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0",
                    isActive
                      ? "bg-[#15182D] text-white shadow-xs"
                      : "text-[#687086] hover:text-[#15182D] hover:bg-[#F7F8FC]"
                  )}
                >
                  {tab.isLive && (
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full shrink-0",
                        isActive ? "bg-[#FF4D58]" : "bg-[#E31E2B] animate-pulse"
                      )}
                    />
                  )}
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && (
                    <span
                      className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded-full font-extrabold leading-none",
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-red-50 text-[#0F2A44] border border-red-200/80"
                      )}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <CounselingTriggerButton
              collegeName={college.name}
              imageUrl={getCollegeCoverImage(college.college_type, college.cover_image_url)}
              logoUrl={college.logo_url}
              courseOptions={collegeProgramOptions}
              applicationLink={collegeExtras.applicationLink}
              size="sm"
              label="Apply Now"
              showIcon={false}
              className="tactile-btn-red text-xs font-bold px-4 py-2 text-white"
            />
          </div>
        </div>
      </div>

      {/* 5. MAIN CONTENT DUAL-COLUMN GRID */}
      <div className="max-w-[1480px] mx-auto px-3 sm:px-5 lg:px-6 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ======================================================== */}
          {/* LEFT COLUMN: DETAILED SECTIONS (8 COLS)                  */}
          {/* ======================================================== */}
          <div className="lg:col-span-8 space-y-8 min-w-0">
            {/* SECTION 1: OVERVIEW & INSTITUTIONAL FACT SHEET */}
            <section
              id="overview"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-6 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#0F2A44]" />
                  <span>Overview &amp; Institutional Fact Sheet</span>
                </h2>
                <span className="text-xs text-[#687086] font-semibold">
                  {college.established_year ? `Estd. ${college.established_year}` : "Verified Campus"}
                </span>
              </div>

              {college.short_description && (
                <p className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-[#E7E9F0] text-sm font-medium text-[#15182D] leading-relaxed">
                  {college.short_description}
                </p>
              )}

              <div className="text-sm sm:text-base text-[#475569] leading-relaxed whitespace-pre-line space-y-3">
                {college.description ||
                  `${college.name} is an accredited institution offering structured degree curricula, dedicated research infrastructure, and placement-oriented career mentorship for students across India.`}
              </div>

              {/* Complete Institutional Fact Sheet Table */}
              <div className="pt-2 space-y-3">
                <h3 className="text-xs font-extrabold text-[#15182D] uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#687086]" />
                  <span>Institutional Profile &amp; Accreditations</span>
                </h3>
                <div className="rounded-2xl border border-[#E7E9F0] overflow-hidden bg-white">
                  <div className="grid grid-cols-1 sm:grid-cols-2 divide-y divide-[#E7E9F0]">
                    {institutionalFacts.map((fact, idx) => (
                      <div
                        key={fact.label}
                        className={cn(
                          "px-4 py-3 flex items-center justify-between gap-4 bg-white",
                          idx % 2 === 0 && "sm:border-r sm:border-[#E7E9F0]"
                        )}
                      >
                        <span className="text-xs font-medium text-[#687086] shrink-0">
                          {fact.label}
                        </span>
                        <span className="text-xs font-bold text-[#15182D] text-right leading-snug">
                          {fact.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {college.recognition_details && (
                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E7E9F0] text-xs text-[#15182D] flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold">Approvals &amp; Recognition: </strong>
                      <span className="text-[#475569]">{college.recognition_details}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Key Highlights Grid */}
              {highlights.length > 0 && (
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <h3 className="text-xs font-extrabold text-[#15182D] uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#0F2A44]" />
                    <span>Key Institutional Highlights</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {highlights.map((hl, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAFBFD] border border-[#E7E9F0] text-xs text-[#15182D] font-semibold"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* SECTION 2: PROGRAMS & FEE EXPLORER (UNIFIED CATALOG + ADMIN PROGRAMS) */}
            <section
              id="courses"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-6 shadow-2xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-[#0F2A44]" />
                    <span>Programs &amp; Official Fee Structure</span>
                  </h2>
                  <p className="text-xs text-[#687086] mt-0.5">
                    Explore verified degree courses, specialization tracks, durations, and fee details.
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-50 text-[#0F2A44] border border-red-200 self-start sm:self-auto">
                  {totalProgramsCount} {totalProgramsCount === 1 ? "Program" : "Programs"} Available
                </span>
              </div>

              {/* Split-Panel UPES-Style Program Selector + Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Left Column: Degree / School Selector Cards (4 cols) */}
                <div className="lg:col-span-4 space-y-2">
                  {[
                    {
                      id: "all",
                      label: "All Programmes",
                      sub: "Complete directory",
                      icon: GraduationCap,
                    },
                    {
                      id: "ug",
                      label: "Undergraduate (UG)",
                      sub: "Bachelor's degrees",
                      icon: BookOpen,
                    },
                    {
                      id: "pg",
                      label: "Postgraduate (PG)",
                      sub: "Master's, MBA & PGDM",
                      icon: Award,
                    },
                    {
                      id: "diploma",
                      label: "Diploma & Certificates",
                      sub: "Short-term tracks",
                      icon: FileCheck,
                    },
                  ].map((tab) => {
                    const TabIcon = tab.icon;
                    const isActive = degreeFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setDegreeFilter(tab.id)}
                        className={cn(
                          "w-full text-left p-2.5 sm:p-3 rounded-xl border transition-all flex items-center gap-3 cursor-pointer",
                          isActive
                            ? "bg-[#0F2A44]/[0.05] border-[#0F2A44] shadow-xs ring-1 ring-[#0F2A44]/15"
                            : "bg-white border-[#E7E9F0] hover:border-[#0F2A44]/40 hover:bg-[#FAFBFD]"
                        )}
                      >
                        <div
                          className={cn(
                            "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-colors",
                            isActive
                              ? "bg-[#0F2A44] text-white border-[#0F2A44]"
                              : "bg-[#F7F8FC] text-[#0F2A44] border-[#E7E9F0]"
                          )}
                        >
                          <TabIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display font-bold text-sm text-[#15182D] leading-tight">
                            {tab.label}
                          </div>
                          <div className="text-[11px] text-[#687086] mt-0.5 truncate">
                            {tab.sub}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right Column: Selected Category Program Cards (8 cols) */}
                <div className="lg:col-span-8 rounded-2xl border border-[#E7E9F0] bg-[#FAFBFD]/70 p-3.5 sm:p-4 space-y-3 min-h-[380px] flex flex-col">
                  {/* Right Panel Header + Search */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-[#E7E9F0]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#E7E9F0] flex items-center justify-center text-[#0F2A44] shrink-0">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold text-sm sm:text-base text-[#15182D]">
                          {degreeFilter === "ug"
                            ? "Undergraduate Programmes"
                            : degreeFilter === "pg"
                            ? "Postgraduate Programmes"
                            : degreeFilter === "diploma"
                            ? "Diploma & Certificate Programmes"
                            : "All Available Programmes"}
                        </h3>
                        <p className="text-[11px] text-[#687086]">
                          Fees, duration &amp; specializations
                        </p>
                      </div>
                    </div>

                    <div className="relative shrink-0">
                      <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={courseSearch}
                        onChange={(e) => setCourseSearch(e.target.value)}
                        placeholder="Search course..."
                        aria-label="Search course"
                        className="w-full sm:w-44 pl-8 pr-3 py-1.5 text-xs rounded-xl border border-[#E7E9F0] bg-white outline-none focus:border-[#0F2A44]"
                      />
                    </div>
                  </div>

                  {/* School-wise Program Categorization */}
                  {availableSchools.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#687086] mr-1">
                        School:
                      </span>
                      <button
                        type="button"
                        onClick={() => setSchoolFilter("all")}
                        className={cn(
                          "px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer",
                          schoolFilter === "all"
                            ? "bg-[#0F2A44] text-white border-[#0F2A44]"
                            : "bg-white text-[#475569] border-[#E7E9F0] hover:border-[#0F2A44]/40"
                        )}
                      >
                        All Schools
                      </button>
                      {availableSchools.map((sch) => (
                        <button
                          key={sch}
                          type="button"
                          onClick={() => setSchoolFilter(sch)}
                          className={cn(
                            "px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer",
                            schoolFilter === sch
                              ? "bg-[#0F2A44] text-white border-[#0F2A44]"
                              : "bg-white text-[#475569] border-[#E7E9F0] hover:border-[#0F2A44]/40"
                          )}
                        >
                          {sch}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Empty State */}
                  {filteredCourses.length === 0 && filteredAdminPrograms.length === 0 ? (
                    <div className="text-center py-6 bg-white rounded-xl border border-dashed border-gray-200 space-y-2 px-4">
                      <BookOpen className="w-7 h-7 text-gray-300 mx-auto" />
                      <div className="text-xs sm:text-sm font-bold text-[#15182D]">
                        {totalProgramsCount === 0
                          ? `Request Official ${college.name} Fee Brochure`
                          : "No matching programs found"}
                      </div>
                      <p className="text-xs text-[#687086] max-w-md mx-auto">
                        {totalProgramsCount === 0
                          ? "Program-wise fee schedules are shared directly by our admissions desk."
                          : "Try switching the category or clearing your search."}
                      </p>
                      {totalProgramsCount === 0 ? (
                        <button
                          type="button"
                          onClick={() =>
                            openModal(college.name, {
                              imageUrl: getCollegeCoverImage(college.college_type, college.cover_image_url),
                              logoUrl: college.logo_url,
                              courseOptions: collegeProgramOptions,
                            })
                          }
                          className="tactile-btn-red inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl text-white mt-1 cursor-pointer"
                        >
                          <span>Request Fee Brochure</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setDegreeFilter("all");
                            setCourseSearch("");
                          }}
                          className="text-xs font-bold text-[#0F2A44] hover:underline cursor-pointer"
                        >
                          Show All Programmes
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2.5 max-h-[430px] overflow-y-auto pr-1 [scrollbar-gutter:stable]">
                      {/* Linked Course Catalog Cards */}
                      {filteredCourses.map((cc: any) => {
                        const c = cc.courses;
                        if (!c) return null;
                        const fees = cc.college_fees || [];
                        const tuitionFee = fees[0]?.amount || fees[0]?.tuition_fee;

                        return (
                          <div
                            key={cc.id}
                            className="bg-white rounded-xl border border-[#E7E9F0] hover:border-[#0F2A44]/40 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all shadow-2xs"
                          >
                            <div className="space-y-1 min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-red-50 text-[#C81420] border border-red-200">
                                  {c.degree_type || "Degree"}
                                </span>
                                {c.duration && (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#687086]">
                                    <Clock className="w-3 h-3" />
                                    {c.duration} {c.duration_unit}
                                  </span>
                                )}
                              </div>

                              <Link href={`/courses/${c.slug}`}>
                                <h4 className="font-display font-bold text-sm sm:text-base text-[#15182D] hover:text-[#0F2A44] transition-colors leading-snug">
                                  {cc.course_name_override || c.name}
                                </h4>
                              </Link>

                              <p className="text-xs text-[#687086] line-clamp-1">
                                {c.stream ? `${c.stream} • ` : ""}
                                Intake: {cc.intake_capacity || "Full Batch Allocation"}
                              </p>
                            </div>

                            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                              {tuitionFee && (
                                <div className="text-left sm:text-right">
                                  <span className="text-[10px] font-semibold text-[#687086] uppercase tracking-wider block leading-none">
                                    Annual Fee
                                  </span>
                                  <span className="inline-flex items-center gap-0.5 text-sm font-extrabold text-[#0F2A44] mt-0.5">
                                    <IndianRupee className="w-3.5 h-3.5 text-[#C81420]" />
                                    {Number(tuitionFee).toLocaleString("en-IN")}
                                    <span className="text-[10px] font-medium text-[#687086]">/yr</span>
                                  </span>
                                </div>
                              )}
                              <div className="flex items-center gap-2">
                                <CounselingTriggerButton
                                  collegeName={college.name}
                                  imageUrl={getCollegeCoverImage(college.college_type, college.cover_image_url)}
                                  logoUrl={college.logo_url}
                                  courseName={cc.course_name_override || c.name}
                                  applicationLink={collegeExtras.applicationLink}
                                  size="sm"
                                  label="Apply Now"
                                  showIcon={false}
                                  className="tactile-btn-red px-4 py-2 rounded-xl text-white text-xs font-bold whitespace-nowrap"
                                />
                                <Link
                                  href={`/courses/${c.slug}`}
                                  className="px-3 py-2 rounded-xl border border-[#E7E9F0] hover:border-[#15182D] text-xs font-bold text-[#15182D] transition-colors"
                                >
                                  Details
                                </Link>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {/* Admin-Added Program Cards */}
                      {filteredAdminPrograms.map((prog, i) => (
                        <div
                          key={`${prog.title}-${i}`}
                          className="bg-white rounded-xl border border-[#E7E9F0] hover:border-[#0F2A44]/40 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all shadow-2xs"
                        >
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-red-50 text-[#C81420] border border-red-200">
                                {prog.degreeType || "Program"}
                              </span>
                              {prog.school && (
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-[#0F2A44] border border-blue-200">
                                  {prog.school}
                                </span>
                              )}
                              {prog.duration && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#687086]">
                                  <Clock className="w-3 h-3" />
                                  {prog.duration}
                                </span>
                              )}
                              {prog.seats && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#687086]">
                                  <Users className="w-3 h-3" />
                                  {prog.seats} Seats
                                </span>
                              )}
                            </div>

                            <h4 className="font-display font-bold text-sm sm:text-base text-[#15182D] leading-snug">
                              {prog.title}
                            </h4>

                            {prog.specialization && (
                              <p className="text-xs text-[#687086] line-clamp-2 leading-relaxed">
                                {prog.specialization}
                              </p>
                            )}
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                            {prog.fee && (
                              <div className="text-left sm:text-right">
                                <span className="text-[10px] font-semibold text-[#687086] uppercase tracking-wider block leading-none">
                                  Program Fee
                                </span>
                                <span className="inline-flex items-center gap-0.5 text-sm font-extrabold text-[#0F2A44] mt-0.5">
                                  <IndianRupee className="w-3.5 h-3.5 text-[#C81420]" />
                                  {prog.fee.replace(/^₹\s*/, "")}
                                </span>
                              </div>
                            )}
                            <CounselingTriggerButton
                              collegeName={college.name}
                              imageUrl={getCollegeCoverImage(college.college_type, college.cover_image_url)}
                              logoUrl={college.logo_url}
                              courseName={prog.title}
                              applicationLink={collegeExtras.applicationLink}
                              size="sm"
                              label="Apply Now"
                              showIcon={false}
                              className="tactile-btn-red px-4 py-2 rounded-xl text-white text-xs font-bold whitespace-nowrap"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* SECTION 4: ADMISSION OVERVIEW & ELIGIBILITY 2027 */}
            <section
              id="admissions"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-6 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-[#0F2A44]" />
                  <span>Admissions 2027 &amp; Eligibility Roadmap</span>
                </h2>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {college.admission_status?.replace("_", " ") || "Admissions Open"}
                </span>
              </div>

              {/* 4-Step Admission Journey */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {[
                  { n: "1", title: "Profile Screening", desc: "Submit 10th/12th marks & target stream" },
                  { n: "2", title: "Entrance / Cutoff", desc: "Rank matching or merit-based review" },
                  { n: "3", title: "Seat Allocation", desc: "1-on-1 counselling & scholarship lock" },
                  { n: "4", title: "Campus Allotment", desc: "Official offer letter & enrollment", final: true },
                ].map((step) => (
                  <div
                    key={step.n}
                    className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0] space-y-1.5"
                  >
                    <span
                      className={cn(
                        "w-6 h-6 rounded-full text-white text-[11px] font-bold flex items-center justify-center",
                        step.final ? "bg-emerald-600" : "bg-[#15182D]"
                      )}
                    >
                      {step.n}
                    </span>
                    <div className="font-bold text-xs text-[#15182D] pt-1">{step.title}</div>
                    <p className="text-[11px] text-[#687086] leading-snug">{step.desc}</p>
                  </div>
                ))}
              </div>

              {/* Entrance Exams, Cycle Dates & Direct Admission Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0] space-y-2">
                  <span className="block text-[#687086] font-bold uppercase tracking-wider text-[10px]">
                    Accepted Entrance Exams
                  </span>
                  {parsedExams.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {parsedExams.map((exam: string) => (
                        <span
                          key={exam}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E9F0] text-xs font-extrabold text-[#15182D]"
                        >
                          {exam}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="font-bold text-[#15182D] text-sm block">
                      National / State Entrance &amp; Qualifying Merit
                    </span>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0] space-y-1.5">
                  <span className="block text-[#687086] font-bold uppercase tracking-wider text-[10px]">
                    Current Admission Window
                  </span>
                  <span className="font-bold text-[#15182D] text-sm block">
                    {college.admission_start_date || "Session 2027–27 Open"} —{" "}
                    {college.admission_end_date || "Until Batches Fill"}
                  </span>
                  {(college.admission_contact || college.admission_email) && (
                    <div className="text-[11px] text-[#687086] pt-1">
                      Desk: {[college.admission_contact, college.admission_email].filter(Boolean).join(" • ")}
                    </div>
                  )}
                </div>
              </div>

              {college.eligibility_overview && (
                <div className="space-y-2">
                  <h3 className="text-xs font-extrabold text-[#15182D] uppercase tracking-wider">
                    Detailed Eligibility Criteria
                  </h3>
                  <div className="text-sm sm:text-base text-[#475569] leading-relaxed whitespace-pre-line bg-[#FAFBFD] p-4 rounded-2xl border border-[#E7E9F0]">
                    {college.eligibility_overview}
                  </div>
                </div>
              )}

              {college.admission_process && (
                <div className="space-y-2">
                  <h3 className="text-xs font-extrabold text-[#15182D] uppercase tracking-wider">
                    Counselling &amp; Verification Process
                  </h3>
                  <div className="text-sm sm:text-base text-[#475569] leading-relaxed whitespace-pre-line bg-[#FAFBFD] p-4 rounded-2xl border border-[#E7E9F0]">
                    {college.admission_process}
                  </div>
                </div>
              )}
            </section>

            {/* SECTION 5: PLACEMENTS & TOP RECRUITERS */}
            <section
              id="placements"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-6 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#0F2A44]" />
                  <span>Placements &amp; Industry Recruiters</span>
                </h2>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Verified Campus Drives
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0]">
                  <span className="text-[10px] font-bold text-[#687086] uppercase tracking-wider block">
                    Highest Placement Package
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#0F2A44] block mt-1">
                    {college.highest_placement ? `₹${college.highest_placement} LPA` : "Not Mentioned"}
                  </span>
                  <span className="text-[11px] text-[#687086]">Top National / Global Offer</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0]">
                  <span className="text-[10px] font-bold text-[#687086] uppercase tracking-wider block">
                    Average Batch CTC
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#15182D] block mt-1">
                    {college.average_placement ? `₹${college.average_placement} LPA` : "Not Mentioned"}
                  </span>
                  <span className="text-[11px] text-[#687086]">Median / Mean Annual CTC</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0]">
                  <span className="text-[10px] font-bold text-[#687086] uppercase tracking-wider block">
                    Placement Rate
                  </span>
                  <span className="font-display text-2xl font-extrabold text-emerald-700 block mt-1">
                    {college.placement_percentage ? `${college.placement_percentage}%` : "Not Mentioned"}
                  </span>
                  <span className="text-[11px] text-[#687086]">Eligible Registered Batch</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-extrabold text-[#15182D] uppercase tracking-wider">
                  Key Corporate Hiring Partners
                </h3>
                <div className="flex flex-wrap gap-2">
                  {activeRecruiters.map((rec) => (
                    <span
                      key={rec}
                      className="px-3.5 py-1.5 rounded-xl bg-[#FAFBFD] hover:bg-red-50 text-[#15182D] hover:text-[#0F2A44] border border-[#E7E9F0] text-xs font-semibold transition-colors"
                    >
                      {rec}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 6: DETAILED CAMPUS INFRASTRUCTURE & FACILITIES (WITH PHOTOS) */}
            <section
              id="facilities"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-6 shadow-2xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                    <Layers className="w-5 h-5 text-[#0F2A44]" />
                    <span>Campus Infrastructure &amp; Facilities</span>
                  </h2>
                  <p className="text-xs text-[#687086] mt-0.5">
                    Detailed overview of academic labs, digital library, residential hostels, and student amenities.
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FAFBFD] border border-[#E7E9F0] text-[#15182D] self-start sm:self-auto">
                  {hasCustomFacilities
                    ? `${Math.max(facilities.length, showcaseFacilities.length)} Verified Facilities`
                    : "Core Campus Infrastructure"}
                </span>
              </div>

              {/* Infrastructure Category Filter */}
              <div className="inline-flex flex-wrap items-center gap-1 bg-[#F4F6FA] p-1 rounded-xl border border-[#E7E9F0]">
                {(["All", ...FACILITY_CATEGORIES] as const).map((cat) => {
                  const count =
                    cat === "All"
                      ? showcaseFacilities.length
                      : showcaseFacilities.filter((f) => f.category === cat).length;
                  if (cat !== "All" && count === 0) return null;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFacilityFilter(cat)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                        facilityFilter === cat
                          ? "bg-white text-[#15182D] shadow-2xs"
                          : "text-[#687086] hover:text-[#15182D]"
                      )}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Detailed Photo Infrastructure Showcase Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredShowcaseFacilities.map((item, idx) => (
                  <div
                    key={`${item.title}-${idx}`}
                    className="rounded-2xl border border-[#E7E9F0] bg-[#FAFBFD] overflow-hidden flex flex-col hover:border-gray-300 transition-all"
                  >
                    {item.imageUrl && (
                      <div className="relative w-full aspect-[16/9] bg-[#15182D] overflow-hidden">
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 380px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm text-[10px] font-extrabold text-[#15182D] border border-white/60">
                          {item.category}
                        </span>
                      </div>
                    )}

                    <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between bg-white">
                      <div className="space-y-1.5">
                        <div className="flex items-start gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-[#FAFBFD] border border-[#E7E9F0] flex items-center justify-center shrink-0 mt-0.5">
                            {getFacilityIcon(item.title)}
                          </div>
                          <div>
                            <h3 className="font-display text-sm sm:text-[15px] font-extrabold text-[#15182D] leading-snug">
                              {item.title}
                            </h3>
                            {item.capacityOrSpecs && (
                              <p className="text-[11px] font-semibold text-[#0F2A44] mt-0.5">
                                {item.capacityOrSpecs}
                              </p>
                            )}
                          </div>
                        </div>

                        <p className="text-xs text-[#687086] leading-relaxed pt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Complete Amenities Tag Checklist */}
              {facilities.length > 0 && (
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <h3 className="text-xs font-extrabold text-[#15182D] uppercase tracking-wider">
                    Complete Campus Amenities Checklist
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {facilities.map((fac, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBFD] border border-[#E7E9F0] text-xs text-[#15182D] font-semibold"
                      >
                        <div className="w-7 h-7 rounded-lg bg-white border border-[#E7E9F0] flex items-center justify-center shrink-0">
                          {getFacilityIcon(fac)}
                        </div>
                        <span className="leading-snug">{fac}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* SECTION 7: SCHOLARSHIPS & FINANCIAL AID */}
            {scholarships.length > 0 && (
              <section
                id="scholarships"
                className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-5 shadow-2xs"
              >
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#0F2A44]" />
                    <span>Scholarships &amp; Fee Concessions ({scholarships.length})</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {scholarships.map((s: any) => (
                    <div
                      key={s.id}
                      className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#E7E9F0] space-y-2.5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1 mb-1.5">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800 uppercase">
                            {s.category}
                          </span>
                          <span className="text-[10px] text-[#687086]">
                            {s.application_deadline ? `Deadline: ${s.application_deadline}` : "Session Active"}
                          </span>
                        </div>
                        <h3 className="font-bold text-xs sm:text-sm text-[#15182D] leading-snug">
                          {s.name}
                        </h3>
                        <p className="text-[11px] text-[#687086] line-clamp-2 mt-1">
                          {s.description || s.eligibility}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-gray-200/70 flex items-center justify-between">
                        <span className="text-xs font-extrabold text-emerald-700">
                          {s.scholarship_amount > 0
                            ? `₹${Number(s.scholarship_amount).toLocaleString("en-IN")}`
                            : "Merit Fee Concession"}
                        </span>
                        <CounselingTriggerButton
                          collegeName={`${college.name} - ${s.name}`}
                          imageUrl={getCollegeCoverImage(college.college_type, college.cover_image_url)}
                          logoUrl={college.logo_url}
                          courseOptions={collegeProgramOptions}
                          size="sm"
                          label="Claim Aid"
                          showIcon={false}
                          className="text-[11px] font-bold py-1 px-3 h-7 bg-[#15182D] text-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* SECTION 8: CAMPUS PHOTO GALLERY */}
            {gallery.length > 0 && (
              <section
                id="gallery"
                className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-5 shadow-2xs"
              >
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                    <Landmark className="w-5 h-5 text-[#0F2A44]" />
                    <span>Campus Visuals &amp; Facilities Tour</span>
                  </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  {gallery.map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-video rounded-2xl overflow-hidden border border-[#E7E9F0] bg-gray-100"
                    >
                      <Image
                        src={img}
                        alt={`${college.name} campus view ${i + 1}`}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* SECTION 8: COLLEGE NOTIFICATIONS & LATEST UPDATES (LAST SECTION) */}
            <section
              id="updates"
              className="scroll-mt-36 bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-8 space-y-5 shadow-2xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#15182D] flex items-center gap-2">
                    <BellRing className="w-5 h-5 text-[#0F2A44]" />
                    <span>Notifications &amp; Admission Bulletin</span>
                  </h2>
                  <p className="text-xs text-[#687086] mt-0.5">
                    Official admission status, exam cutoffs, and verified fee announcements.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openModal(`Admission & Cutoff Alerts (${college.college_type}): ${college.name}`, { imageUrl: getCollegeCoverImage(college.college_type, college.cover_image_url), logoUrl: college.logo_url, courseOptions: collegeProgramOptions })}
                  className="tactile-btn-white inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[#15182D] hover:text-[#0F2A44] text-xs font-bold transition-colors self-start sm:self-auto cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5 text-[#0F2A44]" />
                  <span>Subscribe to Updates</span>
                </button>
              </div>

              {/* Segmented Filter Control */}
              <div className="inline-flex flex-wrap items-center gap-1 bg-[#F4F6FA] p-1 rounded-xl border border-[#E7E9F0]">
                {(["All", "Admissions", "Exams & Cutoffs", "Fees & Aid", "General"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNoticeFilter(cat)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                      noticeFilter === cat
                        ? "bg-white text-[#15182D] shadow-2xs"
                        : "text-[#687086] hover:text-[#15182D]"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Clean Notice Bulletin List (No colorful side strips) */}
              <div className="rounded-2xl border border-[#E7E9F0] divide-y divide-[#E7E9F0] overflow-hidden bg-white">
                {filteredNotices.map((notice) => {
                  const dotColor =
                    notice.badgeTone === "red"
                      ? "bg-[#E31E2B]"
                      : notice.badgeTone === "emerald"
                      ? "bg-emerald-500"
                      : notice.badgeTone === "amber"
                      ? "bg-amber-500"
                      : "bg-slate-400";

                  return (
                    <div
                      key={notice.id}
                      className="p-4 sm:p-5 hover:bg-[#FAFBFD] transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                    >
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#F4F6FA] border border-[#E7E9F0] font-bold text-[#15182D]">
                            <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", dotColor)} />
                            {notice.badge}
                          </span>
                          <span className="font-semibold text-[#687086]">{notice.category}</span>
                          <span className="text-gray-300">•</span>
                          <span className="text-[#687086] inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {notice.dateLabel}
                          </span>
                        </div>

                        <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#15182D] leading-snug">
                          {notice.title}
                        </h3>
                        <p className="text-xs text-[#687086] leading-relaxed">{notice.summary}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openModal(`Notice Enquiry: ${college.name} — ${notice.title}`, { imageUrl: getCollegeCoverImage(college.college_type, college.cover_image_url), logoUrl: college.logo_url, courseOptions: collegeProgramOptions })}
                        className="text-xs font-bold text-[#0F2A44] hover:text-[#B5121B] inline-flex items-center gap-1 shrink-0 self-start sm:mt-1 cursor-pointer"
                      >
                        <span>Check Eligibility</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>


          </div>

          {/* ======================================================== */}
          {/* RIGHT COLUMN: DEDICATED STICKY ADMISSION FORM (4 COLS)   */}
          {/* Compact height (~500px) so lg:sticky stays pinned 100%   */}
          {/* smoothly from Overview to the bottom of the page.        */}
          {/* ======================================================== */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[132px] z-20">
            <div className="bg-white rounded-2xl border border-[#DCE1EC] shadow-xl overflow-hidden">
              {/* Header with College Image */}
              <div className="relative h-24 bg-[#0F2A44] px-5 py-4 text-white flex items-end overflow-hidden">
                <Image
                  src={college.cover_image_url || "/images/auth/campus_modern.jpg"}
                  alt={college.name}
                  fill
                  sizes="400px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A44]/95 via-[#0F2A44]/65 to-[#0F2A44]/30" />
                <h3 className="relative z-10 font-display font-bold text-base sm:text-lg text-white leading-snug line-clamp-2">
                  {college.name}
                </h3>
              </div>

              {/* Form Surface */}
              <div className="p-5">
                {leadSuccess ? (
                  <SubmissionSuccessView
                    compact={true}
                    title="Request Confirmed!"
                    quote="Your seat eligibility request has been logged. Our senior advisor will share fee & cutoff details shortly."
                    applicationLink={collegeExtras.applicationLink}
                    onReset={() => setLeadSuccess(false)}
                    whatsappMessage={`Hello Aspirant Vision, I just checked admission eligibility for ${college.name}.`}
                  />
                ) : (
                  <form onSubmit={handleSidebarSubmit} className="space-y-3.5">
                    {leadError && (
                      <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-[#0F2A44] font-semibold">
                        {leadError}
                      </div>
                    )}

                    {/* Full Name */}
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                        Student Name *
                      </label>
                      <div className="relative flex items-center">
                        <User className="w-4 h-4 text-[#687086] absolute left-3 pointer-events-none" />
                        <input
                          type="text"
                          required
                          value={leadName} placeholder="Full Name"
                          onChange={(e) => setLeadName(e.target.value)}
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#15182D] placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] outline-none bg-white font-medium transition-all"
                        />
                      </div>
                    </div>

                    {/* WhatsApp Number with Integrated +91 Prefix Box */}
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                        WhatsApp / Mobile *
                      </label>
                      <div className="flex items-stretch rounded-xl border border-[#CBD5E1] bg-white overflow-hidden focus-within:ring-2 focus-within:ring-[#E31E2B]/15 focus-within:border-[#E31E2B] transition-all">
                        <span className="inline-flex items-center px-3 bg-[#F8FAFC] border-r border-[#E2E8F0] text-xs font-extrabold text-[#15182D] select-none shrink-0">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          value={leadPhone} placeholder="Mobile Number"
                          onChange={(e) => setLeadPhone(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs sm:text-sm text-[#15182D] placeholder:text-[#94A3B8] outline-none bg-white font-medium"
                        />
                      </div>
                    </div>

                    {/* Target Program */}
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                        Target Degree / Program
                      </label>
                      <div className="relative flex items-center">
                        <GraduationCap className="w-4 h-4 text-[#687086] absolute left-3 pointer-events-none" />
                        <select
                          value={leadCourse}
                          onChange={(e) => setLeadCourse(e.target.value)}
                          aria-label="Target Degree or Program"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#15182D] focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] outline-none bg-white font-semibold cursor-pointer transition-all"
                        >
                          {collegeProgramOptions.length > 0 ? (
                            collegeProgramOptions.map((prog) => (
                              <option key={prog} value={prog}>
                                {prog}
                              </option>
                            ))
                          ) : (
                            <option value="General Admission">
                              General Admission
                            </option>
                          )}
                        </select>
                      </div>
                    </div>

                    {/* State & City */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                          State *
                        </label>
                        <select
                          required
                          value={leadState}
                          onChange={(e) => setLeadState(e.target.value)}
                          aria-label="State"
                          className="w-full px-2.5 py-2 rounded-xl border border-[#CBD5E1] text-xs text-[#15182D] focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] outline-none bg-white font-medium cursor-pointer transition-all"
                        >
                          <option value="">State</option>
                          {INDIAN_STATES_LIST.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          required
                          value={leadCity}
                          placeholder="City"
                          onChange={(e) => setLeadCity(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs text-[#15182D] placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#E31E2B]/15 focus:border-[#E31E2B] outline-none bg-white font-medium transition-all"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmittingLead}
                      className="tactile-btn-red w-full py-3 px-4 rounded-xl font-display font-bold text-xs sm:text-sm text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                    >
                      {isSubmittingLead ? (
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

                    {/* Quick Secondary Action */}
                    <div className="pt-2.5 border-t border-gray-100">
                      <a
                        href={`https://wa.me/919938362938?text=${encodeURIComponent(
                          `Hi Aspirant Vision, I need cutoff & fee details for ${college.name} (${leadCourse}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Instant WhatsApp Advisor</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* 6. SIMILAR & ALTERNATIVE COLLEGES */}
      {relatedColleges.length > 0 && (
        <section className="max-w-[1480px] mx-auto px-3 sm:px-5 lg:px-6 pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-xs font-bold text-[#0F2A44] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Compare Alternatives</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
                Similar &amp; Partner Institutions
              </h2>
              <p className="text-sm sm:text-base text-[#687086] mt-1">
                Explore comparable {college.college_type} campuses with verified accreditations, high placements, and personal merit counseling.
              </p>
            </div>
            <Link
              href={`/colleges?type=${encodeURIComponent(college.college_type || "Engineering")}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2A44] hover:text-[#B5121B] transition-colors self-start sm:self-auto"
            >
              <span>View All {college.college_type || "Engineering"} Colleges</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedColleges.map((rel) => (
              <div
                key={rel.id}
                className="bg-white rounded-2xl border border-[#E7E9F0] overflow-hidden hover:border-gray-300 transition-all flex flex-col group shadow-2xs"
              >
                <div className="relative h-40 w-full bg-[#15182D] overflow-hidden">
                  <Image
                    src={getCollegeCoverImage(rel.college_type, rel.cover_image_url)}
                    alt={rel.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1 text-[10px] font-bold">
                    <span className="px-2 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-[#15182D]">
                      {rel.college_type}
                    </span>
                    {rel.nirf_rank ? (
                      <span className="px-2 py-0.5 rounded-full bg-[#E31E2B] text-white font-extrabold">
                        NIRF #{rel.nirf_rank}
                      </span>
                    ) : rel.naac_grade ? (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                        NAAC {rel.naac_grade}
                      </span>
                    ) : null}
                  </div>

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                    <div className="flex items-center gap-1 text-[11px] text-gray-200 font-medium">
                      <MapPin className="w-3 h-3 text-red-400 shrink-0" />
                      <span className="truncate">
                        {rel.city}, {rel.state}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-bold text-sm text-[#15182D] line-clamp-2 group-hover:text-[#0F2A44] transition-colors leading-snug">
                      {rel.name}
                    </h3>
                    <p className="text-[11px] text-[#687086] mt-1">
                      {rel.ownership_type || "Private / Approved"}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-[#687086] font-semibold block uppercase">
                        Avg CTC
                      </span>
                      <span className="font-extrabold text-emerald-600">
                        {rel.average_placement ? `₹${rel.average_placement} LPA` : "₹6.5 LPA"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#687086] font-semibold block uppercase">
                        Highest CTC
                      </span>
                      <span className="font-bold text-[#15182D]">
                        {rel.highest_placement ? `₹${rel.highest_placement} LPA` : "₹32+ LPA"}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-2">
                    <Link
                      href={`/colleges/${rel.slug}`}
                      className="flex-1 py-2 rounded-xl text-center text-xs font-bold bg-[#15182D] hover:bg-black text-white transition-colors"
                    >
                      Details
                    </Link>
                    <CounselingTriggerButton
                      collegeName={rel.name}
                      imageUrl={getCollegeCoverImage(rel.college_type, rel.cover_image_url)}
                      logoUrl={rel.logo_url}
                      applicationLink={extractCollegeExtras(rel).applicationLink}
                      variant="primary"
                      size="sm"
                      label="Apply Now"
                      showIcon={false}
                      className="tactile-btn-red px-4 py-2 rounded-xl text-xs font-bold text-white shrink-0"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. FIXED MOBILE BOTTOM ACTION BAR */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E7E9F0] p-3 sm:hidden flex items-center gap-2 shadow-lg">
        <a
          href={`https://wa.me/919938362938?text=Hello%20Aspirant%20Vision,%20I%20would%20like%20to%20enquire%20about%202027%20admissions%20at%20${encodeURIComponent(
            college.name
          )}.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Desk</span>
        </a>

        <button
          type="button"
          onClick={() =>
            openModal(college.name, {
              imageUrl: getCollegeCoverImage(college.college_type, college.cover_image_url),
              logoUrl: college.logo_url,
              courseOptions: collegeProgramOptions,
              applicationLink: collegeExtras.applicationLink,
            })
          }
          className="tactile-btn-red flex-1 py-2.5 px-3 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Apply for Seat</span>
        </button>
      </div>
    </div>
  );
}
