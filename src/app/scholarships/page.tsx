import React from "react";
import { Metadata } from "next";
import { getPublicScholarshipsAction } from "@/lib/course/actions";
import { getPublicCollegesAction } from "@/lib/college/actions";
import { ScholarshipLandingClient } from "@/components/scholarships/scholarship-landing-client";

export const metadata: Metadata = {
  title: "Scholarships & Tuition Fee Waivers 2027 | Aspirant Vision",
  description:
    "Explore merit scholarships, need-based grants, and tuition fee waivers across trusted colleges in India. Quick data-only application — no document upload required.",
  keywords: [
    "Scholarships in India",
    "College financial aid",
    "Merit scholarships 2027",
    "Tuition fee waivers",
    "Aspirant Vision Scholarships",
  ],
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function PublicScholarshipsPage() {
  const [scholarshipsRes, collegesRes] = await Promise.all([
    getPublicScholarshipsAction({ page: 1, pageSize: 24 }),
    getPublicCollegesAction({ pageSize: 10 }),
  ]);

  const scholarships =
    scholarshipsRes.success && scholarshipsRes.data
      ? scholarshipsRes.data.scholarships
      : [];
  const colleges =
    collegesRes.success && collegesRes.data ? collegesRes.data.colleges : [];

  return (
    <ScholarshipLandingClient
      scholarships={scholarships}
      colleges={colleges}
    />
  );
}
