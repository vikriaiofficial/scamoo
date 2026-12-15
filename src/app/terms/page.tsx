import { FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
          <FileText className="w-4 h-4" />
          Legal
        </span>
        <h1 className="font-serif text-4xl font-bold text-slate-900 mt-1">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Last updated: December 2026
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-base">
            1. Informational &amp; Community Purpose
          </h2>
          <p>
            Scamoo provides AI-assisted risk indicators, community scam
            reports, and Mystery-Order Lab findings to help users make safer
            buying decisions. Users should also exercise personal caution and
            use official payment protections.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-base">
            2. Honest &amp; Proof-Backed Reporting
          </h2>
          <p>
            Users submitting reports through Moo AI must provide truthful
            details based on real transactions or interactions. False,
            malicious, or spam reports are subject to moderation and account
            suspension.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-base">
            3. Donations &amp; Supporter Access
          </h2>
          <p>
            Monthly (₹49/mo) and Yearly (₹499/yr) contributions are voluntary
            donations supporting Scamoo&apos;s servers, scam testing, and
            outreach, and may be cancelled anytime from My Account.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-base">
            4. Emergency Cyber Fraud Action
          </h2>
          <p>
            Scamoo is not a law-enforcement agency. If you have lost money to
            cyber fraud, immediately dial <strong>1930</strong> or file a
            complaint at <strong>cybercrime.gov.in</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
