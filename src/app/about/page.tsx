import type { Metadata } from "next";
import { AboutPageClient } from "@/components/about/about-page-client";

export const metadata: Metadata = {
  title: "Aspirant Vision | College Admissions Advisory India",
  description:
    "Aspirant Vision college admissions advisory in India — 20+ years of senior academic counselling, transparent fee comparisons, and nationwide university partnerships.",
  keywords: [
    "aspirant vision college admissions advisory india",
    "About Aspirant Vision",
    "College Admissions India",
  ],
};

export default function AboutPage() {
  return <AboutPageClient />;
}
