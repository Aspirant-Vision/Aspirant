import React from "react";
import type { Metadata } from "next";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAllExams } from "@/lib/exams/data";
import { MbaPageClient } from "@/components/mba/mba-page-client";

export const metadata: Metadata = {
  title: "AICTE Approved PGDM and MBA Colleges in India Fees 2027",
  description:
    "Compare AICTE approved PGDM and MBA colleges in India, fees for 2027, accepted entrance exams (CAT, XAT, CMAT, MAT), and placement records.",
  keywords: [
    "aicte approved pgdm and mba colleges in india fees 2027",
    "MBA Admissions India 2027",
    "PGDM Colleges India Fees",
  ],
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function MbaLandingPage() {
  let dbMbaColleges: any[] = [];
  let sanityMbaExams: Awaited<ReturnType<typeof getAllExams>> = [];

  try {
    const supabase = createAdminClient();
    const [collegesRes, allExams] = await Promise.all([
      supabase
        .from("colleges")
        .select(
          "id, name, slug, city, state, college_type, ownership_type, nirf_rank, naac_grade, average_placement, highest_placement, cover_image_url, logo_url, ranking_information, entrance_exams, is_featured"
        )
        .eq("publication_status", "published")
        .is("deleted_at", null)
        .or(
          "college_type.eq.Management,college_type.eq.MBA / PGDM,name.ilike.%MBA%,name.ilike.%PGDM%,name.ilike.%Management%,name.ilike.%Business%"
        )
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false }),
      getAllExams(),
    ]);

    if (collegesRes.data) {
      dbMbaColleges = collegesRes.data;
    }

    sanityMbaExams = (allExams || []).filter(
      (e) => e.category === "management" && e.lastSyncedSource === "sanity"
    );
  } catch (err) {
    console.error("Failed to load MBA/PGDM data:", err);
  }

  return <MbaPageClient dbMbaColleges={dbMbaColleges} sanityMbaExams={sanityMbaExams} />;
}
