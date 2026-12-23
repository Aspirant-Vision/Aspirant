"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
  MapPin,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import { CollegeRow } from "@/lib/college/actions";
import { extractCollegeExtras } from "@/lib/college/extras";
import Link from "next/link";

export interface CollegeShowcase {
  id: string;
  slug?: string;
  name: string;
  location: string;
  type: string;
  image: string;
  logoUrl?: string | null;
  rating: string;
  reviewCount: string;
  fees: string;
  admissionInfo: string;
  avgCtc: string;
  placementYear: string;
  nirfRank: string;
}

export const FEATURED_COLLEGES: CollegeShowcase[] = [
  {
    id: "rvce-bengaluru",
    name: "RVCE Bengaluru - R.V. College of Engineering",
    location: "Bengaluru, Karnataka",
    type: "Engineering • Autonomous Institute",
    image: "/images/feature_college.webp",
    rating: "4.8",
    reviewCount: "10.4K",
    fees: "₹3.2L /yr",
    admissionInfo: "KCET / COMEDK Counselling",
    avgCtc: "₹11.8 LPA",
    placementYear: "2025 Report",
    nirfRank: "#99 NIRF Engineering",
  },
  {
    id: "xlri-jamshedpur",
    name: "XLRI Jamshedpur - Xavier School of Management",
    location: "Jamshedpur, Jharkhand",
    type: "Management • Premier Business School",
    image: "/images/featured_college.webp",
    rating: "4.9",
    reviewCount: "8.9K",
    fees: "₹14.3L /yr",
    admissionInfo: "XAT + GD / PI",
    avgCtc: "₹29.8 LPA",
    placementYear: "2025 Report",
    nirfRank: "#9 NIRF Management",
  },
  {
    id: "bits-pilani",
    name: "BITS Pilani - Birla Institute of Tech & Science",
    location: "Pilani, Rajasthan",
    type: "Engineering • Deemed to be University",
    image: "/images/feature_college.webp",
    rating: "4.7",
    reviewCount: "7.1K",
    fees: "₹4.8L /yr",
    admissionInfo: "BITSAT Merit",
    avgCtc: "₹19.2 LPA",
    placementYear: "2025 Report",
    nirfRank: "#20 NIRF Engineering",
  },
  {
    id: "kiit-university",
    slug: "kiit-university-bhubaneswar",
    name: "KIIT University - Kalinga Institute of Industrial Tech",
    location: "Bhubaneswar, Odisha",
    type: "Engineering & Multi-Stream • Deemed University",
    image: "/images/campuses/kiit.png",
    rating: "4.6",
    reviewCount: "8.4K",
    fees: "₹3.5L /yr",
    admissionInfo: "KIITEE / JEE Main",
    avgCtc: "₹8.5 LPA",
    placementYear: "2025 Report",
    nirfRank: "#16 NIRF University",
  },
  {
    id: "soa-university",
    name: "SOA University - Siksha 'O' Anusandhan",
    location: "Bhubaneswar, Odisha",
    type: "Engineering & Healthcare • Deemed University",
    image: "/images/campuses/soa.png",
    rating: "4.5",
    reviewCount: "6.2K",
    fees: "₹2.8L /yr",
    admissionInfo: "SAAT / JEE Main",
    avgCtc: "₹7.2 LPA",
    placementYear: "2025 Report",
    nirfRank: "#15 NIRF University",
  },
];

interface FeaturedCollegesProps {
  dbColleges?: CollegeRow[];
}

export function FeaturedColleges({ dbColleges = [] }: FeaturedCollegesProps) {
  const { openModal } = useCounselingModal();
  const [shortlisted, setShortlisted] = useState<Record<string, boolean>>({});
  const [currentIndex, setCurrentIndex] = useState(0);

  // Map dynamic DB colleges into showcase cards
  const dynamicCards: CollegeShowcase[] = dbColleges.map((c) => {
    const extras = extractCollegeExtras(c);
    const firstProgramFee = extras.programs[0]?.fee;
    return {
      id: c.id,
      slug: c.slug,
      name: c.name,
      location: c.city && c.state ? `${c.city}, ${c.state}` : c.state || c.country || "India",
      type: `${c.college_type}${c.ownership_type ? ` • ${c.ownership_type}` : ""}`,
      image: c.cover_image_url || "/images/campuses/kiit.png",
      logoUrl: c.logo_url || null,
      rating: "4.8",
      reviewCount: "Verified",
      fees: firstProgramFee || "Check Fee Schedule",
      admissionInfo:
        c.admission_status === "open"
          ? "Admissions Open"
          : c.entrance_exams || "Merit & Entrance Based",
      avgCtc: c.average_placement ? `₹${c.average_placement} LPA` : "View Placement Data",
      placementYear: c.average_placement ? "Latest Report" : "Placement Details",
      nirfRank: c.nirf_rank
        ? `#${c.nirf_rank} NIRF`
        : c.naac_grade
        ? `NAAC ${c.naac_grade}`
        : "Recognised Institution",
    };
  });

  // Only render live database colleges (no dummy fallback)
  const allColleges: CollegeShowcase[] = dynamicCards;

  if (allColleges.length === 0) {
    return null;
  }

  const maxIndex = Math.max(0, allColleges.length - 3);

  const toggleShortlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setShortlisted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section id="colleges" className="py-5 sm:py-8 lg:py-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-4 sm:mb-8 gap-3 sm:gap-4 border-b border-[#E7E9F0] pb-3.5 sm:pb-5">
        <div>
          <span className="text-[#E31E2B] font-bold text-xs uppercase tracking-wider block mb-1">
            — Explore India&apos;s Top Institutions
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
            Find Colleges That Match Your Academic Goals
          </h2>
          <p className="text-xs sm:text-sm text-[#687086] mt-1 max-w-2xl">
            Compare courses, fees, rankings, and placement records across India.
          </p>
        </div>

        {/* Action Button & Carousel Controls */}
        <div className="flex items-center justify-between w-full md:w-auto gap-3">
          <Link
            href="/colleges"
            className="tactile-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-[#E31E2B] text-xs font-bold transition-all"
          >
            <span>Explore All Colleges</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <div className="flex items-center gap-1.5 sm:gap-2 pl-2 border-l border-[#E7E9F0]">
            <button
              onClick={handlePrev}
              className="tactile-pill w-8 h-8 rounded-full flex items-center justify-center text-[#15182D] cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="tactile-pill w-8 h-8 rounded-full flex items-center justify-center text-[#15182D] cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 3 Rich Institutional Cards (Compact & crisp on mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {allColleges.slice(currentIndex, currentIndex + 3).map((college) => (
          <div
            key={college.id}
            onClick={() => openModal(college.name, { imageUrl: college.image, logoUrl: college.logoUrl })}
            className="tactile-card rounded-2xl sm:rounded-3xl overflow-hidden group cursor-pointer flex flex-col justify-between min-w-0"
          >
            <div>
              {/* Campus Photography */}
              <div className="relative h-36 sm:h-48 w-full bg-gray-100 overflow-hidden">
                <Image
                  src={college.image}
                  alt={college.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* College Logo Badge */}
                {college.logoUrl && (
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white p-1 shadow-md border border-white/60 overflow-hidden z-10">
                    <Image
                      src={college.logoUrl}
                      alt={`${college.name} logo`}
                      fill
                      sizes="40px"
                      className="object-contain p-1"
                    />
                  </div>
                )}

                {/* Shortlist Heart Button */}
                <button
                  onClick={(e) => toggleShortlist(college.id, e)}
                  className="tactile-pill absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-[#E31E2B] transition-colors cursor-pointer"
                  aria-label="Shortlist college"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      shortlisted[college.id] ? "fill-[#E31E2B]" : ""
                    }`}
                  />
                </button>

                {/* Ranking Tag on Image */}
                <div className="absolute bottom-3 left-3 bg-[#171B52]/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1 shadow-sm">
                  <span>{college.nirfRank}</span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-3 sm:p-5 space-y-2 sm:space-y-3">
                <div>
                  <span className="text-[10.5px] sm:text-[11px] font-bold text-[#E31E2B] uppercase tracking-wider block truncate">
                    {college.type}
                  </span>
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-snug mt-0.5 line-clamp-1">
                    {college.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#687086] mt-0.5 sm:mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#E31E2B] shrink-0" />
                    <span className="truncate">{college.location}</span>
                  </div>
                </div>

                {/* Fees, Admission & Placement Metrics Grid */}
                <div className="space-y-2 pt-2 border-t border-[#E7E9F0] text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <div className="text-[10.5px] sm:text-[11px] text-[#687086]">Accreditation</div>
                      <div className="font-bold text-[#15182D] mt-0.5 truncate">NAAC &amp; UGC</div>
                    </div>
                    <div>
                      <div className="text-[10.5px] sm:text-[11px] text-[#687086]">
                        Placement ({college.placementYear})
                      </div>
                      <div className="font-bold text-[#16A34A] flex items-center gap-1 mt-0.5 truncate">
                        <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{college.avgCtc}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] bg-[#F7F8FC] rounded-lg px-2.5 py-1.5 border border-[#E7E9F0]">
                    <span className="text-[#687086] font-medium">Admission Info:</span>
                    <span className="font-bold text-[#15182D] truncate ml-2">{college.admissionInfo}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="px-3 pb-3 pt-2 sm:px-5 sm:pb-5 sm:pt-1 grid grid-cols-2 gap-2 border-t border-gray-100">
              {college.slug ? (
                <Link
                  href={`/colleges/${college.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="py-2 sm:py-2.5 px-3 rounded-xl bg-[#171B52] hover:bg-[#0E1238] text-white text-xs font-bold transition-all text-center shadow-xs block"
                >
                  View College
                </Link>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal(`View College: ${college.name}`);
                  }}
                  className="py-2 sm:py-2.5 px-3 rounded-xl bg-[#171B52] hover:bg-[#0E1238] text-white text-xs font-bold transition-all text-center shadow-xs"
                >
                  View College
                </button>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openModal(college.name, { imageUrl: college.image, logoUrl: college.logoUrl });
                }}
                className="tactile-btn-red py-2 sm:py-2.5 px-3 rounded-xl text-white text-xs font-bold transition-all text-center cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
