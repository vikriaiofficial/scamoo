import {
  INITIAL_REPORTS,
  CATEGORY_LABELS,
  type ScamCategory,
  type ScamReport,
} from "@/data/mockScams";

export interface MooAgentAnalysis {
  category: ScamCategory;
  target: string;
  amount: string;
  symptoms: string[];
  similarMatches: {
    report: ScamReport;
    matchedSymptoms: string[];
    matchScore: number;
  }[];
  isNewScam: boolean;
}

const SYMPTOM_RULES: { label: string; keywords: string[] }[] = [
  {
    label: "Prepaid UPI / Advance Fee Demanded",
    keywords: ["upi", "advance", "prepaid", "booking fee", "processing fee", "pay first"],
  },
  {
    label: "Wrong / Fake Product Delivered (Ordered vs Received)",
    keywords: ["slipper", "wrong", "fake", "ordered", "received", "parcel", "box", "shoe", "watch"],
  },
  {
    label: "Blocked / Stopped Responding After Payment",
    keywords: ["block", "blocked", "switch off", "no reply", "disappear", "ignored"],
  },
  {
    label: "Refuses Warranty / Rude Owner Behavior",
    keywords: ["warranty", "rude", "store", "shop", "overcharg", "harass", "service"],
  },
  {
    label: "Unrealistic 2x Returns / Chitfund Trap",
    keywords: ["2x", "double", "chit", "fund", "invest", "return", "profit"],
  },
  {
    label: "Suspicious Link / APK / KYC Urgency",
    keywords: ["http", ".xyz", "apk", "kyc", "link", "click", "expire"],
  },
];

export function extractSymptoms(text: string): string[] {
  const lower = text.toLowerCase();
  const found = SYMPTOM_RULES.filter((rule) =>
    rule.keywords.some((kw) => lower.includes(kw))
  ).map((r) => r.label);

  if (found.length === 0) {
    found.push("Unverified seller / suspicious payment request");
  }
  return found;
}

export function runLightweightMooAgent(
  text: string,
  customReports: ScamReport[] = []
): MooAgentAnalysis {
  const lower = text.toLowerCase();

  let category: ScamCategory = "person";
  if (
    lower.includes("@") &&
    !lower.includes("@ok") &&
    !lower.includes("@ybl") &&
    !lower.includes("@paytm") &&
    !lower.includes("@upi")
  ) {
    category = "instagram";
  } else if (
    lower.includes("@ok") ||
    lower.includes("@ybl") ||
    lower.includes("@paytm") ||
    lower.includes("@upi") ||
    lower.includes("upi")
  ) {
    category = "upi";
  } else if (
    lower.includes("http") ||
    lower.includes(".com") ||
    lower.includes(".xyz") ||
    lower.includes(".in") ||
    lower.includes("apk") ||
    lower.includes("link")
  ) {
    category = "link";
  } else if (
    lower.includes("chit") ||
    lower.includes("fund") ||
    lower.includes("invest") ||
    lower.includes("2x")
  ) {
    category = "chitfund";
  } else if (
    lower.includes("store") ||
    lower.includes("shop") ||
    lower.includes("warranty") ||
    lower.includes("rude") ||
    lower.includes("service")
  ) {
    category = "service_review";
  } else if (
    lower.includes("order") ||
    lower.includes("received") ||
    lower.includes("parcel") ||
    lower.includes("product")
  ) {
    category = "product";
  }

  const handleMatch = text.match(/@[a-zA-Z0-9._]+/);
  const urlMatch = text.match(/https?:\/\/[^\s]+/i);
  const amountMatch = text.match(/(?:₹|rs\.?\s?)\s?[\d,]+/i);

  const target =
    urlMatch?.[0] ||
    handleMatch?.[0] ||
    (category === "service_review"
      ? "Reported Local Store / Service"
      : "Reported Entity");

  const amount = amountMatch?.[0] || "Not specified";
  const symptoms = extractSymptoms(text);

  // Lightweight DB similarity matching (no heavy LLM needed)
  const allReports = [...INITIAL_REPORTS, ...customReports].filter(
    (r) => r.verdict !== "genuine"
  );

  const similarMatches = allReports
    .map((report) => {
      const reportText =
        `${report.target} ${report.title} ${report.summary} ${report.aiSignals.join(" ")}`.toLowerCase();
      const reportSymptoms = extractSymptoms(reportText);
      const overlap = symptoms.filter((s) => reportSymptoms.includes(s));

      let score = overlap.length * 30;
      if (report.category === category) score += 25;
      if (
        target !== "Reported Entity" &&
        report.target.toLowerCase().includes(target.toLowerCase())
      ) {
        score += 45;
      }

      return {
        report,
        matchedSymptoms: overlap.length > 0 ? overlap : [CATEGORY_LABELS[report.category]],
        matchScore: Math.min(99, score),
      };
    })
    .filter((m) => m.matchScore >= 45)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 2);

  return {
    category,
    target,
    amount,
    symptoms,
    similarMatches,
    isNewScam: similarMatches.length === 0,
  };
}
