"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Icon from "./Icon";

type State =
  | { view: "loading" }
  | { view: "login" }
  | { view: "panel"; url: string; updatedAt: string | null; storage: boolean };

type Note = { kind: "ok" | "error"; text: string } | null;

function formatTime(iso: string | null) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  } catch {
    return "";
  }
}

async function send(path: string, method: string, body?: unknown) {
  const res = await fetch(path, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export default function AdminPanel() {
  const [state, setState] = useState<State>({ view: "loading" });
  const [password, setPassword] = useState("");
  const [link, setLink] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<Note>(null);

  const load = useCallback(async () => {
    const { ok, data } = await send("/api/admin/live/", "GET");
    if (!ok || !data.authenticated) {
      setState({ view: "login" });
      return;
    }
    setState({ view: "panel", url: data.url || "", updatedAt: data.updatedAt ?? null, storage: Boolean(data.storage) });
    setLink(data.url || "");
    if (data.error) setNote({ kind: "error", text: data.error });
  }, []);

  useEffect(() => {
    load().catch(() => setState({ view: "login" }));
  }, [load]);

  async function login(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNote(null);
    const { ok, data } = await send("/api/admin/login/", "POST", { password }).catch(() => ({ ok: false, data: {} as { error?: string } }));
    setBusy(false);
    if (!ok) {
      setNote({ kind: "error", text: data.error || "Could not log in. Please try again." });
      return;
    }
    setPassword("");
    await load();
  }

  async function save(value: string) {
    setBusy(true);
    setNote(null);
    const { ok, status, data } = await send("/api/admin/live/", "POST", { url: value }).catch(() => ({ ok: false, status: 0, data: {} as { error?: string } }));
    setBusy(false);
    if (status === 401) {
      setState({ view: "login" });
      setNote({ kind: "error", text: "Your session expired. Please log in again." });
      return;
    }
    if (!ok) {
      setNote({ kind: "error", text: data.error || "Could not save. Please try again." });
      return;
    }
    setState((s) => (s.view === "panel" ? { ...s, url: data.url, updatedAt: data.updatedAt } : s));
    setLink(data.url);
    setNote({ kind: "ok", text: data.url ? "Saved. The website now opens this link." : "Link removed. The video card now shows \"coming soon\"." });
  }

  async function logout() {
    await send("/api/admin/login/", "DELETE").catch(() => null);
    setState({ view: "login" });
    setNote(null);
  }

  if (state.view === "loading") {
    return <div className="card admin-card"><p className="muted">Loading...</p></div>;
  }

  if (state.view === "login") {
    return (
      <form className="card admin-card form" onSubmit={login}>
        <div>
          <span className="eyebrow">Admin</span>
          <h1 className="admin-title">Log in</h1>
          <p className="muted">Enter the admin password to update the live match link.</p>
        </div>
        <div className="field">
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />
        </div>
        {note && <p className={`admin-note ${note.kind}`} role="alert">{note.text}</p>}
        <button className="btn btn-primary" type="submit" disabled={busy || !password}>
          {busy ? "Checking..." : "Log in"}
        </button>
      </form>
    );
  }

  const changed = link.trim() !== state.url;

  return (
    <div className="card admin-card form">
      <div className="admin-head">
        <div>
          <span className="eyebrow">Admin</span>
          <h1 className="admin-title">Live match link</h1>
        </div>
        <button className="btn btn-ghost btn-sm" type="button" onClick={logout}>
          Log out
        </button>
      </div>

      {!state.storage && (
        <p className="admin-note error">Storage is not connected on the server yet, so links can&apos;t be saved.</p>
      )}

      <div className="admin-current">
        <span className="admin-label">Showing on the website now</span>
        {state.url ? (
          <>
            <a href={state.url} target="_blank" rel="noopener noreferrer" className="admin-link">
              {state.url}
            </a>
            {state.updatedAt && <span className="form-note">Updated {formatTime(state.updatedAt)}</span>}
          </>
        ) : (
          <span className="muted">No link yet. The video card shows &quot;Live stream link coming soon&quot;.</span>
        )}
      </div>

      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();
          save(link);
        }}
      >
        <div className="field">
          <label htmlFor="live-link">New link for the next match</label>
          <input
            id="live-link"
            type="text"
            inputMode="url"
            placeholder="https://youtube.com/live/..."
            value={link}
            onChange={(e) => setLink(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
          <span className="form-note">Saving replaces the old link. Visitors see the new one within a minute.</span>
        </div>
        {note && <p className={`admin-note ${note.kind}`} role="status">{note.text}</p>}
        <div className="admin-actions">
          <button className="btn btn-primary" type="submit" disabled={busy || !state.storage || !link.trim() || !changed}>
            {busy ? "Saving..." : "Save link"}
          </button>
          {state.url && (
            <button className="btn btn-ghost" type="button" disabled={busy || !state.storage} onClick={() => save("")}>
              Remove link
            </button>
          )}
          {state.url && (
            <a className="btn btn-ghost" href={state.url} target="_blank" rel="noopener noreferrer">
              <Icon name="play" size={16} /> Test link
            </a>
          )}
        </div>
      </form>
    </div>
  );
}
