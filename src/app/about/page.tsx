import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { findAsset } from "@/lib/assets";
import Icon from "@/components/Icon";
import { PageHero, PlaceholderTile, SectionHead } from "@/components/Ui";

export const metadata: Metadata = {
  title: "About",
  description: `The story of the ${site.name}, ${site.organiser.name} and the legends who have visited Malir Bagan Ground, Burdwan.`,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const clubPhoto = findAsset("images/about");
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow={`${site.season.number - 1} seasons and counting`}
        title={<>The story of the <span className="grad-text">Cup</span></>}
        lead={`${site.name} is ${site.organiser.city}'s celebration of tennis-ball cricket, organised every season by ${site.organiser.name} at ${site.venue.name}.`}
      />

      <section className="section">
        <div className="wrap split wide-left">
          <div className="stack reveal" style={{ gap: 18 }}>
            <span className="eyebrow">The organisers</span>
            <h2 className="h2">{site.organiser.name}</h2>
            {site.aboutClub.map((p) => (
              <p className="lead" key={p.slice(0, 20)} style={{ maxWidth: "none" }}>
                {p}
              </p>
            ))}
          </div>
          <div className="reveal" style={{ aspectRatio: "4 / 5", borderRadius: 24, overflow: "hidden" }}>
            {clubPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={clubPhoto} alt={site.organiser.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <PlaceholderTile kicker={site.venue.name} title={`${site.organiser.city}, ${site.organiser.district}`} icon="trophy" />
            )}
          </div>
        </div>
      </section>

      <section className="section alt grid-bg">
        <div className="wrap" style={{ position: "relative" }}>
          <SectionHead center eyebrow="Milestones" title="How the Cup grew" />
          <div className="timeline">
            {site.history.map((h) => (
              <div className="tl reveal" key={h.year}>
                <div className="y">{h.year}</div>
                <div className="b">
                  <div className="h4">{h.title}</div>
                  <p className="muted" style={{ marginTop: 4 }}>
                    {h.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {site.champions.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHead center eyebrow="Roll of honour" title="Champions" />
            <div className="grid-3">
              {site.champions.map((c) => (
                <div className="card reveal" key={c.season}>
                  <span className="pill pill-gold">{c.season}</span>
                  <div className="h3" style={{ marginTop: 14 }}>
                    {c.champion}
                  </div>
                  <p className="muted">Runner-up: {c.runnerUp}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <SectionHead center eyebrow="Guests of honour" title="Legends who came to Burdwan" />
          <div className="chips reveal" style={{ justifyContent: "center" }}>
            {site.legends.map((l) => (
              <span className="chip gold" key={l.name}>
                {l.name}
                {l.year ? ` · ${l.year}` : ""}
              </span>
            ))}
            {site.stars.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {site.committee.length > 0 && (
        <section className="section light">
          <div className="wrap">
            <SectionHead center eyebrow="Organising committee" title="The people behind the Cup" />
            <div className="people">
              {site.committee.map((m) => (
                <div className="person reveal" key={m.name}>
                  <span className="crest" style={{ color: "#fff" }}>
                    {m.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <span>
                    <span className="h4" style={{ display: "block", fontSize: 19 }}>
                      {m.name}
                    </span>
                    <span className="muted" style={{ fontSize: 14.5 }}>
                      {m.role}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap center" style={{ maxWidth: 760 }}>
          <div className="stack reveal" style={{ alignItems: "center", gap: 18 }}>
            <h2 className="h2">See you at {site.venue.name}</h2>
            <p className="lead">{site.venue.spectatorNote}</p>
            <div className="btn-row" style={{ justifyContent: "center" }}>
              <Link className="btn btn-primary" href="/matches/">
                Format and schedule <Icon name="arrow" size={18} />
              </Link>
              <Link className="btn btn-ghost" href="/contact/">
                Contact the committee
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
