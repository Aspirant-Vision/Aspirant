import React from "react";
import { Metadata } from "next";
import { getAllExams } from "@/lib/exams/data";
import { ExamsDirectoryClient } from "@/components/exams/exams-directory-client";
import { MentorDeskClient } from "@/components/mentor-desk/mentor-desk-client";

export const metadata: Metadata = {
  title: "Entrance Exams & Mentor Desk 2027 | Aspirant Vision",
  description:
    "Explore JEE Main, CAT, NEET UG, BITSAT, OJEE, and CLAT dates, eligibility, cutoffs, and connect 1-on-1 with our Mentor Desk advisors.",
};

export const revalidate = 60;

export default async function ExamsDirectoryPage() {
  const exams = await getAllExams();
  return (
    <div className="bg-[#F7F8FC]">
      <ExamsDirectoryClient exams={exams} />
      <section id="mentor-desk" className="scroll-mt-24 border-t border-[#E7E9F0]">
        <MentorDeskClient exams={exams} />
      </section>
    </div>
  );
}
