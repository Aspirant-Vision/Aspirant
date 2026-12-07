"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, Compass } from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

interface EducationHub {
  id: string;
  city: string;
  stateParam: string;
  collegesCount: string;
  image: string;
  topInstitutes: string[];
  highlight: string;
  ctaLabel: string;
}

const HUBS: EducationHub[] = [
  {
    id: "delhi-ncr",
    city: "Delhi NCR",
    stateParam: "Delhi",
    collegesCount: "North India",
    image: "/images/featured_college.webp",
    topInstitutes: ["DTU", "FMS Delhi", "NSUT", "IP University"],
    highlight: "Engineering, business & law hub",
    ctaLabel: "Explore Colleges in Delhi NCR",
  },
  {
    id: "bhubaneswar",
    city: "Bhubaneswar & Odisha",
    stateParam: "Odisha",
    collegesCount: "East India",
    image: "/images/campuses/kiit.png",
    topInstitutes: ["KIIT University", "SOA University", "XIM University", "Centurion University"],
    highlight: "Fast-growing university cluster",
    ctaLabel: "Explore Colleges in Odisha",
  },
  {
    id: "bangalore",
    city: "Bangalore & Karnataka",
    stateParam: "Karnataka",
    collegesCount: "South India",
    image: "/images/feature_college.webp",
    topInstitutes: ["RVCE", "PES University", "BMSCE", "Christ University"],
    highlight: "Tech, engineering & research hub",
    ctaLabel: "Explore Colleges in Karnataka",
  },
  {
    id: "mumbai-pune",
    city: "Mumbai & Pune",
    stateParam: "Maharashtra",
    collegesCount: "West India",
    image: "/images/campuses/soa.png",
    topInstitutes: ["SPJIMR", "COEP Tech", "VJTI Mumbai", "NMIMS Mumbai"],
    highlight: "Finance, tech & management hub",
    ctaLabel: "Explore Colleges in Maharashtra",
  },
];

export function EducationHubs() {
  const { openModal } = useCounselingModal();
  const [activeHub, setActiveHub] = useState(HUBS[0].id);

  return (
    <section className="py-6 sm:py-14 lg:py-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-4 sm:mb-10 gap-3 sm:gap-4 border-b border-[#E7E9F0] pb-3.5 sm:pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#E31E2B] text-xs font-bold uppercase tracking-wider mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Explore Top Education Hubs Across India</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
            Discover Colleges in India&apos;s Popular Education Destinations
          </h2>
        </div>

        <Link
          href="/colleges"
          className="tactile-btn-white inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#15182D] transition-all shrink-0"
        >
          <span>View All Regions</span>
          <ArrowRight className="w-4 h-4 text-[#E31E2B]" />
        </Link>
      </div>

      {/* 4 Interactive Skeuomorphic Hub Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
        {HUBS.map((hub) => {
          const isSelected = activeHub === hub.id;
          return (
            <div
              key={hub.id}
              onMouseEnter={() => setActiveHub(hub.id)}
              className={`tactile-card rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between group min-w-0 bg-white ${
                isSelected ? "border-[#E31E2B]/50 ring-1 ring-[#E31E2B]/30" : ""
              }`}
            >
              <div>
                {/* Campus Visual Header */}
                <div className="relative h-28 sm:h-32 w-full bg-gray-100 overflow-hidden">
                  <Image
                    src={hub.image}
                    alt={hub.city}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-[#15182D] shadow-xs">
                      {hub.collegesCount}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/95 text-[#E31E2B] flex items-center justify-center shadow-xs">
                    <MapPin className="w-3.5 h-3.5 stroke-[2.2]" />
                  </div>
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <h3 className="font-display font-extrabold text-base sm:text-lg text-white leading-tight drop-shadow-xs">
                      {hub.city}
                    </h3>
                    <p className="text-[11px] text-white/90 font-medium">
                      {hub.highlight}
                    </p>
                  </div>
                </div>

                {/* Key Institutions List */}
                <div className="p-3.5 sm:p-4 space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#687086]">
                    Top Institutions
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {hub.topInstitutes.map((inst) => (
                      <span
                        key={inst}
                        className="text-[11px] font-semibold bg-[#F7F8FC] px-2 py-0.5 rounded-md border border-[#E7E9F0] text-[#15182D]"
                      >
                        {inst}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Regional CTA */}
              <div className="px-3.5 pb-3.5 pt-2.5 sm:px-4 sm:pb-4 border-t border-gray-100 flex items-center justify-between gap-2">
                <Link
                  href={`/colleges?state=${encodeURIComponent(hub.stateParam)}`}
                  className="text-xs font-bold text-[#E31E2B] hover:text-[#c91622] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{hub.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
                <button
                  type="button"
                  onClick={() => openModal(`Education Hub Guidance: ${hub.city}`)}
                  className="text-[11px] font-semibold text-[#687086] hover:text-[#15182D] shrink-0 cursor-pointer"
                >
                  Enquire
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
