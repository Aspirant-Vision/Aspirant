import { isSanityConfigured } from "@/sanity/env";
import { sanityFetch } from "@/sanity/lib/client";

export type BlogCategory =
  | "Admission Guide"
  | "Career"
  | "Counselling"
  | "Exam Strategy"
  | "College Reviews"
  | "Scholarships";

export interface BlogFallbackTable {
  heading?: string;
  columns: string[];
  rows: string[][];
}

export interface BlogFallbackSection {
  eyebrow?: string;
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  table?: BlogFallbackTable;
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
  authorImage?: string;
  featured: boolean;
  tags: string[];
  keyTakeaways?: string[];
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
    coverImage: "/images/blogs/guide-college.jpg",
    coverAlt: "Students walking across a modern university courtyard",
    publishedAt: "2026-11-18T10:00:00Z",
    formattedDate: "Nov 18, 2026",
    readTime: "6 min read",
    authorName: "Dr. Anirban Roy",
    authorRole: "Lead Engineering & Tech Mentor",
    featured: true,
    tags: ["College Selection", "ROI Audit", "NIRF Ranking", "Placements"],
    keyTakeaways: [
      "Always benchmark median CTC against 4-year total tuition + hostel cost rather than headline international offers.",
      "Verify active NAAC (A/A+/A++) and program-level NBA validity before paying seat-lock fees.",
      "Prioritize autonomous or deemed campuses that update electives yearly and credit full-semester internships.",
    ],
    fallbackSections: [
      {
        eyebrow: "01 / Beyond Brochure Numbers",
        heading: "Look Past the Highest Package Headline",
        paragraphs: [
          "Most university brochures highlight a single highest international or off-campus PPO salary earned by one graduate out of hundreds. While inspiring, that single data point hides what 80% of the graduating batch actually receives on campus.",
          "Before finalising your preference order, ask admissions officers for the verified median CTC, placement percentage among eligible students, and the exact mix between core domain companies, product startups, and mass IT recruiters.",
        ],
        bullets: [
          "Calculate 4-Year Total Outflow (Tuition + Hostel + Mess + Exam Fees) divided by realistic Median CTC.",
          "Inspect NAAC Institutional Grade and NBA accreditation dates specific to your chosen branch.",
          "Review alumni career trajectories on LinkedIn from recent 2022–2025 graduating cohorts.",
        ],
      },
      {
        eyebrow: "02 / Evaluation Rubric",
        heading: "Side-by-Side Campus Evaluation Scorecard",
        paragraphs: [
          "Use this five-point framework to compare Tier-1 public institutes alongside emerging private and deemed universities without getting swayed by marketing claims.",
        ],
        table: {
          heading: "5-Factor College Comparison Matrix",
          columns: ["Evaluation Criterion", "What to Check", "Red Flag to Avoid"],
          rows: [
            ["Accreditation", "NAAC A/A+ & NBA program validity", "Unverified autonomous claims without UGC/AICTE listing"],
            ["Placement Reality", "3-year median package trend & core recruiters", "Only publishing top-1 highest offer without cohort %,"],
            ["Curriculum", "Minor tracks in AI/FinTech & semester-long internships", "Outdated rigid syllabus unchanged over 5+ years"],
            ["Hostel & Campus", "Published hostel fee sheet & lab ratios", "Mandatory hidden security deposits or sudden fee hikes"],
          ],
        },
      },
      {
        eyebrow: "03 / Curriculum Agility",
        heading: "Interdisciplinary Tracks & Industry Apprenticeships",
        paragraphs: [
          "Industries evolve far faster than rigid legacy degree structures. Campuses that permit Computer Science majors to pick Management/FinTech minors—or Mechanical students to graduate with EV & Robotics credentials—deliver dramatically higher Day-1 employability.",
          "Equally critical is whether the academic calendar embeds a 6-month credit-bearing industry internship in the final year, allowing top performers to convert internships directly into Pre-Placement Offers (PPOs).",
        ],
        callout: {
          title: "Mentor Rule of Thumb",
          body: "Shortlist 3–5 realistic universities spanning reach, target, and safety tiers. Verify refund policies in writing and always pay fees exclusively through official institutional portals.",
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
      "Confused between B.Tech CSE, Data Science, Integrated MBA, MBBS, and Design? Explore entry exams, realistic starting compensation, and long-term industry demand.",
    category: "Career",
    coverImage: "/images/blogs/guide-courses.jpg",
    coverAlt: "Students collaborating around laptops in an academic studio",
    publishedAt: "2026-11-15T10:00:00Z",
    formattedDate: "Nov 15, 2026",
    readTime: "7 min read",
    authorName: "Prof. Meera Nair",
    authorRole: "Senior Career & Stream Strategist",
    featured: false,
    tags: ["After 12th", "B.Tech vs BBA", "Career Streams", "Entrance Exams"],
    keyTakeaways: [
      "Interdisciplinary degrees (AI + Economics, BBA + Business Analytics, Law + Tech) now command the fastest fresher hiring growth.",
      "National and private university entrance registration windows cluster between November and April—missing early deadlines narrows college options.",
      "Choose your undergraduate stream for skill compounding over 10 years, not short-term peer pressure.",
    ],
    fallbackSections: [
      {
        eyebrow: "01 / Stream Breakdown",
        heading: "High-Growth Tracks Across Science, Commerce & Humanities",
        paragraphs: [
          "Choosing your undergraduate degree right after Class 12 sets your foundational toolkit for the next decade. Rather than defaulting blindly to crowded general degrees, look closely at specialized pathways where verified talent shortages exist across Indian and global employers.",
          "Students who align their natural aptitude (analytical problem-solving, clinical empathy, structured communication, or visual systems thinking) with growing sectors outperform forced career choices within three years of graduation.",
        ],
        bullets: [
          "PCM Track: B.Tech CSE (AI/ML & Systems), ECE (Semiconductors & VLSI), B.Arch, Computational Data Science.",
          "PCB Track: MBBS, BDS, B.Pharm (Clinical Trials & Pharma Management), Biotechnology & Biomedical Tech.",
          "Commerce & Humanities: 5-Yr Integrated BBA+MBA (IPM), BA LL.B (Hons) Corporate Law, Economics (Hons), Communication & UX Design.",
        ],
      },
      {
        eyebrow: "02 / Career ROI Snapshot",
        heading: "Degree Duration, Entry Exams & Typical Outcomes",
        paragraphs: [
          "Comparing duration, primary entrance gateways, and initial career trajectories helps parents and students budget both preparation time and 4-to-5 year tuition commitments realistically.",
        ],
        table: {
          heading: "Popular Post-12th Degree Tracks Compared",
          columns: ["Program", "Duration", "Key Entrance Exams", "Avg Starter CTC Range"],
          rows: [
            ["B.Tech CSE / AI & ECE", "4 Years", "JEE Main, BITSAT, OJEE, VITEEE", "₹6.5L – ₹16L LPA"],
            ["Integrated BBA + MBA (IPM)", "5 Years", "IPMAT, SET, NPAT, CUET", "₹8L – ₹18L LPA"],
            ["MBBS / Clinical Sciences", "5.5 Years", "NEET UG", "Residency / PG Track"],
            ["BA / BBA LL.B (Hons)", "5 Years", "CLAT, AILET, SLAT", "₹7L – ₹15L LPA (Tier-1)"],
            ["B.Des (UI/UX & Product)", "4 Years", "UCEED, NID DAT, NIFT", "₹6L – ₹12L LPA"],
          ],
        },
      },
      {
        eyebrow: "03 / Timeline Strategy",
        heading: "Why Mapping Two Entrance Tiers Protects Your Academic Year",
        paragraphs: [
          "National counseling cycles such as JoSAA, MCC, and CLAT Consortium run high-stakes cutoffs where a small rank fluctuation decides allotment. Writing both national benchmarks and strong autonomous university exams (such as BITSAT, OJEE, or private merit tests) ensures you hold confirmed backup offers before Class 12 results stabilize.",
        ],
        callout: {
          title: "Stream Selection Tip",
          body: "Still torn between B.Tech vs Integrated Management vs Law? Book a free 15-minute stream evaluation session to review your Class 11–12 subject strengths alongside 2026 exam calendars.",
        },
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "blog-mistakes-admission",
    slug: "mistakes-to-avoid-during-admission",
    title: "5 Costly Mistakes to Avoid During College Counselling & Admission",
    excerpt:
      "From locking the wrong JoSAA/OJEE choice order to ignoring refund rules and hidden hostel deposits—learn how to protect both your academic seat and finances.",
    category: "Counselling",
    coverImage: "/images/blogs/guide-counselling.jpg",
    coverAlt: "Senior academic advisor discussing college admission brochure with student",
    publishedAt: "2026-11-12T10:00:00Z",
    formattedDate: "Nov 12, 2026",
    readTime: "5 min read",
    authorName: "Rohan Deshmukh",
    authorRole: "Head of Admissions & Counselling",
    featured: false,
    tags: ["Counselling Rounds", "Choice Filling", "Zero Donation", "Fee Refund"],
    keyTakeaways: [
      "Choice-filling order in JoSAA/OJEE matters far more than raw rank—never list low-preference branches above target safety campuses.",
      "Always verify official UGC refund policies before depositing Phase-1 seat-lock amounts.",
      "Keep scanned originals + 4 notarized sets ready before Physical Reporting to avoid last-hour cancellation.",
    ],
    fallbackSections: [
      {
        eyebrow: "01 / Choice Filling Traps",
        heading: "Mistake #1: Locking Disordered Branch & Campus Preferences",
        paragraphs: [
          "Centralized counseling algorithms upgrade strictly upwards on your submitted preference list. Placing an unwanted branch from a famous campus above your genuine preferred stream (such as CSE or ECE) at a strong Tier-2 institute can permanently freeze you out of your desired career field.",
        ],
        bullets: [
          "Rank choices strictly by genuine willingness to attend—not by previous year closing rank alone.",
          "Include realistic target, match, and safety options across at least 25–40 filled rows.",
          "Use Slide, Float, and Freeze options intentionally after understanding exact forfeiture rules.",
        ],
      },
      {
        eyebrow: "02 / Financial & Fee Protection",
        heading: "Mistake #2: Overlooking UGC Fee Refund Windows & Portal Safety",
        paragraphs: [
          "When accepting an early provisional offer while waiting on national round upgrades, read the university's written UGC withdrawal cutoff dates carefully. Legitimate institutions publish refund schedules openly and accept payments solely inside verified college banking gateways.",
        ],
        callout: {
          title: "100% Zero-Donation Checklist",
          body: "Verify your provisional allotment letter directly on the college's official domain and insist on itemized stamped receipts for tuition, registration, and hostel bookings.",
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
      "How question volume, bonus sections, and topic distribution differ between NTA JEE Main and BITS Pilani's BITSAT—plus a practical 60-day score booster plan.",
    category: "Exam Strategy",
    coverImage: "/images/disciplines/engineering.jpg",
    coverAlt: "Engineering students working with precision hardware in laboratory",
    publishedAt: "2026-11-08T10:00:00Z",
    formattedDate: "Nov 08, 2026",
    readTime: "6 min read",
    authorName: "Vikramaditya Sen",
    authorRole: "Senior Engineering Mentor & Exam Coach",
    featured: false,
    tags: ["JEE Main 2026", "BITSAT", "Mock Tests", "Engineering Entrance"],
    keyTakeaways: [
      "JEE Main rewards multi-concept depth across 75 questions; BITSAT rewards fast recall across 130 questions + 12 bonus problems.",
      "Line-by-line NCERT Chemistry mastery boosts percentile disproportionately in both exams.",
      "Weekly error-log reviews eliminate careless negative marking faster than reading new theory books.",
    ],
    fallbackSections: [
      {
        eyebrow: "01 / Structural Differences",
        heading: "Depth vs Speed: Adapting Your Attempt Order",
        paragraphs: [
          "Many strong JEE aspirants drop unexpected marks in BITSAT simply because they attempt at a slow 2.5-minute-per-question pace, leaving 35+ straightforward questions unread. Conversely, guessing wildly in JEE Main triggers steep -1 penalties that erase hard-earned Chemistry accuracy.",
        ],
        bullets: [
          "Solve Chemistry in 30–35 minutes flat to bank rapid confidence marks early.",
          "Master English Proficiency & Logical Reasoning drills—these contribute ~90 easy marks in BITSAT.",
          "Attempt timed 45-question mixed blocks twice weekly under strict zero-distraction conditions.",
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
      "Understand UGC degree vs AICTE autonomous diploma parity, tuition tiers from ₹6L to ₹28L, and how premier B-schools shortlist non-engineers.",
    category: "College Reviews",
    coverImage: "/images/disciplines/management.jpg",
    coverAlt: "Business school auditorium and corporate strategy seminar",
    publishedAt: "2026-11-04T10:00:00Z",
    formattedDate: "Nov 04, 2026",
    readTime: "6 min read",
    authorName: "Ananya Chatterjee",
    authorRole: "Senior MBA/PGDM Mentor",
    featured: false,
    tags: ["MBA vs PGDM", "CAT 2026", "B-School ROI", "GD-PI Prep"],
    keyTakeaways: [
      "Corporates treat AIU-recognized PGDM diplomas and university MBA degrees identically during final placements.",
      "Autonomous PGDM schools update finance, analytics, and product electives yearly without senate delays.",
      "Compare net fee minus realistic merit waiver against median verified domestic CTC before accepting an offer.",
    ],
    fallbackSections: [
      {
        eyebrow: "01 / Degree vs Autonomous Diploma",
        heading: "Why Recruiters Value Curriculum Autonomy",
        paragraphs: [
          "Autonomous AICTE-approved institutes (including XLRI, MDI, SPJIMR, and IMT) confer PGDM diplomas because independent academic boards can rewrite electives every year around AI Product Management, Quantitative Finance, and Consulting casework.",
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
      "How Vidyalakshmi, institutional tuition waivers, and collateral-free public bank loans reduce out-of-pocket college expenses by up to 60%.",
    category: "Scholarships",
    coverImage: "/images/auth/campus_library.jpg",
    coverAlt: "Modern university academic library and study space",
    publishedAt: "2026-10-29T10:00:00Z",
    formattedDate: "Oct 29, 2026",
    readTime: "5 min read",
    authorName: "Siddharth Kulkarni",
    authorRole: "Student Finance & Scholarship Specialist",
    featured: false,
    tags: ["Scholarships", "Education Loans", "Fee Waiver", "Financial Aid"],
    keyTakeaways: [
      "Combine early institutional merit scholarships (up to 100% tuition waiver) with central interest-subsidy schemes.",
      "Public sector banks sanction collateral-free education loans up to ₹7.5L (and ₹20L–₹40L at premier institutes).",
      "Request official Bonafide Fee Estimate letters early to fast-track loan sanction before reporting deadlines.",
    ],
    fallbackSections: [
      {
        eyebrow: "01 / Financing Playbook",
        heading: "Stacking Institutional Waivers With Public Bank Subsidies",
        paragraphs: [
          "High percentile holders in JEE Main, CAT, or Class 12 Boards frequently qualify for 25% to 100% first-year tuition waivers at premier private and deemed universities—and renewal simply requires maintaining an achievable CGPA threshold.",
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
      "coverImage": coalesce(coverImage.asset->url, coverImageUrl, "/images/blogs/guide-college.jpg"),
      "coverAlt": coalesce(coverImage.alt, title),
      publishedAt,
      readTime,
      featured,
      "authorName": coalesce(authorName, "Aspirant Vision Editorial Desk"),
      "authorRole": coalesce(authorRole, "Senior Academic Advisory Team"),
      "authorImage": authorImage.asset->url,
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
