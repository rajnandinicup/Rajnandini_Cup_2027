"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { liveUrl, playlistId } from "@/lib/links";
import Icon from "./Icon";

/** Click-to-load YouTube playlist player (keeps the page fast until someone presses play). */
export default function YouTubeLive() {
  const [play, setPlay] = useState(false);
  const id = playlistId(site.live.youtubePlaylistUrl);
  const url = liveUrl();

  if (play && id) {
    return (
      <div className="video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/videoseries?list=${id}&autoplay=1&rel=0`}
          title={`${site.name} live stream`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  const inner = (
    <div className="video-poster">
      <div>
        <div className="play">
          <Icon name="play" size={34} />
        </div>
        <div className="h4">{url ? "Watch the live stream" : "Live stream link coming soon"}</div>
        <p className="muted" style={{ marginTop: 6, fontSize: 14.5 }}>
          {url ? "Every match, streamed on YouTube" : "Check back on match days"}
        </p>
      </div>
    </div>
  );

  if (id) {
    return (
      <button className="video" style={{ width: "100%", display: "block" }} onClick={() => setPlay(true)} aria-label="Play live stream">
        {inner}
      </button>
    );
  }
  if (url) {
    return (
      <a className="video" style={{ display: "block" }} href={url} target="_blank" rel="noopener noreferrer" aria-label="Open live stream on YouTube">
        {inner}
      </a>
    );
  }
  return <div className="video">{inner}</div>;
}
