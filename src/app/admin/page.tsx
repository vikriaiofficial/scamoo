"use client";

import { useState } from "react";
import { ShieldCheck, PackageSearch, CheckCircle2, XCircle } from "lucide-react";
import {
  INITIAL_INVESTIGATIONS,
  CATEGORY_LABELS,
  type InvestigationRequest,
  type VerdictType,
} from "@/data/mockScams";
import { VerdictBadge } from "@/components/VerdictBadge";

export default function AdminPanelPage() {
  const [queue, setQueue] = useState<InvestigationRequest[]>(
    INITIAL_INVESTIGATIONS
  );

  function markInProgress(id: string) {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "in_progress" } : item
      )
    );
  }

  function publishVerdict(id: string, verdict: VerdictType) {
    const finding =
      verdict === "fraud"
        ? "Scamoo Team completed test check & confirmed fraudulent behavior. Published as High Risk Fraud."
        : "Scamoo Team completed verification & confirmed authentic fulfillment. Published as Genuine / Safe.";
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "completed",
              verdict,
              officialFinding: finding,
            }
          : item
      )
    );
  }

  const pendingCount = queue.filter((q) => q.status === "pending").length;
  const activeCount = queue.filter((q) => q.status === "in_progress").length;
  const completedCount = queue.filter((q) => q.status === "completed").length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#002B70]">
          <ShieldCheck className="w-4 h-4 text-[#FF7A00]" />
          Scamoo Internal Operations (Prototype)
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
          Investigation Team Queue
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Review user requests, assign mystery test orders, and publish official
          Scamoo verdicts.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase">
            Pending Requests
          </p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">
            {pendingCount}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase">
            Active Mystery Checks
          </p>
          <p className="text-3xl font-extrabold text-[#002B70] mt-1">
            {activeCount}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase">
            Published Verdicts
          </p>
          <p className="text-3xl font-extrabold text-emerald-600 mt-1">
            {completedCount}
          </p>
        </div>
      </div>

      {/* Queue Cards */}
      <div className="space-y-4">
        {queue.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
                  {CATEGORY_LABELS[item.category]}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {item.upvotes} user votes • {item.submittedAt}
                </span>
                {item.status === "completed" && item.verdict && (
                  <VerdictBadge verdict={item.verdict} />
                )}
              </div>
              <h2 className="font-bold text-slate-900 text-lg">
                {item.target}
              </h2>
              <p className="text-sm text-slate-600">{item.notes}</p>
              {item.officialFinding && (
                <p className="text-xs text-[#002B70] font-medium pt-1">
                  Published Finding: {item.officialFinding}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              {item.status === "pending" && (
                <button
                  type="button"
                  onClick={() => markInProgress(item.id)}
                  className="px-3.5 py-2 rounded-xl bg-[#002B70] hover:bg-[#001d4d] text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <PackageSearch className="w-4 h-4" />
                  Start Test Order / Check
                </button>
              )}
              {item.status !== "completed" && (
                <>
                  <button
                    type="button"
                    onClick={() => publishVerdict(item.id, "fraud")}
                    className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <XCircle className="w-4 h-4" />
                    Mark Fraud
                  </button>
                  <button
                    type="button"
                    onClick={() => publishVerdict(item.id, "genuine")}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Genuine
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
