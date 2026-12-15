"use client";

import { useState } from "react";
import { X, Download, Copy, Check, ShieldAlert, ShieldCheck } from "lucide-react";
import type { VerdictType } from "@/data/mockScams";

interface AlertCardModalProps {
  open: boolean;
  onClose: () => void;
  target: string;
  verdict: VerdictType;
  trustScore: number;
  reportCount: number;
  headline: string;
}

export function AlertCardModal({
  open,
  onClose,
  target,
  verdict,
  trustScore,
  reportCount,
  headline,
}: AlertCardModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const shareText = `⚠️ SCAMOO ALERT: ${target}\nVerdict: ${verdict.toUpperCase()} (Trust Score: ${trustScore}/100)\n${reportCount > 0 ? `Victims Reported: ${reportCount}\n` : ""}${headline}\n\nCheck before you pay on Scamoo!`;

  function handleCopy() {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownloadPng() {
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 520;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#002B70";
    ctx.fillRect(0, 0, 900, 520);

    ctx.fillStyle = verdict === "genuine" ? "#10B981" : "#FF7A00";
    ctx.fillRect(0, 0, 900, 14);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText("scamoo  |  SAFETY ALERT CARD", 48, 76);

    ctx.fillStyle = verdict === "genuine" ? "#34D399" : "#F87171";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(
      verdict === "genuine"
        ? `VERDICT: GENUINE / SAFE (${trustScore}/100)`
        : `VERDICT: ${verdict.toUpperCase()} (${trustScore}/100)`,
      48,
      142
    );

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 34px monospace";
    ctx.fillText(target.slice(0, 38), 48, 210);

    ctx.fillStyle = "#CBD5E1";
    ctx.font = "22px sans-serif";
    const words = headline.split(" ");
    let line = "";
    let y = 275;
    for (const word of words) {
      const test = line + word + " ";
      if (ctx.measureText(test).width > 800) {
        ctx.fillText(line, 48, y);
        line = word + " ";
        y += 32;
      } else {
        line = test;
      }
    }
    ctx.fillText(line, 48, y);

    ctx.fillStyle = "#FF7A00";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText(
      reportCount > 0
        ? `${reportCount} community victims reported this scam • Stay Safe!`
        : "Verified by Scamoo AI & Community Shield",
      48,
      430
    );

    ctx.fillStyle = "#94A3B8";
    ctx.font = "18px sans-serif";
    ctx.fillText("Check links, Instagram pages, UPI & screenshots on Scamoo", 48, 475);

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `scamoo-alert-${target.replace(/[^a-z0-9]/gi, "_")}.png`;
    link.href = url;
    link.click();
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Share Scam Alert Card</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Card Preview */}
        <div className="rounded-2xl bg-gradient-to-br from-[#002B70] to-[#001D4D] text-white p-5 space-y-3 border-t-4 border-[#FF7A00]">
          <div className="flex items-center justify-between text-xs">
            <span className="font-extrabold tracking-tight text-base">
              scamoo
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full font-bold inline-flex items-center gap-1 ${
                verdict === "genuine"
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-red-500/20 text-red-300"
              }`}
            >
              {verdict === "genuine" ? (
                <ShieldCheck className="w-3.5 h-3.5" />
              ) : (
                <ShieldAlert className="w-3.5 h-3.5" />
              )}
              {verdict.toUpperCase()} • {trustScore}/100
            </span>
          </div>
          <p className="font-mono font-bold text-lg break-all">{target}</p>
          <p className="text-xs text-slate-200 leading-relaxed">{headline}</p>
          <p className="text-xs font-bold text-[#FF7A00] pt-1">
            {reportCount > 0
              ? `${reportCount} victims reported • Share to warn others!`
              : "Checked on Scamoo AI & Community Shield"}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="py-2.5 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Alert Text
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="py-2.5 px-3 rounded-xl bg-[#FF7A00] hover:bg-[#e66d00] text-white text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            Download PNG
          </button>
        </div>
      </div>
    </div>
  );
}
