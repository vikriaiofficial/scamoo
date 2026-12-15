"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Sparkles,
  Users,
  ShieldCheck,
  Microscope,
  ImagePlus,
  CheckCircle2,
  AlertOctagon,
  X,
  ScanLine,
  Share2,
  PlayCircle,
  Lock,
  PackageCheck,
  PackageX,
  ThumbsUp,
  Bot,
  History,
  ClipboardPaste,
} from "lucide-react";
import {
  INITIAL_REPORTS,
  type ScamReport,
  type VerdictType,
} from "@/data/mockScams";
import { VerdictBadge } from "./VerdictBadge";
import { AlertCardModal } from "./AlertCardModal";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import {
  fetchScamReportsFromDb,
  matchImageInDb,
  type ImageMatchResponse,
} from "@/lib/scamooDb";
import { GoogleSignInButton } from "./GoogleSignInButton";

type DetectedKind =
  | "Website / App Link"
  | "Instagram Page / Ad"
  | "UPI ID / Phone Scam"
  | "Local Store & After-Sales"
  | "Screenshot AI"
  | "Chitfund / Investment"
  | "Person / Service";

interface ScanResult {
  query: string;
  detectedAs: DetectedKind;
  verdict: VerdictType;
  trustScore: number;
  reportCount: number;
  communityHeadline: string;
  aiSignals: string[];
  scamooVerified?: boolean;
  scamooNote?: string;
  orderedItem?: string;
  receivedItem?: string;
  afterSalesRating?: string;
  ownerBehavior?: string;
  reviewAuthenticity?: string;
}

function detectInputKind(rawInput: string, hasImage: boolean): DetectedKind {
  if (hasImage && !rawInput.trim()) return "Screenshot AI";
  const lower = rawInput.trim().toLowerCase();
  if (
    lower.includes("@ok") ||
    lower.includes("@ybl") ||
    lower.includes("@paytm") ||
    lower.includes("@upi") ||
    lower.includes("@ibl") ||
    /^\+?\d{10,13}$/.test(lower.replace(/[\s-]/g, ""))
  ) {
    return "UPI ID / Phone Scam";
  }
  if (
    lower.startsWith("http://") ||
    lower.startsWith("https://") ||
    lower.includes(".com") ||
    lower.includes(".in") ||
    lower.includes(".xyz") ||
    lower.includes(".apk")
  ) {
    return "Website / App Link";
  }
  if (lower.startsWith("@") || lower.includes("instagram")) {
    return "Instagram Page / Ad";
  }
  if (
    lower.includes("store") ||
    lower.includes("electronics") ||
    lower.includes("shop") ||
    lower.includes("service") ||
    lower.includes("center")
  ) {
    return "Local Store & After-Sales";
  }
  if (
    lower.includes("chit") ||
    lower.includes("fund") ||
    lower.includes("invest") ||
    lower.includes("2x") ||
    lower.includes("scheme")
  ) {
    return "Chitfund / Investment";
  }
  return "Person / Service";
}

function analyzeUniversalInput(
  rawInput: string,
  fileName?: string,
  customReports: ScamReport[] = []
): ScanResult {
  const q = (rawInput || fileName || "").trim();
  const lower = q.toLowerCase();
  const detectedAs = detectInputKind(rawInput, Boolean(fileName));

  const allReports = [...INITIAL_REPORTS, ...customReports];
  const matched = allReports.find(
    (r) =>
      lower.includes(r.target.toLowerCase()) ||
      r.target.toLowerCase().includes(lower) ||
      (lower.length > 3 && r.title.toLowerCase().includes(lower))
  );

  if (matched) {
    const extraCount = customReports.filter(
      (c) =>
        c.id !== matched.id &&
        c.target.toLowerCase() === matched.target.toLowerCase()
    ).length;

    return {
      query: matched.target,
      detectedAs,
      verdict: matched.verdict,
      trustScore: matched.trustScore,
      reportCount: matched.reportCount + extraCount,
      communityHeadline: matched.highlightedReason,
      aiSignals: matched.aiSignals,
      scamooVerified: matched.scamooVerified,
      scamooNote: matched.scamooNote,
      orderedItem: matched.orderedItem,
      receivedItem: matched.receivedItem,
      afterSalesRating: matched.afterSalesRating,
      ownerBehavior: matched.ownerBehavior,
      reviewAuthenticity: matched.reviewAuthenticity,
    };
  }

  if (fileName && !rawInput.trim()) {
    return {
      query: fileName,
      detectedAs: "Screenshot AI",
      verdict: "fraud",
      trustScore: 19,
      reportCount: 23,
      communityHeadline:
        "AI OCR matched this screenshot pattern with 23 similar prepaid/UPI scam reports.",
      aiSignals: [
        "Urgency trigger detected ('Pay within 10 mins to confirm order/KYC')",
        "Unverified personal UPI ID instead of merchant gateway",
        "Visual layout matches known WhatsApp/Instagram scam templates",
      ],
    };
  }

  if (
    lower.includes("apk") ||
    lower.includes(".xyz") ||
    lower.includes("free") ||
    lower.includes("2x") ||
    lower.includes("kyc") ||
    lower.includes("deal")
  ) {
    return {
      query: q,
      detectedAs,
      verdict: "suspicious",
      trustScore: 34,
      reportCount: 6,
      communityHeadline:
        "6 users flagged similar patterns. Not enough verified proof yet — proceed with caution.",
      aiSignals: [
        "High-risk keywords or recently registered domain pattern",
        "No verified business registration found in Scamoo directory",
        "Recommended: Request a Scamoo Team Investigation before paying",
      ],
    };
  }

  return {
    query: q,
    detectedAs,
    verdict: "suspicious",
    trustScore: 58,
    reportCount: 0,
    communityHeadline:
      "0 scam reports found so far. Stay cautious with prepaid payments until verified.",
    aiSignals: [
      "No prior community complaints in Scamoo database",
      "Always prefer Cash on Delivery or verified merchant checkout",
      "Want 100% certainty? Ask Scamoo Team to research or test-order it",
    ],
  };
}

const FREE_DAILY_LIMIT = 3;

export function ScannerBox() {
  const { t } = useLanguage();
  const {
    user,
    pendingGoogleUser,
    signInWithFirebaseGoogle,
    completeOnboarding,
    cancelOnboarding,
    addScanHistory,
  } = useAuth();
  const [inputVal, setInputVal] = useState("");
  const [screenshotName, setScreenshotName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [adPlaying, setAdPlaying] = useState(false);
  const [deepUnlocked, setDeepUnlocked] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [scansUsed, setScansUsed] = useState(0);
  const [isPro, setIsPro] = useState(false);
  const [limitReached, setLimitReached] = useState(false);
  const [meTooAdded, setMeTooAdded] = useState(false);
  const [dbReports, setDbReports] = useState<ScamReport[]>([]);
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [imageMatch, setImageMatch] = useState<ImageMatchResponse | null>(
    null
  );

  // Google Login + Onboarding Gate Modal on Analyze
  const [loginGateOpen, setLoginGateOpen] = useState(false);
  const [pendingQuery, setPendingQuery] = useState<{
    q?: string;
    f?: string;
  } | null>(null);
  const [gateEmail, setGateEmail] = useState("tumok.user@gmail.com");
  const [gateName, setGateName] = useState("Tumok");
  const [gateMobile, setGateMobile] = useState("");

  useEffect(() => {
    const pro = localStorage.getItem("scamoo_pro_active") === "true";
    const used = Number(localStorage.getItem("scamoo_daily_scans") || "0");
    setIsPro(pro);
    setScansUsed(used);

    // Auto-paste shared links from social media / Share Target (?url=...&text=...&q=...)
    const params = new URLSearchParams(window.location.search);
    const shared =
      params.get("url") || params.get("q") || params.get("text") || "";
    if (shared.trim()) {
      setInputVal(shared.trim());
    }

    void fetchScamReportsFromDb().then((rows) => {
      if (rows.length > 0) setDbReports(rows);
    });
  }, []);

  async function handleClipboardPaste() {
    try {
      const clip = await navigator.clipboard.readText();
      if (clip && clip.trim()) {
        setInputVal(clip.trim());
      }
    } catch {
      // Fallback: focus input so user can Ctrl/Cmd+V or long-press Paste
      const el = document.getElementById("scamoo-universal-input");
      el?.focus();
    }
  }

  function executeScan(query: string, file?: string, rawFile?: File | null) {
    if (!isPro && scansUsed >= FREE_DAILY_LIMIT) {
      setLimitReached(true);
      setResult(null);
      return;
    }

    setLimitReached(false);
    setScanning(true);
    setResult(null);
    setImageMatch(null);
    setDeepUnlocked(isPro);
    setMeTooAdded(false);

    const nextUsed = scansUsed + 1;
    setScansUsed(nextUsed);
    localStorage.setItem("scamoo_daily_scans", String(nextUsed));

    let customReports: ScamReport[] = [];
    try {
      const raw = localStorage.getItem("scamoo_custom_reports");
      if (raw) customReports = JSON.parse(raw);
    } catch {
      // ignore
    }
    const mergedReports = [...dbReports, ...customReports];

    const fileToMatch = rawFile ?? screenshotFile;

    void (async () => {
      const imgRes = fileToMatch ? await matchImageInDb(fileToMatch) : null;
      const res = analyzeUniversalInput(query, file, mergedReports);

      if (imgRes?.matched && imgRes.matches.length > 0) {
        const top = imgRes.matches[0];
        res.verdict = top.report.verdict;
        res.trustScore = top.report.trustScore;
        res.reportCount = top.report.reportCount;
        res.communityHeadline = `Image Matched (${top.score}%): ${top.report.title}`;
        res.aiSignals = Array.from(
          new Set([
            ...top.report.aiSignals,
            `Matched via ${top.matchTypes.join(" + ")}`,
          ])
        );
        setImageMatch(imgRes);
      } else if (imgRes) {
        setImageMatch(imgRes);
      }

      setResult(res);
      addScanHistory({
        query: res.query,
        detectedAs: res.detectedAs,
        verdict: res.verdict,
        trustScore: res.trustScore,
      });
      setScanning(false);
    })();
  }

  function runScan(
    overrideQuery?: string,
    overrideFile?: string,
    overrideRawFile?: File | null
  ) {
    const query = overrideQuery !== undefined ? overrideQuery : inputVal;
    const file =
      overrideFile !== undefined ? overrideFile : screenshotName ?? undefined;
    if (!query.trim() && !file) return;

    if (!user) {
      setPendingQuery({ q: query, f: file });
      setLoginGateOpen(true);
      return;
    }

    executeScan(query, file, overrideRawFile);
  }

  async function handleGateGoogleClick() {
    const immediate = await signInWithFirebaseGoogle(gateEmail);
    if (immediate) {
      setLoginGateOpen(false);
      const pending = pendingQuery;
      setPendingQuery(null);
      if (pending) executeScan(pending.q ?? "", pending.f);
    } else {
      setGateName(gateEmail.split("@")[0] || "User");
    }
  }

  function handleGateOnboardingSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!gateName.trim() || !gateMobile.trim()) return;
    completeOnboarding(gateName, gateMobile);
    setLoginGateOpen(false);
    const pending = pendingQuery;
    setPendingQuery(null);
    setGateMobile("");
    if (pending) {
      executeScan(pending.q ?? "", pending.f);
    }
  }

  function resetDemoLimit() {
    setScansUsed(0);
    setLimitReached(false);
    localStorage.setItem("scamoo_daily_scans", "0");
  }

  function handleQuickTest(value: string, isScreenshot = false) {
    if (isScreenshot) {
      setInputVal("");
      setScreenshotName(value);
      runScan("", value);
    } else {
      setScreenshotName(null);
      setInputVal(value);
      runScan(value, "");
    }
  }

  function triggerRewardedAd() {
    setAdPlaying(true);
    setTimeout(() => {
      setAdPlaying(false);
      setDeepUnlocked(true);
    }, 3000);
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* High-Contrast Dark Pill Universal Omni-Search (matching reference aesthetic) */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runScan();
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const dropped = e.dataTransfer.files?.[0];
          if (dropped) {
            setScreenshotName(dropped.name);
            runScan(inputVal, dropped.name);
          }
        }}
        className={`relative rounded-2xl bg-[#111318] p-2 shadow-[0_20px_50px_-12px_rgba(17,19,24,0.35)] border transition-all ${
          isDragging
            ? "border-[#FF7A00] ring-4 ring-orange-500/25"
            : "border-slate-800 focus-within:border-[#FF7A00]/70 focus-within:ring-4 focus-within:ring-orange-500/15"
        }`}
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative flex-1 flex items-center">
            <Search className="w-4 h-4 text-slate-400 ml-3.5 shrink-0" />
            <input
              id="scamoo-universal-input"
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-transparent px-3 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-1.5 px-1 sm:px-0">
            <button
              type="button"
              onClick={handleClipboardPaste}
              title="Paste copied link or handle"
              className="cursor-pointer px-2.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 transition-colors flex items-center gap-1 text-xs font-semibold shrink-0"
            >
              <ClipboardPaste className="w-3.5 h-3.5 text-[#FF8A50]" />
              <span>Paste</span>
            </button>

            <label
              title="Attach screenshot for AI scan"
              className="cursor-pointer p-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 transition-colors flex items-center gap-1.5 text-xs font-medium shrink-0"
            >
              <ImagePlus className="w-4 h-4 text-[#FF8A50]" />
              <span className="sm:hidden">Screenshot</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setScreenshotName(file.name);
                    setScreenshotFile(file);
                    runScan(inputVal, file.name, file);
                  }
                }}
              />
            </label>

            <button
              type="submit"
              disabled={scanning}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#FF8A50] to-[#FF5722] hover:brightness-105 disabled:opacity-60 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md transition-all shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {scanning ? "Scanning..." : t.analyzeBtn}
            </button>
          </div>
        </div>

        {screenshotName && (
          <div className="mt-2 mx-2 mb-1 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-orange-200">
            <ScanLine className="w-3.5 h-3.5 text-[#FF8A50]" />
            <span>Screenshot attached: {screenshotName}</span>
            <button
              type="button"
              onClick={() => setScreenshotName(null)}
              className="hover:text-white"
              aria-label="Remove screenshot"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </form>

      {/* Daily Limit Reached Banner */}
      {limitReached && (
        <div className="mt-5 rounded-3xl border border-orange-200 bg-white p-6 shadow-xl text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-orange-50 text-[#FF7A00] flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-lg">
            Daily Free Limit Reached (3 / 3 Checks Used)
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Free users get 3 checks per day with ad-supported results. Support
            Scamoo with a small <strong>donation</strong> for unlimited ad-free
            scans, deep UPI traces, and downloadable alert cards.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            <Link
              href="/pricing"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF8A50] to-[#FF5722] text-white text-xs font-bold shadow-md"
            >
              Support Scamoo (₹49/mo or ₹499/yr)
            </Link>
            <button
              type="button"
              onClick={resetDemoLimit}
              className="px-4 py-2.5 rounded-full border border-slate-300 text-slate-600 text-xs font-semibold hover:bg-slate-50"
            >
              Reset Demo Counter
            </button>
          </div>
        </div>
      )}

      {/* Loading State */}
      {scanning && (
        <div className="mt-6 p-5 rounded-2xl bg-white/90 backdrop-blur border border-slate-200 flex items-center justify-center gap-3 text-sm text-slate-600 shadow-sm">
          <div className="w-4 h-4 rounded-full border-2 border-[#FF7A00] border-t-transparent animate-spin" />
          Auto-detecting input &amp; scanning AI + community scam database...
        </div>
      )}

      {/* Chat-Style AI Analysis Result Card */}
      {result && !scanning && (
        <div className="mt-6 rounded-3xl border border-slate-200/90 bg-white/95 backdrop-blur-xl p-6 shadow-xl space-y-4 text-left">
          {/* Moo AI Chat Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#002B70] text-white flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#FF7A00]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#002B70]">Moo AI Scanner</span>
                <span className="text-slate-400"> • Saved to your history</span>
              </div>
            </div>
            <Link
              href="/account"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#002B70] hover:text-[#FF7A00]"
            >
              <History className="w-3.5 h-3.5" />
              View History
            </Link>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                Auto-Detected: {result.detectedAs}
              </span>
              <h3 className="text-lg font-bold text-slate-900 break-all pt-1">
                {result.query}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <VerdictBadge verdict={result.verdict} />
              <div className="text-right">
                <span className="text-[11px] text-slate-500 block">
                  Trust Score
                </span>
                <span
                  className={`text-2xl font-black ${
                    result.trustScore >= 75
                      ? "text-emerald-600"
                      : result.trustScore >= 40
                        ? "text-amber-600"
                        : "text-red-600"
                  }`}
                >
                  {result.trustScore}/100
                </span>
              </div>
            </div>
          </div>

          {/* Image Match Results (dHash + pgvector + OCR) */}
          {imageMatch && (imageMatch.matched || imageMatch.tokens.length > 0) && (
            <div className="p-4 rounded-2xl border border-orange-200 bg-orange-50/70 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-900">
                  {imageMatch.matched
                    ? `Visual & OCR Match Found (${imageMatch.matches.length})`
                    : "OCR Scan Details"}
                </span>
                {imageMatch.tokens.length > 0 && (
                  <span className="text-[11px] text-orange-700">
                    Detected: {imageMatch.tokens.slice(0, 3).join(", ")}
                  </span>
                )}
              </div>

              {imageMatch.matches.map((m) => (
                <div
                  key={m.report.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-orange-100"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {m.imageUrl && m.imageUrl.startsWith("http") && (
                      <a
                        href={m.imageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0"
                        title="View stored reference proof image"
                      >
                        <img
                          src={m.imageUrl}
                          alt="Matched reference proof"
                          className="w-14 h-14 object-cover rounded-lg border border-slate-200"
                        />
                      </a>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {m.report.title}
                      </p>
                      <p className="text-xs text-slate-600 truncate">
                        Target: {m.report.target}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {m.matchTypes.map((mt) => (
                          <span
                            key={mt}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700"
                          >
                            {mt === "dhash"
                              ? "Visual Hash (dHash)"
                              : mt === "pgvector"
                                ? "Similar Image (pgvector)"
                                : "Screenshot OCR"}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-black text-red-600">
                      {m.score}% similar
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      DB Reference
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div
            className={`p-4 rounded-2xl border flex items-start gap-3 ${
              result.verdict === "fraud"
                ? "bg-red-50/80 border-red-200 text-red-950"
                : result.verdict === "genuine"
                  ? "bg-emerald-50/80 border-emerald-200 text-emerald-950"
                  : "bg-amber-50/80 border-amber-200 text-amber-950"
            }`}
          >
            {result.verdict === "genuine" ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
            ) : (
              <AlertOctagon className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
            )}
            <div className="text-sm">
              <p className="font-semibold">{result.communityHeadline}</p>
              {result.reportCount > 0 && (
                <p className="text-xs mt-1 flex items-center gap-1 opacity-85">
                  <Users className="w-3.5 h-3.5" />
                  {result.reportCount} community victims highlighted this scam
                </p>
              )}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
              AI Signals &amp; Patterns
            </p>
            <ul className="space-y-1.5">
              {result.aiSignals.map((sig, idx) => (
                <li
                  key={idx}
                  className="text-sm text-slate-700 flex items-start gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#002B70] mt-2 shrink-0" />
                  {sig}
                </li>
              ))}
            </ul>
          </div>

          {result.orderedItem && result.receivedItem && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 font-bold uppercase flex items-center gap-1 mb-0.5">
                  <PackageCheck className="w-3.5 h-3.5 text-[#002B70]" />
                  Ordered / Ad
                </span>
                <span className="font-semibold text-slate-900">
                  {result.orderedItem}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-red-50/70 border border-red-200">
                <span className="text-red-600 font-bold uppercase flex items-center gap-1 mb-0.5">
                  <PackageX className="w-3.5 h-3.5" />
                  Actually Arrived
                </span>
                <span className="font-semibold text-slate-900">
                  {result.receivedItem}
                </span>
              </div>
            </div>
          )}

          {result.afterSalesRating && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-slate-500 font-semibold block">
                  After-Sales Service
                </span>
                <span className="font-bold text-slate-900">
                  {result.afterSalesRating}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-slate-500 font-semibold block">
                  Owner Behavior
                </span>
                <span className="font-bold text-slate-900">
                  {result.ownerBehavior}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-slate-500 font-semibold block">
                  Review Authenticity
                </span>
                <span className="font-bold text-[#002B70]">
                  {result.reviewAuthenticity}
                </span>
              </div>
            </div>
          )}

          {/* Ad-Supported Deep Trace Flow (Free Plan) */}
          {!isPro && !deepUnlocked && !adPlaying && (
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200/80 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-800">
                <span className="font-bold text-[#002B70]">
                  Free Deep Trace Available:
                </span>{" "}
                Watch a short 3s sponsor message to unlock Domain/UPI History &amp;
                PDF Report.
              </div>
              <button
                type="button"
                onClick={triggerRewardedAd}
                className="px-3.5 py-1.5 rounded-xl bg-[#FF7A00] hover:bg-[#e66d00] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
              >
                <PlayCircle className="w-3.5 h-3.5" />
                Watch Ad (Free)
              </button>
            </div>
          )}

          {adPlaying && (
            <div className="p-4 rounded-2xl bg-slate-900 text-white text-center space-y-1.5">
              <p className="text-[10px] uppercase tracking-widest text-orange-400 font-bold">
                Sponsor Message • Unlocking Free Deep Report...
              </p>
              <p className="text-sm font-semibold">
                Shop safely at Scamoo-Verified Stores • Zero Fraud Risk
              </p>
            </div>
          )}

          {deepUnlocked && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
              <p className="font-bold">
                Deep Trace Unlocked (Ad-Supported Free Tier):
              </p>
              <p>
                Linked Handles: 3 mirror accounts detected • Payment Risk: High
                (Prepaid UPI only) • Recommended Action: Avoid prepayment; file on
                1930 if already paid.
              </p>
            </div>
          )}

          {result.scamooVerified && result.scamooNote && (
            <div className="p-3.5 rounded-2xl bg-[#002B70]/5 border border-[#002B70]/15 flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#002B70] shrink-0 mt-0.5" />
              <div className="text-sm text-slate-800">
                <span className="font-bold text-[#002B70]">
                  Scamoo Team Investigation:
                </span>{" "}
                {result.scamooNote}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5 pt-1">
            {result.verdict !== "genuine" && (
              <button
                type="button"
                disabled={meTooAdded}
                onClick={() => {
                  setMeTooAdded(true);
                  setResult((prev) =>
                    prev ? { ...prev, reportCount: prev.reportCount + 1 } : prev
                  );
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                  meTooAdded
                    ? "bg-red-100 text-red-700"
                    : "bg-[#002B70] hover:bg-[#001d4d] text-white"
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                {meTooAdded
                  ? "Highlighted (+1 Added)"
                  : "Same Scam Happened to Me (+1)"}
              </button>
            )}
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="px-4 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#FF7A00] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share Alert Card {!isPro && "(Ad/Supporter)"}
            </button>
            <Link
              href="/investigate"
              className="px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Microscope className="w-3.5 h-3.5 text-[#FF7A00]" />
              Ask Scamoo to Test
            </Link>
          </div>
        </div>
      )}

      {result && (
        <AlertCardModal
          open={shareOpen}
          onClose={() => setShareOpen(false)}
          target={result.query}
          verdict={result.verdict}
          trustScore={result.trustScore}
          reportCount={result.reportCount}
          headline={result.communityHeadline}
        />
      )}

      {/* Google Sign-In & First-Time Onboarding Gate Modal on Analyze */}
      {loginGateOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 text-left">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#FF7A00]" />
                <h3 className="font-bold text-slate-900">
                  {pendingGoogleUser
                    ? "First-Time Onboarding"
                    : "Sign in with Google to Scan"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLoginGateOpen(false);
                  cancelOnboarding();
                }}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!pendingGoogleUser ? (
              <div className="space-y-3">
                <p className="text-xs text-slate-500">
                  Sign in with Google to save scan history &amp; open Moo AI
                  analysis for{" "}
                  <strong className="text-slate-800">
                    {pendingQuery?.q || pendingQuery?.f}
                  </strong>
                  .
                </p>
                <input
                  type="email"
                  value={gateEmail}
                  onChange={(e) => setGateEmail(e.target.value)}
                  placeholder="Google email (e.g. name@gmail.com)"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
                />
                <GoogleSignInButton onClick={handleGateGoogleClick} />
              </div>
            ) : (
              <form onSubmit={handleGateOnboardingSubmit} className="space-y-3">
                <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                  Google verified ({pendingGoogleUser.email}). Enter your Name
                  &amp; Mobile Number once to view the AI report:
                </p>
                <input
                  type="text"
                  required
                  value={gateName}
                  onChange={(e) => setGateName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
                />
                <input
                  type="tel"
                  required
                  value={gateMobile}
                  onChange={(e) => setGateMobile(e.target.value)}
                  placeholder="Mobile Number * (e.g. 9876543210)"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#002B70] text-white text-sm font-bold shadow-md"
                >
                  Save &amp; Open AI Analysis
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
