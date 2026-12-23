"use client";

import { useLiveLink } from "@/lib/use-live-link";
import Icon from "./Icon";

/** Live stream card. Opens the link set from /admin in a new tab. */
export default function YouTubeLive({ poster }: { poster?: string | null }) {
  const { url, ready } = useLiveLink();

  const title = !ready ? "Live stream" : url ? "Watch the match live" : "Live stream link coming soon";
  const sub = !ready ? "\u00a0" : url ? "Tap to open the live stream" : "Check back on match days";

  const inner = (
    <>
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="video-bg" src={poster} alt="" loading="lazy" decoding="async" />
      )}
      <div className={`video-poster${poster ? " has-photo" : ""}`}>
        <div>
          <div className="play">
            <Icon name="play" size={34} />
          </div>
          <div className="h4">{title}</div>
          <p className="video-sub">{sub}</p>
        </div>
      </div>
    </>
  );

  if (url) {
    return (
      <a className="video video-link" href={url} target="_blank" rel="noopener noreferrer" aria-label="Watch the match live (opens in a new tab)">
        {inner}
      </a>
    );
  }
  return <div className="video">{inner}</div>;
}
