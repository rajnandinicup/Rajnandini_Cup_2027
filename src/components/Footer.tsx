import Link from "next/link";
import { site } from "@/content/site";
import { liveUrl, mapLink } from "@/lib/links";
import Logo from "./Logo";
import { SocialLinks } from "./Ui";
import Year from "./Year";

export default function Footer({ logo }: { logo: string | null }) {
  const c = site.contact;
  const watch = liveUrl();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="f-grid">
          <div>
            <Link href="/" className="brand">
              <Logo src={logo} size={52} />
              <span>
                <span className="brand-name">{site.name}</span>
                <span className="brand-sub" style={{ display: "block" }}>
                  {site.nameBengali}
                </span>
              </span>
            </Link>
            <p className="muted" style={{ marginTop: 16, fontSize: 15, maxWidth: 340 }}>
              {site.tagline}. Organised by {site.organiser.name}, {site.organiser.city}.
            </p>
            <SocialLinks />
          </div>
          <div>
            <div className="f-title">Explore</div>
            <div className="f-links">
              {site.nav.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <div className="f-title">Tournament</div>
            <div className="f-links">
              {watch && (
                <a href={watch} target="_blank" rel="noopener noreferrer">
                  Watch live
                </a>
              )}
              <Link href="/matches/">Format and schedule</Link>
              {site.teamEntry.mode !== "closed" && <Link href="/#team-entry">Team entry</Link>}
              <Link href="/contact/">Sponsorship</Link>
            </div>
          </div>
          <div>
            <div className="f-title">Reach us</div>
            <div className="f-links">
              <a href={mapLink()} target="_blank" rel="noopener noreferrer">
                {site.venue.address}
              </a>
              {c.phone && <a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a>}
              {c.email && <a href={`mailto:${c.email}`}>{c.email}</a>}
            </div>
          </div>
        </div>
        <div className="f-bottom">
          <span>
            © <Year fallback={new Date().getFullYear()} /> {site.organiser.name}. All rights reserved.
          </span>
          <span>
            {site.venue.name}, {site.organiser.city}
          </span>
        </div>
      </div>
    </footer>
  );
}
