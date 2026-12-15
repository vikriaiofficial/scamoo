import type { ScamReport } from "@/data/mockScams";
import type { ScanHistoryItem, UserProfile } from "@/context/AuthContext";

export interface ImageAnalysisMeta {
  dhash: string;
  embedding: number[];
  ocrText: string;
  tokens: string[];
}

export interface UploadedProofMeta {
  url: string;
  dhash?: string;
  embedding?: number[];
  ocrText?: string;
  tokens?: string[];
}

export interface ImageMatchItem {
  report: ScamReport;
  imageUrl: string;
  score: number;
  matchTypes: Array<"dhash" | "pgvector" | "ocr">;
}

export interface ImageMatchResponse {
  matched: boolean;
  ocrText: string;
  tokens: string[];
  matches: ImageMatchItem[];
}

/**
 * Upload a screenshot, bill, or photo to Neon Object Storage via /api/upload.
 * Returns both the public URL and extracted image analysis (dHash, pgvector embedding, OCR).
 */
export async function uploadProofFileWithAnalysis(
  file: File
): Promise<UploadedProofMeta> {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) return { url: file.name };
    const data = (await res.json()) as {
      url?: string;
      analysis?: ImageAnalysisMeta | null;
    };

    return {
      url: data.url || file.name,
      dhash: data.analysis?.dhash,
      embedding: data.analysis?.embedding,
      ocrText: data.analysis?.ocrText,
      tokens: data.analysis?.tokens,
    };
  } catch {
    return { url: file.name };
  }
}

/**
 * Convenience wrapper returning only the uploaded URL.
 */
export async function uploadProofFile(file: File): Promise<string> {
  const res = await uploadProofFileWithAnalysis(file);
  return res.url;
}

/**
 * Match a user-uploaded image against Neon (dHash + pgvector + OCR).
 */
export async function matchImageInDb(
  file: File
): Promise<ImageMatchResponse> {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/match-image", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      return { matched: false, ocrText: "", tokens: [], matches: [] };
    }
    return (await res.json()) as ImageMatchResponse;
  } catch {
    return { matched: false, ocrText: "", tokens: [], matches: [] };
  }
}

/**
 * Save or update a user profile in Neon `profiles` table.
 */
export async function saveProfileToDb(profile: UserProfile): Promise<void> {
  if (!profile.email) return;

  try {
    await fetch("/api/profiles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
  } catch {
    // Ignore network errors on background sync
  }
}

/**
 * Save a Universal Scan entry to Neon `scan_history` table.
 */
export async function saveScanHistoryToDb(
  userEmail: string,
  item: ScanHistoryItem
): Promise<void> {
  if (!userEmail) return;

  try {
    await fetch("/api/scan-history", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userEmail, item }),
    });
  } catch {
    // Ignore network errors on background sync
  }
}

/**
 * Save a new Moo AI Scam Report to Neon `scam_reports` + `scam_report_images`.
 */
export async function saveScamReportToDb(
  report: ScamReport,
  proofUrls: string[] = [],
  proofImages: UploadedProofMeta[] = []
): Promise<void> {
  try {
    await fetch("/api/scam-reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ report, proofUrls, proofImages }),
    });
  } catch {
    // Ignore network errors on background sync
  }
}

/**
 * Fetch community fraud reports and local store reviews from their separate Neon tables.
 */
export async function fetchScamReportsFromDb(): Promise<ScamReport[]> {
  try {
    const [fraudRes, storeRes] = await Promise.all([
      fetch("/api/scam-reports", { cache: "no-store" }),
      fetch("/api/local-stores", { cache: "no-store" }),
    ]);

    const fraudData = fraudRes.ok
      ? ((await fraudRes.json()) as { reports?: ScamReport[] })
      : { reports: [] };
    const storeData = storeRes.ok
      ? ((await storeRes.json()) as { stores?: ScamReport[] })
      : { stores: [] };

    const frauds = Array.isArray(fraudData.reports) ? fraudData.reports : [];
    const stores = Array.isArray(storeData.stores) ? storeData.stores : [];
    return [...frauds, ...stores];
  } catch {
    return [];
  }
}

/**
 * Save a Local Store & After-Sales review to Neon `local_stores` table.
 */
export async function saveLocalStoreToDb(
  store: Record<string, unknown>,
  proofUrls: string[] = [],
  proofImages: UploadedProofMeta[] = []
): Promise<void> {
  try {
    await fetch("/api/local-stores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ store, proofUrls, proofImages }),
    });
  } catch {
    // Ignore network errors on background sync
  }
}

/**
 * Fetch Local Store & After-Sales reviews from Neon `local_stores` table.
 */
export async function fetchLocalStoresFromDb(): Promise<ScamReport[]> {
  try {
    const res = await fetch("/api/local-stores", { cache: "no-store" });
    if (!res.ok) return [];
    const data = (await res.json()) as { stores?: ScamReport[] };
    return Array.isArray(data.stores) ? data.stores : [];
  } catch {
    return [];
  }
}

/**
 * Poll for updates on `scam_reports` from Neon.
 */
export function subscribeToScamReports(
  onReportsUpdated: (reports: ScamReport[]) => void
): () => void {
  const intervalId = setInterval(() => {
    void fetchScamReportsFromDb().then((rows) => {
      if (rows.length > 0) {
        onReportsUpdated(rows);
      }
    });
  }, 15000);

  return () => {
    clearInterval(intervalId);
  };
}
