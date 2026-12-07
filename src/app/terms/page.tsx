import type { Metadata } from "next";
import Link from "next/link";
import { FileCheck2, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Aspirant Vision",
  description:
    "Terms and conditions governing use of Aspirant Vision college discovery, entrance exam resources, and admission guidance.",
};

export default function TermsOfServicePage() {
  return (
    <div className="bg-[#FAFBFD] min-h-screen text-[#15182D] py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#687086] hover:text-[#E31E2B]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-10 shadow-2xs space-y-7">
          <div className="border-b border-[#E7E9F0] pb-6 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#E31E2B]">
              <FileCheck2 className="w-4 h-4" />
              Platform Terms
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D]">
              Terms of Service
            </h1>
            <p className="text-xs text-[#687086]">
              Effective Date: January 1, 2027 • Last Updated: December 2027 • Aspirant Vision
            </p>
          </div>

          <section className="space-y-3 text-sm text-[#334155] leading-relaxed">
            <h2 className="font-display text-lg font-extrabold text-[#15182D]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using Aspirant Vision (<code>https://aspirantvision.com</code>), creating an
              account, or submitting an admission enquiry, you agree to be bound by these Terms of Service
              and our{" "}
              <Link href="/privacy" className="text-[#E31E2B] font-bold hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3 text-sm text-[#334155] leading-relaxed">
            <h2 className="font-display text-lg font-extrabold text-[#15182D]">
              2. Advisory &amp; Information Accuracy
            </h2>
            <p>
              Aspirant Vision provides college comparisons, fee summaries, entrance exam schedules, and
              counselling mentorship in good faith using official brochures and regulatory disclosures.
              Final admission offers, seat allocations, tuition revisions, and eligibility criteria remain
              governed by the respective university, AICTE, UGC, NMC, or exam conducting authority.
            </p>
          </section>

          <section className="space-y-3 text-sm text-[#334155] leading-relaxed">
            <h2 className="font-display text-lg font-extrabold text-[#15182D]">
              3. Zero-Donation &amp; Direct Tuition Rule
            </h2>
            <p>
              Aspirant Vision provides free academic counselling and does not solicit capitation or
              unauthorized cash payments. Official tuition and admission deposits must always be remitted
              directly into the admitting university&apos;s designated institutional payment portal.
            </p>
          </section>

          <section className="space-y-2 text-sm text-[#334155] leading-relaxed pt-2 border-t border-[#E7E9F0]">
            <h2 className="font-display text-lg font-extrabold text-[#15182D]">
              4. Contact
            </h2>
            <p>
              Questions regarding these terms may be sent to{" "}
              <a href="mailto:hello@aspirantvision.com" className="text-[#E31E2B] font-bold hover:underline">
                hello@aspirantvision.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
