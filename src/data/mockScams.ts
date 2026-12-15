export type ScamCategory =
  | "instagram"
  | "link"
  | "product"
  | "chitfund"
  | "person"
  | "upi"
  | "service_review";

export type VerdictType = "fraud" | "suspicious" | "genuine";

export interface ScamReport {
  id: string;
  title: string;
  target: string;
  category: ScamCategory;
  verdict: VerdictType;
  trustScore: number;
  reportCount: number;
  amountLostAvg: string;
  highlightedReason: string;
  summary: string;
  orderedItem?: string;
  receivedItem?: string;
  aiSignals: string[];
  scamooVerified?: boolean;
  scamooNote?: string;
  afterSalesRating?: string;
  ownerBehavior?: string;
  reviewAuthenticity?: string;
  reportedBy: string;
  createdAt: string;
}

export interface InvestigationRequest {
  id: string;
  target: string;
  category: ScamCategory;
  requestType: "research" | "test_order" | "service_check";
  status: "pending" | "in_progress" | "completed";
  requestedBy: string;
  upvotes: number;
  submittedAt: string;
  notes: string;
  verdict?: VerdictType;
  officialFinding?: string;
}

export const CATEGORY_LABELS: Record<ScamCategory, string> = {
  instagram: "Instagram Page / Ad",
  link: "Website / App Link",
  product: "Ordered vs Received",
  chitfund: "Chitfund / Investment",
  person: "Fraud Person / Service",
  upi: "UPI ID / Phone Scam",
  service_review: "Local Store & After-Sales",
};

export const INITIAL_REPORTS: ScamReport[] = [
  {
    id: "rep-1",
    title: "Fake Sneaker Store — Sent Cheap Slippers Instead of Shoes",
    target: "@luxekicks_india_deals",
    category: "instagram",
    verdict: "fraud",
    trustScore: 12,
    reportCount: 47,
    amountLostAvg: "₹2,499",
    highlightedReason: "47 users reported: Prepaid orders receive wrong/cheap items & account blocks buyers",
    summary:
      "Runs sponsored Instagram Reels showing branded sneakers at 80% off. Only accepts UPI prepaid or fake COD verification fee. Victims receive worn-out plastic slippers.",
    orderedItem: "Nike Air Retro High (Shown in Reel — ₹2,499)",
    receivedItem: "Unbranded ₹80 plastic flip-flops in a torn polybag",
    aiSignals: [
      "Comments disabled on all recent Instagram posts",
      "Unrealistic 80% discount on high-demand footwear",
      "47 matching victim screenshots uploaded in last 14 days",
    ],
    scamooVerified: true,
    scamooNote:
      "Scamoo Investigation Team placed a test order on Nov 24. Received wrong item and seller blocked our test account.",
    reportedBy: "Aarav K. + 46 others",
    createdAt: "2 hours ago",
  },
  {
    id: "rep-2",
    title: "Instant KYC Update & Reward APK Phishing Link",
    target: "https://instant-kyc-reward-app.xyz",
    category: "link",
    verdict: "fraud",
    trustScore: 6,
    reportCount: 112,
    amountLostAvg: "₹18,500",
    highlightedReason: "112 users flagged: Malicious APK steals OTP & banking SMS",
    summary:
      "Sent via WhatsApp & SMS claiming your bank reward points expire tonight. Asks users to download a third-party .apk file outside Google Play Store.",
    aiSignals: [
      "Domain registered 4 days ago (.xyz TLD)",
      "Mimics major bank branding with typosquatting",
      "Prompts direct .apk sideloading (High malware risk)",
    ],
    scamooVerified: true,
    scamooNote:
      "Confirmed phishing + Android spyware dropper by Scamoo Security Lab.",
    reportedBy: "Priya M. + 111 others",
    createdAt: "5 hours ago",
  },
  {
    id: "rep-3",
    title: "DhanVriddhi Daily 2x Chitfund & Telegram Group",
    target: "DhanVriddhi Chitfund Scheme",
    category: "chitfund",
    verdict: "fraud",
    trustScore: 9,
    reportCount: 64,
    amountLostAvg: "₹15,000",
    highlightedReason: "64 users reported: Initial small payout given, then big deposit frozen",
    summary:
      "Promises 2x returns in 15 days via WhatsApp & Telegram groups. Pays out ₹500 on first deposit to build trust, then locks withdrawals once ₹10,000+ is deposited.",
    aiSignals: [
      "Guaranteed 100% return in 15 days (Classic Ponzi pattern)",
      "No SEBI / RBI / Registrar of Chits registration ID",
      "Fake payout screenshots recycled across multiple groups",
    ],
    reportedBy: "Rohan S. + 63 others",
    createdAt: "1 day ago",
  },
  {
    id: "rep-4",
    title: "Advance-Fee AC & Appliance Repair Agent",
    target: "Rahul Verma (+91 98XXX-XX412)",
    category: "person",
    verdict: "fraud",
    trustScore: 18,
    reportCount: 19,
    amountLostAvg: "₹1,500",
    highlightedReason: "19 people reported: Collects ₹1,500 parts advance via UPI and disappears",
    summary:
      "Lists local appliance repair numbers on classifieds. Visits or calls, asks for ₹1,500 advance for compressor/spare parts via UPI, then switches off phone.",
    aiSignals: [
      "19 independent UPI payment receipts matched to same handle",
      "Multiple phone numbers linked to identical scam script",
    ],
    reportedBy: "Sneha D. + 18 others",
    createdAt: "2 days ago",
  },
  {
    id: "rep-5",
    title: "UrbanCraft Handloom Studio — Mystery Order Tested",
    target: "@urbancraft.in",
    category: "product",
    verdict: "genuine",
    trustScore: 94,
    reportCount: 0,
    amountLostAvg: "₹0",
    highlightedReason: "Scamoo Verified Safe: Mystery test order delivered genuine product on time",
    summary:
      "Users asked Scamoo to verify this Instagram decor store before ordering. Our team placed an anonymous test order and verified GST, tracking, and quality.",
    orderedItem: "Handwoven Cotton Table Runner (₹1,299)",
    receivedItem: "Exact matching handwoven runner with GST invoice in 4 days",
    aiSignals: [
      "Active GSTIN & verified business domain (4+ years old)",
      "Real customer tagged photos & responsive support",
      "0 scam reports in Scamoo database",
    ],
    scamooVerified: true,
    scamooNote:
      "Passed Scamoo Mystery Order Check. Safe to buy with standard COD or UPI.",
    reportedBy: "Scamoo Verification Team",
    createdAt: "3 days ago",
  },
  {
    id: "rep-6",
    title: "Advance-Fee UPI Handle Linked to Fake Flat & Job Listings",
    target: "rahul.repair99@okaxis",
    category: "upi",
    verdict: "fraud",
    trustScore: 11,
    reportCount: 31,
    amountLostAvg: "₹2,000",
    highlightedReason:
      "31 users reported this UPI ID for collecting booking/visiting advances and blocking callers",
    summary:
      "Scammer asks victims to pay ₹1,500–₹2,500 'gate pass' or 'service advance' on rahul.repair99@okaxis before visiting, then stops responding.",
    aiSignals: [
      "31 independent UPI transaction IDs reported against this VPA",
      "Linked to 4 rotating mobile numbers on classifieds",
    ],
    scamooVerified: true,
    scamooNote:
      "Flagged in Scamoo UPI Threat Registry. Do not send advance money.",
    reportedBy: "Manish G. + 30 others",
    createdAt: "4 hours ago",
  },
  {
    id: "rep-7",
    title: "Shree Ganesh Electronics — Refuses After-Sales & Rude Owner",
    target: "Shree Ganesh Electronics (Local Store)",
    category: "service_review",
    verdict: "suspicious",
    trustScore: 28,
    reportCount: 24,
    amountLostAvg: "₹3,200",
    highlightedReason:
      "24 customers reported post-purchase harassment: refuses warranty service, speaks rudely, and overcharges on installation",
    summary:
      "Very polite before billing, but once payment is done, owner refuses warranty replacement for defective appliances and argues rudely. Local buyers also reported hidden ₹1,800 installation overcharging.",
    aiSignals: [
      "24 bill-verified customer complaints about after-sales refusal",
      "Pattern of fake 5-star reviews posted in bursts vs genuine 1-star bill proofs",
      "Recurring complaint: Rude owner behavior & overcharging above MRP",
    ],
    afterSalesRating: "1.2 / 5 (Poor Support)",
    ownerBehavior: "Rude / Aggressive after payment",
    reviewAuthenticity: "42% of 5-star reviews flagged as suspicious",
    reportedBy: "Kunal P. + 23 others",
    createdAt: "6 hours ago",
  },
];

export interface SafeStore {
  id: string;
  name: string;
  handle: string;
  category: string;
  trustScore: number;
  verifiedDate: string;
  mysteryOrderSummary: string;
}

export const SAFE_STORES: SafeStore[] = [
  {
    id: "safe-1",
    name: "UrbanCraft Handloom Studio",
    handle: "@urbancraft.in",
    category: "Home Decor & Handloom",
    trustScore: 94,
    verifiedDate: "Verified Dec 2026",
    mysteryOrderSummary:
      "Mystery order ₹1,299 delivered in 4 days with valid GST invoice and exact product match.",
  },
  {
    id: "safe-2",
    name: "KalaKriti Silverware",
    handle: "@kalakriti.silver",
    category: "Jewelry & Gifting",
    trustScore: 96,
    verifiedDate: "Verified Nov 2026",
    mysteryOrderSummary:
      "Hallmark authenticity verified + 7-day return policy tested by Scamoo team.",
  },
  {
    id: "safe-3",
    name: "FreshRoast Estate Coffee",
    handle: "https://freshroastestate.in",
    category: "Food & Beverage",
    trustScore: 92,
    verifiedDate: "Verified Nov 2026",
    mysteryOrderSummary:
      "Domain age 5+ years, verified FSSAI license, and timely prepaid delivery.",
  },
];

export const INITIAL_INVESTIGATIONS: InvestigationRequest[] = [
  {
    id: "inv-101",
    target: "@glambox_official_sale",
    category: "instagram",
    requestType: "test_order",
    status: "in_progress",
    requestedBy: "Kiran P.",
    upvotes: 28,
    submittedAt: "Yesterday",
    notes:
      "Running ads for Dyson-style hair dryers at ₹1,999. 28 users want Scamoo to place a test order before buying.",
  },
  {
    id: "inv-102",
    target: "https://quickloan-approval-24x7.in",
    category: "link",
    requestType: "research",
    status: "pending",
    requestedBy: "Vikram T.",
    upvotes: 14,
    submittedAt: "6 hours ago",
    notes:
      "Asking for ₹499 processing fee before disbursing ₹50,000 instant loan. Needs domain & NBFC verification.",
  },
  {
    id: "inv-103",
    target: "@urbancraft.in",
    category: "product",
    requestType: "test_order",
    status: "completed",
    requestedBy: "Meera N.",
    upvotes: 41,
    submittedAt: "5 days ago",
    notes: "Wanted confirmation on product quality and delivery authenticity.",
    verdict: "genuine",
    officialFinding:
      "Scamoo placed a ₹1,299 mystery order. Genuine product arrived in 4 days with valid GST invoice.",
  },
  {
    id: "inv-104",
    target: "MetroSkill Job Placement Agency",
    category: "person",
    requestType: "service_check",
    status: "completed",
    requestedBy: "Siddharth R.",
    upvotes: 53,
    submittedAt: "1 week ago",
    notes: "Charging ₹3,500 registration fee for guaranteed IT interviews.",
    verdict: "fraud",
    officialFinding:
      "Scamoo undercover check confirmed fake office address and non-existent partner companies. Marked High Risk Fraud.",
  },
];
