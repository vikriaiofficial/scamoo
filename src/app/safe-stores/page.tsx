"use client";

import { useState } from "react";
import { ShieldCheck, CheckCircle2, BadgeCheck, Send } from "lucide-react";
import { SAFE_STORES } from "@/data/mockScams";

export default function SafeStoresPage() {
  const [brandName, setBrandName] = useState("");
  const [applied, setApplied] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
            <ShieldCheck className="w-4 h-4" />
            Scamoo Verified Directory
          </span>
          <h1 className="text-3xl font-black text-slate-900 mt-1">
            Tested &amp; Safe Online Stores
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Every store listed here passed Scamoo&apos;s GST/domain audit and
            anonymous mystery test order. Safe for prepaid &amp; COD orders.
          </p>
        </div>
      </div>

      {/* Verified Stores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SAFE_STORES.map((store) => (
          <div
            key={store.id}
            className="bg-white rounded-3xl border border-emerald-200/80 p-6 shadow-xs space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Scamoo Verified
                </span>
                <span className="text-lg font-black text-emerald-600">
                  {store.trustScore}/100
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{store.name}</h2>
              <p className="text-xs font-mono text-[#002B70]">{store.handle}</p>
              <p className="text-xs font-medium text-slate-500">
                {store.category} • {store.verifiedDate}
              </p>
              <p className="text-sm text-slate-700 pt-1 leading-relaxed">
                {store.mysteryOrderSummary}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* B2B Monetization Card: Get Scamoo Verified Badge */}
      <div className="rounded-3xl bg-gradient-to-br from-[#002B70] to-[#001D4D] text-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
            For Genuine Brands &amp; Sellers
          </span>
          <h2 className="text-2xl font-extrabold">
            Get the &ldquo;Scamoo Verified Safe&rdquo; Badge (₹999/mo)
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            Build instant buyer confidence on Instagram &amp; your website.
            Our team audits your business, places a mystery test order, and
            issues a public verification certificate.
          </p>
        </div>

        <div className="lg:col-span-5">
          {applied ? (
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
              Application received for {brandName}! Our verification team will
              contact you.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!brandName.trim()) return;
                setApplied(true);
              }}
              className="flex flex-col sm:flex-row gap-2"
            >
              <input
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Your @instagram or store URL..."
                className="flex-1 px-4 py-3 rounded-xl bg-white text-slate-900 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-[#FF7A00] hover:bg-[#e66d00] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <Send className="w-4 h-4" />
                Apply
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
