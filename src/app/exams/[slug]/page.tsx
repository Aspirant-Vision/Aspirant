import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getAllExams, getExamBySlug } from "@/lib/exams/data";
import { ExamDetailClientView } from "@/components/exams/exam-detail-client-view";

interface ExamDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateMetadata({ params }: ExamDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const exam = await getExamBySlug(slug);
  if (!exam) {
    return { title: "Entrance Exam Not Found | Aspirant Vision" };
  }
  return {
    title: `${exam.shortName} — Dates, Eligibility, Pattern, Cutoffs & Links | Aspirant Vision`,
    description: exam.summary,
  };
}

export default async function ExamDetailPage({ params }: ExamDetailPageProps) {
  const { slug } = await params;
  const [exam, allExams] = await Promise.all([getExamBySlug(slug), getAllExams()]);

  if (!exam) {
    notFound();
  }

  const otherExams = allExams.filter((e) => e.slug !== exam.slug);

  return <ExamDetailClientView exam={exam} otherExams={otherExams} />;
}
