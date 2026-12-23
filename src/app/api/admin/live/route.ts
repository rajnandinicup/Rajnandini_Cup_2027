import { revalidateTag } from "next/cache";
import { isAdmin, sameOrigin } from "@/lib/admin-auth";
import { getLiveLinkFresh, LIVE_TAG, normaliseLink, saveLiveLink, storageConfigured } from "@/lib/live-store";

const noStore = { "Cache-Control": "no-store" };

export async function GET() {
  if (!(await isAdmin())) return Response.json({ authenticated: false }, { headers: noStore });
  const storage = storageConfigured();
  try {
    const live = storage ? await getLiveLinkFresh() : { url: "", updatedAt: null };
    return Response.json({ authenticated: true, ...live, storage }, { headers: noStore });
  } catch {
    return Response.json({ authenticated: true, url: "", updatedAt: null, storage, error: "Could not read the saved link." }, { headers: noStore });
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ error: "Not allowed." }, { status: 403, headers: noStore });
  if (!(await isAdmin())) return Response.json({ error: "Please log in again." }, { status: 401, headers: noStore });
  if (!storageConfigured()) {
    return Response.json({ error: "Storage is not connected on the server yet." }, { status: 503, headers: noStore });
  }
  const body = (await req.json().catch(() => null)) as { url?: unknown } | null;
  const url = normaliseLink(body?.url);
  if (url === null) return Response.json({ error: "That doesn't look like a valid link." }, { status: 400, headers: noStore });
  try {
    const saved = await saveLiveLink(url);
    revalidateTag(LIVE_TAG, { expire: 0 });
    return Response.json(saved, { headers: noStore });
  } catch {
    return Response.json({ error: "Could not save the link. Please try again." }, { status: 502, headers: noStore });
  }
}
