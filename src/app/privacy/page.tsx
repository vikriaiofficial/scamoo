import { ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#002B70]">
          <ShieldCheck className="w-4 h-4 text-[#FF7A00]" />
          Your Privacy Matters
        </span>
        <h1 className="font-serif text-4xl font-bold text-slate-900 mt-1">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Last updated: December 2026
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-base">
            1. Anonymous Public Identity
          </h2>
          <p>
            When you sign in with your mobile number and OTP, Scamoo generates
            an <strong>Anonymous Profile ID</strong> (such as{" "}
            <span className="font-mono text-[#002B70]">TrustWolf#5533</span>).
            By default, only this anonymous alias is shown on public reports —
            your real name and mobile number are never exposed publicly.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-base">
            2. Scan History &amp; Uploaded Proofs
          </h2>
          <p>
            Your Universal Search scan history is private to your My Account
            dashboard. Uploaded screenshots and bills are used solely for AI
            fraud classification and moderation verification.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-base">
            3. Zero Data Selling
          </h2>
          <p>
            Scamoo never sells user phone numbers, emails, or personal scan
            histories to third-party marketers or data brokers.
          </p>
        </section>
      </div>
    </div>
  );
}
