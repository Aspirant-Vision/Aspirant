"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

const JOURNEY_STEPS = [
  {
    num: "01",
    title: "Apply online",
    desc: "Check eligibility and complete the official application.",
  },
  {
    num: "02",
    title: "Upload documents",
    desc: "Keep your photograph, signature, and academic documents ready.",
  },
  {
    num: "03",
    title: "Entrance exam",
    desc: "Follow the syllabus, admit card, and test instructions.",
  },
  {
    num: "04",
    title: "Counselling & allotment",
    desc: "Check your result and follow the published counselling process.",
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

        {/* 4-Column Clean Divided Step Card */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="rounded-2xl border border-gray-200 bg-[#FAFBFD] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200"
        >
          {JOURNEY_STEPS.map((step, index) => {
            const isActive = index === activeStep;
            const isCompleted = index < activeStep;
            return (
              <div
                key={step.num}
                onClick={() => setActiveStep(index)}
                className={`p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 cursor-pointer ${
                  isActive ? "bg-white" : "hover:bg-white/70"
                }`}
              >
                {/* Top Step Number + Connector Line */}
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive || isCompleted
                        ? "bg-[#0F2A44] text-white"
                        : "bg-[#0F2A44]/10 text-[#0F2A44]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="h-px flex-1 bg-gray-200" />
                  {index < JOURNEY_STEPS.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                  )}
                </div>

                {/* Title & Concise Description */}
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#15182D] mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#687086] leading-relaxed">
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
