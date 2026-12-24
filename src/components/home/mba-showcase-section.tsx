"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { MbaStudentRegistrationForm } from "@/components/mba/mba-student-registration-form";

export function MbaShowcaseSection() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    if (!isFormOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFormOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isFormOpen]);

  return (
    <section className="py-8 sm:py-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div className="relative overflow-hidden rounded-3xl bg-[#0F2A44] shadow-xl">
        <Image
          src="/images/disciplines/management.jpg"
          alt="MBA and PGDM Business School Campus"
          fill
          sizes="(max-width: 1360px) 100vw, 1360px"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A192F]/92 via-[#0F2A44]/75 to-[#0F2A44]/35" />

        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:px-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-lg space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              MBA &amp; PGDM • 2027–28
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Planning an MBA or PGDM?
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Compare trusted B-schools, real fees, and placements — and get honest guidance on what fits you best.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsFormOpen(true)}
              className="bg-[#E31E2B] hover:bg-[#c81420] px-6 py-3 rounded-xl text-white text-sm font-bold inline-flex items-center gap-2 shadow-lg cursor-pointer whitespace-nowrap transition-colors"
            >
              <span>Start Application</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              href="/mba"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Explore B-Schools
            </Link>
          </div>
        </div>
      </div>

      {/* MBA & PGDM Student Registration Form Modal (Portal above navbar with clean blur) */}
      {isFormOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-md overflow-y-auto"
            onClick={() => setIsFormOpen(false)}
          >
            <div
              className="relative w-full max-w-[1160px] max-h-[92vh] overflow-y-auto rounded-3xl shadow-2xl my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <MbaStudentRegistrationForm inModal onClose={() => setIsFormOpen(false)} />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
