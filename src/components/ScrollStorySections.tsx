"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Users,
  ShieldCheck,
  Wallet,
  ArrowRight,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  LifeBuoy,
} from "lucide-react";

function RevealOnScroll({
  children,
  delayMs = 0,
}: {
  children: React.ReactNode;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {children}
    </div>
  );
}

/* Custom Vector SVG 1: Savings & Wallet Protection */
function SavingsVectorSvg() {
  return (
    <svg
      viewBox="0 0 360 260"
      className="w-full h-auto max-w-sm mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Wallet protected by Scamoo shield vector illustration"
    >
      <rect width="360" height="260" rx="28" fill="#FFF7ED" />
      <circle cx="290" cy="56" r="36" fill="#FFEDD5" />
      <circle cx="64" cy="210" r="28" fill="#DBEAFE" />

      {/* Wallet Card */}
      <rect
        x="56"
        y="78"
        width="200"
        height="124"
        rx="20"
        fill="#002B70"
      />
      <rect x="76" y="102" width="68" height="12" rx="6" fill="#3B82F6" opacity="0.55" />
      <text
        x="76"
        y="150"
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        ₹2.8 Cr+
      </text>
      <text
        x="76"
        y="174"
        fill="#93C5FD"
        fontSize="12"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Saved by Scamoo Users
      </text>

      {/* Protective Orange Shield */}
      <path
        d="M254 52L302 70V116C302 150 280 176 254 188C228 176 206 150 206 116V70L254 52Z"
        fill="#FF7A00"
        stroke="#FFFFFF"
        strokeWidth="6"
      />
      <path
        d="M236 118L249 131L274 104"
        stroke="#FFFFFF"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Custom Vector SVG 2: AI Engine Analysis */
function AiEngineVectorSvg() {
  return (
    <svg
      viewBox="0 0 360 260"
      className="w-full h-auto max-w-sm mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Scamoo AI scanning architecture vector illustration"
    >
      <rect width="360" height="260" rx="28" fill="#EFF6FF" />
      {/* Connection lines */}
      <path
        d="M84 82L180 130M84 178L180 130M276 82L180 130M276 178L180 130"
        stroke="#93C5FD"
        strokeWidth="3"
        strokeDasharray="6 6"
      />
      {/* Left Input Nodes */}
      <rect x="34" y="60" width="94" height="42" rx="12" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
      <text x="54" y="85" fill="#002B70" fontSize="12" fontWeight="700" fontFamily="sans-serif">
        Link / UPI
      </text>
      <rect x="34" y="156" width="94" height="42" rx="12" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
      <text x="46" y="181" fill="#002B70" fontSize="12" fontWeight="700" fontFamily="sans-serif">
        Screenshot
      </text>

      {/* Center AI Core */}
      <circle cx="180" cy="130" r="42" fill="#002B70" />
      <circle cx="180" cy="130" r="32" fill="#FF7A00" />
      <text x="166" y="136" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily="sans-serif">
        AI
      </text>

      {/* Right Output Nodes */}
      <rect x="234" y="60" width="96" height="42" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="2" />
      <text x="249" y="85" fill="#047857" fontSize="12" fontWeight="700" fontFamily="sans-serif">
        Trust Score
      </text>
      <rect x="234" y="156" width="96" height="42" rx="12" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="2" />
      <text x="250" y="181" fill="#B91C1C" fontSize="12" fontWeight="700" fontFamily="sans-serif">
        Scam Alert
      </text>
    </svg>
  );
}

/* Custom Vector SVG 3: Community Network */
function CommunityVectorSvg() {
  return (
    <svg
      viewBox="0 0 360 260"
      className="w-full h-auto max-w-sm mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Community scam reporting network vector illustration"
    >
      <rect width="360" height="260" rx="28" fill="#FEF2F2" />
      <circle cx="180" cy="130" r="76" stroke="#FECACA" strokeWidth="2" strokeDasharray="6 6" />
      <circle cx="180" cy="130" r="44" fill="#FFFFFF" stroke="#FF7A00" strokeWidth="4" />
      <text x="155" y="126" fill="#002B70" fontSize="16" fontWeight="900" fontFamily="sans-serif">
        +47
      </text>
      <text x="148" y="144" fill="#EF4444" fontSize="11" fontWeight="700" fontFamily="sans-serif">
        Victims
      </text>

      {/* Outer User Nodes */}
      <circle cx="180" cy="54" r="20" fill="#002B70" />
      <circle cx="180" cy="206" r="20" fill="#002B70" />
      <circle cx="104" cy="130" r="20" fill="#FF7A00" />
      <circle cx="256" cy="130" r="20" fill="#10B981" />

      <text x="171" y="59" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif">U1</text>
      <text x="171" y="211" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif">U2</text>
      <text x="95" y="135" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif">U3</text>
      <text x="247" y="135" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif">U4</text>
    </svg>
  );
}

export function ScrollStorySections() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16 py-14">
      {/* 1. Impact & Savings Section */}
      <RevealOnScroll>
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
              <Wallet className="w-4 h-4" />
              Why Check With Scamoo?
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Save Money &amp; Avoid Post-Payment Mental Stress
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              A 10-second check on Scamoo stops you from sending prepaid money
              to fake Instagram stores, malicious APK links, or rude local
              sellers who refuse warranty later.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200/70">
                <p className="text-2xl font-black text-[#FF7A00]">₹2.8 Cr+</p>
                <p className="text-xs font-semibold text-slate-700 mt-0.5">
                  Fraud Losses Prevented
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200/70">
                <p className="text-2xl font-black text-[#002B70]">12,480+</p>
                <p className="text-xs font-semibold text-slate-700 mt-0.5">
                  Scams Exposed Early
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <SavingsVectorSvg />
          </div>
        </div>
      </RevealOnScroll>

      {/* 2. How Scamoo AI Works (Structure) */}
      <RevealOnScroll delayMs={80}>
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <AiEngineVectorSvg />
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#002B70]">
              <Cpu className="w-4 h-4 text-[#FF7A00]" />
              How Scamoo AI Works
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              3-Layer AI + Heuristic Fraud Architecture
            </h2>
            <div className="space-y-3 pt-1">
              {[
                {
                  step: "01. Auto-Detection",
                  desc: "Paste a URL, @instagram, UPI ID, store name, or screenshot — Scamoo detects the type automatically.",
                },
                {
                  step: "02. Deep Pattern Scan",
                  desc: "AI checks domain age, fake urgency text, UPI fraud patterns, and fake 5-star review bursts.",
                },
                {
                  step: "03. Clear Verdict (0–100)",
                  desc: "Instant Trust Score with simple reasons so anyone can decide safely in seconds.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70"
                >
                  <p className="text-xs font-extrabold text-[#002B70]">
                    {s.step}
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* 3. How Community Power Works */}
      <RevealOnScroll delayMs={80}>
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
              <Users className="w-4 h-4" />
              How Community Power Works
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Real Victims. Real Proof. Zero Fake Hype.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              When one person gets cheated, they upload{" "}
              <strong>Ordered vs Received</strong> photos, UPI receipts, or
              local store bills. When 10+ people click{" "}
              <strong>&ldquo;Same Scam (+1)&rdquo;</strong>, Scamoo alerts every
              future buyer automatically.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/report"
                className="px-5 py-2.5 rounded-full bg-[#002B70] hover:bg-[#001d4d] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                Add Fraud with Moo AI <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="#top"
                className="px-5 py-2.5 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold"
              >
                Scan Anything Now
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <CommunityVectorSvg />
          </div>
        </div>
      </RevealOnScroll>

      {/* 4. User Benefits Grid */}
      <RevealOnScroll delayMs={80}>
        <div id="benefits" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
              <Sparkles className="w-3.5 h-3.5" />
              Your Benefits on Scamoo
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
              Built to Protect Every Rupee &amp; Your Peace of Mind
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: ShieldCheck,
                color: "bg-emerald-50 text-emerald-600",
                title: "Safe Prepaid Buying",
                desc: "Know if an Instagram store or link is genuine before paying UPI.",
              },
              {
                icon: HeartHandshake,
                color: "bg-orange-50 text-[#FF7A00]",
                title: "Avoid Rude Sellers",
                desc: "Check after-sales service & owner behavior before visiting local shops.",
              },
              {
                icon: CheckCircle2,
                color: "bg-blue-50 text-[#002B70]",
                title: "Mystery Test Orders",
                desc: "Ask the Scamoo team to test-order or research a suspicious brand.",
              },
              {
                icon: LifeBuoy,
                color: "bg-red-50 text-red-600",
                title: "1930 Recovery Kit",
                desc: "Instant complaint draft & bank freeze steps if you already paid.",
              },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3"
                >
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center ${b.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">
                    {b.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}
