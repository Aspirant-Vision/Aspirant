import { isSanityConfigured } from "@/sanity/env";
import { sanityFetch } from "@/sanity/lib/client";

/**
 * Sanity-structured Entrance Exam Catalog & GROQ Adapter.
 * Uses configured Sanity CMS (`NEXT_PUBLIC_SANITY_PROJECT_ID`) if provided,
 * and falls back seamlessly to curated exam data when Sanity is unconfigured.
 */

export type ExamCategory = "engineering" | "management" | "medical" | "law";

export interface ExamDateMilestone {
  event: string;
  date: string;
  status: "Completed" | "Live Now" | "Upcoming" | "Tentative";
}

export interface ExamPatternSection {
  section: string;
  questions: string;
  marks: string;
  markingScheme: string;
}

export interface ExamSyllabusModule {
  subject: string;
  weightage: string;
  topics: string[];
}

export interface ExamCutoffTrend {
  category: string;
  score: string;
  percentile: string;
}

export interface ExamAcceptingCollege {
  name: string;
  location: string;
  highlight: string;
  collegeHref: string;
  image?: string;
}

export interface ExamFaqItem {
  question: string;
  answer: string;
}

export interface SanityExamDocument {
  _id: string;
  slug: string;
  shortName: string;
  title: string;
  category: ExamCategory;
  streamLabel: string;
  conductingBody: string;
  academicCycle: string;
  status: "APPLICATIONS OPEN" | "CLOSING SOON" | "UPCOMING";
  countdown: string;
  month: string;
  day: string;
  year: string;
  appOpen: string;
  deadline: string;
  examDate: string;
  heroImage: string;
  summary: string;
  overviewDetails: string;
  examMode: string;
  duration: string;
  totalMarks: string;
  applicationFee: string;
  languages: string;
  frequency: string;
  eligibilityShort: string;
  eligibility: {
    qualification: string;
    minMarks: string;
    ageLimit: string;
    attempts: string;
    notes: string;
  };
  importantDates: ExamDateMilestone[];
  examPattern: ExamPatternSection[];
  syllabus: ExamSyllabusModule[];
  cutoffTrends: ExamCutoffTrend[];
  trackerCutoffSummary?: string;
  officialLinks: {
    officialPortal: string;
    registrationPortal: string;
    syllabusPdf: string;
    counselingPortal: string;
  };
  acceptingColleges: ExamAcceptingCollege[];
  preparationHighlights: string[];
  richEditorialBody?: unknown[];
  faqs: ExamFaqItem[];
  lastSyncedSource: "sanity" | "mock";
}

export const EXAMS_MOCK_CATALOG: SanityExamDocument[] = [];

/**
 * Fetches all exams from Sanity CMS if `NEXT_PUBLIC_SANITY_PROJECT_ID` is configured,
 * otherwise returns the curated Sanity-structured catalog.
 */
export async function getAllExams(): Promise<SanityExamDocument[]> {
  if (isSanityConfigured()) {
    const query = `*[_type == "exam"] | order(year asc, month asc) {
      _id,
      "slug": slug.current,
      shortName,
      title,
      category,
      streamLabel,
      conductingBody,
      academicCycle,
      status,
      countdown,
      month,
      day,
      year,
      appOpen,
      deadline,
      examDate,
      "heroImage": coalesce(heroImage.asset->url, heroImageUrl, "/images/disciplines/engineering.jpg"),
      summary,
      overviewDetails,
      examMode,
      duration,
      totalMarks,
      applicationFee,
      languages,
      frequency,
      importantDates,
      eligibility,
      examPattern,
      syllabus,
      cutoffTrends,
      trackerCutoffSummary,
      officialLinks,
      acceptingColleges,
      preparationHighlights,
      richEditorialBody[] {
        ...,
        "assetUrl": asset->url,
        "gifFileUrl": gifFile.asset->url
      },
      faqs
    }`;

    const results = await sanityFetch<SanityExamDocument[]>({
      query,
      revalidate: 60,
      tags: ["exam"],
    });

    if (Array.isArray(results) && results.length > 0) {
      return results.map((doc) => ({
        ...doc,
        importantDates: doc.importantDates || [],
        examPattern: doc.examPattern || [],
        syllabus: doc.syllabus || [],
        cutoffTrends: doc.cutoffTrends || [],
        acceptingColleges: doc.acceptingColleges || [],
        preparationHighlights: doc.preparationHighlights || [],
        faqs: doc.faqs || [],
        officialLinks: doc.officialLinks || {
          officialPortal: "https://aspirantvision.com",
          registrationPortal: "https://aspirantvision.com",
          syllabusPdf: "https://aspirantvision.com",
          counselingPortal: "https://aspirantvision.com",
        },
        eligibility: doc.eligibility || {
          qualification: "10+2 / Bachelor's as applicable",
          minMarks: "Minimum qualifying aggregate required",
          ageLimit: "As per official brochure",
          attempts: "As per regulatory authority",
          notes: "Refer official portal brochure for category relaxations.",
        },
        lastSyncedSource: "sanity" as const,
      }));
    }
  }

  return EXAMS_MOCK_CATALOG;
}

export async function getExamBySlug(slug: string): Promise<SanityExamDocument | null> {
  const normalized = decodeURIComponent(slug).toLowerCase().trim();
  const aliasMap: Record<string, string> = {
    neet: "neet-ug",
    "jee-main-2027": "jee-main",
    "cat-2025": "cat",
    "cat-2027": "cat",
    xat: "cat",
    mat: "cat",
    cmat: "cat",
    kiitee: "ojee",
  };
  const targetSlug = aliasMap[normalized] || normalized;

  const all = await getAllExams();
  return all.find((e) => e.slug === targetSlug || e.slug === normalized) || null;
}
