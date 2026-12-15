import Link from "next/link";
import { ShieldCheck, Bot, Microscope, Users, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
          <ShieldCheck className="w-4 h-4" />
          Our Mission
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900">
          About Scamoo
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Scamoo is built to protect everyday online shoppers and UPI users
          from fake Instagram stores, phishing links, malicious APKs, chitfund
          traps, and rude local sellers who refuse after-sales support.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-2.5">
          <Bot className="w-6 h-6 text-[#FF7A00]" />
          <h2 className="font-bold text-slate-900">Moo AI Intelligence</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Auto-detects links, @handles, UPI IDs, stores, and screenshots to
            flag urgency traps and suspicious patterns in seconds.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-2.5">
          <Users className="w-6 h-6 text-[#002B70]" />
          <h2 className="font-bold text-slate-900">Anonymous Community</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Victims share Ordered vs Received photos and bills under safe
            Anonymous Profile IDs so scammers cannot harass reporters.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-2.5">
          <Microscope className="w-6 h-6 text-emerald-600" />
          <h2 className="font-bold text-slate-900">Mystery-Order Lab</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            When users aren&apos;t sure about a store, our team places real
            anonymous test orders and publishes an official verdict.
          </p>
        </div>
      </div>

      <div className="rounded-3xl bg-[#002B70] text-white p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-lg">Want to support our mission?</h2>
          <p className="text-xs text-blue-100 mt-1">
            Help fund daily AI servers and mystery-order scam testing.
          </p>
        </div>
        <Link
          href="/pricing"
          className="px-5 py-2.5 rounded-full bg-[#FF7A00] hover:bg-[#e66d00] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
        >
          Support Scamoo <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
