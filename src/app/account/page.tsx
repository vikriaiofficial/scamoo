"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  History,
  Microscope,
  Crown,
  ShieldAlert,
  LogOut,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { INITIAL_INVESTIGATIONS } from "@/data/mockScams";
import { VerdictBadge } from "@/components/VerdictBadge";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";

type AccountTab = "history" | "requests" | "subscription" | "profile";

export default function MyAccountPage() {
  const {
    user,
    profile,
    pendingGoogleUser,
    history,
    signInWithFirebaseGoogle,
    completeOnboarding,
    updateProfile,
    logout,
  } = useAuth();
  const [activeTab, setActiveTab] = useState<AccountTab>("history");
  const [isPro, setIsPro] = useState(false);

  // Google Sign-In + First-Time Onboarding if signed out
  const [googleEmail, setGoogleEmail] = useState("tumok.user@gmail.com");
  const [onboardName, setOnboardName] = useState("Tumok");
  const [onboardMobile, setOnboardMobile] = useState("");

  // Profile edit state
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editAnon, setEditAnon] = useState(true);
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    setIsPro(localStorage.getItem("scamoo_pro_active") === "true");
    if (profile) {
      setEditName(profile.name);
      setEditEmail(profile.email || "");
      setEditAnon(profile.useAnonymousPublicly ?? true);
    }
  }, [profile]);

  if (!user || !profile) {
    return (
      <div className="max-w-md mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#FF7A00]" />
            <h1 className="text-xl font-bold text-slate-900">
              {pendingGoogleUser
                ? "First-Time Onboarding"
                : "Sign In to My Account"}
            </h1>
          </div>
          {!pendingGoogleUser ? (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Sign in with Google — zero SMS OTP hassle.
              </p>
              <input
                type="email"
                value={googleEmail}
                onChange={(e) => setGoogleEmail(e.target.value)}
                placeholder="Google email (e.g. name@gmail.com)"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <GoogleSignInButton
                onClick={async () => {
                  const ok = await signInWithFirebaseGoogle(googleEmail);
                  if (!ok) setOnboardName(googleEmail.split("@")[0] || "User");
                }}
              />
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!onboardName.trim() || !onboardMobile.trim()) return;
                completeOnboarding(onboardName, onboardMobile);
                setOnboardMobile("");
              }}
              className="space-y-3"
            >
              <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                Signed in with Google ({pendingGoogleUser.email}). Enter your
                Name &amp; Mobile Number once:
              </p>
              <input
                type="text"
                required
                value={onboardName}
                onChange={(e) => setOnboardName(e.target.value)}
                placeholder="Full Name *"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="tel"
                required
                value={onboardMobile}
                onChange={(e) => setOnboardMobile(e.target.value)}
                placeholder="Mobile Number * (e.g. 9876543210)"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#002B70] text-white text-sm font-bold"
              >
                Save &amp; Open My Account
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Top Account Header + Add Fraud CTA */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#002B70] text-white flex items-center justify-center font-black text-lg">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900">
              {profile.name}
            </h1>
            <p className="text-xs text-slate-500">
              {profile.email} • Mobile: {profile.mobile} •{" "}
              <span className="text-emerald-600 font-semibold">
                Google Verified
              </span>
            </p>
            <p className="text-xs text-[#002B70] font-semibold mt-0.5">
              Anonymous Public ID:{" "}
              <span className="font-mono px-2 py-0.5 rounded-full bg-orange-50 text-[#FF7A00] border border-orange-200">
                {profile.anonymousId}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/report"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF8A50] to-[#FF5722] hover:brightness-105 text-white text-xs sm:text-sm font-bold shadow-md"
          >
            <ShieldAlert className="w-4 h-4" />
            + Add Fraud
          </Link>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "history", label: "Fraud Check History", icon: History },
          {
            id: "requests",
            label: "Request Check Submissions",
            icon: Microscope,
          },
          { id: "subscription", label: "Donation & Support", icon: Crown },
          { id: "profile", label: "Profile Details", icon: User },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as AccountTab)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-colors ${
                active
                  ? "bg-[#002B70] text-white shadow-xs"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. Fraud Check History */}
      {activeTab === "history" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg text-slate-900">
              Your Past Fraud Checks ({history.length})
            </h2>
            <Link
              href="/"
              className="text-xs font-bold text-[#FF7A00] hover:underline"
            >
              + New Scan
            </Link>
          </div>

          {history.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 bg-slate-50 rounded-2xl">
              No checks in your history yet. Scan any link, @instagram, UPI, or
              store on the homepage!
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-500">
                      {item.detectedAs} • Checked at {item.checkedAt}
                    </span>
                    <p className="font-bold text-slate-900 text-sm break-all">
                      {item.query}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <VerdictBadge verdict={item.verdict} />
                    <span className="text-sm font-black text-[#002B70]">
                      {item.trustScore}/100
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. Request Fraud Check Submissions */}
      {activeTab === "requests" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg text-slate-900">
              Request Fraud Check Submissions
            </h2>
            <Link
              href="/investigate"
              className="px-4 py-2 rounded-full bg-[#002B70] text-white text-xs font-bold"
            >
              + Request Mystery Check
            </Link>
          </div>
          <div className="space-y-3">
            {INITIAL_INVESTIGATIONS.slice(0, 3).map((req) => (
              <div
                key={req.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-slate-900 text-sm">
                    {req.target}
                  </p>
                  <p className="text-xs text-slate-500">{req.notes}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-[#002B70] uppercase">
                  {req.status.replace("_", " ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Donation & Support */}
      {activeTab === "subscription" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="font-bold text-lg text-slate-900">
            Your Donation &amp; Support Status
          </h2>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase text-[#FF7A00]">
                Current Status
              </span>
              <h3 className="text-xl font-black text-slate-900 mt-0.5">
                {isPro
                  ? "Scamoo Supporter • Ad-Free Donation Active"
                  : "Free Access (3 Checks/Day • Ad-Supported)"}
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                {isPro
                  ? "Thank you! Your donation funds daily AI servers & mystery-order scam testing."
                  : "Support Scamoo with ₹49/mo or ₹499/yr (2 Months Free) for unlimited ad-free scans."}
              </p>
            </div>
            <Link
              href="/pricing"
              className="px-5 py-2.5 rounded-full bg-gradient-to-b from-[#FF8A50] to-[#FF5722] text-white text-xs font-bold shadow-md"
            >
              {isPro ? "Manage Donation" : "Support Scamoo (Donate)"}
            </Link>
          </div>
        </div>
      )}

      {/* 4. Profile Details */}
      {activeTab === "profile" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateProfile({
              name: editName,
              email: editEmail,
              useAnonymousPublicly: editAnon,
            });
            setProfileSaved(true);
            setTimeout(() => setProfileSaved(false), 2500);
          }}
          className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 max-w-xl"
        >
          <h2 className="font-bold text-lg text-slate-900">Profile Details</h2>
          <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200 flex items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase text-[#FF7A00] block">
                Your Anonymous Profile ID
              </span>
              <span className="font-mono font-extrabold text-base text-[#002B70]">
                {profile.anonymousId}
              </span>
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={editAnon}
                onChange={(e) => setEditAnon(e.target.checked)}
                className="rounded border-slate-300"
              />
              Use Anonymous ID publicly
            </label>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Verified Mobile Number
            </label>
            <input
              type="text"
              disabled
              value={profile.mobile}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Email (Optional for Alerts)
            </label>
            <input
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#002B70] text-white text-xs font-bold"
          >
            Save Profile
          </button>
          {profileSaved && (
            <p className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              Profile updated!
            </p>
          )}
        </form>
      )}
    </div>
  );
}
