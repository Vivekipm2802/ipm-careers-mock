import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, X, ExternalLink } from "lucide-react";
import { useNMNContext } from "./NMNContext";
import { getAuthHeaders } from "@/utils/authHeaders";
import { pushSupported, pushPermission, needsHomeScreen, enablePush, syncPushIfGranted } from "@/lib/pushClient";

/**
 * Bell (Dec 15 2026): top-right of every portal page. Red count = updates
 * the student hasn't opened yet (form opened, deadline close, new mock…).
 * The panel also offers "Turn on phone alerts" (web push) once.
 * Mobile sits at right:16 (the avatar is desktop-only); desktop at right:64,
 * next to the avatar; Theme / Language / XP chips moved 48px left on desktop.
 */

function ago(iso) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 3600) return Math.max(1, Math.round(s / 60)) + " min ago";
  if (s < 86400) return Math.round(s / 3600) + " h ago";
  const d = Math.round(s / 86400);
  return d === 1 ? "yesterday" : d + " days ago";
}

async function timed(p, ms) {
  return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
}

export default function NotificationBell() {
  const { userDetails, setCTXSlug } = useNMNContext();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const [perm, setPerm] = useState("unsupported");
  const [pushMsg, setPushMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const boxRef = useRef(null);
  const email = userDetails?.email || null;

  const load = useCallback(async () => {
    if (!email) return;
    try {
      const headers = await getAuthHeaders();
      const r = await timed(fetch("/api/notifications", { headers }), 15000);
      if (!r.ok) return;
      const j = await r.json();
      setItems(j.items || []);
      setUnread(j.unread || 0);
    } catch (e) { /* keep last state */ }
  }, [email]);

  useEffect(() => {
    if (!email) return undefined;
    load();
    setPerm(pushSupported() ? pushPermission() : "unsupported");
    syncPushIfGranted();
    const t = setInterval(load, 5 * 60 * 1000);
    const onFocus = () => load();
    window.addEventListener("focus", onFocus);
    return () => { clearInterval(t); window.removeEventListener("focus", onFocus); };
  }, [email, load]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  if (!email) return null;

  const toggle = async () => {
    const next = !open;
    setOpen(next);
    if (next && unread > 0) {
      setUnread(0);
      try {
        const headers = { ...(await getAuthHeaders()), "Content-Type": "application/json" };
        timed(fetch("/api/notifications", { method: "POST", headers, body: JSON.stringify({ seen: true }) }), 15000).catch(() => {});
      } catch (e) { /* ignore */ }
    }
  };

  const openItem = (n) => {
    setOpen(false);
    if (n.slug) setCTXSlug(n.slug);
    else if (n.url) window.open(n.url, "_blank", "noopener");
  };

  const turnOn = async () => {
    setBusy(true);
    setPushMsg("");
    const res = await enablePush();
    setBusy(false);
    setPerm(pushPermission());
    if (res.ok) setPushMsg("Done. You'll get alerts on this device even when the portal is closed.");
    else if (res.reason === "homescreen") setPushMsg("On iPhone: tap Share, then 'Add to Home Screen', open the portal from there and tap this again.");
    else if (res.reason === "denied") setPushMsg("Alerts are blocked for this site. Allow notifications in your browser settings, then try again.");
    else setPushMsg("Couldn't turn on alerts right now. Please try again in a minute.");
  };

  const showPushBox = perm !== "granted" && (pushSupported() || needsHomeScreen());

  return (
    <div ref={boxRef} className="fixed z-30 right-4 lg:right-16" style={{ top: 12 }}>
      <button
        onClick={toggle}
        aria-label={unread ? `${unread} new updates` : "Updates"}
        className="relative inline-flex items-center justify-center rounded-full transition-all hover:-translate-y-0.5"
        style={{
          width: 38, height: 38,
          background: "var(--c-surface)", color: "var(--c-text-secondary)",
          border: "1px solid var(--c-border-soft)", boxShadow: "var(--c-shadow-xs)", cursor: "pointer",
        }}
      >
        <Bell size={17} />
        {unread > 0 && (
          <span
            style={{
              position: "absolute", top: -3, right: -3, minWidth: 18, height: 18, padding: "0 5px",
              borderRadius: 999, background: "#E5484D", color: "#fff", fontSize: 11, fontWeight: 700,
              display: "inline-flex", alignItems: "center", justifyContent: "center", border: "2px solid var(--c-surface)",
            }}
          >
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Updates"
          style={{
            position: "absolute", right: 0, top: 46, width: "min(360px, calc(100vw - 24px))", maxHeight: "70vh",
            overflowY: "auto", background: "var(--c-surface)", border: "1px solid var(--c-border-soft)",
            borderRadius: 14, boxShadow: "0 12px 32px rgba(0,0,0,0.14)", color: "var(--c-text-primary)",
          }}
        >
          <div className="flex items-center justify-between" style={{ padding: "12px 14px", borderBottom: "1px solid var(--c-border-faint)" }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>Updates</div>
            <button onClick={() => setOpen(false)} aria-label="Close" style={{ color: "var(--c-text-tertiary)", background: "none", border: "none", cursor: "pointer" }}>
              <X size={16} />
            </button>
          </div>

          {showPushBox && (
            <div style={{ margin: 12, padding: 12, borderRadius: 10, background: "var(--c-brand-gold-tint)", fontSize: 13, lineHeight: 1.45 }}>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>Get form and mock alerts on your phone</div>
              <div style={{ color: "var(--c-text-secondary)", marginBottom: 8 }}>
                We'll tell you when a form opens or a deadline is close, even when the portal is closed.
              </div>
              {perm === "denied" ? (
                <div style={{ color: "var(--c-text-secondary)" }}>Alerts are blocked for this site. Allow notifications in your browser settings to turn them on.</div>
              ) : (
                <button
                  onClick={turnOn}
                  disabled={busy}
                  style={{
                    background: "var(--c-accent-grad, #E9A425)", color: "#131316", fontWeight: 600, fontSize: 13,
                    border: "none", borderRadius: 999, padding: "7px 14px", cursor: busy ? "wait" : "pointer",
                  }}
                >
                  {busy ? "Turning on…" : "Turn on alerts"}
                </button>
              )}
              {pushMsg && <div style={{ marginTop: 8, color: "var(--c-text-secondary)" }}>{pushMsg}</div>}
            </div>
          )}

          {items.length === 0 ? (
            <div style={{ padding: "26px 16px", textAlign: "center", color: "var(--c-text-tertiary)", fontSize: 13 }}>
              No updates yet. Form openings, deadlines and new mocks will show up here.
            </div>
          ) : (
            items.map((n) => (
              <button
                key={n.id}
                onClick={() => openItem(n)}
                className="w-full text-left transition-all"
                style={{
                  display: "block", padding: "11px 14px", background: n.unread ? "var(--c-brand-primary-tint)" : "transparent",
                  border: "none", borderTop: "1px solid var(--c-border-faint)", cursor: n.slug || n.url ? "pointer" : "default", color: "inherit",
                }}
              >
                <div className="flex items-start gap-2">
                  {n.unread && <span style={{ width: 7, height: 7, borderRadius: 99, background: "#E5484D", marginTop: 6, flex: "none" }} />}
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13.5, lineHeight: 1.35 }}>{n.title}</div>
                    {n.body && <div style={{ fontSize: 12.5, color: "var(--c-text-secondary)", marginTop: 2, lineHeight: 1.4 }}>{n.body}</div>}
                    <div className="flex items-center gap-2" style={{ fontSize: 11.5, color: "var(--c-text-tertiary)", marginTop: 4 }}>
                      <span>{ago(n.created_at)}</span>
                      {!n.slug && n.url && <ExternalLink size={11} />}
                    </div>
                  </div>
                </div>
              </button>
            ))
          )}

          <button
            onClick={() => { setOpen(false); setCTXSlug("myforms"); }}
            className="w-full"
            style={{ padding: "11px 14px", borderTop: "1px solid var(--c-border-faint)", background: "none", border: "none", color: "var(--c-brand-primary)", fontWeight: 600, fontSize: 13, cursor: "pointer" }}
          >
            Open My Forms →
          </button>
        </div>
      )}
    </div>
  );
}
