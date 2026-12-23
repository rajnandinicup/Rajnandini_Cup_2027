"use client";

import { useEffect, useState } from "react";
import { getPhase } from "@/lib/season";
import { useLiveLink } from "@/lib/use-live-link";

/** Floating "Live now" pill, shown only during tournament dates. */
export default function LiveBanner() {
  const [show, setShow] = useState(false);
  const { url } = useLiveLink();
  useEffect(() => {
    if (!url) return;
    try {
      if (sessionStorage.getItem("rc-live-dismissed") === "1") return;
    } catch {}
    setShow(getPhase() === "live");
  }, [url]);
  if (!show) return null;
  return (
    <div className="live-banner" role="status">
      <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
        <span className="live-dot" /> Matches are live
      </span>
      <a className="btn btn-primary btn-sm" href={url} target="_blank" rel="noopener noreferrer">
        Watch
      </a>
      <button
        aria-label="Hide"
        onClick={() => {
          setShow(false);
          try {
            sessionStorage.setItem("rc-live-dismissed", "1");
          } catch {}
        }}
        style={{ padding: "0 6px", opacity: 0.7, fontSize: 20, lineHeight: 1 }}
      >
        ×
      </button>
    </div>
  );
}
