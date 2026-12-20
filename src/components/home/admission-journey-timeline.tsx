"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Compass,
  FileCheck2,
  FileText,
  GraduationCap,
  Laptop,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

const JOURNEY_STEPS = [
  {
    icon: Laptop,
    tag: "Stage 01",
    title: "Apply online",
    desc: "Check eligibility and complete the official application.",
  },
  {
    icon: FileText,
    tag: "Stage 02",
    title: "Upload documents",
    desc: "Keep your photograph, signature, and academic documents ready.",
  },
  {
    icon: FileCheck2,
    tag: "Stage 03",
    title: "Entrance exam",
    desc: "Follow the syllabus, admit card, and test instructions.",
  },
  {
    icon: GraduationCap,
    tag: "Stage 04",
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
    }, 2600);
    return () => clearInterval(timer);
  }, [isPaused]);

  const progressPercent = (activeStep / (JOURNEY_STEPS.length - 1)) * 100;

  return (
    <section
      id="journey"
      className="relative py-10 sm:py-14 bg-gradient-to-b from-[#F7F8FC] via-white to-[#F7F8FC] border-y border-[#E7E9F0] overflow-hidden"
    >
      {/* Subtle Ambient Background Glow */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#0F2A44]/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-[#E31E2B]/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-10 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#C81420] font-bold text-xs uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Admission Roadmap</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
              From College Search to Admission in 4 Simple Steps
            </h2>
            <p className="text-xs sm:text-sm text-[#687086] mt-1">
              Follow a clear, guided milestone path from application to final seat allotment.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openModal("Admission Roadmap")}
            className="tactile-btn-red inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl text-white text-xs sm:text-sm font-bold cursor-pointer shrink-0 shadow-md"
          >
            <span>Start Your Admission Journey</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Desktop Animated Connecting Road / Progress Track */}
        <div className="hidden lg:block relative max-w-[78%] mx-auto mb-6">
          <div className="h-1.5 w-full bg-[#E7E9F0] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#0F2A44] via-[#C81420] to-amber-400 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
          </div>
          <div className="flex justify-between -mt-3">
            {JOURNEY_STEPS.map((step, i) => {
              const isActive = i === activeStep;
              const isDone = i < activeStep;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  aria-label={`Jump to ${step.title}`}
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#C81420] border-white ring-4 ring-[#C81420]/20 scale-125"
                      : isDone
                      ? "bg-[#0F2A44] border-white"
                      : "bg-white border-[#CBD5E1] hover:border-[#0F2A44]"
                  }`}
                >
                  {isDone && <Check className="w-3 h-3 text-white stroke-[3]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Interactive Animated Step Cards */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {JOURNEY_STEPS.map((step, i) => {
            const Icon = step.icon;
            const isActive = i === activeStep;
            const isDone = i < activeStep;

            return (
              <motion.div
                key={step.title}
                onClick={() => setActiveStep(i)}
                whileHover={{ y: -5 }}
                animate={{
                  y: isActive ? -6 : 0,
                  scale: isActive ? 1.015 : 1,
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={`relative rounded-2xl p-5 sm:p-6 border cursor-pointer transition-all duration-300 flex flex-col justify-between min-h-[210px] ${
                  isActive
                    ? "bg-white border-[#C81420]/45 shadow-[0_22px_50px_-15px_rgba(15,42,68,0.18)]"
                    : "bg-white/95 border-[#E7E9F0] shadow-xs hover:border-[#0F2A44]/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <motion.div
                      animate={isActive ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-br from-[#0F2A44] to-[#C81420] text-white shadow-md"
                          : isDone
                          ? "bg-[#0F2A44] text-white"
                          : "bg-[#F7F8FC] text-[#0F2A44] border border-[#E7E9F0]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>

                    <span
                      className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full transition-colors duration-300 ${
                        isActive
                          ? "bg-amber-400 text-[#15182D] shadow-xs"
                          : isDone
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-[#F7F8FC] text-[#687086] border border-[#E7E9F0]"
                      }`}
                    >
                      {step.tag}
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

                {/* Prominent Bottom Step Number */}
                <div className="mt-5 pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${
                      isActive ? "text-[#C81420]" : "text-[#94A3B8]"
                    }`}
                  >
                    {isActive ? "Active Step" : isDone ? "Completed" : "Upcoming"}
                  </span>
                  <motion.span
                    animate={isActive ? { scale: 1.08 } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`font-display font-black text-3xl sm:text-4xl leading-none tracking-tight select-none transition-colors duration-300 ${
                      isActive
                        ? "text-[#C81420]"
                        : isDone
                        ? "text-[#0F2A44]"
                        : "text-[#0F2A44]/25"
                    }`}
                  >
                    0{i + 1}
                  </motion.span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
