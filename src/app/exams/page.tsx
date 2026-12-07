import React from "react";
import { Metadata } from "next";
import { getAllExams } from "@/lib/exams/data";
import { ExamsDirectoryClient } from "@/components/exams/exams-directory-client";

export const metadata: Metadata = {
  title: "Entrance Exams 2027 — Dates, Syllabus, Cutoffs & Official Links | Aspirant Vision",
  description:
    "Explore JEE Main, CAT, NEET UG, BITSAT, OJEE, and CLAT dates, eligibility criteria, exam patterns, cutoff trends, and official registration portals.",
};

export const revalidate = 60;

export default async function ExamsDirectoryPage() {
  const exams = await getAllExams();
  return <ExamsDirectoryClient exams={exams} />;
}
