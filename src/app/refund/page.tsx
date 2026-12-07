import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Refund & Zero-Donation Policy | Aspirant Vision",
  description:
    "Aspirant Vision policy on free student advisory services and official institutional fee refund rules.",
};

export default function RefundPolicyPage() {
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

        <div className="bg-white rounded-2xl border border-[#E7E9F0] p-6 sm:p-10 shadow-2xs space-y-6">
          <div className="border-b border-[#E7E9F0] pb-6 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#E31E2B]">
              <ShieldCheck className="w-4 h-4" />
              Student Fee Protection
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D]">
              Refund &amp; Zero-Donation Policy
            </h1>
            <p className="text-xs text-[#687086]">
              Last Updated: December 2027 • Aspirant Vision
            </p>
          </div>

          <section className="space-y-3 text-sm text-[#334155] leading-relaxed">
            <h2 className="font-display text-lg font-extrabold text-[#15182D]">
              1. 100% Free Advisory Services
            </h2>
            <p>
              All 1-on-1 admission counselling, college shortlisting, and cutoff guidance provided by
              Aspirant Vision are completely free for students and parents. We do not charge consultancy
              fees or donations for regular merit admissions.
            </p>
          </section>

          <section className="space-y-3 text-sm text-[#334155] leading-relaxed">
            <h2 className="font-display text-lg font-extrabold text-[#15182D]">
              2. Institutional Tuition Fee Refunds
            </h2>
            <p>
              Any admission registration or tuition fee paid directly to an admitting university is governed
              by that institution&apos;s published withdrawal schedule and UGC / AICTE fee refund
              guidelines. Our counselling team assists students in submitting formal withdrawal requests
              within published refund timelines.
            </p>
          </section>

          <section className="space-y-2 text-sm text-[#334155] leading-relaxed pt-2 border-t border-[#E7E9F0]">
            <p>
              Need assistance with an institutional fee query? Reach us at{" "}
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
