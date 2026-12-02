/**
 * Shared structured JSON helpers for rich college profile sections stored inside
 * `colleges.ranking_information` (JSONB), keeping live Supabase writes 100% compatible.
 */

export interface CollegeProgramItem {
  title: string;
  degreeType: string;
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
  };
}
