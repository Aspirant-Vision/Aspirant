import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { getPublicCoursesAction } from "@/lib/course/actions";
import { PublicCourseCatalog } from "@/components/courses/public-course-catalog";
import { MinimalLeadForm } from "@/components/home/minimal-lead-form";
import { getCourseDisciplineMeta } from "@/lib/discipline-meta";
import { GraduationCap, ShieldCheck, Award, Layers, Sparkles, ChevronRight, BookOpen, Clock, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Explore Degree Programs & Specializations | Aspirant Vision",
  description:
    "Discover premier academic courses in Engineering, Management, Medical, Law, and Sciences. Verified syllabi, eligibility criteria, and college intake records.",
  keywords: [
    "B.Tech admissions",
    "MBA programs India",
    "MBBS courses",
    "Law degrees",
    "Course eligibility",
    "Aspirant Vision Courses",
  ],
};

export const revalidate = 60;

interface CoursesPageProps {
  searchParams?: Promise<{
    category?: string;
    stream?: string;
    degree?: string;
    search?: string;
    q?: string;
  }>;
}

export default async function PublicCoursesPage({ searchParams }: CoursesPageProps) {
  const resolved = searchParams ? await searchParams : {};
  const requestedCategory = resolved.category || resolved.stream || "all";
  const requestedDegree = resolved.degree || "all";
  const requestedSearch = resolved.search || resolved.q || "";

  const initialData = await getPublicCoursesAction({
    page: 1,
    pageSize: 9,
    category: requestedCategory !== "all" ? requestedCategory : undefined,
    degreeType: requestedDegree !== "all" ? requestedDegree : undefined,
    search: requestedSearch || undefined,
  });
  const courses = initialData.success ? initialData.data.courses : [];
  const totalCount = initialData.success ? initialData.data.totalCount : 0;
  const meta = getCourseDisciplineMeta(requestedCategory);

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      {/* 1. CLEAN HERO */}
      <section className="relative pt-6 sm:pt-8 pb-8 sm:pb-10 overflow-hidden border-b border-[#E7E9F0] bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-5">
            <Link href="/" className="hover:text-[#0F2A44] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <Link href="/courses" className="hover:text-[#0F2A44] transition-colors">
              Courses
            </Link>
            {requestedCategory !== "all" && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-[#0F2A44] font-semibold">
                  {meta.typeKey}
                </span>
              </>
            )}
          </nav>

          {/* Hero Grid: Clean Narrative (Left) + Clean Image (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#15182D] tracking-tight leading-[1.15]">
                {meta.titlePrefix} <span className="text-[#0F2A44]">{meta.highlightedText}</span> {meta.titleSuffix}
              </h1>

              <p className="font-body text-sm sm:text-base text-gray-600 leading-relaxed max-w-xl">
                {meta.description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-gray-200 overflow-hidden bg-slate-100 aspect-[16/10]">
                <Image
                  key={meta.image}
                  src={meta.image}
                  alt={meta.highlightedText}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATALOG SECTION */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <PublicCourseCatalog
          initialCourses={courses}
          initialTotal={totalCount}
          initialCategory={requestedCategory}
          initialDegree={requestedDegree}
          initialSearch={requestedSearch}
        />
      </section>

      {/* 3. INLINE FAST DEGREE ADVISORY FORM */}
      <MinimalLeadForm
        badge="Degree & Career Advisory"
        title="Confused Between Curricula or Streams? Get Syllabi & ROI Analysis"
        subtitle="1-on-1 counseling with senior academic directors to evaluate career ROI, entrance cutoffs, and eligible scholarships."
        buttonLabel="Evaluate My Eligibility"
        source="courses_catalog_cta"
        defaultCourse={requestedCategory !== "all" ? `${requestedCategory} Program` : "Engineering (B.Tech / B.E.)"}
        className="pb-12"
      />
    </div>
  );
}
