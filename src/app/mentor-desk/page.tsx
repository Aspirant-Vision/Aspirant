import { Metadata } from "next";
import { MentorDeskClient } from "@/components/mentor-desk/mentor-desk-client";

export const metadata: Metadata = {
  title: "Mentor Desk — Personalized Career & Admission Guidance | Aspirant Vision",
  description:
    "Get 1-on-1 mentorship from verified counselors for Engineering, Medical, Management, Law, and Design admissions. Course guidance, college shortlisting, and career roadmap — all free.",
};

export default function MentorDeskPage() {
  return <MentorDeskClient />;
}
