"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PackageCheck,
  PackageX,
  ShieldCheck,
  Microscope,
  Lock,
  FileCheck2,
  ChevronDown,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";

const FAQS = [
  {
    q: "Is checking links, Instagram pages, or UPI IDs on Scamoo free?",
    a: "Yes! Basic Universal Search checks are free. For deep domain/UPI trace reports, users can unlock them for free by watching a short 3-second sponsor ad or upgrade to an ad-free plan.",
  },
  {
    q: "Can a scammer or store owner pay Scamoo to delete a genuine report?",
    a: "Never. Scamoo follows a strict Zero Pay-to-Delete policy. Only verified evidence and official Scamoo Team re-investigations can update a listing's status.",
  },
  {
    q: "How does Scamoo verify local stores and after-sales service?",
    a: "Customers upload real bills, warranty refusals, or chat proofs. Our AI checks review authenticity and highlights recurring rude behavior, overcharging, or warranty denial.",
  },
  {
    q: "What if I already paid a scammer?",
    a: "Visit our 1930 Help page immediately for the Golden 24-Hour Recovery Kit, step-by-step bank/UPI freeze instructions, and a 1-click 1930 complaint draft generator.",
  },
];

export function HomeTrustSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16 pb-14">
      {/* 1. Ordered vs Received Visual Showcase */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
            Real Proof Before You Order
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Ordered vs Received Showcase
          </h2>
          <p className="text-sm text-slate-600">
            See real side-by-side comparisons submitted by buyers &amp; our
            mystery-order team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Fraud Example */}
          <div className="bg-white rounded-3xl border border-red-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#002B70]">
                @luxekicks_india_deals
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-100 text-red-700">
                HIGH RISK FRAUD • 47 Reports
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1 mb-1">
                  <PackageCheck className="w-3.5 h-3.5 text-[#002B70]" />
                  Shown in Ad
                </p>
                <p className="text-sm font-bold text-slate-900">
                  Branded Sneakers (₹2,499)
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200">
                <p className="text-[11px] font-bold uppercase text-red-600 flex items-center gap-1 mb-1">
                  <PackageX className="w-3.5 h-3.5" />
                  Actually Arrived
                </p>
                <p className="text-sm font-bold text-red-900">
                  ₹80 Plastic Slippers
                </p>
              </div>
            </div>
          </div>

          {/* Genuine Example */}
          <div className="bg-white rounded-3xl border border-emerald-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#002B70]">
                @urbancraft.in
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">
                SCAMOO VERIFIED • 94/100
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1 mb-1">
                  <PackageCheck className="w-3.5 h-3.5 text-[#002B70]" />
                  Ordered
                </p>
                <p className="text-sm font-bold text-slate-900">
                  Handwoven Runner (₹1,299)
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                <p className="text-[11px] font-bold uppercase text-emerald-700 flex items-center gap-1 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Actually Arrived
                </p>
                <p className="text-sm font-bold text-emerald-900">
                  Exact Match + GST Bill
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scamoo Mystery-Order Lab Timeline */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#002B70]">
              <Microscope className="w-4 h-4 text-[#FF7A00]" />
              Scamoo Mystery-Order Lab
            </span>
            <h2 className="font-serif text-3xl font-bold text-slate-900 mt-1">
              How Our Team Tests Suspicious Stores
            </h2>
          </div>
          <Link
            href="/investigate"
            className="text-xs font-bold text-[#FF7A00] hover:underline inline-flex items-center gap-1"
          >
            Request a Mystery Check <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: "Step 01",
              title: "User Requests Check",
              desc: "You submit a store, ad, or service you're unsure about.",
            },
            {
              step: "Step 02",
              title: "Anonymous Test Order",
              desc: "Scamoo places a real mystery order or audits GST & domain records.",
            },
            {
              step: "Step 03",
              title: "Delivery & Support Audit",
              desc: "We inspect product quality, invoice, and after-sales response.",
            },
            {
              step: "Step 04",
              title: "Official Verdict Published",
              desc: "Marked Scamoo Verified Safe or High Risk Fraud for everyone.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5"
            >
              <span className="text-[11px] font-extrabold uppercase text-[#FF7A00]">
                {item.step}
              </span>
              <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 100% Unbiased Trust Pledge */}
      <section className="rounded-3xl bg-[#002B70] text-white p-6 sm:p-10 space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
            Our Transparency Promise
          </span>
          <h2 className="font-serif text-3xl font-bold">
            100% Unbiased. Built on Real Proof.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: Lock,
              title: "Zero Pay-to-Delete",
              desc: "Scammers can never pay to remove verified victim reports.",
            },
            {
              icon: FileCheck2,
              title: "Proof-Backed Reviews",
              desc: "Bills, UPI receipts, and screenshots keep reports authentic.",
            },
            {
              icon: ShieldCheck,
              title: "Free Ad-Supported Access",
              desc: "Everyone can check scams for free via short sponsor messages.",
            },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-2"
              >
                <Icon className="w-5 h-5 text-[#FF7A00]" />
                <h3 className="font-bold text-base">{p.title}</h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Interactive FAQ Accordion */}
      <section className="max-w-3xl mx-auto space-y-5">
        <div className="text-center space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
            Common Questions
          </span>
          <h2 className="font-serif text-3xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-slate-900 hover:bg-slate-50"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Closing CTA Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-[#FF7A00] to-[#ff5722] text-white p-8 sm:p-10 text-center space-y-4 shadow-lg">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
          <AlertTriangle className="w-3.5 h-3.5" />
          Stay One Step Ahead of Scammers
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold">
          Don&apos;t Be the Next Victim.
        </h2>
        <p className="text-sm text-orange-50 max-w-xl mx-auto">
          Verify before you pay — or share your experience to protect thousands
          of other buyers across India.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href="#top"
            className="px-6 py-3 rounded-full bg-[#111318] hover:bg-slate-900 text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
          >
            Scan a Link or Store Now
          </a>
          <Link
            href="/report"
            className="px-6 py-3 rounded-full bg-white hover:bg-orange-50 text-[#FF5722] text-xs sm:text-sm font-bold shadow-md transition-colors"
          >
            + Report a Scam
          </Link>
        </div>
      </section>
    </div>
  );
}
