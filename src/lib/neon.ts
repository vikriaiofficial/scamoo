import { neon } from "@neondatabase/serverless";
import { S3Client } from "@aws-sdk/client-s3";

const databaseUrl = process.env.DATABASE_URL;

export const sql = databaseUrl ? neon(databaseUrl) : null;

export interface NeonStorageConfig {
  client: S3Client;
  bucket: string;
  endpoint: string;
}

/**
 * Returns an S3Client configured for Neon Object Storage,
 * or null if storage environment variables are not set yet.
 */
export function getNeonStorageConfig(): NeonStorageConfig | null {
  const endpoint =
    process.env.NEON_STORAGE_ENDPOINT || process.env.AWS_ENDPOINT_URL_S3;
  const accessKeyId =
    process.env.NEON_STORAGE_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey =
    process.env.NEON_STORAGE_SECRET_ACCESS_KEY ||
    process.env.AWS_SECRET_ACCESS_KEY;
  const region =
    process.env.NEON_STORAGE_REGION || process.env.AWS_REGION || "ap-southeast-1";
  const bucket = process.env.NEON_STORAGE_BUCKET || "scam-proofs";

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    return null;
  }

  const normalizedEndpoint = endpoint.replace(/\/+$/, "");

  const client = new S3Client({
    region,
    endpoint: normalizedEndpoint,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
    forcePathStyle: true,
  });

  return {
    client,
    bucket,
    endpoint: normalizedEndpoint,
  };
}
