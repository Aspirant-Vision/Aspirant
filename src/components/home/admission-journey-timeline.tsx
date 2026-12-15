"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  FileCheck2,
  FileText,
  GraduationCap,
  Laptop,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

const JOURNEY_STEPS = [
  {
    icon: Laptop,
    title: "Apply online",
    desc: "Check eligibility and complete the official application.",
  },
  {
    icon: FileText,
    title: "Upload documents",
    desc: "Keep your photograph, signature, and academic documents ready.",
  },
  {
    icon: FileCheck2,
    title: "Entrance exam",
    desc: "Follow the syllabus, admit card, and test instructions.",
  },
  {
    icon: GraduationCap,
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
    }, 2400);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section id="journey" className="py-10 sm:py-14 bg-[#F7F8FC] border-y border-[#E7E9F0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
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

        {/* 4-Column Smooth Animated Step Cards */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {JOURNEY_STEPS.map((step, i) => {
            const Icon = step.icon;
            const isActive = i === activeStep;
            const isDone = i < activeStep;
            return (
              <div
                key={step.title}
                onClick={() => setActiveStep(i)}
                className={`relative rounded-2xl bg-white p-6 border transition-all duration-700 ease-out cursor-pointer ${
                  isActive
                    ? "border-[#0F2A44]/40 shadow-xl -translate-y-1.5"
                    : "border-gray-200/90 shadow-xs hover:border-gray-300"
                }`}
              >
                {/* Smooth Top Progress Bar */}
                <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden mb-5">
                  <div
                    className={`h-full bg-[#0F2A44] rounded-full transition-all duration-700 ease-out ${
                      isActive || isDone ? "w-full" : "w-0"
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
                      isActive
                        ? "bg-[#0F2A44] text-white scale-105 shadow-md"
                        : isDone
                        ? "bg-[#0F2A44]/90 text-white"
                        : "bg-[#0F2A44]/5 text-[#0F2A44]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full transition-colors duration-500 ${
                      isActive
                        ? "bg-amber-400 text-[#15182D]"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    Step 0{i + 1}
                  </span>
                </div>

                <h3
                  className={`font-display font-bold text-lg transition-colors duration-300 ${
                    isActive ? "text-[#0F2A44]" : "text-[#15182D]"
                  }`}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-[#687086] mt-1.5 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
