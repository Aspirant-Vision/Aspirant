import { Metadata } from "next";
import { MentorDeskClient } from "@/components/mentor-desk/mentor-desk-client";

export const metadata: Metadata = {
  title: "1 on 1 Admission Advisor for Engineering and MBA India",
  description:
    "Connect with a 1-on-1 admission advisor for Engineering and MBA in India. Get personalised college shortlisting, fee comparison, and application guidance.",
  keywords: [
    "1 on 1 admission advisor for engineering and mba india",
    "Mentor Desk Aspirant Vision",
    "Engineering and MBA Counselling India",
  ],
};

export default function MentorDeskPage() {
  return <MentorDeskClient />;
}
