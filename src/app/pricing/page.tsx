"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Lock,
  HeartHandshake,
  ShieldCheck,
  Repeat,
  X,
  CheckCircle2,
  Server,
  Microscope,
  Megaphone,
} from "lucide-react";

export default function DonationSupportPage() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [autopayMethod, setAutopayMethod] = useState<"upi" | "card">("upi");
  const [upiId, setUpiId] = useState("");
  const [selectedAmount, setSelectedAmount] = useState<string | null>(null);
  const [activated, setActivated] = useState(false);

  const proPrice = billing === "monthly" ? "₹49" : "₹499";
  const proPeriod = billing === "monthly" ? "/ month" : "/ year";
  const activeAmount = selectedAmount || proPrice;

  function handleActivate(e: React.FormEvent) {
    e.preventDefault();
    if (typeof window !== "undefined") {
      localStorage.setItem("scamoo_pro_active", "true");
    }
    setActivated(true);
    setCheckoutOpen(false);
    setSelectedAmount(null);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold text-[#FF7A00]">
          <HeartHandshake className="w-3.5 h-3.5" />
          Community-Supported Mission
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900">
          Support Scamoo. Keep Scammers Out.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Scamoo never takes money from scammers to hide reports. Your small
          monthly or yearly <strong>donation</strong> keeps our platform free
          for everyone and unlocks an <strong>Ad-Free Supporter</strong>{" "}
          experience for you.
        </p>
      </div>

      {/* Why We Take Donations (3 Pillars) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-2.5">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#002B70] flex items-center justify-center">
            <Server className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-slate-900 text-base">
            1. Daily Management &amp; AI Servers
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Covers 24/7 AI screenshot scanning, link/UPI security checks, and
            moderation to keep reports 100% unbiased.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-2.5">
          <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#FF7A00] flex items-center justify-center">
            <Microscope className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-slate-900 text-base">
            2. New Scam Testing (Mystery Orders)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Funds our team to place real anonymous test orders on suspicious
            Instagram stores &amp; services so you don&apos;t lose money.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Megaphone className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-slate-900 text-base">
            3. Reaching Every Buyer in India
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Helps us bring Scamoo in Marathi, Hindi, and English to students,
            parents, and families before fraud happens.
          </p>
        </div>
      </div>

      {/* Billing Toggle */}
      <div className="text-center">
        <div className="inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
              billing === "monthly"
                ? "bg-white text-[#002B70] shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Monthly Donation (₹49/mo)
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              billing === "yearly"
                ? "bg-[#002B70] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <span>Yearly Donation (₹499/yr)</span>
            <span className="px-2 py-0.5 rounded-full bg-[#FF7A00] text-white text-[10px]">
              2 Months Free
            </span>
          </button>
        </div>
      </div>

      {activated && (
        <div className="max-w-2xl mx-auto p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            Thank you for supporting Scamoo! Ad-Free Supporter access is now
            active.
          </div>
          <Link
            href="/"
            className="px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold shrink-0"
          >
            Scan Now
          </Link>
        </div>
      )}

      {/* Free vs Supporter Donation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Tier */}
        <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Free Access
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">
                Ad-Supported
              </span>
            </div>

            <div>
              <span className="text-4xl font-black text-slate-900">₹0</span>
              <span className="text-sm text-slate-500"> / forever</span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Supported by short sponsor ads so anyone can check scams for free.
            </p>

            <ul className="space-y-3 pt-2 text-sm">
              <li className="flex items-start gap-2.5 text-slate-800">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Daily Limit: 3 checks/day</strong> (links, products,
                  stores, or UPI)
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-800">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Ad views required to unlock deep scan results</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>Restricted: Unlimited AI Screenshot OCR Scans</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>Restricted: PNG Alert Card &amp; Deep UPI Trace</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>Restricted: Priority Mystery-Order Testing</span>
              </li>
            </ul>
          </div>

          <Link
            href="/"
            className="w-full py-3 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-bold text-center transition-colors"
          >
            Continue Free (3/day)
          </Link>
        </div>

        {/* Supporter Donation Autopay Tier */}
        <div className="relative bg-gradient-to-b from-[#002B70] to-[#001A45] text-white rounded-3xl p-7 shadow-xl flex flex-col justify-between space-y-6 border-2 border-[#FF7A00]">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
                Scamoo Supporter • Ad-Free
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FF7A00] text-white">
                <Repeat className="w-3 h-3" />
                Autopay Donation
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black">{proPrice}</span>
              <span className="text-sm text-slate-300">{proPeriod}</span>
              {billing === "yearly" && (
                <span className="ml-2 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                  2 Months Free (Save ₹89)
                </span>
              )}
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">
              Your donation funds daily operations &amp; mystery-order scam
              testing — and unlocks full Ad-Free access as our thank-you.
            </p>

            <ul className="space-y-3 pt-2 text-sm">
              {[
                "100% Ad-Free Experience (Zero sponsor ads)",
                "Unlimited Daily Product, Link, Store & UPI Checks",
                "Unlimited AI Screenshot & Fake Receipt OCR",
                "Full Deep Domain & UPI Fraud History Trace",
                "Downloadable PNG Scam Alert Cards",
                "Priority Scamoo Mystery-Order Testing Requests",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#FF7A00] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedAmount(null);
              setCheckoutOpen(true);
            }}
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FF8A50] to-[#FF5722] hover:brightness-105 text-white text-sm font-bold shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <HeartHandshake className="w-4 h-4" />
            Donate {proPrice} {proPeriod} (Autopay)
          </button>
        </div>
      </div>

      {/* One-Time Quick Donation Strip */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-base">
            Prefer a One-Time Donation?
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Chip in once to help our team test a new scam or keep servers
            running.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {["₹49", "₹99", "₹199"].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => {
                setSelectedAmount(amt);
                setCheckoutOpen(true);
              }}
              className="px-4 py-2 rounded-full border border-[#FF7A00] text-[#FF7A00] hover:bg-[#FF7A00] hover:text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Donate {amt}
            </button>
          ))}
        </div>
      </div>

      {/* Autopay / Donation Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 text-slate-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#FF7A00]" />
                <h3 className="font-bold text-lg">
                  {selectedAmount
                    ? "One-Time Donation to Scamoo"
                    : "Setup Supporter Autopay Donation"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-sm">
              <div>
                <p className="font-bold text-[#002B70]">
                  {selectedAmount
                    ? "One-Time Community Support"
                    : `Scamoo Supporter (${billing === "yearly" ? "Yearly" : "Monthly"})`}
                </p>
                <p className="text-xs text-slate-500">
                  {selectedAmount
                    ? "Directly funds mystery-order scam testing"
                    : billing === "yearly"
                      ? "Includes 2 Months Free • Auto-renews yearly"
                      : "Auto-renews monthly • Cancel anytime"}
                </p>
              </div>
              <span className="text-xl font-black text-slate-900">
                {activeAmount}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAutopayMethod("upi")}
                className={`py-2.5 rounded-xl text-xs font-bold border ${
                  autopayMethod === "upi"
                    ? "bg-[#002B70] text-white border-[#002B70]"
                    : "bg-white text-slate-700 border-slate-200"
                }`}
              >
                UPI {selectedAmount ? "Pay" : "Autopay"}
              </button>
              <button
                type="button"
                onClick={() => setAutopayMethod("card")}
                className={`py-2.5 rounded-xl text-xs font-bold border ${
                  autopayMethod === "card"
                    ? "bg-[#002B70] text-white border-[#002B70]"
                    : "bg-white text-slate-700 border-slate-200"
                }`}
              >
                Debit / Credit Card
              </button>
            </div>

            <form onSubmit={handleActivate} className="space-y-3">
              <input
                type="text"
                required
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder={
                  autopayMethod === "upi"
                    ? "Enter your UPI ID (e.g. name@okaxis)"
                    : "Enter Card Number (Prototype)"
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#FF8A50] to-[#FF5722] text-white text-sm font-bold shadow-md"
              >
                Confirm {activeAmount} Donation
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
