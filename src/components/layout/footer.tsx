"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import {
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Instagram,
  Youtube,
  Facebook,
  Twitter,
  ArrowRight,
  ShieldCheck,
  Award,
  Lock,
  Clock,
  MessageCircle,
  Headphones,
} from "lucide-react";

export function Footer() {
  const { openModal } = useCounselingModal();

  return (
    <footer className="relative bg-gradient-to-b from-[#0C102C] to-[#070A1E] text-slate-300 w-full pt-6 sm:pt-8 pb-5 border-t border-white/10 overflow-x-clip">
      {/* Subtle Top Crimson Highlight Accent */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#E31E2B]/70 to-transparent pointer-events-none" />

      {/* Subtle Ambient Corner Glow */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-[#E31E2B]/[0.07] rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. COMPACT EXECUTIVE ADVISORY TOP BAR */}
        <div className="mb-5 sm:mb-6 p-3.5 sm:p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#E31E2B]/20 border border-[#E31E2B]/40 text-[#FF6B6B] flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm sm:text-base text-white leading-snug">
                Need Help Choosing a College?
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Talk to our counsellors for clear advice on courses, fees, and admissions.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openModal("Talk to Counsellor")}
              className="tactile-btn-red px-4 py-2.5 rounded-xl text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href="https://wa.me/919938362938?text=Hello%20Aspirant%20Vision,%20I%20would%20like%20free%20admission%20guidance."
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        {/* 2. MAIN DIRECTORY GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 pb-5 sm:pb-6 border-b border-white/10">
          {/* Col 1: Brand & Credentials */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <Logo inverted={true} />
            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed max-w-sm font-normal">
              India&apos;s college admissions advisory helping students discover verified universities with NIRF &amp; NAAC insights.
            </p>

            {/* Social Channels Strip */}
            <div className="pt-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2.5">
                Connect With Us
              </span>
              <div className="flex items-center gap-2">
                {[
                  {
                    href: "https://www.linkedin.com/company/aspirant-vision-info-system/",
                    icon: Linkedin,
                    label: "LinkedIn",
                  },
                  {
                    href: "https://www.instagram.com/aspirantvisionindia?dmpr=MWtnZ2t2Z3J6MXgzYg==",
                    icon: Instagram,
                    label: "Instagram",
                  },
                  {
                    href: "https://youtube.com/@aspirant_vision_india?si=YY_er9yEnBhMECEQ",
                    icon: Youtube,
                    label: "YouTube",
                  },
                  {
                    href: "https://www.facebook.com/share/1AA4KDqJ97/",
                    icon: Facebook,
                    label: "Facebook",
                  },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg bg-white/[0.07] hover:bg-[#E31E2B] border border-white/10 text-slate-200 hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
                      aria-label={social.label}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Col 2: Streams & Colleges */}
          <div className="col-span-1 lg:col-span-2 space-y-3 min-w-0">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Explore Colleges
            </h4>
            <nav className="flex flex-col gap-2 text-xs">
              <Link
                href="/colleges?type=Engineering"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Engineering (B.Tech)
              </Link>
              <Link
                href="/mba"
                className="text-slate-300 hover:text-white transition-colors"
              >
                MBA &amp; PGDM Hub
              </Link>
              <Link
                href="/colleges?type=Medical"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Medical &amp; MBBS
              </Link>
              <Link
                href="/colleges?type=Law"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Law &amp; Legal (LL.B)
              </Link>
              <Link
                href="/courses"
                className="text-slate-300 hover:text-white transition-colors"
              >
                All Degree Programs
              </Link>
              <Link
                href="/colleges"
                className="text-[#FF6B6B] font-bold hover:text-white transition-colors mt-0.5 inline-flex items-center gap-1"
              >
                <span>All Colleges</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </nav>
          </div>

          {/* Col 3: Entrance Exams */}
          <div className="col-span-1 lg:col-span-2 space-y-3 min-w-0">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Entrance Exams
            </h4>
            <nav className="flex flex-col gap-2 text-xs">
              <Link
                href="/exams/jee-main"
                className="text-slate-300 hover:text-white transition-colors"
              >
                JEE Main 2027
              </Link>
              <Link
                href="/exams/cat"
                className="text-slate-300 hover:text-white transition-colors"
              >
                CAT 2025 / 2027
              </Link>
              <Link
                href="/exams/neet-ug"
                className="text-slate-300 hover:text-white transition-colors"
              >
                NEET UG 2027
              </Link>
              <Link
                href="/exams/bitsat"
                className="text-slate-300 hover:text-white transition-colors"
              >
                BITSAT 2027
              </Link>
              <Link
                href="/exams/ojee"
                className="text-slate-300 hover:text-white transition-colors"
              >
                OJEE 2027
              </Link>
              <Link
                href="/exams"
                className="text-slate-300 hover:text-white transition-colors"
              >
                All Exam Calendars
              </Link>
            </nav>
          </div>

          {/* Col 4: Company & Resources */}
          <div className="col-span-1 lg:col-span-2 space-y-3 min-w-0">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Company &amp; Guides
            </h4>
            <nav className="flex flex-col gap-2 text-xs">
              <Link
                href="/about"
                className="text-slate-300 hover:text-white transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/mentor-desk"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Mentor Desk
              </Link>
              <Link
                href="/blogs"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Blogs &amp; Insights
              </Link>
              <Link
                href="/profile"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Student Portal
              </Link>
              <Link
                href="/#compare"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Compare Colleges
              </Link>
              <Link
                href="/#finder"
                className="text-slate-300 hover:text-white transition-colors"
              >
                College Finder Tool
              </Link>
            </nav>
          </div>

          {/* Col 5: Direct Support Card */}
          <div className="col-span-1 lg:col-span-2 min-w-0">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider mb-3">
              Admission Desk
            </h4>
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  Bhubaneswar, Odisha, India
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
                <a
                  href="tel:+919938362938"
                  className="hover:text-white transition-colors font-bold text-white"
                >
                  +91 99383 62938
                </a>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
                <a
                  href="mailto:info@aspirantvision.com"
                  className="hover:text-white transition-colors truncate"
                >
                  info@aspirantvision.com
                </a>
              </div>
              <div className="flex items-center gap-2 pt-1.5 border-t border-white/10 text-[11px] text-slate-400">
                <Clock className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>Mon–Sat • 9:30 AM – 7:30 PM</span>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=HIG-86+Lumbini+Vihar+Near+Care+Hospital+Chandrasekharpur+Bhubaneswar+Odisha+751021"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-white/25 transition-all group"
              >
                <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(227,30,43,0.35)]">
                  <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
                    <defs>
                      <radialGradient id="pin3d" cx="35%" cy="28%" r="70%">
                        <stop offset="0%" stopColor="#FF7B84" />
                        <stop offset="55%" stopColor="#E31E2B" />
                        <stop offset="100%" stopColor="#991B1B" />
                      </radialGradient>
                    </defs>
                    <ellipse cx="16" cy="27.5" rx="6.5" ry="2.2" fill="rgba(0,0,0,0.45)" />
                    <path
                      d="M16 3C10.48 3 6 7.48 6 13c0 6.8 10 14 10 14s10-7.2 10-14C26 7.48 21.52 3 16 3z"
                      fill="url(#pin3d)"
                    />
                    <circle cx="16" cy="12.5" r="4" fill="#FFFFFF" />
                    <circle cx="14.7" cy="11.3" r="1.2" fill="#FEE2E2" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold text-white leading-tight group-hover:text-amber-300 transition-colors">
                    View on Map
                  </span>
                  <span className="block text-[10px] text-slate-400 truncate">
                    Get directions
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white shrink-0 transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* 3. ACCREDITATION & TRUST PILLS */}
        <div className="py-5 border-b border-white/10 flex flex-wrap items-center justify-center lg:justify-between gap-2.5 text-[11px] text-slate-300">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF6B6B]" />
            <span>AICTE &amp; UGC Recognized College Partnerships</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>ISO 9001:2015 Certified Educational Consultancy</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>100% Student Data Privacy Guaranteed</span>
          </div>
        </div>

        {/* 4. BOTTOM LEGAL BAR */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3 text-center sm:text-left">
          <p>© 2027 Aspirant Vision Educational Network. All rights reserved.</p>

          <div className="flex items-center gap-3.5 text-xs">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-600">•</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span className="text-slate-600">•</span>
            <Link href="/refund" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>

          <div className="flex items-center gap-1.5">
            <span>Designed for Students</span>
            <span className="text-slate-600">•</span>
            <span className="text-[#FF6B6B] font-bold">Empowering Success</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
