import React from "react";
import { HeroSection } from "@/components/home/hero-section";
import { TrustStatisticsBar } from "@/components/home/trust-statistics-bar";
import { ExploreByGoal } from "@/components/home/explore-by-goal";
import { FeaturedColleges } from "@/components/home/featured-colleges";
import { EducationHubs } from "@/components/home/education-hubs";
import { CompareCollegesModule } from "@/components/home/compare-colleges-module";
import { AdmissionJourneyTimeline } from "@/components/home/admission-journey-timeline";
import { CareerAccelerationCta } from "@/components/home/career-acceleration-cta";
import { WhyAspirantVision } from "@/components/home/why-aspirant-vision";
import { UpcomingExams } from "@/components/home/upcoming-exams";
import { StudentSuccessStories } from "@/components/home/student-success-stories";
import { RecruitersPlacements } from "@/components/home/recruiters-placements";
import { FindIdealCollege } from "@/components/home/find-ideal-college";
import { BlogsMagazine } from "@/components/home/blogs-magazine";
import { FinalCounsellingCta } from "@/components/home/final-counselling-cta";
import { HomeFaqSection } from "@/components/home/home-faq-section";

// High-converting minimalist lead capture form
import { MinimalLeadForm } from "@/components/home/minimal-lead-form";

import { getPublicCollegesAction, getPublicComparisonDatasetAction } from "@/lib/college/actions";
import { getAllExams } from "@/lib/exams/data";
import { getAllBlogs } from "@/lib/blogs/data";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const [featuredRes, comparisonRes, liveExams, liveBlogs] = await Promise.all([
    getPublicCollegesAction({ isFeatured: true, pageSize: 8 }),
    getPublicComparisonDatasetAction(),
    getAllExams(),
    getAllBlogs(),
  ]);
  const liveFeaturedColleges = featuredRes.success ? featuredRes.data.colleges : [];
  const comparisonData = comparisonRes.success
    ? comparisonRes.data
    : { colleges: [], courses: [], collegeCourses: [] };

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FC] overflow-x-clip w-full max-w-full">
      {/* SECTION 01: Sticky Navigation Bar rendered in RootLayout */}

      {/* SECTION 02: Full-Background Hero with herobg.png & Tactile Search Engine */}
      <HeroSection />

      {/* SECTION 03: Tactile Trust and Statistics Pill Bar */}
      <TrustStatisticsBar />

      {/* SECTION 04: Explore by Your Goal (Interactive Tactile Stream Tiles) */}
      <ExploreByGoal />

      {/* SECTION 05: Explore India's Top Institutions (Featured Colleges) */}
      <FeaturedColleges dbColleges={liveFeaturedColleges} />

      {/* SECTION 05: Cutoff & Eligibility Predictor */}
      <MinimalLeadForm
        badge="Cutoff & Eligibility Predictor"
        title="Find Colleges Based on Your Entrance Exam Score"
        subtitle="Not sure which colleges you can apply to? Share your details and entrance examination score to find out what colleges might be a good fit for you. We help you explore college options based on your score, the course you want to study, where you'd like to study and the admission rules."
        buttonLabel="Check My Eligibility"
        supportingText="Get personalised guidance to understand your college options and admission possibilities."
        trustPoints={[
          "No obligation to apply",
          "Personalised college guidance",
          "Response from the counselling team",
        ]}
        extraFields="exam_score"
        source="home_cutoff_predictor"
        defaultCourse="Engineering (B.Tech / M.Tech)"
      />

      {/* SECTION 06: NEW RELEVANT — Top Education Hubs Across India (Regional Discovery) */}
      <EducationHubs />

      {/* SECTION 07: Compare Colleges Interactive Multi-Column Matrix */}
      <CompareCollegesModule
        dbColleges={comparisonData.colleges}
        dbCourses={comparisonData.courses}
        dbCollegeCourses={comparisonData.collegeCourses}
      />

      {/* SECTION 08: Tuition Aid & Fee Concession Desk */}
      <MinimalLeadForm
        badge="Tuition Aid & Fee Concession Desk"
        title="Explore Scholarships and College Fee Assistance"
        subtitle="Planning your education budget is a step when choosing the right college. Explore the merit-based scholarships, fee concessions offered by institutions and funding options that you may qualify for. Our counsellors can explain the application steps."
        buttonLabel="Explore Fee Assistance"
        trustPoints={[
          "Guidance on when you qualify for scholarships",
          "Details about fee reductions",
          "Help with the documents you need to apply",
        ]}
        extraFields="preferred_college"
        source="home_fee_concession_desk"
        defaultCourse="Management (BBA / MBA / PGDM)"
      />

      {/* SECTION 08: Admission Journey (Curved Road with Milestone Markers) */}
      <AdmissionJourneyTimeline />

      {/* Career Acceleration Desk CTA Card */}
      <CareerAccelerationCta />

      {/* SECTION 09: Why Aspirant Vision (Editorial Trust & Mentorship Ecosystem) */}
      <WhyAspirantVision />

      {/* SECTION 10: Upcoming Entrance Exams & Application Deadlines */}
      <UpcomingExams exams={liveExams} />

      {/* SECTION 14: One-on-One Academic Mentorship */}
      <MinimalLeadForm
        badge="One-on-One Academic Mentorship"
        title="Need Help Understanding College Cutoffs and Admission Options?"
        subtitle="Entrance exam scores and admission cutoffs can play a role in deciding which college you choose. Our counsellors look at your profile and help you create a realistic list of colleges that match your scores and goals."
        buttonLabel="Schedule a Free Counselling Call"
        supportingText="Get personalised guidance for your college admission planning."
        source="home_exam_strategy"
        defaultCourse="Engineering (B.Tech / M.Tech)"
      />

      {/* SECTION 15: Real Student Experiences. Real Academic Journeys. */}
      <StudentSuccessStories />

      {/* SECTION 16: Direct Admission Advisory Desk */}
      <MinimalLeadForm
        badge="Direct Admission Advisory Desk"
        title="Need Guidance for the 2026–28 Admission Session?"
        subtitle="Explore the college admission options that match your profile, the course you want and your eligibility. Our team can help you understand admission procedures, merit requirements, required documents and deadlines."
        buttonLabel="Get Admission Guidance"
        supportingText="Speak with our counselling team to understand your available options."
        source="home_campus_admission_desk"
        defaultCourse="Engineering (B.Tech / M.Tech)"
      />

      {/* SECTION 12: Top University Recruiters & Career Ecosystem */}
      <RecruitersPlacements />

      {/* SECTION 14: Find Your Ideal College (Interactive Multi-Criteria Finder Tool) */}
      <FindIdealCollege />

      {/* SECTION 15: Blogs & Admission Guides (Editorial Magazine Layout) */}
      <BlogsMagazine blogs={liveBlogs} />

      {/* SECTION 20: Student Protection and Admission Guidance */}
      <FinalCounsellingCta />

      {/* SECTION 21: Frequently Asked Questions */}
      <HomeFaqSection />
    </div>
  );
}
