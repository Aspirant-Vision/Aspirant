"use client";

import React from "react";
import { Sparkles, CheckCircle2, PhoneCall } from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

export function CareerAccelerationCta() {
  const { openModal } = useCounselingModal();

  return (
    <section className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-10">
      <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#171B52] via-[#10143E] to-[#0B0F30] p-5 sm:p-8 lg:p-11 text-white shadow-[0_24px_60px_-20px_rgba(16,20,62,0.45)] overflow-hidden border border-white/15 group">
        <div className="absolute -top-24 -right-16 w-80 h-80 bg-[#E31E2B]/20 rounded-full blur-3xl pointer-events-none transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-8">
          <div className="space-y-2.5 sm:space-y-3 max-w-2xl text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Personalised Career Clarity
            </span>
            <h3 className="font-display font-black text-xl sm:text-2xl lg:text-3xl text-white tracking-tight leading-snug">
              Unsure About Your Career Direction or Future Opportunities?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-xl mx-auto lg:mx-0">
              Speak with a senior advisor to map entrance exams, branch outcomes, and ROI before locking your choices.
            </p>
          </div>

          <div className="shrink-0 w-full sm:w-auto text-center">
            <button
              type="button"
              onClick={() => openModal("Career Guidance Session")}
              className="w-full sm:w-auto bg-white hover:bg-amber-50 text-[#15182D] px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl font-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-[#E31E2B] shrink-0" />
              <span>Book a Career Guidance Session</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
