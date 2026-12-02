/**
 * Sanity CMS Schema Definition for Entrance Exams (`exam` document type).
 * Ready to mount directly in Sanity Studio `schemaTypes` when Sanity credentials
 * (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`) are configured.
 */

export const sanityExamSchemaDefinition = {
  name: "exam",
  title: "Entrance Exam",
  type: "document",
  fields: [
    { name: "shortName", title: "Short Name", type: "string" },
    { name: "title", title: "Full Exam Title", type: "string" },
    {
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: { source: "shortName", maxLength: 96 },
    },
    {
      name: "category",
      title: "Discipline Category",
      type: "string",
      options: {
        list: ["Engineering", "Management", "Medical", "Law", "Design & Architecture", "State Entrance"],
      },
    },
    { name: "conductingBody", title: "Conducting Authority", type: "string" },
    { name: "academicCycle", title: "Academic Cycle", type: "string" },
    {
      name: "status",
      title: "Registration Status",
      type: "string",
      options: { list: ["APPLICATIONS OPEN", "CLOSING SOON", "UPCOMING"] },
    },
    { name: "heroImage", title: "Dedicated Exam Image", type: "image", options: { hotspot: true } },
    { name: "summary", title: "Overview Summary", type: "text" },
    { name: "examMode", title: "Examination Mode", type: "string" },
    { name: "duration", title: "Exam Duration", type: "string" },
    { name: "totalMarks", title: "Total Marks", type: "string" },
    { name: "applicationFee", title: "Application Fee", type: "string" },
    { name: "languages", title: "Exam Languages", type: "string" },
    { name: "frequency", title: "Frequency", type: "string" },
    {
      name: "importantDates",
      title: "Important Schedule Dates",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "event", title: "Milestone / Event", type: "string" },
            { name: "date", title: "Date / Window", type: "string" },
            { name: "status", title: "Status", type: "string" },
          ],
        },
      ],
    },
    {
      name: "eligibility",
      title: "Eligibility Criteria",
      type: "object",
      fields: [
        { name: "qualification", title: "Qualifying Exam", type: "string" },
        { name: "minMarks", title: "Minimum Aggregate", type: "string" },
        { name: "ageLimit", title: "Age Limit", type: "string" },
        { name: "attempts", title: "Max Attempts", type: "string" },
        { name: "notes", title: "Additional Notes", type: "text" },
      ],
    },
    {
      name: "examPattern",
      title: "Exam Pattern Sections",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "section", title: "Section / Subject", type: "string" },
            { name: "questions", title: "Questions", type: "string" },
            { name: "marks", title: "Marks", type: "string" },
            { name: "markingScheme", title: "Marking Scheme", type: "string" },
          ],
        },
      ],
    },
    {
      name: "syllabus",
      title: "Syllabus Modules",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "subject", title: "Subject", type: "string" },
            { name: "weightage", title: "Approx Weightage", type: "string" },
            { name: "topics", title: "Key Topics", type: "array", of: [{ type: "string" }] },
          ],
        },
      ],
    },
    {
      name: "cutoffTrends",
      title: "Expected Cutoff Trends",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "category", title: "Category / Target Tier", type: "string" },
            { name: "score", title: "Target Score / Marks", type: "string" },
            { name: "percentile", title: "Qualifying Percentile / Rank", type: "string" },
          ],
        },
      ],
    },
    {
      name: "officialLinks",
      title: "Official Portals & External Links",
      type: "object",
      fields: [
        { name: "officialPortal", title: "Official Website URL", type: "url" },
        { name: "registrationPortal", title: "Application Portal URL", type: "url" },
        { name: "syllabusPdf", title: "Information Brochure / Syllabus URL", type: "url" },
        { name: "counselingPortal", title: "Counselling Portal URL", type: "url" },
      ],
    },
    {
      name: "acceptingColleges",
      title: "Top Accepting Institutions",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "name", title: "College Name", type: "string" },
            { name: "location", title: "Location", type: "string" },
            { name: "highlight", title: "Cutoff / Ranking Tag", type: "string" },
            { name: "collegeHref", title: "Internal Aspirant Vision Link", type: "string" },
          ],
        },
      ],
    },
    {
      name: "faqs",
      title: "Frequently Asked Questions",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "question", title: "Question", type: "string" },
            { name: "answer", title: "Answer", type: "text" },
          ],
        },
      ],
    },
  ],
} as const;
