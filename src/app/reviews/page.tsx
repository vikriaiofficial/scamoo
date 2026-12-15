"use client";

import { useState } from "react";
import {
  Store,
  MessageSquareWarning,
  BadgeCheck,
  Upload,
  CheckCircle2,
  Users,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { INITIAL_REPORTS, type ScamReport } from "@/data/mockScams";
import { saveLocalStoreToDb } from "@/lib/scamooDb";
import { VerdictBadge } from "@/components/VerdictBadge";

interface StoreReviewEntry {
  id: string;
  storeName: string;
  locationOrHandle: string;
  verdict: "fraud" | "suspicious" | "genuine";
  trustScore: number;
  afterSalesRating: string;
  ownerBehavior: string;
  pricingCheck: string;
  reviewAuthenticity: string;
  issueCount: number;
  summary: string;
  proofBadge: string;
}

const INITIAL_STORE_REVIEWS: StoreReviewEntry[] = [
  {
    id: "sr-1",
    storeName: "Shree Ganesh Electronics",
    locationOrHandle: "Local Electronics Store • Pune",
    verdict: "suspicious",
    trustScore: 28,
    afterSalesRating: "1.2 / 5 (Refuses Warranty)",
    ownerBehavior: "Rude / Aggressive after billing",
    pricingCheck: "Overcharges ₹1,800 extra on installation",
    reviewAuthenticity: "42% of 5-star reviews flagged suspicious",
    issueCount: 24,
    summary:
      "Polite while selling, but causes mental harassment after payment. Refuses warranty claims for defective items and speaks rudely to customers.",
    proofBadge: "24 Bill & Chat Proofs",
  },
  {
    id: "sr-2",
    storeName: "QuickFix Mobile & Laptop Care",
    locationOrHandle: "Local Repair Center • Mumbai",
    verdict: "fraud",
    trustScore: 15,
    afterSalesRating: "1.0 / 5 (No Service / Parts Swapped)",
    ownerBehavior: "Threatens customers when questioned",
    pricingCheck: "Quotes 3x market rate without bill",
    reviewAuthenticity: "68% fake bot reviews detected",
    issueCount: 39,
    summary:
      "Replaces original parts with duplicate ones and refuses to return devices unless extra money is paid.",
    proofBadge: "39 Receipt & Audio Proofs",
  },
  {
    id: "sr-3",
    storeName: "UrbanCraft Handloom Studio",
    locationOrHandle: "@urbancraft.in • Online & Studio",
    verdict: "genuine",
    trustScore: 94,
    afterSalesRating: "4.8 / 5 (Smooth Exchange & Support)",
    ownerBehavior: "Respectful & Responsive",
    pricingCheck: "Transparent MRP + GST Invoice",
    reviewAuthenticity: "98% genuine verified buyer reviews",
    issueCount: 0,
    summary:
      "Fast after-sales support, easy replacement for damaged transit items, and polite communication.",
    proofBadge: "Scamoo Mystery-Order Verified",
  },
];

export default function ServiceReviewsPage() {
  const [reviews, setReviews] = useState<StoreReviewEntry[]>(
    INITIAL_STORE_REVIEWS
  );
  const [storeName, setStoreName] = useState("");
  const [locationOrHandle, setLocationOrHandle] = useState("");
  const [behavior, setBehavior] = useState("Rude / Mental Harassment");
  const [afterSales, setAfterSales] = useState("Refuses Warranty / No Support");
  const [overcharging, setOvercharging] = useState(true);
  const [summary, setSummary] = useState("");
  const [proofFile, setProofFile] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const serviceReports: ScamReport[] = INITIAL_REPORTS.filter(
    (r) => r.category === "service_review"
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!storeName.trim()) return;

    const isPositive =
      behavior === "Polite & Helpful" &&
      afterSales === "Great Support & Warranty";

    const entry: StoreReviewEntry = {
      id: `sr-${Date.now()}`,
      storeName: storeName.trim(),
      locationOrHandle: locationOrHandle.trim() || "Local Store / Service",
      verdict: isPositive ? "genuine" : "suspicious",
      trustScore: isPositive ? 90 : 30,
      afterSalesRating: isPositive ? "4.7 / 5 (Helpful)" : "1.5 / 5 (Poor)",
      ownerBehavior: behavior,
      pricingCheck: overcharging
        ? "Customer reported overcharging / hidden fees"
        : "Fair MRP pricing",
      reviewAuthenticity: proofFile
        ? `Proof attached (${proofFile})`
        : "Community Submitted",
      issueCount: isPositive ? 0 : 1,
      summary:
        summary.trim() ||
        `Reported ${behavior.toLowerCase()} and ${afterSales.toLowerCase()}.`,
      proofBadge: proofFile ? `Bill/Chat: ${proofFile}` : "User Experience",
    };

    setReviews((prev) => [entry, ...prev]);
    void saveLocalStoreToDb({
      id: entry.id,
      storeName: entry.storeName,
      target: entry.locationOrHandle,
      locationOrHandle: entry.locationOrHandle,
      verdict: entry.verdict,
      trustScore: entry.trustScore,
      reportCount: 1,
      afterSalesRating: entry.afterSalesRating,
      ownerBehavior: entry.ownerBehavior,
      pricingCheck: entry.pricingCheck,
      reviewAuthenticity: entry.reviewAuthenticity,
      highlightedReason: `${entry.ownerBehavior} • ${entry.afterSalesRating}`,
      summary: entry.summary,
      aiSignals: [entry.pricingCheck, entry.proofBadge],
      reportedBy: "Community Member",
    });
    setStoreName("");
    setLocationOrHandle("");
    setSummary("");
    setProofFile(null);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
          <Store className="w-4 h-4" />
          After-Sales &amp; Local Store Truth
        </span>
        <h1 className="text-3xl font-black text-slate-900 mt-1">
          Service, Owner Behavior &amp; Store Reviews
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Check if a local store or brand actually honors warranty &amp;
          after-sales service, how the owner treats customers, and whether
          their reviews are genuine before you buy.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Reviews List */}
        <div className="lg:col-span-7 space-y-5">
          {reviews.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <VerdictBadge verdict={item.verdict} />
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#002B70]">
                      {item.proofBadge}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {item.storeName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {item.locationOrHandle}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-slate-500 block">
                    Trust Score
                  </span>
                  <span
                    className={`text-2xl font-black ${
                      item.trustScore >= 75
                        ? "text-emerald-600"
                        : item.trustScore >= 40
                          ? "text-amber-600"
                          : "text-red-600"
                    }`}
                  >
                    {item.trustScore}/100
                  </span>
                </div>
              </div>

              {item.issueCount > 0 && (
                <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-900 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                  <span>
                    {item.issueCount} customers reported post-purchase issues at
                    this store — check carefully before buying!
                  </span>
                </div>
              )}

              <p className="text-sm text-slate-700 leading-relaxed">
                {item.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-slate-500 font-semibold block">
                    After-Sales Service
                  </span>
                  <span className="font-bold text-slate-900">
                    {item.afterSalesRating}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-slate-500 font-semibold block">
                    Owner / Staff Behavior
                  </span>
                  <span className="font-bold text-slate-900">
                    {item.ownerBehavior}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-slate-500 font-semibold block">
                    Pricing &amp; Fairness
                  </span>
                  <span className="font-bold text-slate-900">
                    {item.pricingCheck}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-slate-500 font-semibold block">
                    Review Authenticity (AI)
                  </span>
                  <span className="font-bold text-[#002B70] flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
                    {item.reviewAuthenticity}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {serviceReports.length > 0 && (
            <div className="text-xs text-slate-500 flex items-center gap-1.5 pt-1">
              <Users className="w-3.5 h-3.5" />
              Linked with Scamoo Universal Search &amp; Community Feed
            </div>
          )}
        </div>

        {/* Submit Proof-Backed Review Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 h-fit"
        >
          <div className="flex items-center gap-2">
            <MessageSquareWarning className="w-5 h-5 text-[#FF7A00]" />
            <h2 className="text-lg font-bold text-slate-900">
              Share Store / Service Experience
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Warn others about rude owners, local store overcharging, or poor
            after-sales service — or appreciate genuinely helpful stores.
          </p>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Store / Brand / Service Center Name *
            </label>
            <input
              type="text"
              required
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              placeholder="e.g. Shree Ganesh Electronics"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              City / Area or @Instagram Handle
            </label>
            <input
              type="text"
              value={locationOrHandle}
              onChange={(e) => setLocationOrHandle(e.target.value)}
              placeholder="e.g. FC Road, Pune or @store"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Owner / Staff Behavior
            </label>
            <select
              value={behavior}
              onChange={(e) => setBehavior(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option>Rude / Mental Harassment</option>
              <option>Ignores Calls After Payment</option>
              <option>Polite &amp; Helpful</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              After-Sales / Warranty Experience
            </label>
            <select
              value={afterSales}
              onChange={(e) => setAfterSales(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option>Refuses Warranty / No Support</option>
              <option>Delayed Service (Weeks/Months)</option>
              <option>Great Support &amp; Warranty</option>
            </select>
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={overcharging}
              onChange={(e) => setOvercharging(e.target.checked)}
              className="rounded border-slate-300"
            />
            Store overcharged above MRP / added hidden charges
          </label>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              What Happened After Buying?
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Describe the after-sales issue, behavior, or positive experience..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-[#FF7A00] rounded-xl p-4 bg-slate-50 cursor-pointer transition-colors">
            <Upload className="w-5 h-5 text-[#002B70] mb-1" />
            <span className="text-xs font-semibold text-slate-700">
              {proofFile
                ? `Attached: ${proofFile}`
                : "Upload Bill / Invoice / Chat Screenshot"}
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setProofFile(f.name);
              }}
            />
          </label>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#002B70] hover:bg-[#001d4d] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <BadgeCheck className="w-4 h-4" />
            Publish Verified Review
          </button>

          {submitted && (
            <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Review added! Buyers will now see this alert.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
