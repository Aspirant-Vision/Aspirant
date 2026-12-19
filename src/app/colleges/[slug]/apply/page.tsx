import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollegeBySlugPublicAction } from "@/lib/college/actions";
import { getCoursesForCollegeAction } from "@/lib/course/actions";
import { extractCollegeExtras } from "@/lib/college/extras";
import { CollegeApplyClient } from "@/components/colleges/college-apply-client";

export const dynamic = "force-dynamic";

interface CollegeApplyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CollegeApplyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const res = await getCollegeBySlugPublicAction(slug);

  if (!res.success || !res.data) {
    return { title: "Apply | Aspirant Vision" };
  }

  const college = res.data;
  return {
    title: `${college.name} Admission 2027 Application Form and Fees`,
    description: `Submit your ${college.name} admission 2027 application form and check verified program fees, eligibility, and counselling support.`,
    keywords: [
      `${college.name} admission 2027 application form and fees`,
      `${college.name} apply online 2027`,
    ],
  };
}

export default async function CollegeApplyPage({ params }: CollegeApplyPageProps) {
  const { slug } = await params;
  const res = await getCollegeBySlugPublicAction(slug);

  if (!res.success || !res.data) {
    notFound();
  }

  const college = res.data;
  const coursesRes = await getCoursesForCollegeAction(college.id);
  const offeredCourses: any[] =
    (coursesRes.success && coursesRes.data ? coursesRes.data : []) || [];
  const extras = extractCollegeExtras(college);

  const seen = new Set<string>();
  const programOptions: string[] = [];

  for (const cc of offeredCourses) {
    const name = (cc.courses?.name || cc.course_name_override || "").trim();
    if (name && !seen.has(name.toLowerCase())) {
      seen.add(name.toLowerCase());
      programOptions.push(name);
    }
  }

  for (const p of extras.programs) {
    const name = (p.title || "").trim();
    if (name && !seen.has(name.toLowerCase())) {
      seen.add(name.toLowerCase());
      programOptions.push(name);
    }
  }

  return (
    <CollegeApplyClient
      college={college}
      programOptions={programOptions}
      programs={extras.programs}
    />
  );
}
