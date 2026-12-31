/**
 * Shared structured JSON helpers for rich college profile sections stored inside
 * `colleges.ranking_information` (JSONB), keeping live Supabase writes 100% compatible.
 */

export const COLLEGE_SCHOOL_PRESETS = [
  "School of Business",
  "School of Technology",
  "School of Engineering",
  "School of Computer Applications",
  "School of Management",
  "School of Law",
  "School of Healthcare & Pharmacy",
  "School of Design & Architecture",
  "School of Sciences",
  "School of Humanities & Arts",
  "Other",
] as const;

export interface CollegeProgramItem {
  title: string;
  degreeType: string;
  school?: string | null;
  entryType?: "school" | "program";
  specialization?: string | null;
  duration?: string | null;
  fee: string;
  seats?: string | null;
}

export const FACILITY_CATEGORIES = [
  "Academics & Labs",
  "Library & Digital",
  "Hostel & Dining",
  "Sports & Wellness",
  "Campus Amenities",
] as const;

export interface DetailedFacilityItem {
  title: string;
  category: string;
  description: string;
  capacityOrSpecs?: string | null;
  imageUrl?: string | null;
}

export const NOTIFICATION_CATEGORIES = [
  "Admissions",
  "Exams & Cutoffs",
  "Fees & Aid",
  "General",
] as const;

export interface CollegeNotificationItem {
  title: string;
  category: "Admissions" | "Exams & Cutoffs" | "Fees & Aid" | "General";
  badge: string;
  dateLabel: string;
  summary: string;
  isUrgent: boolean;
}

export interface CollegeExtrasPayload {
  programs: CollegeProgramItem[];
  detailedFacilities: DetailedFacilityItem[];
  notifications: CollegeNotificationItem[];
  topRecruiters: string[];
  showInMbaAssociated: boolean;
  applicationLink: string | null;
}

export function extractCollegeExtras(college: any): CollegeExtrasPayload {
  const rawInfo =
    college?.ranking_information && typeof college.ranking_information === "object"
      ? college.ranking_information
      : {};

  const programs = Array.isArray(rawInfo.programs)
    ? (rawInfo.programs as CollegeProgramItem[])
    : Array.isArray(college?.programs)
    ? (college.programs as CollegeProgramItem[])
    : [];

  const detailedFacilities = Array.isArray(rawInfo.detailedFacilities)
    ? (rawInfo.detailedFacilities as DetailedFacilityItem[])
    : [];

  const notifications: CollegeNotificationItem[] = Array.isArray(rawInfo.notifications)
    ? rawInfo.notifications.map((n: any) => ({
        title: n?.title || "",
        category: n?.category || "Admissions",
        badge: n?.badge || "Official Update",
        dateLabel: n?.dateLabel || "",
        summary: n?.summary || "",
        isUrgent: Boolean(n?.isUrgent),
      }))
    : [];

  const topRecruiters = Array.isArray(rawInfo.topRecruiters)
    ? (rawInfo.topRecruiters as string[])
    : [];

  return {
    programs,
    detailedFacilities,
    notifications,
    topRecruiters,
    showInMbaAssociated: Boolean(rawInfo.showInMbaAssociated),
    applicationLink:
      typeof rawInfo.applicationLink === "string" && rawInfo.applicationLink.trim()
        ? rawInfo.applicationLink.trim()
        : null,
  };
}
