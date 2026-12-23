import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { formatDateRange, seasonTitle } from "@/lib/season";
import { liveUrl, mapLink } from "@/lib/links";
import Icon from "@/components/Icon";
import SeasonStatus from "@/components/SeasonStatus";
import YouTubeLive from "@/components/YouTubeLive";
import { findAsset } from "@/lib/assets";
import { PageHero, SectionHead, TeamEntry } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Matches",
  description: `${site.name} format, match-day schedule, live stream and teams.`,
  alternates: { canonical: "/matches/" },
};

export default function MatchesPage() {
  const watch = liveUrl();
  return (
    <>
      <PageHero crumb="Matches" eyebrow={seasonTitle()} title={<>Matches &amp; <span className="grad-text">live</span></>} lead={`${formatDateRange()} · ${site.venue.name}, ${site.organiser.city}`} />

      <section className="section tight">
        <div className="wrap live-wrap">
          <div className="stack reveal" style={{ gap: 18 }}>
            <SeasonStatus />
            <p className="lead">Every match streams live on YouTube. Tap the video to open the match that is on right now.</p>
            <div className="btn-row">
              {watch && (
                <a className="btn btn-primary" href={watch} target="_blank" rel="noopener noreferrer">
                  <Icon name="youtube" size={20} /> Open on YouTube
                </a>
              )}
              {site.live.cricheroesUrl && (
                <a className="btn btn-ghost" href={site.live.cricheroesUrl} target="_blank" rel="noopener noreferrer">
                  Ball-by-ball scores <Icon name="external" size={18} />
                </a>
              )}
            </div>
          </div>
          <div className="reveal">
            <YouTubeLive poster={findAsset("images/live-bg")} />
          </div>
        </div>
      </section>

      <section className="section alt grid-bg">
        <div className="wrap" style={{ position: "relative" }}>
          <SectionHead eyebrow="Format" title="How the Cup is decided" lead={site.format.summary} />
          <div className="facts reveal">
            {[
              { ic: "users" as const, k: "Teams", v: `${site.format.teams} teams` },
              { ic: "clock" as const, k: "Overs", v: `${site.format.overs} overs a side` },
              { ic: "ball" as const, k: "Ball", v: site.format.ball },
              { ic: "moon" as const, k: "Session", v: site.format.session },
            ].map((f) => (
              <div className="fact" key={f.k}>
                <span className="ic">
                  <Icon name={f.ic} />
                </span>
                <span>
                  <span className="k" style={{ display: "block" }}>
                    {f.k}
                  </span>
                  <span className="v">{f.v}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="schedule">
            {site.format.schedule.map((s, i) => (
              <div className={`sched reveal${i === site.format.schedule.length - 1 ? " final" : ""}`} key={s.day + i}>
                <div className="day">{s.day}</div>
                <div className="t">{s.title}</div>
                <p>{s.detail}</p>
              </div>
            ))}
          </div>
          <p className="muted reveal" style={{ marginTop: 22, fontSize: 14.5 }}>
            Detailed playing rules are shared with participating teams by the organising committee.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {site.teams.length > 0 ? (
            <>
              <SectionHead center eyebrow="Teams" title={`${seasonTitle()} line-up`} />
              <div className="teams">
                {site.teams.map((t) => (
                  <div className="team reveal" key={t.name}>
                    <span className="crest">
                      {t.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                    <span>
                      <span className="h4" style={{ display: "block", fontSize: 18 }}>
                        {t.name}
                      </span>
                      <span className="muted" style={{ fontSize: 14 }}>
                        {t.city}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="split">
              <SectionHead eyebrow="Teams" title="Line-up announced soon" lead="The organising committee confirms the participating teams before each season. Last season's field came from these regions." />
              <div className="chips reveal">
                {site.regions.map((r) => (
                  <span className="chip gold" key={r}>
                    {r}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section light">
        <div className="wrap split">
          <div className="stack reveal" style={{ gap: 14 }}>
            <span className="eyebrow">Venue</span>
            <h2 className="h2">{site.venue.name}</h2>
            <p className="muted" style={{ fontSize: 17 }}>
              {site.venue.address}
            </p>
            <p style={{ fontWeight: 600 }}>{site.venue.spectatorNote}</p>
            <div className="btn-row">
              <a className="btn btn-primary" href={mapLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="pin" size={18} /> Get directions
              </a>
            </div>
          </div>
          <div className="reveal">
            <Link href="/contact/" className="card" style={{ display: "block", background: "#fff", borderColor: "#f1dfc0", color: "var(--ink)" }}>
              <span className="eyebrow">Spectators</span>
              <div className="h3" style={{ margin: "10px 0 6px" }}>
                Coming to finals night?
              </div>
              <p style={{ color: "#5e5a78" }}>Seats in the gallery fill up early. Arrive before the first semi-final to get a place.</p>
            </Link>
          </div>
        </div>
      </section>

      {site.teamEntry.mode !== "closed" && (
        <section className="section">
          <div className="wrap">
            <TeamEntry />
          </div>
        </section>
      )}
    </>
  );
}
