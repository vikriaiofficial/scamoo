import Link from "next/link";
import { Lock, FileCheck2, ShieldCheck, Microscope } from "lucide-react";

export default function TrustPledgePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
          <Lock className="w-4 h-4" />
          100% Unbiased Transparency
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900">
          Zero Pay-to-Delete Policy
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Trust is the foundation of Scamoo. No business, store owner, or
          scammer can ever pay money to delete, hide, or alter a verified
          community fraud report.
        </p>
      </div>

      <div className="space-y-4">
        {[
          {
            icon: Lock,
            title: "1. Reports Cannot Be Bought Off",
            desc: "We never accept removal fees, sponsorships, or settlements from reported entities. Scamoo is funded solely by ethical supporter donations and safe ads.",
          },
          {
            icon: FileCheck2,
            title: "2. Evidence-Backed Moderation",
            desc: "Every high-risk report requires mobile OTP verification and encourages proof (UPI receipts, bills, Ordered vs Received photos) to prevent fake competitor attacks.",
          },
          {
            icon: Microscope,
            title: "3. Fair Re-Verification via Mystery Order",
            desc: "If a genuine business resolves customer complaints and wants a fresh review, they can request an official Scamoo Mystery-Order Re-Audit — never a paid deletion.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#002B70] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 text-base">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#002B70] text-white text-xs font-bold"
        >
          <ShieldCheck className="w-4 h-4 text-[#FF7A00]" />
          Back to Universal Scanner
        </Link>
      </div>
    </div>
  );
}
