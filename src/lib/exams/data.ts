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

export const EXAMS_MOCK_CATALOG: SanityExamDocument[] = [
  {
    _id: "exam-jee-main",
    slug: "jee-main",
    shortName: "JEE Main 2026",
    title: "JEE Main 2026 (Joint Entrance Examination — Session 1 & 2)",
    category: "engineering",
    streamLabel: "Engineering (B.Tech / B.E. / B.Arch)",
    conductingBody: "National Testing Agency (NTA)",
    academicCycle: "2026–27 Academic Session",
    status: "APPLICATIONS OPEN",
    countdown: "Session 1 Active",
    month: "JAN",
    day: "22",
    year: "2026",
    appOpen: "Nov 01, 2025",
    deadline: "Dec 15, 2025",
    examDate: "Jan 22 – 31, 2026",
    heroImage: "/images/disciplines/engineering.jpg",
    summary:
      "India's premier national engineering entrance test conducted by NTA for B.Tech, B.E., and B.Arch admissions across NITs, IIITs, CFTIs, and qualifying eligibility for JEE Advanced (IITs).",
    overviewDetails:
      "JEE Main is held twice annually (January and April sessions), allowing aspirants to improve their percentile with the best NTA score considered for final All-India Rank (AIR) preparation. Qualified candidates participate in JoSAA, CSAB, and state engineering counselling rounds.",
    examMode: "Computer Based Test (CBT)",
    duration: "3 Hours (180 Minutes)",
    totalMarks: "300 Marks (Paper 1: B.E./B.Tech)",
    applicationFee: "₹1,000 (Gen Male) / ₹800 (Gen Female) / ₹500 (SC/ST/PwD)",
    languages: "13 Languages (English, Hindi & Regional)",
    frequency: "Twice a Year (Session 1 & Session 2)",
    eligibilityShort: "12th Science (PCM) with 75% aggregate (65% SC/ST) or Top 20 percentile",
    eligibility: {
      qualification: "Passed or appearing in Class 12 / equivalent with Physics & Mathematics mandatory",
      minMarks: "75% aggregate (65% for SC/ST) for NIT/IIIT/IIT seat allotment via JoSAA",
      ageLimit: "No upper age limit for appearing in JEE Main",
      attempts: "Three consecutive years from the year of passing Class 12 (up to 6 sessions)",
      notes: "For B.Arch / B.Planning, Mathematics + Aptitude + Drawing/Planning sections apply.",
    },
    importantDates: [
      { event: "Session 1 Online Registration Starts", date: "Nov 01, 2025", status: "Completed" },
      { event: "Application Form Submission Deadline", date: "Dec 15, 2025", status: "Live Now" },
      { event: "Admit Card Release", date: "Jan 17, 2026", status: "Upcoming" },
      { event: "JEE Main Session 1 Exam Dates", date: "Jan 22 – 31, 2026", status: "Upcoming" },
      { event: "Session 2 Registration Window", date: "Feb 2026", status: "Tentative" },
      { event: "Final AIR & JoSAA Counselling", date: "Jun 2026", status: "Tentative" },
    ],
    examPattern: [
      { section: "Physics", questions: "25 (20 MCQ + 5 Numerical)", marks: "100", markingScheme: "+4 Correct / -1 Incorrect" },
      { section: "Chemistry", questions: "25 (20 MCQ + 5 Numerical)", marks: "100", markingScheme: "+4 Correct / -1 Incorrect" },
      { section: "Mathematics", questions: "25 (20 MCQ + 5 Numerical)", marks: "100", markingScheme: "+4 Correct / -1 Incorrect" },
    ],
    syllabus: [
      {
        subject: "Physics",
        weightage: "33.3%",
        topics: ["Mechanics & Rotational Motion", "Electrostatics & Current Electricity", "Optics & Modern Physics", "Thermodynamics"],
      },
      {
        subject: "Chemistry",
        weightage: "33.3%",
        topics: ["Chemical Bonding & Thermodynamics", "Coordination Compounds", "Organic Reaction Mechanisms", "Electrochemistry"],
      },
      {
        subject: "Mathematics",
        weightage: "33.3%",
        topics: ["Calculus (Limits, Integrals, DE)", "Coordinate Geometry & Conics", "Matrices, Vectors & 3D", "Probability & Algebra"],
      },
    ],
    cutoffTrends: [
      { category: "General (UR) — JEE Adv Qualifying", score: "105 – 120 / 300", percentile: "93.2+ Percentile" },
      { category: "OBC-NCL", score: "82 – 96 / 300", percentile: "79.6+ Percentile" },
      { category: "EWS", score: "85 – 98 / 300", percentile: "81.3+ Percentile" },
      { category: "SC / ST", score: "55 – 72 / 300", percentile: "46–60+ Percentile" },
    ],
    officialLinks: {
      officialPortal: "https://jeemain.nta.nic.in/",
      registrationPortal: "https://jeemain.nta.nic.in/",
      syllabusPdf: "https://jeemain.nta.nic.in/syllabus/",
      counselingPortal: "https://josaa.nic.in/",
    },
    acceptingColleges: [
      { name: "NIT Trichy & Top NITs", location: "Pan India", highlight: "NIRF Top 20 • JoSAA", collegeHref: "/colleges?type=Engineering", image: "/images/auth/campus_modern.jpg" },
      { name: "RV College of Engineering (RVCE)", location: "Bengaluru, Karnataka", highlight: "High ROI • CSE Top Pick", collegeHref: "/colleges?search=RV", image: "/images/campuses/rvce.png" },
      { name: "KIIT Deemed University", location: "Bhubaneswar, Odisha", highlight: "JEE + KIITEE Accepted", collegeHref: "/colleges?search=KIIT", image: "/images/campuses/kiit.png" },
      { name: "SOA University (ITER)", location: "Bhubaneswar, Odisha", highlight: "NIRF Ranked • Direct Counselling", collegeHref: "/colleges?search=SOA", image: "/images/campuses/soa.png" },
    ],
    preparationHighlights: [
      "Prioritize NCERT line-by-line mastery for Inorganic and Organic Chemistry.",
      "Take full 3-hour CBT mock tests simulating morning/afternoon slots.",
      "Target 180+ raw score to unlock top-5 NIT Computer Science or ECE branches.",
    ],
    faqs: [
      {
        question: "Can I appear in both JEE Main Session 1 and Session 2?",
        answer: "Yes. If you appear in both sessions, NTA considers the higher of the two percentile scores to compute your final All-India Rank.",
      },
      {
        question: "Are private engineering universities accessible through JEE Main rank?",
        answer: "Yes. Premier private and state universities including RVCE, KIIT, SOA, and many state counselling bodies allocate dedicated merit seats based on JEE Main CRL percentile.",
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "exam-cat",
    slug: "cat",
    shortName: "CAT 2025 / 2026",
    title: "CAT (Common Admission Test — IIMs & Top B-Schools)",
    category: "management",
    streamLabel: "Management (MBA / PGDM / PGP)",
    conductingBody: "Indian Institutes of Management (IIMs)",
    academicCycle: "MBA 2026–28 Intake",
    status: "CLOSING SOON",
    countdown: "Score & PI Cycle",
    month: "NOV",
    day: "30",
    year: "2025",
    appOpen: "Aug 02, 2025",
    deadline: "Sep 20, 2025",
    examDate: "Nov 30, 2025",
    heroImage: "/images/disciplines/management.jpg",
    summary:
      "The flagship national management aptitude exam conducted by the IIMs for admission into 21 IIMs, FMS Delhi, MDI Gurgaon, SPJIMR, and 1,200+ premier MBA/PGDM institutes.",
    overviewDetails:
      "CAT evaluates Verbal Ability & Reading Comprehension (VARC), Data Interpretation & Logical Reasoning (DILR), and Quantitative Ability (QA) across strict 40-minute sectional time limits. Final selection combines CAT percentile with Academic Profile, Work Experience, WAT, and Personal Interview (PI).",
    examMode: "Computer Based Test (3 Slots)",
    duration: "2 Hours (120 Minutes — 40 Mins/Section)",
    totalMarks: "204 Marks (68 Questions)",
    applicationFee: "₹2,500 (Gen/OBC) / ₹1,250 (SC/ST/PwD)",
    languages: "English",
    frequency: "Once a Year (Last Sunday of November)",
    eligibilityShort: "Bachelor's Degree with 50% marks (45% SC/ST/PwD) or Final Year Student",
    eligibility: {
      qualification: "Bachelor's degree from any recognized university or professional degree (CA/CS/ICWA)",
      minMarks: "50% aggregate marks or equivalent CGPA (45% for SC, ST, and PwD categories)",
      ageLimit: "No age limit for CAT registration",
      attempts: "Unlimited attempts (annual examination)",
      notes: "Final-year undergraduate students awaiting results are eligible to apply provisionally.",
    },
    importantDates: [
      { event: "CAT Registration Window Opens", date: "Aug 02, 2025", status: "Completed" },
      { event: "Application Deadline", date: "Sep 20, 2025", status: "Completed" },
      { event: "CAT Examination Day (3 Slots)", date: "Nov 30, 2025", status: "Live Now" },
      { event: "Official Scorecard & Percentile", date: "Late Dec 2025", status: "Upcoming" },
      { event: "IIM WAT-PI Shortlist Calls", date: "Jan – Mar 2026", status: "Upcoming" },
      { event: "Final Admission Offers", date: "Apr – May 2026", status: "Tentative" },
    ],
    examPattern: [
      { section: "VARC (Verbal & RC)", questions: "24 Questions", marks: "72", markingScheme: "+3 Correct / -1 MCQ Incorrect (0 TITA)" },
      { section: "DILR (Data & Logical Reasoning)", questions: "22 Questions", marks: "66", markingScheme: "+3 Correct / -1 MCQ Incorrect (0 TITA)" },
      { section: "QA (Quantitative Ability)", questions: "22 Questions", marks: "66", markingScheme: "+3 Correct / -1 MCQ Incorrect (0 TITA)" },
    ],
    syllabus: [
      {
        subject: "VARC",
        weightage: "35%",
        topics: ["Reading Comprehension Passages", "Para Jumbles (TITA)", "Para Summary", "Odd One Out & Sentence Insertion"],
      },
      {
        subject: "DILR",
        weightage: "32%",
        topics: ["Caselets & Bar/Line Graphs", "Arrangements & Seating Puzzles", "Games, Tournaments & Venn Diagrams", "Routes & Networks"],
      },
      {
        subject: "Quantitative Ability",
        weightage: "33%",
        topics: ["Arithmetic (Time-Speed-Work, Percentages)", "Algebra & Functions", "Geometry & Mensuration", "Number System & P&C"],
      },
    ],
    cutoffTrends: [
      { category: "IIM A / B / C / FMS Delhi", score: "95 – 108 / 204", percentile: "99.0 – 99.8+ Percentile" },
      { category: "New & Baby IIMs / MDI / IIFT", score: "72 – 88 / 204", percentile: "94.0 – 97.5 Percentile" },
      { category: "XIMB / TAPMI / GIM / Great Lakes", score: "54 – 68 / 204", percentile: "85.0 – 91.0 Percentile" },
      { category: "High-ROI PGDM & Direct Merit", score: "40 – 55 / 204", percentile: "70.0 – 84.0 Percentile" },
    ],
    officialLinks: {
      officialPortal: "https://iimcat.ac.in/",
      registrationPortal: "https://iimcat.ac.in/",
      syllabusPdf: "https://iimcat.ac.in/",
      counselingPortal: "https://iimcat.ac.in/",
    },
    acceptingColleges: [
      { name: "IIM Ahmedabad", location: "Ahmedabad, Gujarat", highlight: "NIRF #1 • ₹34.36 LPA Avg", collegeHref: "/colleges?search=IIM", image: "/images/campuses/iim.png" },
      { name: "Symbiosis Institute (SIBM)", location: "Pune, Maharashtra", highlight: "SNAP / Premier B-School", collegeHref: "/colleges?search=SIBM", image: "/images/campuses/sibm.png" },
      { name: "Indian School of Business (ISB)", location: "Hyderabad & Mohali", highlight: "FT Global #31", collegeHref: "/colleges?search=ISB", image: "/images/campuses/isb.png" },
      { name: "Explore All MBA / PGDM Campuses", location: "Pan India", highlight: "Cutoffs, Fees & Direct Merit", collegeHref: "/mba", image: "/images/disciplines/management.jpg" },
    ],
    preparationHighlights: [
      "Sectional balance matters: clear 75–85+ percentile in every section for IIM calls.",
      "Master Arithmetic & Algebra first—they contribute over 60% of QA questions.",
      "Prepare WAT essays & Personal Interview profile alongside scorecards.",
    ],
    faqs: [
      {
        question: "What if my CAT percentile is between 70 and 88?",
        answer: "You have strong options among top AICTE PGDM and private universities (XIMB, BIMTECH, KJ Somaiya, Welingkar, IBS, KIIT SoM) with ₹10–16 LPA median placements.",
      },
      {
        question: "Is there negative marking for TITA questions in CAT?",
        answer: "No. Type-In-The-Answer (TITA) non-MCQ questions carry zero negative marking.",
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "exam-neet-ug",
    slug: "neet-ug",
    shortName: "NEET UG 2026",
    title: "NEET UG 2026 (National Eligibility cum Entrance Test)",
    category: "medical",
    streamLabel: "Medical, Dental & AYUSH (MBBS / BDS / BAMS)",
    conductingBody: "National Testing Agency (NTA)",
    academicCycle: "2026–27 Medical Intake",
    status: "UPCOMING",
    countdown: "Registration Feb 2026",
    month: "MAY",
    day: "03",
    year: "2026",
    appOpen: "Feb 09, 2026",
    deadline: "Mar 16, 2026",
    examDate: "May 03, 2026",
    heroImage: "/images/disciplines/medical.jpg",
    summary:
      "The sole national medical entrance examination for MBBS, BDS, BAMS, BHMS, BSMS, BUMS, and B.Sc Nursing admissions across AIIMS, JIPMER, Government Medical Colleges, and Deemed Universities.",
    overviewDetails:
      "Conducted in offline pen-and-paper (OMR) mode by NTA, NEET UG determines merit ranks for 15% All India Quota (MCC AIQ), 100% Deemed/Central Universities (AIIMS, JIPMER, BHU, AMU), and 85% State Quota medical counselling.",
    examMode: "Offline Pen & Paper (OMR Sheet)",
    duration: "3 Hours 20 Minutes (200 Mins)",
    totalMarks: "720 Marks (180 Questions Answered)",
    applicationFee: "₹1,700 (Gen) / ₹1,600 (OBC-NCL/EWS) / ₹1,000 (SC/ST/PwD)",
    languages: "13 Languages",
    frequency: "Once a Year (First Sunday of May)",
    eligibilityShort: "12th with Physics, Chemistry, Biology/Biotech & English (50% PCB Gen)",
    eligibility: {
      qualification: "10+2 or equivalent with Physics, Chemistry, Biology/Biotechnology & English",
      minMarks: "50% in PCB subjects for General (40% for SC/ST/OBC, 45% for PwD)",
      ageLimit: "Minimum 17 years as of Dec 31, 2026 (No upper age limit)",
      attempts: "No limit on number of attempts",
      notes: "NEET qualification is mandatory even for aspiring MBBS students applying abroad.",
    },
    importantDates: [
      { event: "Official Information Bulletin & Registration", date: "Feb 09, 2026", status: "Upcoming" },
      { event: "Last Date for Application & Fee", date: "Mar 16, 2026", status: "Upcoming" },
      { event: "Admit Card & City Intimation Slip", date: "Apr 2026", status: "Tentative" },
      { event: "NEET UG 2026 Examination Date", date: "May 03, 2026", status: "Upcoming" },
      { event: "Provisional Key & Final Result", date: "Jun 2026", status: "Tentative" },
      { event: "MCC AIQ & State Counselling Rounds", date: "Jul – Sep 2026", status: "Tentative" },
    ],
    examPattern: [
      { section: "Physics", questions: "45 Questions", marks: "180", markingScheme: "+4 Correct / -1 Incorrect" },
      { section: "Chemistry", questions: "45 Questions", marks: "180", markingScheme: "+4 Correct / -1 Incorrect" },
      { section: "Biology (Botany + Zoology)", questions: "90 Questions", marks: "360", markingScheme: "+4 Correct / -1 Incorrect" },
    ],
    syllabus: [
      {
        subject: "Biology (50% Weightage)",
        weightage: "50%",
        topics: ["Human Physiology & Genetics", "Plant Physiology & Ecology", "Cell Structure & Biotechnology", "Reproduction & Evolution"],
      },
      {
        subject: "Chemistry",
        weightage: "25%",
        topics: ["Organic Chemistry NCERT Reactions", "Coordination & P-Block Elements", "Thermodynamics & Equilibrium"],
      },
      {
        subject: "Physics",
        weightage: "25%",
        topics: ["Kinematics & Laws of Motion", "Optics & Modern Physics", "Electrostatics & Magnetism"],
      },
    ],
    cutoffTrends: [
      { category: "AIIMS Delhi / Top Govt MBBS (UR)", score: "680 – 710 / 720", percentile: "99.8+ Percentile" },
      { category: "State Quota Govt MBBS (UR)", score: "615 – 655 / 720", percentile: "97.5+ Percentile" },
      { category: "Qualifying Cutoff (UR / EWS)", score: "162 – 170 / 720", percentile: "50th Percentile" },
      { category: "Deemed Medical (KIMS / IMS SUM / KMC)", score: "380 – 560 / 720", percentile: "MCC Counselling" },
    ],
    officialLinks: {
      officialPortal: "https://neet.nta.nic.in/",
      registrationPortal: "https://neet.nta.nic.in/",
      syllabusPdf: "https://www.nmc.org.in/",
      counselingPortal: "https://mcc.nic.in/",
    },
    acceptingColleges: [
      { name: "KIMS Bhubaneswar (KIIT Medical)", location: "Bhubaneswar, Odisha", highlight: "MCC Deemed MBBS • Top Infrastructure", collegeHref: "/colleges?type=Medical", image: "/images/campuses/kiit.png" },
      { name: "IMS & SUM Hospital (SOA)", location: "Bhubaneswar, Odisha", highlight: "NIRF Top Medical • 1,600+ Beds", collegeHref: "/colleges?search=SOA", image: "/images/campuses/soa.png" },
      { name: "Explore All Medical Campuses", location: "Pan India", highlight: "Govt, Deemed & Allied Health", collegeHref: "/colleges?type=Medical", image: "/images/disciplines/medical.jpg" },
    ],
    preparationHighlights: [
      "95%+ of Biology questions originate strictly from Class 11 & 12 NCERT diagrams and text.",
      "Maintain high accuracy in Biology (330+ / 360) before tackling Physics numericals.",
      "Track MCC AIQ and State DME choice-locking deadlines carefully after result day.",
    ],
    faqs: [
      {
        question: "How many seats are allotted through MCC vs State Counselling?",
        answer: "MCC handles 15% AIQ Govt seats, 100% AIIMS/JIPMER seats, and 100% Deemed University seats. Remaining 85% Govt and private state seats are allotted by respective State Authorities.",
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "exam-bitsat",
    slug: "bitsat",
    shortName: "BITSAT 2026",
    title: "BITSAT 2026 (BITS Pilani, Goa & Hyderabad Admission Test)",
    category: "engineering",
    streamLabel: "Engineering & Integrated Sciences (B.E. / B.Pharm / M.Sc)",
    conductingBody: "Birla Institute of Technology & Science (BITS Pilani)",
    academicCycle: "2026–27 Session",
    status: "UPCOMING",
    countdown: "Registration Jan 2026",
    month: "MAY",
    day: "19",
    year: "2026",
    appOpen: "Jan 15, 2026",
    deadline: "Apr 11, 2026",
    examDate: "May 19 – 24, 2026",
    heroImage: "/images/auth/campus_modern.jpg",
    summary:
      "University-level online admission test conducted by BITS Pilani for Integrated First Degree B.E., B.Pharm, and M.Sc programs at Pilani, K.K. Birla Goa, and Hyderabad campuses.",
    overviewDetails:
      "BITSAT tests speed, accuracy, and conceptual depth across Physics, Chemistry, Mathematics/Biology, English Proficiency, and Logical Reasoning, offering zero-reservation pure merit admissions across BITS campuses.",
    examMode: "Online Computer Based Test (CBT)",
    duration: "3 Hours (180 Minutes)",
    totalMarks: "390 Marks (130 Questions + 12 Bonus)",
    applicationFee: "₹3,400 (Single Session) / ₹5,400 (Both Sessions)",
    languages: "English",
    frequency: "Two Sessions (May & June)",
    eligibilityShort: "12th with 75% aggregate in PCM/PCB and minimum 60% in each subject",
    eligibility: {
      qualification: "Passed 10+2 examination from a recognized Central or State board",
      minMarks: "Minimum 75% aggregate in PCM (or PCB for B.Pharm) with 60% in each individual subject",
      ageLimit: "Students passing Class 12 in 2025 or appearing in 2026 only",
      attempts: "2 consecutive years (2025 & 2026 pass-outs)",
      notes: "Only Class 12 Board toppers get direct admission exemption; all other seats fill strictly via BITSAT score.",
    },
    importantDates: [
      { event: "Online Application Portal Opens", date: "Jan 15, 2026", status: "Upcoming" },
      { event: "Session 1 Deadline", date: "Apr 11, 2026", status: "Upcoming" },
      { event: "Test Center & Slot Booking", date: "May 2026", status: "Tentative" },
      { event: "BITSAT Session 1 Exam Window", date: "May 19 – 24, 2026", status: "Upcoming" },
      { event: "BITSAT Session 2 Exam Window", date: "Jun 2026", status: "Tentative" },
    ],
    examPattern: [
      { section: "Physics", questions: "30 Questions", marks: "90", markingScheme: "+3 Correct / -1 Incorrect" },
      { section: "Chemistry", questions: "30 Questions", marks: "90", markingScheme: "+3 Correct / -1 Incorrect" },
      { section: "English & Logical Reasoning", questions: "10 + 20 Questions", marks: "90", markingScheme: "+3 Correct / -1 Incorrect" },
      { section: "Mathematics / Biology", questions: "40 Questions", marks: "120", markingScheme: "+3 Correct / -1 Incorrect" },
    ],
    syllabus: [
      {
        subject: "Mathematics",
        weightage: "31%",
        topics: ["Algebra & Calculus", "Vectors & 3D Geometry", "Linear Programming", "Probability"],
      },
      {
        subject: "Physics & Chemistry",
        weightage: "46%",
        topics: ["Electrostatics, Magnetism, Optics", "Thermodynamics & Physical Chemistry", "Organic Synthesis"],
      },
      {
        subject: "English & Reasoning",
        weightage: "23%",
        topics: ["Grammar & Reading Comprehension", "Verbal & Non-Verbal Reasoning", "Figure Matrix & Series"],
      },
    ],
    cutoffTrends: [
      { category: "B.E. Computer Science (Pilani)", score: "327+ / 390", percentile: "Top 1%" },
      { category: "B.E. CSE (Goa / Hyderabad)", score: "298 – 312 / 390", percentile: "High Merit" },
      { category: "B.E. ECE / EEE (All Campuses)", score: "265 – 295 / 390", percentile: "Core Circuit" },
      { category: "M.Sc Dual Degree Tracks", score: "225 – 260 / 390", percentile: "Dual Branch Option" },
    ],
    officialLinks: {
      officialPortal: "https://www.bitsadmission.com/",
      registrationPortal: "https://www.bitsadmission.com/",
      syllabusPdf: "https://www.bitsadmission.com/",
      counselingPortal: "https://www.bitsadmission.com/",
    },
    acceptingColleges: [
      { name: "BITS Pilani (Pilani, Goa, Hyderabad)", location: "Rajasthan • Goa • Telangana", highlight: "Zero Reservation • Pure Merit", collegeHref: "/colleges?type=Engineering", image: "/images/auth/campus_modern.jpg" },
      { name: "Compare Top Engineering Campuses", location: "Pan India", highlight: "CSE Placements & Fees", collegeHref: "/colleges?type=Engineering", image: "/images/disciplines/engineering.jpg" },
    ],
    preparationHighlights: [
      "Speed is decisive: solve 130 questions in 180 minutes (~83 seconds per question).",
      "Practice English Proficiency and Logical Reasoning—90 marks are often the fastest scoring block.",
      "Do not neglect NCERT Class 11–12 minor chapters.",
    ],
    faqs: [
      {
        question: "Does BITSAT have an option to attempt 12 extra questions?",
        answer: "Yes, if you answer all 130 questions before time ends without skipping any, you unlock 12 bonus questions across Physics, Chemistry, Maths, and Logical Reasoning.",
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "exam-ojee",
    slug: "ojee",
    shortName: "OJEE 2026",
    title: "OJEE 2026 (Odisha Joint Entrance Examination)",
    category: "engineering",
    streamLabel: "Engineering (Lateral), MBA, MCA, B.Pharm & M.Tech",
    conductingBody: "Odisha Joint Entrance Examination Board (OJEEB)",
    academicCycle: "2026–27 State Counselling",
    status: "UPCOMING",
    countdown: "Schedule Announced",
    month: "MAY",
    day: "06",
    year: "2026",
    appOpen: "Jan 25, 2026",
    deadline: "Mar 22, 2026",
    examDate: "May 06 – 10, 2026",
    heroImage: "/images/auth/campus_library.jpg",
    summary:
      "State-level entrance & centralized counselling portal for B.Tech (Lateral Entry & Special OJEE), MBA, MCA, B.Pharm, M.Pharm, and Integrated MBA admissions across Odisha's government and private universities.",
    overviewDetails:
      "Note that regular 4-year B.Tech admissions in Odisha rely on JEE Main ranks through OJEE counselling, while OJEE conducts its own CBT test for B.Pharm, MBA, MCA, Lateral Entry B.Tech, and Special OJEE vacant-seat engineering rounds.",
    examMode: "Computer Based Test (CBT)",
    duration: "2 Hours (120 Mins for MBA/MCA/B.Pharm)",
    totalMarks: "240 – 480 Marks (Course Specific)",
    applicationFee: "₹1,000 (Single Course) / ₹1,500 (Multiple Courses)",
    languages: "English",
    frequency: "Once a Year + Special OJEE Round",
    eligibilityShort: "10+2 Science / Diploma / Bachelor's degree as per target course",
    eligibility: {
      qualification: "10+2 for B.Pharm/Int. MBA; Diploma/B.Sc for Lateral B.Tech; Graduation for MBA/MCA",
      minMarks: "45% – 50% aggregate in qualifying exam (40%–45% for reserved Odisha domicile)",
      ageLimit: "No upper age limit for most programs",
      attempts: "No attempt restriction",
      notes: "Odisha state domicile candidates get preference for Govt college & TFW (Tuition Fee Waiver) seats.",
    },
    importantDates: [
      { event: "OJEE Online Application Start", date: "Jan 25, 2026", status: "Upcoming" },
      { event: "Last Date for Application Form", date: "Mar 22, 2026", status: "Upcoming" },
      { event: "OJEE CBT Examination Dates", date: "May 06 – 10, 2026", status: "Upcoming" },
      { event: "Rank Card & Web Counselling", date: "Jun – Jul 2026", status: "Tentative" },
    ],
    examPattern: [
      { section: "MBA Track", questions: "120 Questions (Verbal, Analytical, Quant, GK)", marks: "480", markingScheme: "+4 Correct / -1 Incorrect" },
      { section: "MCA Track", questions: "120 Questions (Mathematics & Computer Awareness)", marks: "480", markingScheme: "+4 Correct / -1 Incorrect" },
      { section: "B.Pharm Track", questions: "120 Questions (Physics, Chemistry, Maths/Bio)", marks: "480", markingScheme: "+4 Correct / -1 Incorrect" },
    ],
    syllabus: [
      {
        subject: "Engineering Lateral / B.Pharm",
        weightage: "Course Specific",
        topics: ["Engineering Mathematics & Mechanics (Lateral)", "Physics & Chemistry Class 12", "Biology / Pharmacy Fundamentals"],
      },
      {
        subject: "MBA & MCA",
        weightage: "100%",
        topics: ["Quantitative Aptitude & Data Interpretation", "Verbal & Logical Reasoning", "Computer Fundamentals & C Basics (MCA)"],
      },
    ],
    cutoffTrends: [
      { category: "OUTR (CET) Bhubaneswar / VSSUT Burla", score: "Top 1,500 – 4,500 State Rank", percentile: "TFW / Govt Quota" },
      { category: "C.V. Raman Global University (CGU)", score: "OJEE Counselling Merit", percentile: "State + Institutional Seats" },
      { category: "Centurion University / SOA / Silicon", score: "OJEE / JEE / Direct Merit", percentile: "Counselled Allotment" },
    ],
    officialLinks: {
      officialPortal: "https://ojee.nic.in/",
      registrationPortal: "https://ojee.nic.in/",
      syllabusPdf: "https://ojee.nic.in/information-bulletins/",
      counselingPortal: "https://ojee.nic.in/",
    },
    acceptingColleges: [
      { name: "C.V. Raman Global University (CGU)", location: "Bhubaneswar, Odisha", highlight: "NIRF #100 • OJEE & JEE", collegeHref: "/colleges?search=Raman", image: "/images/campuses/cv-raman.png" },
      { name: "Centurion University (CUTM)", location: "Bhubaneswar, Odisha", highlight: "NAAC A+ • Skill University", collegeHref: "/colleges?search=Centurion", image: "/images/campuses/centurion.png" },
      { name: "Siksha 'O' Anusandhan (SOA)", location: "Bhubaneswar, Odisha", highlight: "NIRF Top 30 • Multiple Tracks", collegeHref: "/colleges?search=SOA", image: "/images/campuses/soa.png" },
    ],
    preparationHighlights: [
      "Keep income & nativity certificates ready early to qualify for TFW (zero-tuition) quota.",
      "Prepare Computer Basics & 10+2 Matrices if targeting MCA via OJEE.",
      "Compare choice-filling lists carefully before locking Round 1 preferences.",
    ],
    faqs: [
      {
        question: "Do I need to write the OJEE exam if I already wrote JEE Main for 4-year B.Tech?",
        answer: "No. For regular 4-year B.Tech in Odisha, you register directly for OJEE Web Counselling using your JEE Main scorecard. You only write the OJEE CBT if you missed JEE Main (Special OJEE) or are applying for MBA, MCA, B.Pharm, or Lateral Entry.",
      },
    ],
    lastSyncedSource: "mock",
  },
  {
    _id: "exam-clat",
    slug: "clat",
    shortName: "CLAT 2026",
    title: "CLAT 2026 (Common Law Admission Test — 24 NLUs)",
    category: "law",
    streamLabel: "Law & Legal Studies (BA LL.B / BBA LL.B / LL.M)",
    conductingBody: "Consortium of National Law Universities",
    academicCycle: "2026–27 Law Intake",
    status: "UPCOMING",
    countdown: "Annual Dec Cycle",
    month: "DEC",
    day: "07",
    year: "2026",
    appOpen: "Jul 2026",
    deadline: "Oct 2026",
    examDate: "Dec 2026",
    heroImage: "/images/disciplines/law.jpg",
    summary:
      "The national gateway to 24 National Law Universities (NLSIU, NALSAR, WBNUJS, NLU Jodhpur, etc.) and leading private law schools across India for 5-year integrated LL.B & LL.M programs.",
    overviewDetails:
      "CLAT UG focuses heavily on comprehension-based passages testing Legal Reasoning, Logical Reasoning, English, Current Affairs, and Quantitative Techniques within a 120-minute offline paper.",
    examMode: "Offline Pen & Paper",
    duration: "2 Hours (120 Minutes)",
    totalMarks: "120 Marks (120 Questions)",
    applicationFee: "₹4,000 (Gen/OBC) / ₹3,500 (SC/ST/BPL)",
    languages: "English",
    frequency: "Once a Year (December)",
    eligibilityShort: "10+2 pass/appearing with 45% aggregate (40% SC/ST)",
    eligibility: {
      qualification: "Passed 10+2 or equivalent examination from a recognized board",
      minMarks: "45% marks (40% for SC/ST/PwD)",
      ageLimit: "No upper age limit",
      attempts: "No limit",
      notes: "Reading speed and legal principle deduction are key differentiators.",
    },
    importantDates: [
      { event: "CLAT Registration Opens", date: "Jul 2026", status: "Tentative" },
      { event: "Application Window Closes", date: "Oct 2026", status: "Tentative" },
      { event: "CLAT Exam Date", date: "Dec 2026", status: "Tentative" },
    ],
    examPattern: [
      { section: "Legal Reasoning", questions: "28–32 Questions", marks: "~30", markingScheme: "+1 Correct / -0.25 Incorrect" },
      { section: "Current Affairs & GK", questions: "28–32 Questions", marks: "~30", markingScheme: "+1 Correct / -0.25 Incorrect" },
      { section: "English & Logical Reasoning", questions: "44–52 Questions", marks: "~48", markingScheme: "+1 Correct / -0.25 Incorrect" },
      { section: "Quantitative Techniques", questions: "10–14 Questions", marks: "~12", markingScheme: "+1 Correct / -0.25 Incorrect" },
    ],
    syllabus: [
      { subject: "Legal & Logical", weightage: "50%", topics: ["Constitutional & Contract Principles", "Criminal Law Passages", "Critical Reasoning Arguments"] },
      { subject: "Current Affairs & English", weightage: "40%", topics: ["National/International Events", "Landmark Judgments", "Editorial Comprehension"] },
    ],
    cutoffTrends: [
      { category: "Top 3 NLUs (NLSIU, NALSAR, NUJS)", score: "96 – 106 / 120", percentile: "AIR 1 – 280" },
      { category: "Top 10 NLUs", score: "84 – 95 / 120", percentile: "AIR 300 – 1,200" },
    ],
    officialLinks: {
      officialPortal: "https://consortiumofnlus.ac.in/",
      registrationPortal: "https://consortiumofnlus.ac.in/",
      syllabusPdf: "https://consortiumofnlus.ac.in/",
      counselingPortal: "https://consortiumofnlus.ac.in/",
    },
    acceptingColleges: [
      { name: "KIIT School of Law", location: "Bhubaneswar, Odisha", highlight: "CLAT & KIITEE • 5-Yr Honours", collegeHref: "/colleges?type=Law", image: "/images/campuses/kiit.png" },
      { name: "Explore Law Campuses", location: "Pan India", highlight: "BA LL.B & BBA LL.B", collegeHref: "/colleges?type=Law", image: "/images/disciplines/law.jpg" },
    ],
    preparationHighlights: [
      "Read newspaper editorials daily to build 120-minute passage reading stamina.",
      "Do not memorize rote IPC sections—focus strictly on facts + legal principles given in passages.",
    ],
    faqs: [
      {
        question: "Is prior legal knowledge required to clear CLAT?",
        answer: "No. All Legal Reasoning questions provide the relevant legal principle directly inside the passage; you only need to apply it logically to the given factual scenario.",
      },
    ],
    lastSyncedSource: "mock",
  },
];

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
    "jee-main-2026": "jee-main",
    "cat-2025": "cat",
    "cat-2026": "cat",
    xat: "cat",
    mat: "cat",
    cmat: "cat",
    kiitee: "ojee",
  };
  const targetSlug = aliasMap[normalized] || normalized;

  const all = await getAllExams();
  return all.find((e) => e.slug === targetSlug || e.slug === normalized) || null;
}
