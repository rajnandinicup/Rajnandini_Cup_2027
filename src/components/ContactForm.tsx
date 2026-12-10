"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import Icon from "./Icon";

const TOPICS = ["Team entry", "Sponsorship", "Media / press", "Spectator query", "Other"];

/** No server needed: the message opens in WhatsApp (or email) ready to send. */
export default function ContactForm() {
  const [error, setError] = useState("");
  const hasWa = !!site.contact.whatsapp;
  const hasMail = !!site.contact.email;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const topic = String(f.get("topic") || "");
    const team = String(f.get("team") || "").trim();
    const msg = String(f.get("message") || "").trim();
    if (!name || !msg) {
      setError("Please add your name and a message.");
      return;
    }
    setError("");
    const lines = [`${site.name} enquiry: ${topic}`, `Name: ${name}`];
    if (phone) lines.push(`Phone: ${phone}`);
    if (team) lines.push(`Team / company: ${team}`);
    const text = [...lines, "", msg].join("\n");
    if (hasWa) {
      window.open(whatsappLink(text), "_blank", "noopener");
    } else if (hasMail) {
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(`${site.name}: ${topic}`)}&body=${encodeURIComponent(text)}`;
    }
  }

  const disabled = !hasWa && !hasMail;

  return (
    <form className="form card" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-name">Your name</label>
          <input id="cf-name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="cf-phone">Phone</label>
          <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-topic">Topic</label>
          <select id="cf-topic" name="topic" defaultValue={TOPICS[0]}>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="cf-team">Team or company (optional)</label>
          <input id="cf-team" name="team" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-msg">Message</label>
        <textarea id="cf-msg" name="message" required />
      </div>
      {error && (
        <p role="alert" style={{ color: "#ff8aa0", fontWeight: 600 }}>
          {error}
        </p>
      )}
      <button className={`btn ${hasWa ? "btn-whatsapp" : "btn-primary"} btn-block`} type="submit" aria-disabled={disabled}>
        <Icon name={hasWa ? "chat" : "mail"} size={20} /> {hasWa ? "Send on WhatsApp" : "Send by email"}
      </button>
      <p className="form-note">
        {disabled
          ? "Contact details will be added soon."
          : hasWa
            ? "Your message opens in WhatsApp, ready to send to the organising committee."
            : "Your message opens in your email app, ready to send."}
      </p>
    </form>
  );
}
