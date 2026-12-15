"use client";

import { useState } from "react";
import {
  PhoneCall,
  Copy,
  Check,
  MessageSquare,
  Globe,
  ShieldAlert,
} from "lucide-react";

export default function HelpPage() {
  const [target, setTarget] = useState("");
  const [amount, setAmount] = useState("");
  const [utr, setUtr] = useState("");
  const [copied, setCopied] = useState(false);

  const complaintText = `Cyber Fraud Complaint Summary:
- Scammer / Handle / UPI: ${target || "[Enter Scammer Handle / UPI]"}
- Amount Lost: ${amount || "[Enter Amount]"}
- UPI / Bank Reference (UTR): ${utr || "[Enter UTR Number]"}
- Incident: Fraudulent transaction / non-delivery / advance-fee scam. Requesting immediate lien/freeze on beneficiary account under 1930 Cyber Crime reporting.`;

  function copyDraft() {
    navigator.clipboard.writeText(complaintText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
          <ShieldAlert className="w-4 h-4" />
          Golden 24-Hour Recovery Kit
        </span>
        <h1 className="text-3xl font-black text-slate-900 mt-1">
          Already Scammed? Act Fast.
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Follow these immediate steps to freeze the scammer&apos;s bank/UPI
          account, plus connect with Scamoo&apos;s WhatsApp Bot &amp; Browser
          Shield.
        </p>
      </div>

      {/* 1930 Steps + Auto Complaint Generator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-slate-900">
                Call 1930 Immediately
              </h2>
              <p className="text-xs text-slate-500">
                National Cyber Crime Helpline (India)
              </p>
            </div>
          </div>

          <ol className="space-y-3 text-sm text-slate-700 list-decimal list-inside">
            <li>
              Dial <strong>1930</strong> within 2 hours of payment to put a
              temporary freeze on the scammer&apos;s UPI/bank account.
            </li>
            <li>
              File the full complaint on{" "}
              <span className="font-mono text-[#002B70]">
                cybercrime.gov.in
              </span>{" "}
              with your UTR number and screenshots.
            </li>
            <li>
              Raise a <strong>UPI Dispute / Chargeback</strong> in your
              GPay/PhonePe/Bank app and upload the 1930 acknowledgement.
            </li>
            <li>
              Report the handle/UPI on <strong>Scamoo</strong> so others
              don&apos;t fall for it next.
            </li>
          </ol>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="font-bold text-lg text-slate-900">
            1-Click Complaint Draft Generator
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="Scammer UPI / Handle"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount (e.g. ₹2,500)"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="text"
              value={utr}
              onChange={(e) => setUtr(e.target.value)}
              placeholder="UPI UTR / Ref No."
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <pre className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 whitespace-pre-wrap font-mono leading-relaxed">
            {complaintText}
          </pre>

          <button
            type="button"
            onClick={copyDraft}
            className="px-5 py-2.5 rounded-xl bg-[#002B70] hover:bg-[#001d4d] text-white text-xs font-semibold inline-flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                Copied Complaint Draft!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Draft for 1930 / Bank
              </>
            )}
          </button>
        </div>
      </div>

      {/* WhatsApp Bot + Browser Extension Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg text-slate-900">
            Scamoo WhatsApp &amp; Telegram Bot (Coming Soon)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Forward any suspicious message, link, UPI ID, or screenshot directly
            to Scamoo on WhatsApp and get an instant Safe/Fraud reply in 5
            seconds.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#002B70] flex items-center justify-center">
            <Globe className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg text-slate-900">
            Scamoo Browser Shield Extension (Coming Soon)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Automatically displays a Green/Red Scamoo Trust Badge whenever you
            visit an online store, payment link, or Instagram web profile.
          </p>
        </div>
      </div>
    </div>
  );
}
