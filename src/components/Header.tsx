"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { getPhase, type SeasonPhase } from "@/lib/season";
import { liveUrl } from "@/lib/links";
import Icon from "./Icon";
import Logo from "./Logo";

export default function Header({ logo }: { logo: string | null }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<SeasonPhase>("tba");
  const watch = liveUrl();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    setPhase(getPhase());
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, "")));
  const live = phase === "live";

  return (
    <>
      <header className={`site-header${scrolled || open ? " scrolled" : ""}`}>
        <div className="wrap header-inner">
          <Link href="/" className="brand" aria-label={`${site.name} home`}>
            <Logo src={logo} />
            <span>
              <span className="brand-name">{site.name}</span>
              <span className="brand-sub" style={{ display: "block" }}>
                {site.organiser.city}, {site.organiser.state}
              </span>
            </span>
          </Link>

          <nav className="nav" aria-label="Main">
            {site.nav.map((n) => (
              <Link key={n.href} href={n.href} className={isActive(n.href) ? "active" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            {watch && (
              <a className="btn btn-primary btn-sm" href={watch} target="_blank" rel="noopener noreferrer">
                {live ? <span className="live-dot" /> : <Icon name="play" size={16} />}
                <span className="btn-live-text">{live ? "Live now" : "Watch live"}</span>
              </a>
            )}
            <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-nav${open ? " open" : ""}`} aria-hidden={!open}>
        {site.nav.map((n) => (
          <Link key={n.href} href={n.href} className="m-link" tabIndex={open ? 0 : -1}>
            {n.label}
          </Link>
        ))}
        {watch && (
          <a className="btn btn-primary" href={watch} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
            {live ? <span className="live-dot" /> : <Icon name="play" size={18} />} {live ? "Live now on YouTube" : "Watch on YouTube"}
          </a>
        )}
      </div>
    </>
  );
}
