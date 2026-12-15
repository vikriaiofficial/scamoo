"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Users,
  ShieldCheck,
  PackageCheck,
  PackageX,
  ThumbsUp,
  Sparkles,
} from "lucide-react";
import {
  INITIAL_REPORTS,
  CATEGORY_LABELS,
  type ScamCategory,
  type ScamReport,
} from "@/data/mockScams";
import { VerdictBadge } from "@/components/VerdictBadge";

export default function ScamFeedPage() {
  const [reports, setReports] = useState<ScamReport[]>(INITIAL_REPORTS);

  useEffect(() => {
    const saved = localStorage.getItem("scamoo_custom_reports");
    if (saved) {
      try {
        const parsed: ScamReport[] = JSON.parse(saved);
        if (parsed.length > 0) {
          setReports([...parsed, ...INITIAL_REPORTS]);
        }
      } catch {
        // ignore invalid localStorage data
      }
    }
  }, []);
  const [categoryFilter, setCategoryFilter] = useState<ScamCategory | "all">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [upvotedIds, setUpvotedIds] = useState<Record<string, boolean>>({});

  function handleMeToo(id: string) {
    if (upvotedIds[id]) return;
    setUpvotedIds((prev) => ({ ...prev, [id]: true }));
    setReports((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, reportCount: r.reportCount + 1 } : r
      )
    );
  }

  const filtered = reports.filter((r) => {
    const matchesCategory =
      categoryFilter === "all" || r.category === categoryFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.target.toLowerCase().includes(q) ||
      r.summary.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            Community Scam Feed
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Real victim experiences, Ordered vs Received proof, chitfund alerts,
            and Scamoo-verified investigations.
          </p>
        </div>
        <Link
          href="/report"
          className="px-5 py-2.5 rounded-xl bg-[#FF7A00] hover:bg-[#e66d00] text-white text-sm font-semibold shadow-sm self-start md:self-auto"
        >
          + Share Your Scam Experience
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search @instagram handle, website, chitfund, or person name..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              categoryFilter === "all"
                ? "bg-[#002B70] text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All Categories
          </button>
          {(Object.keys(CATEGORY_LABELS) as ScamCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                categoryFilter === cat
                  ? "bg-[#002B70] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-5">
        {filtered.map((report) => (
          <article
            key={report.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                    {CATEGORY_LABELS[report.category]}
                  </span>
                  <VerdictBadge verdict={report.verdict} />
                  {report.scamooVerified && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#002B70]/10 text-[#002B70]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Scamoo Tested
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-slate-900 pt-1">
                  {report.title}
                </h2>
                <p className="text-xs font-mono text-[#002B70]">
                  Target: {report.target}
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-500 block">Trust Score</span>
                <span
                  className={`text-2xl font-extrabold ${
                    report.trustScore >= 75
                      ? "text-emerald-600"
                      : report.trustScore >= 40
                        ? "text-amber-600"
                        : "text-red-600"
                  }`}
                >
                  {report.trustScore}/100
                </span>
              </div>
            </div>

            {/* Highlighted Scam Banner */}
            <div
              className={`p-3.5 rounded-xl text-sm font-medium ${
                report.verdict === "genuine"
                  ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                  : "bg-red-50 text-red-900 border border-red-200"
              }`}
            >
              {report.highlightedReason}
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {report.summary}
            </p>

            {/* Ordered vs Received Comparison */}
            {report.orderedItem && report.receivedItem && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-1">
                    <PackageCheck className="w-4 h-4 text-[#002B70]" />
                    What Was Ordered
                  </p>
                  <p className="text-sm font-medium text-slate-800">
                    {report.orderedItem}
                  </p>
                </div>
                <div
                  className={`p-3.5 rounded-xl border ${
                    report.verdict === "genuine"
                      ? "bg-emerald-50/60 border-emerald-200"
                      : "bg-red-50/60 border-red-200"
                  }`}
                >
                  <p className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-1">
                    <PackageX
                      className={`w-4 h-4 ${
                        report.verdict === "genuine"
                          ? "text-emerald-600"
                          : "text-red-600"
                      }`}
                    />
                    What Actually Arrived
                  </p>
                  <p className="text-sm font-medium text-slate-800">
                    {report.receivedItem}
                  </p>
                </div>
              </div>
            )}

            {/* AI Signals */}
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/70">
              <p className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
                AI Pattern Insights
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {report.aiSignals.map((s, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex gap-2">
                    <span className="text-[#FF7A00] font-bold">•</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {report.scamooNote && (
              <div className="p-3.5 rounded-xl bg-[#002B70]/5 border border-[#002B70]/20 text-xs text-slate-800">
                <span className="font-bold text-[#002B70]">
                  Official Scamoo Note:{" "}
                </span>
                {report.scamooNote}
              </div>
            )}

            {/* Footer row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs text-slate-500">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 font-semibold text-slate-700">
                  <Users className="w-4 h-4 text-red-500" />
                  {report.reportCount} victims
                </span>
                {report.amountLostAvg !== "₹0" && (
                  <span>Avg Loss: {report.amountLostAvg}</span>
                )}
                <span>By {report.reportedBy}</span>
              </div>

              {report.verdict !== "genuine" && (
                <button
                  type="button"
                  onClick={() => handleMeToo(report.id)}
                  disabled={upvotedIds[report.id]}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-semibold transition-colors ${
                    upvotedIds[report.id]
                      ? "bg-red-100 text-red-700 cursor-default"
                      : "bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-700"
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {upvotedIds[report.id]
                    ? "Highlighted (+1 Added)"
                    : "Same Scam Happened to Me (+1)"}
                </button>
              )}
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
            No matching scam reports found. Try clearing filters or{" "}
            <Link href="/investigate" className="text-[#FF7A00] font-semibold">
              ask Scamoo to investigate it
            </Link>
            .
          </div>
        )}
      </div>
    </div>
  );
}
