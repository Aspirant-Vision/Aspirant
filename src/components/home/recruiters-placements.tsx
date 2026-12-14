"use client";

import React from "react";
import Link from "next/link";
import {
  Briefcase,
  TrendingUp,
  Building2,
  Users,
  Award,
  ArrowRight,
  GraduationCap,
  Percent,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

interface RecruiterCompany {
  name: string;
  domain: string;
}

interface RecruiterCategory {
  category: string;
  companies: RecruiterCompany[];
}

const RECRUITER_CATEGORIES: RecruiterCategory[] = [
  {
    category: "Technology and Software",
    companies: [
      { name: "Microsoft", domain: "microsoft.com" },
      { name: "Google", domain: "google.com" },
      { name: "Infosys", domain: "infosys.com" },
      { name: "TCS", domain: "tcs.com" },
      { name: "Cognizant", domain: "cognizant.com" },
    ],
  },
  {
    category: "Consulting and Professional Services",
    companies: [
      { name: "Deloitte", domain: "deloitte.com" },
      { name: "PwC", domain: "pwc.com" },
      { name: "EY", domain: "ey.com" },
      { name: "KPMG", domain: "kpmg.com" },
      { name: "Accenture", domain: "accenture.com" },
    ],
  },
  {
    category: "Banking and Finance",
    companies: [
      { name: "Goldman Sachs", domain: "goldmansachs.com" },
      { name: "ICICI Bank", domain: "icicibank.com" },
      { name: "HDFC Bank", domain: "hdfcbank.com" },
      { name: "JP Morgan", domain: "jpmorgan.com" },
    ],
  },
  {
    category: "Manufacturing and Engineering",
    companies: [
      { name: "Tata Motors", domain: "tatamotors.com" },
      { name: "Larsen & Toubro", domain: "larsentoubro.com" },
      { name: "Bosch", domain: "bosch.com" },
      { name: "Mahindra", domain: "mahindra.com" },
    ],
  },
  {
    category: "E-commerce and Telecommunications",
    companies: [
      { name: "Amazon", domain: "amazon.com" },
      { name: "Flipkart", domain: "flipkart.com" },
      { name: "Reliance Jio", domain: "jio.com" },
      { name: "Airtel", domain: "airtel.in" },
    ],
  },
];

const PLACEMENT_METRICS = [
  { icon: TrendingUp, label: "Highest package reported", color: "bg-red-50 text-[#E31E2B]" },
  { icon: Award, label: "Average and median package", color: "bg-emerald-50 text-emerald-600" },
  { icon: Users, label: "Number of students placed", color: "bg-blue-50 text-blue-600" },
  { icon: Percent, label: "Placement percentage", color: "bg-amber-50 text-amber-600" },
  { icon: Building2, label: "Recruiting organisations", color: "bg-purple-50 text-purple-600" },
  { icon: GraduationCap, label: "Internship opportunities", color: "bg-teal-50 text-teal-600" },
];

export function RecruitersPlacements() {
  const { openModal } = useCounselingModal();

  return (
    <section id="placements" className="py-5 sm:py-8 lg:py-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* 1. CLEAN HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4 border-b border-[#E7E9F0] pb-5">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#15182D] tracking-tight">
            Placement Records &amp; Career Opportunities
          </h2>
          <p className="text-xs sm:text-sm text-[#687086] mt-1 max-w-2xl leading-relaxed">
            Compare colleges by placement reports, hiring companies, and graduate outcomes.
          </p>
        </div>

        <Link
          href="/colleges"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#0F2A44] hover:bg-[#1a3a5c] text-white transition-colors shrink-0"
        >
          <span>Explore Placements</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 2. KEY PLACEMENT METRICS (6 Metrics) */}
      <div className="mb-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PLACEMENT_METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="bg-white rounded-xl p-3.5 border border-gray-200/90 text-center min-w-0 flex flex-col items-center justify-center"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0F2A44]/5 text-[#0F2A44] flex items-center justify-center mb-2">
                  <Icon className="w-4 h-4 stroke-[2]" />
                </div>
                <div className="font-display font-semibold text-xs text-[#15182D] leading-snug">
                  {metric.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. PROMINENT CAMPUS RECRUITERS BY INDUSTRY CATEGORY */}
      <div className="tactile-card rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#E7E9F0] bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 sm:mb-6">
          <div>
            <h3 className="font-display font-bold text-base sm:text-lg text-[#15182D]">
              Prominent Campus Recruiters
            </h3>
            <p className="text-xs text-[#687086] mt-0.5">
              Explore companies that recruit from the institutions listed on Aspirant Vision.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openModal("Explore College Placement Details")}
            className="text-xs font-semibold text-[#0F2A44] hover:underline inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>Request Placement Reports</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {RECRUITER_CATEGORIES.map((group) => (
            <div
              key={group.category}
              className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#F7F8FC] border border-[#E7E9F0] space-y-2.5"
            >
              <h4 className="font-display font-bold text-xs sm:text-sm text-[#15182D] leading-snug">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {group.companies.map((comp) => (
                  <span
                    key={comp.name}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#15182D] bg-white px-2.5 py-1 rounded-md border border-[#E7E9F0] shadow-2xs"
                  >
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${comp.domain}&sz=64`}
                      alt={`${comp.name} logo`}
                      width={14}
                      height={14}
                      loading="lazy"
                      className="w-3.5 h-3.5 rounded-xs object-contain shrink-0"
                    />
                    <span>{comp.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
