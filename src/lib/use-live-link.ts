"use client";

import { useEffect, useState } from "react";
import { liveUrl } from "./links";

let pending: Promise<string> | null = null;

/** Fetched once per page view and shared by every component that needs it. */
function loadLiveLink(): Promise<string> {
  if (!pending) {
    pending = fetch("/api/live/")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { url?: unknown } | null) => (typeof d?.url === "string" && d.url ? d.url : liveUrl()))
      .catch(() => liveUrl());
  }
  return pending;
}

/** The live match link set from /admin, falling back to the YouTube links in site.ts. */
export function useLiveLink(): { url: string; ready: boolean } {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    loadLiveLink().then((u) => {
      if (active) setUrl(u);
    });
    return () => {
      active = false;
    };
  }, []);
  return { url: url ?? "", ready: url !== null };
}
