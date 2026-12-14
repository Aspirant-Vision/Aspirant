"use client";

import React from "react";
import { PhoneCall } from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";

export function StickyConsultationTab() {
  const { openModal } = useCounselingModal();

  return (
    <div className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-50 pointer-events-auto">
      <button
        type="button"
        onClick={() => openModal("Sticky Vertical Consultation Tab")}
        className="group relative flex flex-col items-center justify-between py-3 px-2 rounded-l-xl bg-[#0F2A44] hover:bg-[#1a3a5c] text-white transition-all duration-200 cursor-pointer shadow-lg border-y border-l border-white/15"
        aria-label="Get Consultation"
      >
        <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center text-white">
          <PhoneCall className="w-3.5 h-3.5" />
        </div>

        <div
          className="my-2 font-display font-bold text-[10px] tracking-widest uppercase text-white select-none"
          style={{ writingMode: "vertical-rl" }}
        >
          Counselling
        </div>

        <div className="flex items-center justify-center h-2 w-2">
          <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
        </div>
      </button>
    </div>
  );
}
