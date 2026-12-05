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
            <h3 className="font-display font-black text-xl sm:text-3xl text-white tracking-tight">
              Unsure About Your Career Direction or Future Opportunities?
            </h3>
            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal">
              Picking a college is one step in your career path. Knowing what jobs your chosen course can lead to helps you make a school choice. You can get advice on course specialisations, what the industry needs, hiring trends and career paths that match your interests.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px] sm:text-xs text-gray-200 font-medium text-left">
              {[
                "Course-wise career guidance",
                "Branch-wise placement information",
                "College placement report analysis",
                "Industry and recruiter insights",
                "Career pathway recommendations",
              ].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#22C55E] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 w-full sm:w-auto text-center">
            <button
              type="button"
              onClick={() => openModal("Career Guidance Session")}
              className="tactile-btn-red w-full sm:w-auto text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl font-display font-extrabold text-xs sm:text-base flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>Book a Career Guidance Session</span>
            </button>
            <span className="text-[11px] text-gray-300 block mt-2 font-medium max-w-xs mx-auto">
              Connect with our team to discuss your academic and career goals.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
