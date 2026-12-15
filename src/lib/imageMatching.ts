import sharp from "sharp";
import Tesseract from "tesseract.js";

export interface ImageAnalysisResult {
  dhash: string;
  embedding: number[];
  ocrText: string;
  tokens: string[];
}

/**
 * 1. Perceptual Difference Hash (64-bit dHash as 16-char hex).
 * Resilient to resizing, WhatsApp compression, and minor color shifts.
 */
export async function computeDHash(buffer: Buffer): Promise<string> {
  const { data } = await sharp(buffer)
    .grayscale()
    .resize(9, 8, { fit: "fill" })
    .raw()
    .toBuffer({ resolveWithObject: true });

  let hash = BigInt(0);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const left = data[y * 9 + x];
      const right = data[y * 9 + x + 1];
      if (left > right) {
        const bitIndex = BigInt(y * 8 + x);
        hash |= BigInt(1) << bitIndex;
      }
    }
  }

  return hash.toString(16).padStart(16, "0");
}

/**
 * Returns similarity in [0, 1] between two 16-char hex dHashes.
 */
export function dHashSimilarity(hexA: string, hexB: string): number {
  if (!hexA || !hexB || hexA.length !== 16 || hexB.length !== 16) return 0;
  try {
    let xor = BigInt(`0x${hexA}`) ^ BigInt(`0x${hexB}`);
    let diffBits = 0;
    while (xor > BigInt(0)) {
      diffBits += Number(xor & BigInt(1));
      xor >>= BigInt(1);
    }
    return (64 - diffBits) / 64;
  } catch {
    return 0;
  }
}

/**
 * 2. 64-dimensional L2-normalized visual descriptor for pgvector cosine similarity:
 * - 4x4 spatial RGB averages (48 dims)
 * - 16-bin luminance histogram (16 dims)
 */
export async function computeVisualEmbedding(buffer: Buffer): Promise<number[]> {
  const size = 32;
  const { data } = await sharp(buffer)
    .removeAlpha()
    .resize(size, size, { fit: "fill" })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const gridSize = 4;
  const cellSize = size / gridSize;
  const gridSums = new Array<number>(gridSize * gridSize * 3).fill(0);
  const gridCounts = new Array<number>(gridSize * gridSize).fill(0);
  const lumHist = new Array<number>(16).fill(0);

  const totalPixels = size * size;
  for (let y = 0; y < size; y++) {
    const gy = Math.floor(y / cellSize);
    for (let x = 0; x < size; x++) {
      const gx = Math.floor(x / cellSize);
      const cellIdx = gy * gridSize + gx;
      const pxIdx = (y * size + x) * 3;

      const r = data[pxIdx] / 255;
      const g = data[pxIdx + 1] / 255;
      const b = data[pxIdx + 2] / 255;

      gridSums[cellIdx * 3] += r;
      gridSums[cellIdx * 3 + 1] += g;
      gridSums[cellIdx * 3 + 2] += b;
      gridCounts[cellIdx] += 1;

      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const bin = Math.min(15, Math.floor(lum * 16));
      lumHist[bin] += 1;
    }
  }

  const vec: number[] = [];
  for (let i = 0; i < gridSize * gridSize; i++) {
    const count = gridCounts[i] || 1;
    vec.push(gridSums[i * 3] / count);
    vec.push(gridSums[i * 3 + 1] / count);
    vec.push(gridSums[i * 3 + 2] / count);
  }
  for (let i = 0; i < 16; i++) {
    vec.push(lumHist[i] / totalPixels);
  }

  const norm = Math.sqrt(vec.reduce((sum, v) => sum + v * v, 0)) || 1;
  return vec.map((v) => Number((v / norm).toFixed(6)));
}

export function formatPgVector(vec: number[]): string {
  return `[${vec.join(",")}]`;
}

/**
 * Extract high-signal scam identifiers (UPI IDs, URLs, phones, @handles) from OCR text.
 */
export function extractScamTokens(text: string): string[] {
  if (!text) return [];
  const patterns = [
    /[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+/g,
    /https?:\/\/[^\s"'<>]+/gi,
    /\b[a-zA-Z0-9-]+\.(?:com|in|co|org|net|shop|store|xyz|info|online|site)\b/gi,
    /(?:\+91[\s-]?)?[6-9]\d{9}\b/g,
    /@[a-zA-Z0-9._]{3,}/g,
  ];

  const found = new Set<string>();
  for (const regex of patterns) {
    const matches = text.match(regex);
    if (matches) {
      for (const m of matches) {
        const clean = m.trim().toLowerCase();
        if (clean.length >= 4) found.add(clean);
      }
    }
  }
  return Array.from(found).slice(0, 25);
}

/**
 * 3. OCR text extraction from screenshot:
 * - Uses Gemini Vision if GEMINI_API_KEY is configured
 * - Falls back to local Tesseract.js OCR otherwise
 */
export async function extractOcrText(
  buffer: Buffer,
  mimeType = "image/png"
): Promise<{ text: string; tokens: string[] }> {
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: "Extract all visible text, UPI IDs, URLs, domain names, phone numbers, and @handles from this screenshot. Return plain text only.",
                  },
                  {
                    inline_data: {
                      mime_type: mimeType,
                      data: buffer.toString("base64"),
                    },
                  },
                ],
              },
            ],
          }),
        }
      );

      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: Array<{
            content?: { parts?: Array<{ text?: string }> };
          }>;
        };
        const text =
          data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";
        if (text) {
          return { text, tokens: extractScamTokens(text) };
        }
      }
    } catch {
      // Fall through to local Tesseract OCR
    }
  }

  try {
    const preprocessed = await sharp(buffer)
      .grayscale()
      .normalize()
      .png()
      .toBuffer();

    const ocrPromise = Tesseract.recognize(preprocessed, "eng").then(
      (result) => result.data.text || ""
    );

    const timeoutPromise = new Promise<string>((resolve) =>
      setTimeout(() => resolve(""), 8000)
    );

    const text = (await Promise.race([ocrPromise, timeoutPromise])).trim();
    return { text, tokens: extractScamTokens(text) };
  } catch {
    return { text: "", tokens: [] };
  }
}

export async function analyzeImageBuffer(
  buffer: Buffer,
  mimeType = "image/png"
): Promise<ImageAnalysisResult> {
  const [dhash, embedding, ocr] = await Promise.all([
    computeDHash(buffer),
    computeVisualEmbedding(buffer),
    extractOcrText(buffer, mimeType),
  ]);

  return {
    dhash,
    embedding,
    ocrText: ocr.text,
    tokens: ocr.tokens,
  };
}
