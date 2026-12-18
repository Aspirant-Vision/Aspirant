import React from "react";
import { HeroSection } from "@/components/home/hero-section";
import { TrustStatisticsBar } from "@/components/home/trust-statistics-bar";
import { ExploreByGoal } from "@/components/home/explore-by-goal";
import { AssociatedColleges } from "@/components/home/associated-colleges";
import { FeaturedColleges } from "@/components/home/featured-colleges";
import { MbaShowcaseSection } from "@/components/home/mba-showcase-section";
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
import { ScrollReveal } from "@/components/ui/scroll-reveal";

// High-converting minimalist lead capture form
import { MinimalLeadForm } from "@/components/home/minimal-lead-form";

import { getPublicCollegesAction, getPublicComparisonDatasetAction } from "@/lib/college/actions";
import { getAllExams } from "@/lib/exams/data";
import { getAllBlogs } from "@/lib/blogs/data";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const [featuredRes, associatedRes, comparisonRes, liveExams, liveBlogs] = await Promise.all([
    getPublicCollegesAction({ isFeatured: true, pageSize: 8 }),
    getPublicCollegesAction({ pageSize: 12 }),
    getPublicComparisonDatasetAction(),
    getAllExams(),
    getAllBlogs(),
  ]);
  const liveFeaturedColleges = featuredRes.success ? featuredRes.data.colleges : [];
  const liveAssociatedColleges = associatedRes.success ? associatedRes.data.colleges : [];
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

      {/* SECTION 04: Explore by Your Goal (Interactive Tactile Stream Tiles + Direct Academic Advisory) */}
      <ScrollReveal>
        <ExploreByGoal />
      </ScrollReveal>

      {/* Associated Partner Colleges Section */}
      <ScrollReveal>
        <AssociatedColleges colleges={liveAssociatedColleges} />
      </ScrollReveal>

      {/* SECTION 05: Explore India's Top Institutions (Featured Colleges) */}
      <div className="bg-white/60 border-y border-slate-200/50">
        <ScrollReveal>
          <FeaturedColleges dbColleges={liveFeaturedColleges} />
        </ScrollReveal>
      </div>

      {/* MBA & PGDM Dedicated Showcase Section */}
      <ScrollReveal>
        <MbaShowcaseSection />
      </ScrollReveal>

      {/* SECTION 05: Cutoff & Eligibility Predictor */}
      <MinimalLeadForm
        badge="College Shortlist"
        title="Get Colleges Matched to Your Course & Exam"
        subtitle="Share your score and course preference to explore eligible colleges."
        buttonLabel="Get Counselling"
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
      <div className="bg-white/60 border-y border-slate-200/50">
        <ScrollReveal>
          <EducationHubs />
        </ScrollReveal>
      </div>

      {/* SECTION 07: Compare Colleges Interactive Multi-Column Matrix */}
      <ScrollReveal>
        <CompareCollegesModule
          dbColleges={comparisonData.colleges}
          dbCourses={comparisonData.courses}
          dbCollegeCourses={comparisonData.collegeCourses}
        />
      </ScrollReveal>

      {/* SECTION 08: College Shortlisting Desk */}
      <MinimalLeadForm
        badge="College Shortlisting Desk"
        title="Get a Personalised College Shortlist"
        subtitle=""
        buttonLabel="Get Counselling"
        extraFields="preferred_college"
        source="home_college_shortlist_desk"
        defaultCourse="Management (BBA / MBA / PGDM)"
      />

      {/* SECTION 08: Admission Journey (Curved Road with Milestone Markers) */}
      <div className="bg-white/60 border-y border-slate-200/50">
        <ScrollReveal>
          <AdmissionJourneyTimeline />
        </ScrollReveal>
      </div>

      {/* Career Acceleration Desk CTA Card */}
      <ScrollReveal>
        <CareerAccelerationCta />
      </ScrollReveal>

      {/* SECTION 09: Why Aspirant Vision (Editorial Trust & Mentorship Ecosystem) */}
      <ScrollReveal>
        <WhyAspirantVision />
      </ScrollReveal>

      {/* SECTION 10: Upcoming Entrance Exams & Application Deadlines */}
      <div className="bg-white/60 border-y border-slate-200/50">
        <ScrollReveal>
          <UpcomingExams exams={liveExams} />
        </ScrollReveal>
      </div>

      {/* SECTION 14: One-on-One Academic Mentorship */}
      <MinimalLeadForm
        badge="One-on-One Academic Mentorship"
        title="Need Help Understanding College Cutoffs and Admission Options?"
        subtitle=""
        buttonLabel="Schedule a Counselling Call"
        supportingText="Get personalised guidance for your college admission planning."
        source="home_exam_strategy"
        defaultCourse="Engineering (B.Tech / M.Tech)"
      />

      {/* SECTION 15: Real Student Experiences. Real Academic Journeys. */}
      <ScrollReveal>
        <StudentSuccessStories />
      </ScrollReveal>

      {/* SECTION 16: Direct Admission Advisory Desk */}
      <MinimalLeadForm
        badge="Direct Admission Advisory Desk"
        title="Need Guidance for the 2027–28 Admission Session?"
        subtitle=""
        buttonLabel="Get Admission Guidance"
        supportingText="Speak with our counselling team to understand your available options."
        source="home_campus_admission_desk"
        defaultCourse="Engineering (B.Tech / M.Tech)"
      />

      {/* SECTION 12: Top University Recruiters & Career Ecosystem */}
      <div className="bg-white/60 border-y border-slate-200/50">
        <ScrollReveal>
          <RecruitersPlacements />
        </ScrollReveal>
      </div>

      {/* SECTION 14: Find Your Ideal College (Interactive Multi-Criteria Finder Tool) */}
      <ScrollReveal>
        <FindIdealCollege />
      </ScrollReveal>

      {/* SECTION 15: Blogs & Admission Guides (Editorial Magazine Layout) */}
      <div className="bg-white/60 border-y border-slate-200/50">
        <ScrollReveal>
          <BlogsMagazine blogs={liveBlogs} />
        </ScrollReveal>
      </div>

      {/* SECTION 20: Student Protection and Admission Guidance */}
      <ScrollReveal>
        <FinalCounsellingCta />
      </ScrollReveal>

      {/* SECTION 21: Frequently Asked Questions */}
      <ScrollReveal>
        <HomeFaqSection />
      </ScrollReveal>
    </div>
  );
}
