"use client";

import { ShieldAlert } from "lucide-react";

const TICKER_ITEMS = [
  "Fake Instagram Pages & Stores",
  "Fake Meta / Facebook Ad Products",
  "WhatsApp Fraud Numbers & Messages",
  "Phishing Links & Malicious APK Apps",
  "UPI ID & Advance-Fee Scams",
  "Ordered vs Received Product Frauds",
  "Fake Chitfunds & 2x Return Schemes",
  "Local Store Overcharging & Poor After-Sales Service",
  "Fake Job & Loan Approval Agencies",
  "AI Screenshot & Payment Proof Verification",
];

export function FraudTicker() {
  return (
    <div className="w-full bg-[#001D4D] text-white border-y border-[#002B70] overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center">
        {/* Static Left Label */}
        <div className="shrink-0 z-10 bg-[#FF7A00] text-white px-4 py-2.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 shadow-md">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>What Scamoo Detects</span>
        </div>

        {/* Continuous Scrolling News Line */}
        <div className="flex-1 overflow-hidden py-2.5">
          <div className="animate-scamoo-marquee items-center">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-3 px-4 text-xs sm:text-sm font-medium text-slate-100 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
