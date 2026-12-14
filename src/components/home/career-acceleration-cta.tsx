"use client";

import React from "react";
import { Sparkles, CheckCircle2, PhoneCall } from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

export function CareerAccelerationCta() {
  const { openModal } = useCounselingModal();

  return (
    <section className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-10">
      <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#171B52] via-[#10143E] to-[#171B52] p-4 sm:p-8 lg:p-10 text-white shadow-xl overflow-hidden border border-white/10">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#E31E2B]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-8">
          <div className="space-y-2.5 sm:space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#FF6B6B] text-[10.5px] sm:text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Career Acceleration Desk</span>
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl lg:text-3xl text-white tracking-tight">
              Unsure About Your Career Direction or Future Opportunities?
            </h3>
            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal">
              Get 1-on-1 guidance on course specialisations, placement trends and career paths.
            </p>
          </div>

          <div className="shrink-0 w-full sm:w-auto text-center">
            <button
              type="button"
              onClick={() => openModal("Career Guidance Session")}
              className="w-full sm:w-auto bg-white hover:bg-slate-100 text-[#15182D] px-6 py-3 sm:px-8 sm:py-3.5 rounded-xl sm:rounded-2xl font-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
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
