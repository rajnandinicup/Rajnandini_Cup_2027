import { adminConfigured, endSession, passwordMatches, sameOrigin, startSession } from "@/lib/admin-auth";

const noStore = { "Cache-Control": "no-store" };

export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ error: "Not allowed." }, { status: 403, headers: noStore });
  if (!adminConfigured()) {
    return Response.json({ error: "Admin password is not set up on the server yet." }, { status: 503, headers: noStore });
  }
  const body = (await req.json().catch(() => null)) as { password?: unknown } | null;
  if (!passwordMatches(body?.password)) {
    await new Promise((r) => setTimeout(r, 800));
    return Response.json({ error: "Wrong password." }, { status: 401, headers: noStore });
  }
  await startSession();
  return Response.json({ ok: true }, { headers: noStore });
}

export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return Response.json({ error: "Not allowed." }, { status: 403, headers: noStore });
  await endSession();
  return Response.json({ ok: true }, { headers: noStore });
}
