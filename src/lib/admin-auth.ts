import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * One shared admin password, set as ADMIN_PASSWORD in the hosting environment.
 * After login the browser gets a signed, HttpOnly cookie valid for 7 days.
 * Changing ADMIN_PASSWORD logs every session out.
 */

const COOKIE = "rc_admin";
const MAX_AGE = 60 * 60 * 24 * 7;

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function signingKey(): Buffer | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return createHash("sha256")
    .update(`rc-admin-session:${process.env.ADMIN_SECRET ?? ""}:${password}`)
    .digest();
}

function sign(exp: number, key: Buffer): string {
  return createHmac("sha256", key).update(String(exp)).digest("base64url");
}

export function passwordMatches(input: unknown): boolean {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || typeof input !== "string") return false;
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(password).digest();
  return timingSafeEqual(a, b);
}

export async function startSession(): Promise<void> {
  const key = signingKey();
  if (!key) return;
  const exp = Date.now() + MAX_AGE * 1000;
  (await cookies()).set(COOKIE, `${exp}.${sign(exp, key)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession(): Promise<void> {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  const key = signingKey();
  if (!key) return false;
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const [expPart, sig] = token.split(".");
  const exp = Number(expPart);
  if (!exp || exp < Date.now() || !sig) return false;
  const expected = Buffer.from(sign(exp, key));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** Blocks form posts from other websites. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
