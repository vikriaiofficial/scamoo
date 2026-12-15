"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X,
  ShieldCheck,
  Globe,
  ChevronDown,
  User,
  ShieldAlert,
  LogIn,
} from "lucide-react";
import { useState } from "react";
import { useLanguage, type LangCode } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { GoogleSignInButton } from "./GoogleSignInButton";

const NAV_ITEMS = [
  { href: "/", label: "Scan" },
  { href: "/investigate", label: "Ask Scamoo" },
  { href: "/help", label: "1930 Help" },
];

const LANGS: { code: LangCode; label: string; full: string }[] = [
  { code: "en", label: "EN", full: "English" },
  { code: "mr", label: "मराठी", full: "मराठी" },
  { code: "hi", label: "हिंदी", full: "हिंदी" },
];

export function Navbar() {
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [googleEmail, setGoogleEmail] = useState("tumok.user@gmail.com");
  const [onboardName, setOnboardName] = useState("Tumok");
  const [onboardMobile, setOnboardMobile] = useState("");
  const { lang, setLang } = useLanguage();
  const {
    user,
    pendingGoogleUser,
    signInWithFirebaseGoogle,
    completeOnboarding,
    cancelOnboarding,
  } = useAuth();
  const currentLang = LANGS.find((l) => l.code === lang) || LANGS[0];

  async function handleGoogleClick() {
    const immediate = await signInWithFirebaseGoogle(googleEmail);
    if (immediate) {
      setLoginOpen(false);
    } else {
      setOnboardName(googleEmail.split("@")[0] || "User");
    }
  }

  function handleOnboardingSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!onboardName.trim() || !onboardMobile.trim()) return;
    completeOnboarding(onboardName, onboardMobile);
    setLoginOpen(false);
    setOnboardMobile("");
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FFFBF7]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
          {/* Left: Medium Transparent Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/scamoo-logo.png"
              alt="Scamoo Logo"
              width={188}
              height={28}
              className="h-6 sm:h-7 w-auto object-contain"
              priority
            />
          </Link>

          {/* Center: Clean Minimal Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "text-[#002B70] font-semibold"
                      : "text-slate-700 hover:text-[#FF7A00]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Language Dropdown (always) + Add Fraud & Login/Account (desktop only) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                aria-label="Select language"
              >
                <Globe className="w-3.5 h-3.5 text-[#002B70]" />
                <span>{currentLang.label}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-36 rounded-2xl bg-white border border-slate-200 shadow-lg py-1.5 z-50">
                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 text-left text-xs font-semibold flex items-center justify-between hover:bg-orange-50 transition-colors ${
                        lang === l.code
                          ? "text-[#FF7A00] bg-orange-50/60"
                          : "text-slate-700"
                      }`}
                    >
                      <span>{l.full}</span>
                      <span className="text-[10px] text-slate-400 uppercase">
                        {l.code}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <Link
                href="/report"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-b from-[#FF8A50] to-[#FF5722] hover:brightness-105 text-white text-xs font-semibold shadow-[0_6px_18px_-4px_rgba(255,87,34,0.45)] whitespace-nowrap transition-all"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Add Fraud</span>
              </Link>

              {user ? (
                <Link
                  href="/account"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#002B70] hover:bg-[#001d4d] text-white text-xs font-semibold whitespace-nowrap transition-colors"
                >
                  <User className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>My Account ({user})</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setLoginOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#002B70]" />
                  <span>Login</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Google Sign-In & First-Time Onboarding Modal */}
      {loginOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#FF7A00]" />
                <h3 className="font-bold text-slate-900">
                  {pendingGoogleUser
                    ? "Complete Your Profile"
                    : "Sign in to Scamoo"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLoginOpen(false);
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
                  Sign in instantly with Google — no SMS OTP needed.
                </p>
                <input
                  type="email"
                  value={googleEmail}
                  onChange={(e) => setGoogleEmail(e.target.value)}
                  placeholder="Google email (e.g. name@gmail.com)"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
                />
                <GoogleSignInButton onClick={handleGoogleClick} />
              </div>
            ) : (
              <form onSubmit={handleOnboardingSubmit} className="space-y-3">
                <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                  Signed in with Google ({pendingGoogleUser.email}). Enter your
                  name &amp; mobile number once to continue:
                </p>
                <input
                  type="text"
                  required
                  value={onboardName}
                  onChange={(e) => setOnboardName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
                />
                <input
                  type="tel"
                  required
                  value={onboardMobile}
                  onChange={(e) => setOnboardMobile(e.target.value)}
                  placeholder="Mobile Number * (e.g. 9876543210)"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gradient-to-b from-[#FF8A50] to-[#FF5722] text-white text-sm font-bold shadow-md"
                >
                  Save &amp; Continue
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
