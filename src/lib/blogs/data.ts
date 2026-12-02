import { isSanityConfigured } from "@/sanity/env";
import { sanityFetch } from "@/sanity/lib/client";

export type BlogCategory =
  | "Admission Guide"
  | "Career"
  | "Counselling"
  | "Exam Strategy"
  | "College Reviews"
  | "Scholarships";

export interface BlogFallbackSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface BlogArticleDocument {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  coverImage: string;
  coverAlt?: string;
  publishedAt: string;
  formattedDate: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  featured: boolean;
  tags: string[];
  body?: unknown[];
  fallbackSections?: BlogFallbackSection[];
  seoTitle?: string;
  seoDescription?: string;
  lastSyncedSource: "sanity" | "mock";
}

function formatReadableDate(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export const BLOGS_MOCK_CATALOG: BlogArticleDocument[] = [
  {
    _id: "blog-choose-college",
    slug: "how-to-choose-right-college",
    title: "How to Choose the Right College for Your Career Goals",
    excerpt:
      "Beyond brand hype and headline packages: evaluate accreditation, curriculum flexibility, median CTC, alumni density, and total 4-year ROI before locking your admission seat.",
    category: "Admission Guide",
    coverImage: "/images/ss_crops/blog_1.png",
    coverAlt: "Students reviewing university placement records on campus",
    publishedAt: "2026-11-18T10:00:00Z",
    formattedDate: "Nov 18, 2026",
    readTime: "5 min read",
    authorName: "Dr. Anirban Roy",
    authorRole: "Lead Engineering & Tech Mentor",
    featured: true,
    tags: ["College Selection", "ROI Audit", "NIRF Ranking", "Placements"],
    fallbackSections: [
      {
        heading: "1. Look Beyond the Highest Package Headline",
        paragraphs: [
          "Most university brochures highlight a single highest international or PPO salary offer achieved by one graduate out of hundreds. Instead, inspect the median CTC and percentage of eligible students actually placed across core engineering or management roles.",
          "Ask admissions teams for the exact recruiter split — distinguishing product startups and core domain firms from mass IT hiring — so you understand realistic Day-1 outcomes.",
        ],
        bullets: [
          "Compare median CTC vs 4-year total tuition + hostel expenditure.",
          "Check NAAC accreditation grade (A/A+/A++) and NBA program-level validity.",
          "Verify faculty PhD ratio and active funded research laboratories.",
        ],
      },
      {
        heading: "2. Curriculum Agility & Internship Integration",
        paragraphs: [
          "Industries shift faster than traditional 4-year syllabi. Prioritize institutions that allow minor specializations (such as CS students taking FinTech minors or Mechanical students specializing in EV & Robotics) and award academic credits for full-semester industry internships.",
        ],
        callout: {
          title: "Mentor Rule of Thumb",
          body: "Never finalize a campus solely on advertising slogans. Shortlist 3–5 universities, compare fee structure transparently including hostel charges, and speak with at least two current final-year students.",
        },
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "blog-top-courses",
    slug: "top-courses-after-12th",
    title: "Top Courses After 12th: A Complete Stream & Career Guide",
    excerpt:
      "Confused between B.Tech CSE, Data Science, Integrated MBA, MBBS, and Design? Explore entry exams, average starting compensation, and long-term industry demand.",
    category: "Career",
    coverImage: "/images/ss_crops/blog_2.png",
    coverAlt: "Graduating students discussing future career tracks",
    publishedAt: "2026-11-15T10:00:00Z",
    formattedDate: "Nov 15, 2026",
    readTime: "6 min read",
    authorName: "Prof. Meera Nair",
    authorRole: "Senior Career & Stream Strategist",
    featured: false,
    tags: ["After 12th", "B.Tech vs BBA", "Career Streams", "Entrance Exams"],
    fallbackSections: [
      {
        heading: "High-Growth Tracks Across Science, Commerce & Humanities",
        paragraphs: [
          "Choosing your undergraduate major determines your foundational skill set for the next decade. Today, interdisciplinary degree programs often outperform rigid legacy courses when paired with hands-on portfolio projects.",
        ],
        bullets: [
          "PCM Students: B.Tech CSE (AI/ML & Cloud), ECE (VLSI & Semiconductors), B.Arch, Commercial Data Analytics.",
          "PCB Students: MBBS, BDS, B.Pharm (Clinical Research), Biotechnology & Biomedical Engineering.",
          "Commerce / Humanities: Integrated BBA+MBA (IPM), BA LL.B (Hons), Economics (Hons), Communication & UX Design.",
        ],
      },
      {
        heading: "Mapping Entrance Timelines Early",
        paragraphs: [
          "Deadlines for national and university entrance exams like JEE Main, BITSAT, OJEE, NEET UG, and CLAT cluster between November and May. Missing a single application window forces students into limited backup choices.",
        ],
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "blog-mistakes-admission",
    slug: "mistakes-to-avoid-during-admission",
    title: "5 Costly Mistakes to Avoid During College Counselling & Admission",
    excerpt:
      "From locking the wrong JoSAA/OJEE choice order to ignoring refund rules and hidden hostel deposits—learn how to protect your seat and finances.",
    category: "Counselling",
    coverImage: "/images/ss_crops/blog_3.png",
    coverAlt: "Student counseling desk session reviewing admission forms",
    publishedAt: "2026-11-12T10:00:00Z",
    formattedDate: "Nov 12, 2026",
    readTime: "4 min read",
    authorName: "Rohan Deshmukh",
    authorRole: "Head of Admissions & Counselling",
    featured: false,
    tags: ["Counselling Rounds", "Choice Filling", "Zero Donation", "Fee Refund"],
    fallbackSections: [
      {
        heading: "1. Waiting Until Final Results Before Shortlisting",
        paragraphs: [
          "Many premier private universities allocate scholarships and preferred CSE/MBA branches in early merit rounds before national counselling even begins. Preparing a Tier-1, Tier-2, and backup list in advance preserves both seat security and tuition fee waivers.",
        ],
      },
      {
        heading: "2. Ignoring Official UGC / AICTE Fee Refund Timelines",
        paragraphs: [
          "Always confirm written institutional refund policies and make every tuition payment strictly into the college's official designated bank portal—never through unauthorized middlemen.",
        ],
        callout: {
          title: "100% Zero-Donation Checklist",
          body: "Verify your allotment letter directly on the university's official admission domain and insist on official stamped receipts for every fee installment.",
        },
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "blog-jee-vs-bitsat",
    slug: "jee-main-vs-bitsat-strategy",
    title: "JEE Main vs BITSAT 2026: Speed, Negative Marking & Cutoff Strategy",
    excerpt:
      "How question volume, bonus sections, and topic distribution differ between NTA JEE Main and BITS Pilani's BITSAT—plus a 60-day score booster plan.",
    category: "Exam Strategy",
    coverImage: "/images/disciplines/engineering.jpg",
    coverAlt: "Engineering laboratory and computing preparation workspace",
    publishedAt: "2026-11-08T10:00:00Z",
    formattedDate: "Nov 08, 2026",
    readTime: "5 min read",
    authorName: "Vikramaditya Sen",
    authorRole: "IIT Kanpur Alumnus & Exam Coach",
    featured: false,
    tags: ["JEE Main 2026", "BITSAT", "Mock Tests", "Engineering Entrance"],
    fallbackSections: [
      {
        heading: "Depth vs Speed: The Core Strategic Difference",
        paragraphs: [
          "While JEE Main tests deeper multi-concept problem solving across 75 questions in 180 minutes, BITSAT rewards rapid accuracy across 130 questions (including English & Logical Reasoning) plus 12 unlockable bonus questions.",
        ],
        bullets: [
          "Maintain strict NCERT mastery for Chemistry in both examinations.",
          "Practice timer-based mock blocks of 45 questions in 45 minutes for BITSAT speed.",
          "Analyze accuracy vs attempt ratio weekly so negative marking does not erase hard-earned gains.",
        ],
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "blog-mba-vs-pgdm",
    slug: "mba-vs-pgdm-roi-guide",
    title: "MBA vs PGDM in 2026: Which Offers Better Industry Recognition & ROI?",
    excerpt:
      "Understand UGC vs AICTE autonomy, corporate placement parity, fees ranging from ₹6L to ₹28L, and how B-schools shortlist non-engineers.",
    category: "College Reviews",
    coverImage: "/images/disciplines/management.jpg",
    coverAlt: "Business school auditorium and management seminar",
    publishedAt: "2026-11-04T10:00:00Z",
    formattedDate: "Nov 04, 2026",
    readTime: "6 min read",
    authorName: "Ananya Chatterjee",
    authorRole: "IIM Alumna & MBA/PGDM Mentor",
    featured: false,
    tags: ["MBA vs PGDM", "CAT 2026", "B-School ROI", "GD-PI Prep"],
    fallbackSections: [
      {
        heading: "Degree vs Diploma: Why Corporates Treat Them Equally",
        paragraphs: [
          "Autonomous AICTE-approved institutes (including IIMs historically before the IIM Act, plus XLRI, MDI, SPJIMR, and IMT) offer PGDM programs because autonomous boards can update case studies and electives every single academic year without waiting on university senate approvals.",
        ],
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "blog-scholarships",
    slug: "education-loan-and-merit-scholarships-2026",
    title: "Merit Scholarships & 0% Stress Education Loans for 2026 Admissions",
    excerpt:
      "How Vidyalakshmi, institutional tuition waivers, and collateral-free bank loans reduce out-of-pocket college expenses by up to 60%.",
    category: "Scholarships",
    coverImage: "/images/auth/campus_library.jpg",
    coverAlt: "University research library and study hall",
    publishedAt: "2026-10-29T10:00:00Z",
    formattedDate: "Oct 29, 2026",
    readTime: "5 min read",
    authorName: "Siddharth Kulkarni",
    authorRole: "Student Finance & Scholarship Specialist",
    featured: false,
    tags: ["Scholarships", "Education Loans", "Fee Waiver", "Financial Aid"],
    fallbackSections: [
      {
        heading: "Stacking Institutional Waivers With Public Bank Subsidies",
        paragraphs: [
          "High percentile holders in JEE Main, CAT, or Class 12 Boards frequently qualify for 25% to 100% first-year tuition waivers at top private and deemed universities—and renewal simply requires maintaining a minimum CGPA threshold.",
        ],
      },
    ],
    lastSyncedSource: "mock",
  },
];

/**
 * Fetches all editorial blog posts from Sanity CMS when configured,
 * falling back cleanly to curated editorial guides when Sanity is not connected.
 */
export async function getAllBlogs(): Promise<BlogArticleDocument[]> {
  if (isSanityConfigured()) {
    const query = `*[_type == "blogPost"] | order(featured desc, publishedAt desc) {
      _id,
      "slug": slug.current,
      title,
      excerpt,
      category,
      "coverImage": coalesce(coverImage.asset->url, coverImageUrl, "/images/ss_crops/blog_1.png"),
      "coverAlt": coalesce(coverImage.alt, title),
      publishedAt,
      readTime,
      featured,
      "authorName": coalesce(authorName, "Aspirant Vision Editorial Desk"),
      "authorRole": coalesce(authorRole, "Senior Academic Advisory Team"),
      "tags": coalesce(tags, []),
      body[] {
        ...,
        "assetUrl": asset->url,
        "gifFileUrl": gifFile.asset->url
      },
      seoTitle,
      seoDescription
    }`;

    const results = await sanityFetch<
      Array<Omit<BlogArticleDocument, "formattedDate" | "lastSyncedSource">>
    >({
      query,
      revalidate: 60,
      tags: ["blogPost"],
    });

    if (Array.isArray(results) && results.length > 0) {
      return results.map((doc) => ({
        ...doc,
        formattedDate: formatReadableDate(doc.publishedAt || new Date().toISOString()),
        readTime: doc.readTime || "5 min read",
        category: (doc.category as BlogCategory) || "Admission Guide",
        featured: Boolean(doc.featured),
        tags: Array.isArray(doc.tags) ? doc.tags : [],
        lastSyncedSource: "sanity" as const,
      }));
    }
  }

  return BLOGS_MOCK_CATALOG;
}

export async function getBlogBySlug(slug: string): Promise<BlogArticleDocument | null> {
  const normalized = decodeURIComponent(slug).toLowerCase().trim();
  const all = await getAllBlogs();
  return all.find((post) => post.slug.toLowerCase() === normalized) || null;
}

export async function getRelatedBlogs(
  category: string,
  excludeSlug: string,
  limit = 3
): Promise<BlogArticleDocument[]> {
  const all = await getAllBlogs();
  const sameCategory = all.filter(
    (p) => p.slug !== excludeSlug && p.category === category
  );
  const others = all.filter(
    (p) => p.slug !== excludeSlug && p.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
