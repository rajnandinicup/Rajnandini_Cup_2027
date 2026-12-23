import Link from "next/link";
import { site } from "@/content/site";
import { findAsset, listImages } from "@/lib/assets";
import { formatDateRange, seasonTitle } from "@/lib/season";
import { liveUrl } from "@/lib/links";
import Icon from "@/components/Icon";
import SeasonStatus from "@/components/SeasonStatus";
import YouTubeLive from "@/components/YouTubeLive";
import { Faq, HeroArt, PlaceholderTile, SectionHead, TeamEntry } from "@/components/Ui";

export default function HomePage() {
  const heroPhoto = findAsset("images/hero");
  const gallery = listImages("gallery").slice(0, 5);
  const sponsors = listImages("sponsors");
  const watch = liveUrl();
  const p = site.prizes;

  const ticker = [
    `${p.champion.amount} to the champions`,
    ...(site.season.startDate ? [formatDateRange()] : []),
    ...p.awards.map((a) => `${a.title}: ${a.prize}`),
    `${site.format.teams} teams`,
    `${site.format.overs} overs a side`,
    "Day-night under floodlights",
    `${site.venue.name}, ${site.organiser.city}`,
    "Free entry for fans",
  ];

  return (
    <>
      {/* HERO */}
      <section className={`hero${heroPhoto ? " hero-has-logo" : ""}`}>
        <span className="beam left" />
        <span className="beam right" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="pill pill-gold">
              <Icon name="trophy" size={15} /> {seasonTitle()} · {site.organiser.city}
            </span>
            <h1 className="h1 hero-title">
              Rajnandini <span className="outline">Cup</span>
            </h1>
            <div className="hero-bn" lang="bn">
              {site.nameBengali}
            </div>
            <p className="lead">{site.tagline}. Top tennis-ball teams from across India, 8-over cricket under lights, and finals night with the stars.</p>
            <div className="hero-meta">
              <span>
                <Icon name="calendar" size={18} /> {formatDateRange()}
              </span>
              <span>
                <Icon name="pin" size={18} /> {site.venue.name}, {site.organiser.city}
              </span>
            </div>
            <SeasonStatus />
            <div className="btn-row">
              {watch && (
                <a className="btn btn-primary" href={watch} target="_blank" rel="noopener noreferrer">
                  <Icon name="youtube" size={20} /> Watch live
                </a>
              )}
              {site.teamEntry.mode !== "closed" && (
                <a className="btn btn-ghost" href="#team-entry">
                  Team entry <Icon name="arrow" size={18} />
                </a>
              )}
              {!watch && (
                <Link className="btn btn-ghost" href="/matches/">
                  Format and schedule
                </Link>
              )}
            </div>
          </div>

          <div className={`hero-visual${heroPhoto ? " is-logo" : ""}`}>
            <div className="hero-ring" />
            {heroPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="hero-photo" src={heroPhoto} alt={`${seasonTitle()} ${site.name} logo`} fetchPriority="high" />
            ) : (
              <HeroArt />
            )}
            <div className="hero-card">
              <div className="k">Champions take home</div>
              <div className="v">{p.champion.amount}</div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...ticker, ...ticker].map((t, i) => (
            <span className="ticker-item" key={i}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="section tight">
        <div className="wrap stats">
          {site.stats.map((s) => (
            <div className="stat reveal" key={s.label}>
              <div className="stat-value grad-text">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-note">{s.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRIZES */}
      <section className="section" id="prizes">
        <div className="wrap">
          <SectionHead center eyebrow="Prize money" title={<>Play for <span className="grad-text">lakhs</span> and the trophy</>} lead={`${p.seasonLabel}, as announced by the organising committee.`} />
          <div className="prizes">
            <div className="prize champ reveal">
              <div className="trophy">
                <Icon name="trophy" size={34} />
              </div>
              <span className="tag">Champions</span>
              <span className="amt">{p.champion.amount}</span>
              <span className="extra">{p.champion.extra}</span>
            </div>
            <div className="prize runner reveal">
              <div className="trophy">
                <Icon name="medal" size={30} />
              </div>
              <span className="tag">Runners-up</span>
              <span className="amt">{p.runnerUp.amount}</span>
              <span className="extra">{p.runnerUp.extra}</span>
            </div>
            <div className="prize semi reveal">
              <div className="trophy">
                <Icon name="scooter" size={30} />
              </div>
              <span className="tag">Semi-finalists</span>
              <span className={`amt${p.semiFinalist.amount.startsWith("₹") ? "" : " amt-word"}`}>{p.semiFinalist.amount}</span>
              <span className="extra">{p.semiFinalist.extra}</span>
            </div>
          </div>
          {p.awards.length > 0 && (
            <div className="specials">
              {p.awards.map((a) => (
                <div className="special reveal" key={a.title}>
                  <div className="special-ic">
                    <Icon name={a.icon} size={30} />
                  </div>
                  <div>
                    <div className="special-k">{a.title}</div>
                    <div className="special-v">{a.prize}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FORMAT */}
      <section className="section alt grid-bg" id="format">
        <div className="wrap" style={{ position: "relative" }}>
          <SectionHead eyebrow="How it's played" title="Short format. Big hitting. Under lights." lead={site.format.summary}>
            <Link className="link-arrow" href="/matches/">
              Full format and schedule <Icon name="arrow" size={18} />
            </Link>
          </SectionHead>
          <div className="facts reveal">
            {[
              { ic: "users" as const, k: "Teams", v: `${site.format.teams} teams` },
              { ic: "clock" as const, k: "Format", v: `${site.format.overs} overs a side` },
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
        </div>
      </section>

      {/* LIVE */}
      <section className="section" id="live">
        <div className="wrap live-wrap">
          <div className="stack reveal" style={{ gap: 18 }}>
            <span className="eyebrow">Live stream</span>
            <h2 className="h2">Can&apos;t make it to Malir Bagan? Watch every ball.</h2>
            <p className="lead">Every match is streamed live on YouTube. Tap the video to open today's live stream.</p>
            <div className="btn-row">
              {watch && (
                <a className="btn btn-primary" href={watch} target="_blank" rel="noopener noreferrer">
                  <Icon name="youtube" size={20} /> Open on YouTube
                </a>
              )}
              {site.live.cricheroesUrl && (
                <a className="btn btn-ghost" href={site.live.cricheroesUrl} target="_blank" rel="noopener noreferrer">
                  Live scores <Icon name="external" size={18} />
                </a>
              )}
            </div>
          </div>
          <div className="reveal">
            <YouTubeLive poster={findAsset("images/live-bg")} />
          </div>
        </div>
      </section>

      {/* LEGENDS */}
      <section className="section alt">
        <div className="wrap">
          <SectionHead center eyebrow="Legends at Malir Bagan" title="Where cricket's biggest names come to watch" lead="International greats and Bengal's favourite stars have been guests of honour over the seasons." />
          <div className="legends">
            {site.legends.map((l) => (
              <div className="legend reveal" key={l.name}>
                <span className="ini" aria-hidden="true">
                  {l.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                {l.year && <span className="pill pill-gold yr">{l.year}</span>}
                <span className="n">{l.name}</span>
                <span className="f">{l.from}</span>
              </div>
            ))}
            <div className="legend reveal" style={{ background: "linear-gradient(160deg, rgba(200,16,46,.5), rgba(11,9,56,.6))" }}>
              <span className="n">And many more</span>
              <span className="f">Plus film stars and live music on opening night</span>
            </div>
          </div>
          {site.stars.length > 0 && (
            <div className="chips reveal" style={{ justifyContent: "center", marginTop: 28 }}>
              {site.stars.map((s) => (
                <span className="chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* TEAMS */}
      <section className="section">
        <div className="wrap">
          {site.teams.length > 0 ? (
            <>
              <SectionHead center eyebrow={`${seasonTitle()} teams`} title={`${site.teams.length} teams. One trophy.`} />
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
              <SectionHead eyebrow="The field" title="Teams from across India" lead="Sixteen teams took part in Season 13, from Burdwan and Kolkata to Mumbai, Hyderabad and Gujarat. This season's teams will be announced here." />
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

      {/* TEAM ENTRY */}
      {site.teamEntry.mode !== "closed" && (
        <section className="section tight">
          <div className="wrap">
            <TeamEntry />
          </div>
        </section>
      )}

      {/* GALLERY */}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Gallery" title="Nights to remember">
            <Link className="link-arrow" href="/gallery/">
              View full gallery <Icon name="arrow" size={18} />
            </Link>
          </SectionHead>
          <div className="g-preview reveal">
            {gallery.length > 0
              ? gallery.map((g) => (
                  <Link href="/gallery/" className="g-item" key={g.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.src} alt={g.alt} loading="lazy" />
                  </Link>
                ))
              : [
                  ["Finals night", "The crowd at Malir Bagan", "users"],
                  ["Opening ceremony", "Lights, music, cricket", "star"],
                  ["Match action", "8 overs, no mercy", "ball"],
                  ["Prize ceremony", "Lifting the Cup", "trophy"],
                  ["Guests of honour", "Legends in Burdwan", "users"],
                ].map(([k, t, ic]) => <PlaceholderTile key={k} kicker={k} title={t} icon={ic as "users"} />)}
          </div>
        </div>
      </section>

      {/* SPONSORS */}
      <section className="section light">
        <div className="wrap">
          <SectionHead center eyebrow="Partners" title={sponsors.length ? "Our sponsors" : "Put your brand in front of 10,000 fans"} lead={sponsors.length ? "The Rajnandini Cup is made possible by our partners." : "Ground branding, live-stream visibility and finals-night presence. Talk to the committee about sponsoring the next season."} />
          {sponsors.length > 0 && (
            <div className="sponsors">
              {sponsors.map((s) => (
                <div className="sponsor reveal" key={s.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={s.alt} loading="lazy" />
                </div>
              ))}
            </div>
          )}
          <div className="center" style={{ marginTop: sponsors.length ? 32 : 0, display: "flex", justifyContent: "center" }}>
            <Link className="btn btn-primary" href="/contact/">
              Become a sponsor <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="wrap">
          <SectionHead center eyebrow="FAQ" title="Good to know" />
          <Faq />
        </div>
      </section>
    </>
  );
}
