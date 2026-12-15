"use client";

import { useState } from "react";
import {
  Microscope,
  PackageSearch,
  Clock,
  CheckCircle2,
  ThumbsUp,
  Send,
} from "lucide-react";
import {
  INITIAL_INVESTIGATIONS,
  CATEGORY_LABELS,
  type InvestigationRequest,
  type ScamCategory,
} from "@/data/mockScams";
import { VerdictBadge } from "@/components/VerdictBadge";

const REQUEST_TYPE_LABELS: Record<
  InvestigationRequest["requestType"],
  string
> = {
  research: "Deep Background Research",
  test_order: "Mystery Test Order",
  service_check: "Service / Agency Verification",
};

export default function InvestigatePage() {
  const [requests, setRequests] = useState<InvestigationRequest[]>(
    INITIAL_INVESTIGATIONS
  );
  const [target, setTarget] = useState("");
  const [category, setCategory] = useState<ScamCategory>("instagram");
  const [requestType, setRequestType] =
    useState<InvestigationRequest["requestType"]>("test_order");
  const [notes, setNotes] = useState("");
  const [upvoted, setUpvoted] = useState<Record<string, boolean>>({});
  const [justSubmitted, setJustSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!target.trim()) return;
    const newReq: InvestigationRequest = {
      id: `inv-${Date.now()}`,
      target: target.trim(),
      category,
      requestType,
      status: "pending",
      requestedBy: "You",
      upvotes: 1,
      submittedAt: "Just now",
      notes: notes.trim() || "Requested Scamoo team verification before paying.",
    };
    setRequests((prev) => [newReq, ...prev]);
    setTarget("");
    setNotes("");
    setJustSubmitted(true);
    setTimeout(() => setJustSubmitted(false), 3500);
  }

  function handleUpvote(id: string) {
    if (upvoted[id]) return;
    setUpvoted((prev) => ({ ...prev, [id]: true }));
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, upvotes: r.upvotes + 1 } : r))
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
          <Microscope className="w-4 h-4" />
          Scamoo Mystery-Check Lab
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
          Ask Scamoo to Investigate
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Not sure if a store, ad, or service is genuine? Request our team to
          research it — or even place an anonymous test order — and publish an
          official verdict.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Request Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 h-fit"
        >
          <h2 className="text-lg font-bold text-slate-900">
            Request a Verification
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Page / Link / Service to Check *
            </label>
            <input
              type="text"
              required
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="e.g. @glambox_official_sale or https://..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ScamCategory)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              {(Object.keys(CATEGORY_LABELS) as ScamCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              What should Scamoo do?
            </label>
            <select
              value={requestType}
              onChange={(e) =>
                setRequestType(
                  e.target.value as InvestigationRequest["requestType"]
                )
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="test_order">
                Place Mystery Test Order (Product Check)
              </option>
              <option value="research">Deep Domain &amp; Background Research</option>
              <option value="service_check">
                Undercover Service / Chitfund Check
              </option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Why does it look suspicious?
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Selling ₹15,000 gadget for ₹1,999 prepaid only..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#002B70] hover:bg-[#001d4d] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            Submit Investigation Request
          </button>

          {justSubmitted && (
            <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-center">
              Request added to the Scamoo Investigation Queue!
            </p>
          )}
        </form>

        {/* Live Tracker */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Active &amp; Completed Investigations
          </h2>

          {requests.map((req) => (
            <div
              key={req.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
                    {REQUEST_TYPE_LABELS[req.requestType]}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base mt-1.5">
                    {req.target}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {CATEGORY_LABELS[req.category]} • Requested by{" "}
                    {req.requestedBy} ({req.submittedAt})
                  </p>
                </div>

                {req.status === "completed" && req.verdict ? (
                  <VerdictBadge verdict={req.verdict} />
                ) : req.status === "in_progress" ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-[#002B70]">
                    <PackageSearch className="w-3.5 h-3.5" />
                    Test Order In Progress
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                    <Clock className="w-3.5 h-3.5" />
                    Queued for Review
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-600">{req.notes}</p>

              {req.officialFinding && (
                <div className="p-3.5 rounded-xl bg-[#002B70]/5 border border-[#002B70]/20 text-xs text-slate-800 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#002B70] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#002B70]">
                      Scamoo Official Verdict:{" "}
                    </span>
                    {req.officialFinding}
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleUpvote(req.id)}
                  disabled={upvoted[req.id]}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    upvoted[req.id]
                      ? "bg-orange-100 text-[#FF7A00]"
                      : "bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-[#FF7A00]"
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  I Want This Checked Too ({req.upvotes})
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
