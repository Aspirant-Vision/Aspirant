import { defineArrayMember, defineField, defineType } from "sanity";
import { richContentBlocks } from "./richContentBlocks";

export const examType = defineType({
  name: "exam",
  title: "Entrance Exam",
  type: "document",
  groups: [
    { name: "overview", title: "Overview & Hero", default: true },
    { name: "schedule", title: "Dates & Pattern" },
    { name: "syllabusCutoff", title: "Eligibility, Syllabus & Cutoffs" },
    { name: "linksColleges", title: "Official Links & Colleges" },
    { name: "faqs", title: "Prep & FAQs" },
  ],
  fields: [
    defineField({
      name: "shortName",
      title: "Short Name",
      type: "string",
      group: "overview",
      description: "e.g., JEE Main, CAT, NEET UG",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Full Exam Title",
      type: "string",
      group: "overview",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "overview",
      options: { source: "shortName", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Discipline Category",
      type: "string",
      group: "overview",
      options: {
        list: [
          { title: "Engineering", value: "engineering" },
          { title: "Management", value: "management" },
          { title: "Medical", value: "medical" },
          { title: "Law", value: "law" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "streamLabel",
      title: "Stream Label",
      type: "string",
      group: "overview",
      description: "e.g., Engineering (B.Tech / B.E. / B.Arch)",
    }),
    defineField({
      name: "conductingBody",
      title: "Conducting Authority",
      type: "string",
      group: "overview",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "academicCycle",
      title: "Academic Cycle",
      type: "string",
      group: "overview",
      initialValue: "2026–27 Session",
    }),
    defineField({
      name: "status",
      title: "Registration Status",
      type: "string",
      group: "overview",
      options: {
        list: ["APPLICATIONS OPEN", "CLOSING SOON", "UPCOMING"],
      },
      initialValue: "APPLICATIONS OPEN",
    }),
    defineField({
      name: "countdown",
      title: "Countdown Tag",
      type: "string",
      group: "overview",
      description: "e.g., Session 1 Registration Open",
    }),
    defineField({
      name: "heroImage",
      title: "Dedicated Exam Image",
      type: "image",
      group: "overview",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroImageUrl",
      title: "Fallback Static Image Path (Optional)",
      type: "string",
      group: "overview",
      description: "Used if no uploaded image is attached, e.g., /images/disciplines/engineering.jpg",
    }),
    defineField({
      name: "summary",
      title: "Short Summary",
      type: "text",
      rows: 2,
      group: "overview",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "overviewDetails",
      title: "Detailed Overview",
      type: "text",
      rows: 4,
      group: "overview",
    }),

    // SCHEDULE & SNAPSHOT
    defineField({
      name: "month",
      title: "Badge Month",
      type: "string",
      group: "schedule",
      description: "Short 3-letter uppercase month, e.g., JAN",
    }),
    defineField({
      name: "day",
      title: "Badge Day",
      type: "string",
      group: "schedule",
      description: "e.g., 22",
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      group: "schedule",
      initialValue: "2026",
    }),
    defineField({
      name: "appOpen",
      title: "Application Opening Date",
      type: "string",
      group: "schedule",
    }),
    defineField({
      name: "deadline",
      title: "Application Deadline",
      type: "string",
      group: "schedule",
    }),
    defineField({
      name: "examDate",
      title: "Exam Date Window",
      type: "string",
      group: "schedule",
    }),
    defineField({ name: "examMode", title: "Examination Mode", type: "string", group: "schedule" }),
    defineField({ name: "duration", title: "Exam Duration", type: "string", group: "schedule" }),
    defineField({ name: "totalMarks", title: "Total Marks", type: "string", group: "schedule" }),
    defineField({ name: "applicationFee", title: "Application Fee", type: "string", group: "schedule" }),
    defineField({ name: "languages", title: "Exam Languages", type: "string", group: "schedule" }),
    defineField({ name: "frequency", title: "Frequency", type: "string", group: "schedule" }),
    defineField({
      name: "importantDates",
      title: "Important Schedule Dates",
      type: "array",
      group: "schedule",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "event", title: "Milestone / Event", type: "string" }),
            defineField({ name: "date", title: "Date / Window", type: "string" }),
            defineField({
              name: "status",
              title: "Status",
              type: "string",
              options: { list: ["Completed", "Live Now", "Upcoming", "Tentative"] },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "examPattern",
      title: "Exam Pattern Sections",
      type: "array",
      group: "schedule",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "section", title: "Section / Subject", type: "string" }),
            defineField({ name: "questions", title: "Questions", type: "string" }),
            defineField({ name: "marks", title: "Marks", type: "string" }),
            defineField({ name: "markingScheme", title: "Marking Scheme", type: "string" }),
          ],
        }),
      ],
    }),

    // ELIGIBILITY, SYLLABUS & CUTOFFS
    defineField({
      name: "eligibility",
      title: "Eligibility Criteria",
      type: "object",
      group: "syllabusCutoff",
      fields: [
        defineField({ name: "qualification", title: "Qualifying Exam", type: "string" }),
        defineField({ name: "minMarks", title: "Minimum Aggregate", type: "string" }),
        defineField({ name: "ageLimit", title: "Age Limit", type: "string" }),
        defineField({ name: "attempts", title: "Max Attempts", type: "string" }),
        defineField({ name: "notes", title: "Additional Notes", type: "text", rows: 3 }),
      ],
    }),
    defineField({
      name: "syllabus",
      title: "Syllabus Modules",
      type: "array",
      group: "syllabusCutoff",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "subject", title: "Subject", type: "string" }),
            defineField({ name: "weightage", title: "Approx Weightage", type: "string" }),
            defineField({
              name: "topics",
              title: "Key Topics",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "cutoffTrends",
      title: "Expected Cutoff Trends",
      type: "array",
      group: "syllabusCutoff",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "category", title: "Category / Target Tier", type: "string" }),
            defineField({ name: "score", title: "Target Score / Marks", type: "string" }),
            defineField({ name: "percentile", title: "Qualifying Percentile / Rank", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "trackerCutoffSummary",
      title: "Tracker Target Cutoff Summary (Optional)",
      description:
        "One-line cutoff summary displayed in Entrance Exam Trackers (e.g. 95–99.8%ile Tier 1 | 80–90%ile Tier 2).",
      type: "string",
      group: "syllabusCutoff",
    }),

    // OFFICIAL LINKS & ACCEPTING COLLEGES
    defineField({
      name: "officialLinks",
      title: "Official Portals & External Links",
      type: "object",
      group: "linksColleges",
      fields: [
        defineField({ name: "officialPortal", title: "Official Website URL", type: "url" }),
        defineField({ name: "registrationPortal", title: "Application Portal URL", type: "url" }),
        defineField({ name: "syllabusPdf", title: "Brochure / Syllabus URL", type: "url" }),
        defineField({ name: "counselingPortal", title: "Counselling Portal URL", type: "url" }),
      ],
    }),
    defineField({
      name: "acceptingColleges",
      title: "Top Accepting Institutions",
      type: "array",
      group: "linksColleges",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", title: "College Name", type: "string" }),
            defineField({ name: "location", title: "Location", type: "string" }),
            defineField({ name: "highlight", title: "Cutoff / Ranking Tag", type: "string" }),
            defineField({ name: "collegeHref", title: "Internal Link (e.g. /colleges/kiit)", type: "string" }),
            defineField({ name: "image", title: "Image URL or Path", type: "string" }),
          ],
        }),
      ],
    }),

    // PREPARATION, MEDIA & FAQs
    defineField({
      name: "richEditorialBody",
      title: "Rich Preparation Guide, Videos, GIFs, Images & Links (Optional)",
      description:
        "Add YouTube explainer videos, animated GIFs, infographics, interactive links, tables, and formatted guidance directly on the exam page.",
      type: "array",
      group: "faqs",
      of: richContentBlocks,
    }),
    defineField({
      name: "preparationHighlights",
      title: "Preparation Highlights",
      type: "array",
      group: "faqs",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "faqs",
      title: "Frequently Asked Questions",
      type: "array",
      group: "faqs",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "question", title: "Question", type: "string" }),
            defineField({ name: "answer", title: "Answer", type: "text", rows: 3 }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "shortName",
      subtitle: "conductingBody",
      media: "heroImage",
    },
  },
});
