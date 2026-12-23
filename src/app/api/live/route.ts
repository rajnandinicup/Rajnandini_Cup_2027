import { getLiveLink } from "@/lib/live-store";

/** Public: the current live match link. */
export async function GET() {
  try {
    const live = await getLiveLink();
    return Response.json(
      { url: live.url || null },
      {
        headers: {
          // Browsers always re-check; only Vercel's CDN keeps a short copy.
          "Cache-Control": "public, max-age=0, must-revalidate",
          "Vercel-CDN-Cache-Control": "max-age=15, stale-while-revalidate=30",
        },
      },
    );
  } catch {
    return Response.json({ url: null }, { headers: { "Cache-Control": "no-store" } });
  }
}
