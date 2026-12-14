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
      actionText: "Book Free Counselling",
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
      actionText: "Book Free Counselling",
      actionQuery: "Merit-Based Admission Support",
    },
  ];

  return (
    <section id="counselling" className="py-5 sm:py-8 lg:py-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* 1. 3 STUDENT PROTECTION & TRANSPARENCY CARDS */}
      <div className="mb-6 sm:mb-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-5 sm:mb-6 gap-2 border-b border-[#E7E9F0] pb-4">
          <div>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-[#15182D] tracking-tight">
              Clear Support From Shortlist to Seat
            </h2>
            <p className="text-xs sm:text-sm text-[#687086] mt-1">
              Practical guidance at every stage of your college admission.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {[
            {
              num: "01",
              icon: ShieldCheck,
              title: "Clarity on Fees & Cutoffs",
              desc: "Compare official tuition, hostel costs, and previous-year cutoffs before you apply.",
              actionText: "Check Cutoffs & Fees",
              actionQuery: "Fees & Cutoffs Clarity",
            },
            {
              num: "02",
              icon: FileCheck2,
              title: "Personalised Shortlisting",
              desc: "Get college recommendations matched to your entrance rank, budget, and preferred city.",
              actionText: "Get Your Shortlist",
              actionQuery: "Personalised Shortlisting",
            },
            {
              num: "03",
              icon: Award,
              title: "End-to-End Application Help",
              desc: "Stay on top of deadlines, document verification, and counselling rounds.",
              actionText: "Talk to an Advisor",
              actionQuery: "Application Support",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.num}
                className="rounded-2xl p-6 border border-gray-200/90 hover:border-[#0F2A44]/30 hover:shadow-sm transition-all flex flex-col justify-between bg-white min-w-0 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#0F2A44]/5 text-[#0F2A44] flex items-center justify-center">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="text-xs font-bold text-gray-300 group-hover:text-[#0F2A44]/40 transition-colors">
                      {card.num}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base sm:text-lg text-[#15182D] leading-snug mb-2">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#687086] leading-relaxed mb-5">
                    {card.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openModal(card.actionQuery)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2A44] hover:underline cursor-pointer self-start"
                >
                  <span>{card.actionText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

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

            {/* Typography & Benefit Chips */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider border border-white/20">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Transparent Admission Advisory</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight drop-shadow-sm">
                Ready to Start Your Admission Journey?
              </h2>

              <p className="text-xs sm:text-sm text-red-100 max-w-xl leading-relaxed font-normal">
                Book a free counselling session with our senior experts and get personalised, end-to-end guidance for the right college, stream and fee planning.
              </p>

              {/* 3 Value Pillars */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 pt-2 text-xs font-bold text-white">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 stroke-[2.5]" />
                  <span>100% Free Guidance</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 stroke-[2.5]" />
                  <span>Curated College Shortlist</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 stroke-[2.5]" />
                  <span>End-to-End Application Support</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: High-Converting Tactile Booking Module (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center gap-3">
            <button
              onClick={() => openModal("Ready to Start Your Journey CTA Banner")}
              className="tactile-btn-white w-full sm:w-auto px-8 py-4 rounded-full font-display font-extrabold text-sm sm:text-base text-[#E31E2B] transition-colors duration-200 flex items-center justify-center gap-3 shadow-md group cursor-pointer"
            >
              <span>Book Free Counselling</span>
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
