import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, MapPin, ShieldCheck } from "lucide-react";
import { CollegeRow } from "@/lib/college/actions";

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

      {/* Partner Colleges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {colleges.map((college) => {
          const location =
            college.city && college.state
              ? `${college.city}, ${college.state}`
              : college.state || college.city || "India";

          return (
            <div
              key={college.id}
              className="tactile-card rounded-2xl bg-white border border-[#E7E9F0] hover:border-[#C81420]/40 p-4 sm:p-5 flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group min-w-0"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-[#F7F8FC] border border-[#E7E9F0] shrink-0 flex items-center justify-center">
                  {college.logo_url || college.cover_image_url ? (
                    <Image
                      src={college.logo_url || college.cover_image_url || ""}
                      alt={college.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  ) : (
                    <Building2 className="w-6 h-6 text-[#0F2A44]" />
                  )}
                </div>

                <div className="min-w-0">
                  <Link
                    href={`/colleges/${college.slug}`}
                    className="font-display font-bold text-sm sm:text-base text-[#15182D] group-hover:text-[#C81420] transition-colors line-clamp-2 leading-snug"
                  >
                    {college.name}
                  </Link>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-[#687086]">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-[#C81420] shrink-0" />
                      <span className="truncate">{location}</span>
                    </span>
                    {college.college_type && (
                      <span className="px-2 py-0.5 rounded-md bg-[#F7F8FC] border border-[#E7E9F0] text-[#15182D] font-semibold">
                        {college.college_type}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <Link
                href={`/colleges/${college.slug}`}
                className="tactile-btn-red px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
