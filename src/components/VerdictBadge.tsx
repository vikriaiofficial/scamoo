import { ShieldAlert, AlertTriangle, ShieldCheck } from "lucide-react";
import type { VerdictType } from "@/data/mockScams";

export function VerdictBadge({ verdict }: { verdict: VerdictType }) {
  if (verdict === "fraud") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 border border-red-200">
        <ShieldAlert className="w-3.5 h-3.5" />
        HIGH RISK FRAUD
      </span>
    );
  }
  if (verdict === "suspicious") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
        <AlertTriangle className="w-3.5 h-3.5" />
        SUSPICIOUS — BE CAREFUL
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
      <ShieldCheck className="w-3.5 h-3.5" />
      GENUINE / SAFE
    </span>
  );
}
