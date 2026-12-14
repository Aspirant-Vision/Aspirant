"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  Search,
  Headphones,
  FileText,
  GraduationCap,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

const JOURNEY_STEPS = [
  {
    num: "01",
    title: "Discover",
    desc: "Compare colleges, fees, and courses that fit your goals.",
    icon: Search,
    image: "/images/roadmap/step1.jpg",
  },
  {
    num: "02",
    title: "Get Counselling",
    desc: "Talk 1-on-1 with an advisor to shortlist your best options.",
    icon: Headphones,
    image: "/images/roadmap/step2.jpg",
  },
  {
    num: "03",
    title: "Apply",
    desc: "Get help with forms, documents, and key deadlines.",
    icon: FileText,
    image: "/images/roadmap/step3.jpg",
  },
  {
    num: "04",
    title: "Complete Admission",
    desc: "Review your offer, finish formalities, and get campus-ready.",
    icon: GraduationCap,
    image: "/images/roadmap/step4.jpg",
  },
];

export function AdmissionJourneyTimeline() {
  const { openModal } = useCounselingModal();
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % JOURNEY_STEPS.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section id="journey" className="py-8 sm:py-12 bg-white border-y border-[#E7E9F0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 sm:mb-8 gap-4">
          <div>
            <span className="text-[#0F2A44] font-bold text-xs uppercase tracking-wider block mb-1">
              Admission Roadmap
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#15182D] tracking-tight">
              From College Search to Admission in 4 Simple Steps
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openModal("Admission Roadmap")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F2A44] hover:bg-[#1a3a5c] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
          >
            <span>Start Your Admission Journey</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4-Column Animated Divided Step Card with Background Images */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="rounded-2xl border border-gray-200 bg-white overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 shadow-sm"
        >
          {JOURNEY_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeStep;
            const isCompleted = index < activeStep;
            return (
              <div
                key={step.num}
                onClick={() => setActiveStep(index)}
                className="relative p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 cursor-pointer overflow-hidden group"
              >
                {/* Background Image + Clean Readability Scrim */}
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover object-center transition-transform duration-700 ${
                    isActive ? "scale-105" : "group-hover:scale-105"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-colors duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-[#0F2A44]/95 via-[#0F2A44]/80 to-[#0F2A44]/55"
                      : "bg-gradient-to-t from-slate-950/90 via-slate-950/75 to-slate-950/50 group-hover:from-[#0F2A44]/95 group-hover:via-[#0F2A44]/80"
                  }`}
                />

                {/* Top Step Number + Animated Connector Line */}
                <div className="relative z-10 flex items-center gap-3 mb-5">
                  <span
                    className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center shrink-0 transition-all duration-500 ${
                      isActive
                        ? "bg-white text-[#0F2A44] scale-110 ring-4 ring-white/25"
                        : isCompleted
                        ? "bg-white text-[#0F2A44]"
                        : "bg-white/20 text-white"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="h-0.5 flex-1 bg-white/25 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-white transition-all duration-700 ease-out ${
                        isActive || isCompleted ? "w-full" : "w-0"
                      }`}
                    />
                  </div>
                  {index < JOURNEY_STEPS.length - 1 && (
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-all duration-500 ${
                        isActive
                          ? "text-white translate-x-0.5"
                          : "text-white/60"
                      }`}
                    />
                  )}
                </div>

                {/* Icon + Title + Description */}
                <div className="relative z-10 space-y-2">
                  <div
                    className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
                      isActive
                        ? "bg-white text-[#0F2A44] scale-110 shadow-md"
                        : "bg-white/15 text-white"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 rounded-xl bg-white/30 animate-ping" />
                    )}
                    <Icon className="w-4 h-4 relative z-10" />
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
