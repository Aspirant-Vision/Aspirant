import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Aspirant Vision",
  description:
    "How Aspirant Vision collects, protects, and uses student information and Google Sign-In profile data.",
};

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="w-4 h-4" />
              Data Protection &amp; Student Privacy
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#15182D]">
              Privacy Policy
            </h1>
            <p className="text-xs text-[#687086]">
              Effective Date: January 1, 2027 • Last Updated: December 2027 • Domain: https://aspirantvision.com
            </p>
          </div>

          <section className="space-y-3 text-sm text-[#334155] leading-relaxed">
            <h2 className="font-display text-lg font-extrabold text-[#15182D]">
              1. Information We Collect
            </h2>
            <p>
              Aspirant Vision (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) collects only the information
              necessary to provide college discovery, entrance exam updates, admission counselling,
              and application tracking services:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Account &amp; Profile Details:</strong> Full name, email address, phone/WhatsApp number,
                city/state, academic preferences, and target entrance scores submitted voluntarily through
                registration or counselling forms.
              </li>
              <li>
                <strong>Google Sign-In (OAuth 2.0) Data:</strong> When you sign in with Google, we request
                access solely to your basic profile scopes (<code>openid</code>, <code>email</code>, and{" "}
                <code>profile</code>) — specifically your name, verified email address, and profile avatar —
                to authenticate your student account and pre-fill your portal profile.
              </li>
            </ul>
          </section>

          <section className="space-y-3 text-sm text-[#334155] leading-relaxed">
            <h2 className="font-display text-lg font-extrabold text-[#15182D]">
              2. How We Use Google &amp; Personal Information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Authenticate your session securely on the Aspirant Vision portal.</li>
              <li>Save college shortlists, track admission applications, and deliver requested mentorship callbacks.</li>
              <li>Send official cutoff alerts, counselling schedules, and institutional brochure links requested by you.</li>
              <li>
                We <strong>never sell or rent</strong> student contact details or Google user data to unrelated third-party brokers.
              </li>
            </ul>
          </section>

          <section className="space-y-3 text-sm text-[#334155] leading-relaxed">
            <h2 className="font-display text-lg font-extrabold text-[#15182D]">
              3. Data Storage, Security &amp; Retention
            </h2>
            <p>
              User records and authentication sessions are stored over encrypted HTTPS/TLS connections with
              strict Row-Level Security (RLS) controls. You may request profile correction or complete account
              deletion at any time by emailing our support desk.
            </p>
          </section>

          <section className="space-y-2 text-sm text-[#334155] leading-relaxed pt-2 border-t border-[#E7E9F0]">
            <h2 className="font-display text-lg font-extrabold text-[#15182D]">
              4. Contact Us
            </h2>
            <p>
              For privacy inquiries, Google OAuth data removal requests, or compliance questions, contact{" "}
              <a href="mailto:hello@aspirantvision.com" className="text-[#E31E2B] font-bold hover:underline">
                hello@aspirantvision.com
              </a>{" "}
              or call{" "}
              <a href="tel:+919876543210" className="text-[#15182D] font-bold hover:underline">
                +91 98765 43210
              </a>{" "}
              (Bhubaneswar, Odisha, India).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
