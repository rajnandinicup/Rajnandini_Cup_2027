import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import { Emblem } from "./Logo";
import Icon from "./Icon";

export function SectionHead({ eyebrow, title, lead, center, children }: { eyebrow: string; title: ReactNode; lead?: ReactNode; center?: boolean; children?: ReactNode }) {
  return (
    <div className={`section-head reveal${center ? " center" : ""}${children ? " row" : ""}`}>
      <div className="stack" style={{ gap: 14, alignItems: center ? "center" : undefined }}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="h2">{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {children}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, crumb }: { eyebrow: string; title: ReactNode; lead?: ReactNode; crumb: string }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <span style={{ color: "#fff" }}>{crumb}</span>
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="page-title">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <div className="faq">
      {site.faq.map((f) => (
        <details key={f.q} className="reveal">
          <summary>
            {f.q}
            <Icon name="plus" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function TeamEntry() {
  const t = site.teamEntry;
  if (t.mode === "closed") return null;
  const invitation = t.mode === "invitation";
  const wa = whatsappLink(
    `Hello, we would like to ${invitation ? "apply for an invitation to" : "register for"} ${site.name} Season ${site.season.number}.\n\nTeam name:\nCity / state:\nCaptain:\nContact number:\nRecent tournaments played:`
  );
  return (
    <div className="entry reveal" id="team-entry">
      <div className="stack" style={{ gap: 18 }}>
        <span className="eyebrow" style={{ color: "var(--gold-2)" }}>
          {invitation ? "Team invitations" : "Team registration"}
        </span>
        <h2 className="h2">{invitation ? "Want your team at the Rajnandini Cup?" : "Register your team"}</h2>
        <p style={{ opacity: 0.9, maxWidth: 520 }}>
          {invitation
            ? "The Cup is an invitational tournament for established tennis-ball teams. Send your team's details and the organising committee will get back to you."
            : "Send your team's details on WhatsApp to book a place."}
        </p>
        {t.fee && (
          <div className="fee">
            <span style={{ fontSize: 12.5, letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 600, opacity: 0.8 }}>Entry fee</span>
            <b>{t.fee}</b>
            {t.feeNote && <span style={{ fontSize: 13, opacity: 0.75, maxWidth: 360 }}>{t.feeNote}</span>}
          </div>
        )}
        <div className="btn-row">
          {wa ? (
            <a className="btn btn-gold" href={wa} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" size={20} /> {invitation ? "Apply on WhatsApp" : "Register on WhatsApp"}
            </a>
          ) : (
            <Link className="btn btn-gold" href="/contact/">
              Contact the committee <Icon name="arrow" size={18} />
            </Link>
          )}
        </div>
      </div>
      <div className="steps">
        {t.steps.map((s) => (
          <div className="step" key={s}>
            <p style={{ paddingTop: 7 }}>{s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PlaceholderTile({ kicker, title, icon = "image" }: { kicker: string; title: string; icon?: "image" | "trophy" | "users" | "ball" }) {
  return (
    <div className="ph-tile">
      <Icon name={icon} className="bg" size={150} />
      <span className="ph-k">{kicker}</span>
      <span className="ph-t">{title}</span>
    </div>
  );
}

export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <radialGradient id="ha-ball" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff3a8" />
          <stop offset=".45" stopColor="#ffd24a" />
          <stop offset="1" stopColor="#c98a00" />
        </radialGradient>
        <linearGradient id="ha-bat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3d3a1" />
          <stop offset="1" stopColor="#b9814a" />
        </linearGradient>
        <filter id="ha-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <g transform="rotate(-32 200 200)">
        <rect x="185" y="30" width="30" height="96" rx="12" fill="#2a1a4a" stroke="#ffffff22" />
        <rect x="170" y="118" width="60" height="230" rx="26" fill="url(#ha-bat)" />
        <rect x="190" y="140" width="20" height="190" rx="10" fill="#ffffff22" />
      </g>
      <circle cx="268" cy="252" r="70" fill="#ffb400" opacity=".55" filter="url(#ha-glow)" />
      <circle cx="268" cy="252" r="62" fill="url(#ha-ball)" />
      <path d="M222 214c22 18 26 58 6 82M314 214c-22 18-26 58-6 82" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="4" strokeDasharray="2 7" strokeLinecap="round" />
      <g stroke="#ff2d6f" strokeWidth="3" strokeLinecap="round" opacity=".8">
        <path d="M120 300h70M100 322h80M140 278h40" />
      </g>
    </svg>
  );
}

export function SocialLinks() {
  const s = site.social;
  const list = [
    { href: s.facebook, icon: "facebook" as const, label: "Facebook" },
    { href: s.instagram, icon: "instagram" as const, label: "Instagram" },
    { href: s.youtube || site.live.youtubeChannelUrl, icon: "youtube" as const, label: "YouTube" },
  ].filter((x) => x.href);
  if (!list.length) return null;
  return (
    <div className="socials">
      {list.map((x) => (
        <a key={x.label} className="social" href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label}>
          <Icon name={x.icon} size={19} />
        </a>
      ))}
    </div>
  );
}

export { Emblem };
