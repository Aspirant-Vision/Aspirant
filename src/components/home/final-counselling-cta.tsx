"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Sparkles,
  Award,
  BadgePercent,
  Banknote,
  FileCheck2,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

export function FinalCounsellingCta() {
  const { openModal } = useCounselingModal();

  const guaranteeCards = [
    {
      icon: ShieldCheck,
      badge: "Policy Clarity",
      badgeColor: "bg-red-50 text-[#E31E2B] border-red-100",
      title: "Zero Advisory Fees – If Applicable",
      desc: "Understand the counselling fee policy and any extra charges clearly before proceeding with your application.",
      highlight: "Clear Fee Terms Upfront",
      actionText: "Book Counselling",
      actionQuery: "Zero Advisory Fees Policy",
    },
    {
      icon: FileCheck2,
      badge: "Step-by-Step Clarity",
      badgeColor: "bg-blue-50 text-[#171B52] border-blue-200",
      title: "Transparent Admission Guidance",
      desc: "Get clear information about who can apply, how to apply, what documents are needed and what the official fees are.",
      highlight: "Complete Eligibility Clarity",
      actionText: "Get Guidance",
      actionQuery: "Transparent Admission Guidance",
    },
    {
      icon: Award,
      badge: "Official Pathways",
      badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
      title: "Merit-Based Admission Support",
      desc: "Understand what institutions look for in a qualified applicant and follow the official steps to complete your application.",
      highlight: "Merit-Aligned Shortlisting",
      actionText: "Book Counselling",
      actionQuery: "Merit-Based Admission Support",
    },
  ];

  return (
    <section id="counselling" className="py-5 sm:py-8 lg:py-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">

      {/* 2. FLAGSHIP BANNER: 3D GRADUATION CAP & DIRECT CONSULTATION */}
      <div className="relative rounded-2xl sm:rounded-[32px] bg-gradient-to-br from-[#0F2A44] to-[#0A192F] p-4 sm:p-8 lg:p-12 text-white shadow-2xl overflow-hidden border border-white/10">
        {/* Ambient lighting & radial gloss */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-black/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
          {/* Left Column: 3D Graduation Cap Asset & Headlines (8 cols) */}
          <div className="lg:col-span-8 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 lg:gap-8 text-center sm:text-left">
            {/* 3D Graduation Cap on Red Academic Books */}
            <div className="relative w-24 h-20 sm:w-44 sm:h-36 shrink-0 drop-shadow-[0_20px_25px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/ss_crops/grad_cap_cta.png"
                alt="3D Graduation Cap and Academic Books"
                fill
                priority
                className="object-contain"
              />
            </div>

            {/* Typography */}
            <div className="space-y-2.5">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight tracking-tight">
                Ready to Start Your Admission Journey?
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed font-normal">
                Talk to our counsellors for clear advice on colleges, courses, and admissions.
              </p>
            </div>
          </div>

          {/* Right Column: High-Converting Tactile Booking Module (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center gap-3">
            <button
              onClick={() => openModal("Ready to Start Your Journey CTA Banner")}
              className="tactile-btn-white w-full sm:w-auto px-8 py-4 rounded-full font-display font-bold text-sm sm:text-base text-[#0F2A44] transition-colors duration-200 flex items-center justify-center gap-3 shadow-md group cursor-pointer"
            >
              <span>Book Counselling</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>

            {/* Instant Call Alternative */}
            <div className="flex items-center gap-2 text-xs text-red-100 font-semibold pt-1">
              <span>Or speak with a director directly:</span>
              <a
                href="tel:+919938362938"
                className="text-white underline hover:text-amber-200 font-bold transition-colors"
              >
                +91 99383 62938
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
