"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, ArrowRight, Compass } from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

interface EducationHub {
  id: string;
  city: string;
  stateParam: string;
  collegesCount: string;
  topInstitutes: string[];
  highlight: string;
  ctaLabel: string;
}

const HUBS: EducationHub[] = [
  {
    id: "delhi-ncr",
    city: "Delhi NCR",
    stateParam: "Delhi",
    collegesCount: "North India Hub",
    topInstitutes: ["DTU", "FMS Delhi", "NSUT", "IP University"],
    highlight:
      "Find engineering, business, law and job-focused courses in Delhi, Noida, Gurugram and nearby areas.",
    ctaLabel: "Explore Colleges in Delhi NCR",
  },
  {
    id: "bhubaneswar",
    city: "Bhubaneswar & Odisha",
    stateParam: "Odisha",
    collegesCount: "Eastern Education Hub",
    topInstitutes: ["KIIT University", "SOA University", "XIM University", "Centurion University"],
    highlight:
      "Look into universities and training schools that teach engineering, business, medicine and other subjects across Odisha.",
    ctaLabel: "Explore Colleges in Odisha",
  },
  {
    id: "bangalore",
    city: "Bangalore & Karnataka",
    stateParam: "Karnataka",
    collegesCount: "Southern Tech Hub",
    topInstitutes: ["RVCE", "PES University", "BMSCE", "Christ University"],
    highlight:
      "Check out tech, engineering, business and research schools in one of India's spots for learning and technology.",
    ctaLabel: "Explore Colleges in Karnataka",
  },
  {
    id: "mumbai-pune",
    city: "Mumbai & Pune",
    stateParam: "Maharashtra",
    collegesCount: "Western Commercial Hub",
    topInstitutes: ["SPJIMR", "COEP Tech", "VJTI Mumbai", "NMIMS Mumbai"],
    highlight:
      "Find colleges that offer programs in engineering, business, money matters, trade and job skills.",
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
          <p className="text-xs sm:text-sm text-[#687086] mt-1 max-w-2xl leading-relaxed">
            Check out schools in education spots and see what they offer. You can look at classes, campus buildings, programs and job chances.
          </p>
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
              className={`tactile-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col justify-between group min-w-0 ${
                isSelected ? "border-[#E31E2B]/50 ring-1 ring-[#E31E2B]/30" : ""
              }`}
            >
              <div className="space-y-3 sm:space-y-4">
                {/* Header Tag & Icon */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md bg-gray-100 text-[#15182D]">
                    {hub.collegesCount}
                  </span>
                  <div className="tactile-icon-box w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center text-[#E31E2B]">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
                  </div>
                </div>

                {/* Hub City & Description */}
                <div>
                  <h3 className="font-display font-bold text-base sm:text-xl text-[#15182D] group-hover:text-[#E31E2B] transition-colors leading-tight">
                    {hub.city}
                  </h3>
                  <p className="text-[11.5px] sm:text-xs text-[#687086] mt-2 leading-relaxed">
                    {hub.highlight}
                  </p>
                </div>

                {/* Key Institutions List */}
                <div className="p-3 rounded-xl sm:rounded-2xl bg-[#F7F8FC] border border-[#E7E9F0]/80 space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#687086]">
                    Top Institutions
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {hub.topInstitutes.map((inst) => (
                      <span
                        key={inst}
                        className="text-[11px] font-semibold bg-white px-2 py-0.5 rounded-md border border-[#E7E9F0] text-[#15182D]"
                      >
                        {inst}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Regional CTA */}
              <div className="pt-3.5 mt-3.5 sm:pt-4 sm:mt-4 border-t border-gray-100 flex items-center justify-between gap-2">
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
