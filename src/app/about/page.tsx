import type { Metadata } from "next";
import { AboutPageClient } from "@/components/about/about-page-client";

export const metadata: Metadata = {
  title: "About Us — India's Transparent College Admissions Advisory",
  description:
    "Discover Aspirant Vision's mission, 20+ years of senior academic counselling, zero-donation admission charter, and nationwide university partnerships across India.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
