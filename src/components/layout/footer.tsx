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
                Need Personalized Guidance for 2027–27 Admissions?
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Get verified branch-wise cutoffs, fee waivers &amp; 1-on-1 senior mentor advice — 100% free.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openModal("Footer Executive Advisory Strip")}
              className="tactile-btn-red px-4 py-2.5 rounded-xl text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href="https://wa.me/919876543210?text=Hello%20Aspirant%20Vision,%20I%20would%20like%20free%20admission%20guidance."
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
              India&apos;s trusted college admissions advisory helping students discover 2,500+ verified universities with audited NIRF &amp; NAAC insights and ₹0 counselling fees.
            </p>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-semibold text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Zero Donation &amp; Ethical Admissions Charter</span>
            </div>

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
                  href="tel:+919876543210"
                  className="hover:text-white transition-colors font-bold text-white"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
                <a
                  href="mailto:hello@aspirantvision.com"
                  className="hover:text-white transition-colors truncate"
                >
                  hello@aspirantvision.com
                </a>
              </div>
              <div className="flex items-center gap-2 pt-1.5 border-t border-white/10 text-[11px] text-slate-400">
                <Clock className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>Mon–Sat • 9:30 AM – 7:30 PM</span>
              </div>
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
