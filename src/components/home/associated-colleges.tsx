import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { CollegeRow } from "@/lib/college/actions";
import { extractCollegeExtras } from "@/lib/college/extras";
import { CounselingTriggerButton } from "@/components/colleges/counseling-trigger-button";

interface AssociatedCollegesProps {
  colleges: CollegeRow[];
}

export function AssociatedColleges({ colleges }: AssociatedCollegesProps) {
  if (!colleges || colleges.length === 0) {
    return null;
  }

  return (
    <section
      id="associated-colleges"
      className="py-6 sm:py-9 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-5 sm:mb-7 gap-3 border-b border-[#E7E9F0] pb-4">
        <div>
          <span className="text-[#C81420] font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Our Partner Network</span>
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
            Associated Colleges
          </h2>
          <p className="text-xs sm:text-sm text-[#687086] mt-1">
            Explore our partner institutions and view full course, fee, and admission details.
          </p>
        </div>

        <Link
          href="/colleges"
          className="tactile-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[#C81420] text-xs font-bold transition-all shrink-0"
        >
          <span>View All Colleges</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Compact Minimal Partner Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {colleges.map((college) => {
          const extras = extractCollegeExtras(college);
          const firstFee = extras.programs[0]?.fee?.trim();
          const location =
            college.city && college.state
              ? `${college.city}, ${college.state}`
              : college.state || college.city || "India";
          const bannerSrc =
            college.cover_image_url ||
            college.logo_url ||
            "/images/auth/campus_modern.jpg";
          const accreditation = college.nirf_rank
            ? `#${college.nirf_rank} NIRF`
            : college.naac_grade
            ? `NAAC ${college.naac_grade}`
            : null;

          return (
            <div
              key={college.id}
              className="tactile-card rounded-2xl overflow-hidden bg-white border border-[#E7E9F0] hover:border-[#C81420]/40 flex flex-col justify-between transition-all duration-200 group min-w-0"
            >
              <div>
                {/* Compact Banner Image */}
                <Link
                  href={`/colleges/${college.slug}`}
                  className="relative block h-32 sm:h-36 w-full bg-slate-100 overflow-hidden"
                >
                  <Image
                    src={bannerSrc}
                    alt={college.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                    {college.college_type && (
                      <span className="px-2.5 py-0.5 rounded-full bg-white/95 text-[#15182D] text-[10px] font-bold shadow-xs">
                        {college.college_type}
                      </span>
                    )}
                    {accreditation && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0F2A44]/90 text-white text-[10px] font-bold">
                        {accreditation}
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-1 text-white text-[11px] font-medium">
                    <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="truncate">{location}</span>
                  </div>
                </Link>

                {/* Minimal Card Content */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {college.logo_url && (
                      <div className="w-9 h-9 rounded-lg bg-white border border-[#E7E9F0] shadow-xs p-1 relative overflow-hidden shrink-0">
                        <Image
                          src={college.logo_url}
                          alt={`${college.name} logo`}
                          fill
                          sizes="36px"
                          className="object-contain p-0.5"
                        />
                      </div>
                    )}
                    <Link
                      href={`/colleges/${college.slug}`}
                      className="block font-display font-bold text-sm sm:text-base text-[#15182D] group-hover:text-[#C81420] transition-colors line-clamp-1 min-w-0"
                      title={college.name}
                    >
                      {college.name}
                    </Link>
                  </div>

                  {/* 2-Column Compact Metric Strip (Entrance removed) */}
                  <div className="grid grid-cols-2 gap-2 py-2 px-3 rounded-xl bg-[#F7F8FC] border border-[#E7E9F0] text-[11px]">
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#687086] block font-medium">
                        Course Fee
                      </span>
                      <span className="font-bold text-[#15182D] truncate block mt-0.5">
                        {firstFee || "View Fees"}
                      </span>
                    </div>
                    <div className="min-w-0 border-l border-[#E7E9F0] pl-3">
                      <span className="text-[10px] text-[#687086] block font-medium">
                        Avg Package
                      </span>
                      <span className="font-bold text-emerald-700 truncate block mt-0.5">
                        {college.average_placement
                          ? `₹${college.average_placement} LPA`
                          : "On Request"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Footer CTA */}
              <div className="px-4 pb-4 flex items-center gap-2">
                <CounselingTriggerButton
                  collegeName={college.name}
                  imageUrl={bannerSrc}
                  logoUrl={college.logo_url}
                  label="Start Application"
                  size="sm"
                  showIcon={false}
                  className="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold"
                />
                <Link
                  href={`/colleges/${college.slug}`}
                  className="py-2.5 px-3 rounded-xl border border-[#E7E9F0] hover:border-[#15182D] text-[#15182D] text-xs font-bold inline-flex items-center justify-center gap-1 transition-colors shrink-0"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
