"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { formatDateRange, getPhase, seasonStart, seasonTitle, type SeasonPhase } from "@/lib/season";
import { useLiveLink } from "@/lib/use-live-link";
import Icon from "./Icon";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export default function SeasonStatus() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const start = seasonStart();
  // Before the clock starts in the browser, show the countdown frame so the layout does not jump.
  const phase: SeasonPhase = now ? getPhase(now) : start ? "upcoming" : "tba";
  const { url: watch } = useLiveLink();

  if (phase === "live") {
    return (
      <div className="status">
        <div className="status-label">
          <span className="live-dot" /> {seasonTitle()} is live
        </div>
        <div className="status-text">Matches are on right now at {site.venue.name}.</div>
        {watch && (
          <a className="btn btn-primary" href={watch} target="_blank" rel="noopener noreferrer">
            <Icon name="youtube" size={20} /> Watch live on YouTube
          </a>
        )}
      </div>
    );
  }

  if (phase === "upcoming" && start) {
    const p = now ? parts(start.getTime() - now.getTime()) : null;
    const units: [keyof ReturnType<typeof parts>, string][] = [
      ["d", "Days"],
      ["h", "Hours"],
      ["m", "Minutes"],
      ["s", "Seconds"],
    ];
    return (
      <div className="status status-cd" aria-live="off">
        <div className="cd-head">
          <span className="status-label">
            <Icon name="clock" size={16} /> {site.name} {site.season.year || seasonTitle()} starts in
          </span>
        </div>
        <div className="countdown" role="timer" aria-label={p ? `${p.d} days to go` : "Countdown"}>
          {units.map(([k, label]) => (
            <div className={`cd${k === "d" ? " cd-days" : ""}`} key={k}>
              <b>{p ? String(p[k]).padStart(2, "0") : "--"}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (phase === "concluded") {
    return (
      <div className="status">
        <div className="status-label">
          <Icon name="trophy" size={16} /> {seasonTitle()} concluded
        </div>
        <div className="status-text">Relive every match from {formatDateRange()} on YouTube.</div>
        {watch && (
          <a className="btn btn-ghost" href={watch} target="_blank" rel="noopener noreferrer">
            <Icon name="play" size={18} /> Watch the replays
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="status">
      <div className="status-label">
        <Icon name="calendar" size={16} /> {seasonTitle()}
      </div>
      <div className="status-text">Dates will be announced soon. Follow the club for the fixture release.</div>
    </div>
  );
}
