import { BlobNotFoundError, get, head, put } from "@vercel/blob";
import { unstable_cache } from "next/cache";

/**
 * The live match link set from /admin.
 * Stored as one small JSON file in Vercel Blob and cached on the server,
 * so Blob is only read again after the admin saves a new link.
 */

export const LIVE_TAG = "live-link";
const BLOB_PATH = "settings/live-link.json";

export type LiveLink = { url: string; updatedAt: string | null };

const EMPTY: LiveLink = { url: "", updatedAt: null };

export function storageConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

type Access = "private" | "public";
let knownAccess: Access | null = null;

/** Works with both private and public Blob stores, and remembers which one this is. */
async function withAccess<T>(run: (access: Access) => Promise<T>): Promise<T> {
  const order: Access[] = knownAccess ? [knownAccess] : ["private", "public"];
  let firstError: unknown;
  for (const access of order) {
    try {
      const result = await run(access);
      knownAccess = access;
      return result;
    } catch (err) {
      if (err instanceof BlobNotFoundError) throw err;
      firstError ??= err;
    }
  }
  throw firstError;
}

async function fetchBlob(access: Access) {
  if (access === "private") return get(BLOB_PATH, { access, useCache: false });
  // Public blobs are CDN-cached, so read a versioned URL to always get the latest save.
  const meta = await head(BLOB_PATH);
  return get(`${meta.url}?v=${Date.now()}`, { access });
}

async function readLiveLink(): Promise<LiveLink> {
  if (!storageConfigured()) return EMPTY;
  let res: Awaited<ReturnType<typeof fetchBlob>>;
  try {
    res = await withAccess(fetchBlob);
  } catch (err) {
    if (err instanceof BlobNotFoundError) return EMPTY;
    throw err;
  }
  if (!res || res.statusCode !== 200) return EMPTY;
  const data = (await new Response(res.stream).json()) as Partial<LiveLink>;
  return {
    url: typeof data.url === "string" ? data.url : "",
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : null,
  };
}

/** Cached read. Errors are not cached, so a failed read is retried on the next request. */
export const getLiveLink = unstable_cache(readLiveLink, ["live-link-v1"], {
  tags: [LIVE_TAG],
  revalidate: 3600,
});

/** Read straight from storage, for the admin page. */
export async function getLiveLinkFresh(): Promise<LiveLink> {
  return readLiveLink();
}

export async function saveLiveLink(url: string): Promise<LiveLink> {
  const value: LiveLink = { url, updatedAt: new Date().toISOString() };
  await withAccess((access) =>
    put(BLOB_PATH, JSON.stringify(value), {
      access,
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    }),
  );
  return value;
}

/** Accepts "youtube.com/live/abc" or a full URL. Returns "" to clear, or null if invalid. */
export function normaliseLink(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const raw = input.trim();
  if (!raw) return "";
  if (raw.length > 500) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`;
  try {
    const u = new URL(withScheme);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    if (!u.hostname.includes(".")) return null;
    return u.toString();
  } catch {
    return null;
  }
}
