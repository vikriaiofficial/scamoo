"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Bot,
  Send,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Upload,
  Database,
  ArrowRight,
  ThumbsUp,
  AlertTriangle,
} from "lucide-react";
import { CATEGORY_LABELS, type ScamReport } from "@/data/mockScams";
import {
  runLightweightMooAgent,
  type MooAgentAnalysis,
} from "@/lib/mooAgent";
import { useAuth } from "@/context/AuthContext";
import { uploadProofFileWithAnalysis, saveScamReportToDb } from "@/lib/scamooDb";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";

type ChatStage =
  | "ask_google"
  | "ask_onboarding"
  | "ask_incident"
  | "ai_classified"
  | "saved";

interface ChatMessage {
  id: string;
  sender: "moo" | "user";
  text: string;
  badge?: string;
}

export default function ReportScamPage() {
  const { user, profile, signInWithFirebaseGoogle, completeOnboarding } =
    useAuth();
  const [stage, setStage] = useState<ChatStage>("ask_google");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m-1",
      sender: "moo",
      text: "Hi! I'm Moo AI. Sign in with Google to report a scam — I'll check our database for similar scam symptoms or register it as a new scam.",
    },
  ]);

  const [googleEmail, setGoogleEmail] = useState("tumok.user@gmail.com");
  const [fullName, setFullName] = useState("Tumok");
  const [mobile, setMobile] = useState("");
  const [incidentText, setIncidentText] = useState("");
  const [proofFiles, setProofFiles] = useState<string[]>([]);
  const [proofRawFiles, setProofRawFiles] = useState<File[]>([]);
  const [analysis, setAnalysis] = useState<MooAgentAnalysis | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user && profile && stage === "ask_google") {
      setStage("ask_incident");
      setMessages([
        {
          id: "m-ready",
          sender: "moo",
          badge: "Google Verified",
          text: `Welcome, ${profile.name}! Your public alias is "${profile.anonymousId}". Describe what happened (link, @handle, UPI ID, store, or symptoms) — I will match it against our scam database.`,
        },
      ]);
    }
  }, [user, profile, stage]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, stage]);

  function addMessage(sender: "moo" | "user", text: string, badge?: string) {
    setMessages((prev) => [
      ...prev,
      { id: `msg-${Date.now()}-${Math.random()}`, sender, text, badge },
    ]);
  }

  async function handleGoogleLogin() {
    const immediate = await signInWithFirebaseGoogle(googleEmail);
    addMessage("user", `Signed in with Google: ${googleEmail}`);
    if (immediate) {
      setTimeout(() => {
        addMessage(
          "moo",
          "Google Sign-In verified! Tell me what happened so I can check for similar scams or register a new one.",
          "Google Verified"
        );
        setStage("ask_incident");
      }, 250);
    } else {
      setFullName(googleEmail.split("@")[0] || "User");
      setTimeout(() => {
        addMessage(
          "moo",
          "Welcome! Since this is your first time, please enter your Full Name and Mobile Number once to complete onboarding."
        );
        setStage("ask_onboarding");
      }, 250);
    }
  }

  function handleOnboardingSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !mobile.trim()) return;
    completeOnboarding(fullName, mobile);
    addMessage("user", `Name: ${fullName.trim()} • Mobile: ${mobile.trim()}`);
    setTimeout(() => {
      addMessage(
        "moo",
        `Onboarding complete! Describe what happened (link, @handle, UPI, store, or symptoms) and I'll match it in our database.`,
        "Google Verified"
      );
      setStage("ask_incident");
    }, 300);
  }

  function handleIncidentSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!incidentText.trim()) return;
    const text = incidentText.trim();
    addMessage(
      "user",
      proofFiles.length > 0
        ? `${text}\n[Attached proof: ${proofFiles.join(", ")}]`
        : text
    );
    setIncidentText("");

    let customReports: ScamReport[] = [];
    try {
      const raw = localStorage.getItem("scamoo_custom_reports");
      if (raw) customReports = JSON.parse(raw);
    } catch {
      // ignore
    }

    setTimeout(() => {
      const result = runLightweightMooAgent(text, customReports);
      setAnalysis(result);
      if (result.similarMatches.length > 0) {
        addMessage(
          "moo",
          `I found ${result.similarMatches.length} similar scam(s) in the Scamoo database with matching symptoms! Check below if yours is the same scam, or register it as a new one.`
        );
      } else {
        addMessage(
          "moo",
          `No similar scam found in our database — this looks like a NEW scam! Click "Register New Scam in Database" below to warn others.`
        );
      }
      setStage("ai_classified");
    }, 350);
  }

  function handleConfirmSimilarMatch(matchedTarget: string) {
    const publicAuthor =
      profile?.useAnonymousPublicly !== false
        ? profile?.anonymousId || "AnonShield#4821"
        : profile?.name || fullName.trim() || "Verified User";

    addMessage(
      "moo",
      `Confirmed as same scam ("${matchedTarget}") under "${publicAuthor}"! Victim count +1 added so future buyers get a stronger warning.`
    );
    setStage("saved");
  }

  async function handleRegisterNewScam() {
    if (!analysis) return;

    const publicAuthor =
      profile?.useAnonymousPublicly !== false
        ? profile?.anonymousId || "AnonShield#4821"
        : profile?.name || fullName.trim() || "Verified User";

    const uploadedMeta = await Promise.all(
      proofRawFiles.map((f) => uploadProofFileWithAnalysis(f))
    );
    const uploadedUrls = uploadedMeta.map((m) => m.url);

    const newReport: ScamReport = {
      id: `rep-moo-${Date.now()}`,
      title: `${CATEGORY_LABELS[analysis.category]} Alert — ${analysis.target}`,
      target: analysis.target,
      category: analysis.category,
      verdict: "fraud",
      trustScore: 15,
      reportCount: 1,
      amountLostAvg: analysis.amount,
      highlightedReason: `Reported by ${publicAuthor} via Moo AI: ${analysis.symptoms[0]}`,
      summary:
        messages.find((m) => m.sender === "user" && m.text.length > 20)?.text ||
        "New fraud incident registered by Moo AI.",
      aiSignals: [
        ...analysis.symptoms,
        uploadedUrls.length > 0
          ? `Proof attached: ${uploadedUrls.join(", ")}`
          : "Reporter Google verified",
      ],
      scamooVerified: false,
      reportedBy: publicAuthor,
      createdAt: "Just now",
    };

    const existingRaw = localStorage.getItem("scamoo_custom_reports");
    const existing: ScamReport[] = existingRaw ? JSON.parse(existingRaw) : [];
    localStorage.setItem(
      "scamoo_custom_reports",
      JSON.stringify([newReport, ...existing])
    );

    await saveScamReportToDb(newReport, uploadedUrls, uploadedMeta);

    addMessage(
      "moo",
      `Registered as a NEW scam in Scamoo Database under "${publicAuthor}"! Future users scanning this or matching these symptoms will be warned automatically.`
    );
    setProofRawFiles([]);
    setStage("saved");
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
            <Bot className="w-4 h-4" />
            Moo AI • Lightweight Scam Matcher
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            Add Fraud with Moo AI
          </h1>
        </div>
        {profile && (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            Alias: {profile.anonymousId}
          </span>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden flex flex-col">
        <div className="bg-[#002B70] text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#FF7A00] flex items-center justify-center font-black text-sm">
              M
            </div>
            <div>
              <p className="text-sm font-bold leading-none">Moo AI</p>
              <p className="text-[11px] text-blue-200 mt-0.5">
                Symptom Matcher &amp; Scam Database Registrar
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Online
          </span>
        </div>

        <div className="p-5 space-y-4 max-h-[460px] overflow-y-auto bg-[#FFFBF7]/60">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${
                m.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  m.sender === "user"
                    ? "bg-[#002B70] text-white rounded-br-xs"
                    : "bg-white border border-slate-200 text-slate-800 rounded-bl-xs shadow-xs"
                }`}
              >
                {m.badge && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold mb-1.5 mr-2">
                    <CheckCircle2 className="w-3 h-3" />
                    {m.badge}
                  </span>
                )}
                <p>{m.text}</p>
              </div>
            </div>
          ))}

          {/* Lightweight Moo AI Analysis: Similar Scams + Symptoms + New Registration */}
          {stage === "ai_classified" && analysis && (
            <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-4 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF7A00] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  Detected Scam Symptoms &amp; DB Match
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-orange-200 text-[11px] font-bold text-[#002B70]">
                  {CATEGORY_LABELS[analysis.category]}
                </span>
              </div>

              {/* Extracted Symptoms */}
              <div className="flex flex-wrap gap-1.5">
                {analysis.symptoms.map((sym) => (
                  <span
                    key={sym}
                    className="px-2.5 py-1 rounded-full bg-white border border-orange-200 text-[11px] font-semibold text-slate-800"
                  >
                    • {sym}
                  </span>
                ))}
              </div>

              {/* Similar Scams Found in DB */}
              {analysis.similarMatches.length > 0 ? (
                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-slate-800">
                    Similar Scams Found in Database (Check symptoms):
                  </p>
                  {analysis.similarMatches.map((match) => (
                    <div
                      key={match.report.id}
                      className="p-3 rounded-xl bg-white border border-slate-200 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#002B70]">
                          {match.report.target}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold">
                          {match.matchScore}% Match • {match.report.reportCount}{" "}
                          victims
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        {match.report.title}
                      </p>
                      <p className="text-[11px] text-[#FF7A00] font-semibold">
                        Matching Symptoms: {match.matchedSymptoms.join(", ")}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          handleConfirmSimilarMatch(match.report.target)
                        }
                        className="px-3.5 py-1.5 rounded-full bg-[#002B70] hover:bg-[#001d4d] text-white text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <ThumbsUp className="w-3 h-3" />
                        Yes, Same Scam (+1 Victim)
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-white border border-amber-200 flex items-center gap-2 text-xs font-semibold text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-[#FF7A00] shrink-0" />
                  <span>
                    No similar scam in database — this is a{" "}
                    <strong>New Scam</strong>! Register it below.
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handleRegisterNewScam}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF8A50] to-[#FF5722] hover:brightness-105 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Database className="w-4 h-4" />
                {analysis.similarMatches.length > 0
                  ? "No, Mine is Different — Register as New Scam"
                  : "Register New Scam in Database"}
              </button>
            </div>
          )}

          {stage === "saved" && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs sm:text-sm font-semibold text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                Saved to Scamoo Database!
              </div>
              <Link
                href="/"
                className="px-4 py-2 rounded-full bg-[#002B70] text-white text-xs font-bold inline-flex items-center gap-1"
              >
                Scan &amp; Verify on Home <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Bottom Input Area */}
        <div className="border-t border-slate-200 bg-white p-4">
          {stage === "ask_google" && (
            <div className="space-y-2.5">
              <input
                type="email"
                value={googleEmail}
                onChange={(e) => setGoogleEmail(e.target.value)}
                placeholder="Google email (e.g. name@gmail.com)"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
              />
              <GoogleSignInButton onClick={handleGoogleLogin} />
            </div>
          )}

          {stage === "ask_onboarding" && (
            <form
              onSubmit={handleOnboardingSubmit}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name *"
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
              />
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Mobile Number * (e.g. 9876543210)"
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#FF8A50] to-[#FF5722] text-white text-sm font-bold shrink-0 cursor-pointer"
              >
                Save &amp; Continue
              </button>
            </form>
          )}

          {stage === "ask_incident" && (
            <form onSubmit={handleIncidentSubmit} className="space-y-2.5">
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span className="text-slate-500 font-medium">Try example:</span>
                <button
                  type="button"
                  onClick={() =>
                    setIncidentText(
                      "Ordered shoes from @new_insta_shop for ₹1,999 via UPI prepaid and received cheap slippers, then they blocked me."
                    )
                  }
                  className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-[#FF7A00]"
                >
                  Similar Scam Symptoms
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setIncidentText(
                      "New solar-free-grant.org subsidy portal took ₹500 registration fee."
                    )
                  }
                  className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-[#FF7A00]"
                >
                  New Scam Example
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  required
                  value={incidentText}
                  onChange={(e) => setIncidentText(e.target.value)}
                  placeholder="Describe what happened (link, @handle, UPI, symptoms)..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
                />
                <label className="cursor-pointer px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 inline-flex items-center justify-center gap-1.5 shrink-0">
                  <Upload className="w-4 h-4 text-[#002B70]" />
                  <span>
                    {proofFiles.length > 0
                      ? `${proofFiles.length} file(s)`
                      : "Proof"}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const picked = Array.from(e.target.files ?? []);
                      if (picked.length) {
                        setProofRawFiles((p) => [...p, ...picked]);
                        setProofFiles((p) => [
                          ...p,
                          ...picked.map((f) => f.name),
                        ]);
                      }
                    }}
                  />
                </label>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#FF8A50] to-[#FF5722] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                >
                  Analyze <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {stage === "saved" && (
            <button
              type="button"
              onClick={() => {
                setStage("ask_incident");
                setAnalysis(null);
                setProofFiles([]);
                addMessage(
                  "moo",
                  `Ready! Describe another scam so I can check for similar symptoms or register it.`
                );
              }}
              className="w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold"
            >
              + Check or Register Another Scam
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
