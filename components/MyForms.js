import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Check } from "lucide-react";
import { getAuthHeaders } from "@/utils/authHeaders";

/**
 * My Forms (Dec 15 2026). Every IPM / BBA application form, copied every
 * 3 hours from the AIR 1 forms page (lib/formsSync). The student marks each
 * one Applying / Filled / Not applying; reminders then skip forms they have
 * filled or skipped, and the admin Forms Tracker sees who has filled what.
 */

const MARKS = [
  { v: "applying", label: "Applying" },
  { v: "filled", label: "Filled" },
  { v: "not_applying", label: "Not applying" },
];

function timed(p, ms) {
  return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
}

function daysLeft(iso) {
  if (!iso) return null;
  const IST = 5.5 * 3600e3;
  const day = (t) => Math.floor((t + IST) / 864e5);
  return day(new Date(iso).getTime()) - day(Date.now());
}

function statusStyle(s) {
  if (/open now/i.test(s)) return { bg: "rgba(48,164,108,0.14)", fg: "#1f8a57", label: "Open now" };
  if (/closed/i.test(s)) return { bg: "rgba(229,72,77,0.12)", fg: "#c93338", label: "Closed" };
  return { bg: "var(--c-surface-muted)", fg: "var(--c-text-tertiary)", label: s || "Opening soon" };
}

// Dec 17 2026: the AIR 1 page can still say "Open now" after the last date
// (Masters' Union, 15 Dec). Treat a passed deadline as passed, not open.
function passed(f) {
  const d = daysLeft(f.deadline_at);
  return d != null && d < 0;
}

function rank(f) {
  if (/open now/i.test(f.status) && passed(f)) return 1.5;
  if (/open now/i.test(f.status)) return 0;
  if (/closed/i.test(f.status)) return 2;
  return 1;
}

export default function MyForms() {
  const [forms, setForms] = useState(null);
  const [mine, setMine] = useState({});
  const [synced, setSynced] = useState(null);
  const [tab, setTab] = useState("main");
  const [error, setError] = useState("");
  const [appNo, setAppNo] = useState({});

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const headers = await getAuthHeaders();
        const r = await timed(fetch("/api/myForms", { headers }), 20000);
        const j = await r.json();
        if (!alive) return;
        if (!r.ok) throw new Error(j.error || "load");
        setForms(j.forms || []);
        setMine(j.mine || {});
        setSynced(j.synced_at);
        const a = {};
        Object.entries(j.mine || {}).forEach(([k, v]) => { a[k] = v.app_no || ""; });
        setAppNo(a);
      } catch (e) {
        if (alive) { setError("Couldn't load the forms list. Please refresh in a minute."); setForms([]); }
      }
    })();
    return () => { alive = false; };
  }, []);

  const list = useMemo(() => {
    const all = (forms || []).filter((f) => (tab === "all" ? true : f.tier === tab));
    return all.slice().sort((a, b) => rank(a) - rank(b)
      || (a.deadline_at && b.deadline_at ? a.deadline_at.localeCompare(b.deadline_at) : a.deadline_at ? -1 : b.deadline_at ? 1 : 0)
      || a.sort - b.sort);
  }, [forms, tab]);

  const counts = useMemo(() => {
    const main = (forms || []).filter((f) => f.tier === "main");
    const c = { filled: 0, applying: 0, not_applying: 0, open: 0 };
    main.forEach((f) => {
      const s = mine[f.key]?.status;
      if (s) c[s]++;
      if (/open now/i.test(f.status) && !passed(f) && !s) c.open++;
    });
    return c;
  }, [forms, mine]);

  const save = async (key, status, extra = {}) => {
    const prev = mine[key];
    const next = { ...mine };
    if (status == null) delete next[key];
    else next[key] = { ...(prev || {}), status, ...extra };
    setMine(next);
    try {
      const headers = { ...(await getAuthHeaders()), "Content-Type": "application/json" };
      const r = await timed(fetch("/api/myForms", { method: "POST", headers, body: JSON.stringify({ form_key: key, status, ...extra }) }), 15000);
      if (!r.ok) throw new Error("save");
    } catch (e) {
      setMine((m) => ({ ...m, [key]: prev }));
      setError("Couldn't save that. Check your internet and tap again.");
    }
  };

  if (forms == null) {
    return <div style={{ padding: 40, textAlign: "center", color: "var(--c-text-tertiary)" }}>Loading forms…</div>;
  }

  return (
    <div className="w-full" style={{ maxWidth: 980, margin: "0 auto", padding: "18px 14px 80px", color: "var(--c-text-primary)" }}>
      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--c-brand-gold)" }}>Application forms 2027</div>
      <h1 className="ds-display" style={{ fontSize: 28, margin: "4px 0 6px" }}>My Forms</h1>
      <p style={{ color: "var(--c-text-secondary)", fontSize: 14, lineHeight: 1.5, maxWidth: 680 }}>
        Every IPM and BBA application form in one place. Mark each one so we only remind you about the forms you still need to fill.
        {synced && <span style={{ color: "var(--c-text-tertiary)" }}> Last checked {new Date(synced).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}.</span>}
      </p>

      <div style={{ margin: "16px 0 6px", fontSize: 12, color: "var(--c-text-tertiary)", fontWeight: 600 }}>Your IPM forms</div>
      {/* Dec 17 2026 phone check: 2 x 2 grid on phones (flex-wrap left a lone tile per row). */}
      <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", marginBottom: 16 }}>
        {[
          ["Filled", counts.filled, "#1f8a57"],
          ["Applying", counts.applying, "var(--c-brand-primary)"],
          ["Open, not marked", counts.open, "#c93338"],
          ["Not applying", counts.not_applying, "var(--c-text-tertiary)"],
        ].map(([l, n, c]) => (
          <div key={l} style={{ padding: "10px 14px", borderRadius: 12, background: "var(--c-surface)", border: "1px solid var(--c-border-faint)" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: c }}>{n}</div>
            <div style={{ fontSize: 12, color: "var(--c-text-tertiary)" }}>{l}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2" style={{ marginBottom: 12 }}>
        {[["main", "IPM forms"], ["more", "More colleges"], ["all", "All"]].map(([v, l]) => (
          <button
            key={v}
            onClick={() => setTab(v)}
            style={{
              padding: "7px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600, cursor: "pointer",
              border: "1px solid " + (tab === v ? "var(--c-brand-primary)" : "var(--c-border-soft)"),
              background: tab === v ? "var(--c-brand-primary-tint)" : "var(--c-surface)",
              color: tab === v ? "var(--c-brand-primary)" : "var(--c-text-secondary)",
            }}
          >
            {l}
          </button>
        ))}
      </div>

      {error && <div style={{ margin: "8px 0 12px", padding: "10px 12px", borderRadius: 10, background: "rgba(229,72,77,0.1)", color: "#c93338", fontSize: 13 }}>{error}</div>}

      {list.length === 0 && <div style={{ padding: 30, textAlign: "center", color: "var(--c-text-tertiary)" }}>No forms here yet.</div>}

      <div className="flex flex-col gap-3">
        {list.map((f) => {
          const gone = /open now/i.test(f.status) && passed(f);
          const st = gone ? { bg: "var(--c-surface-muted)", fg: "var(--c-text-tertiary)", label: "Last date passed" } : statusStyle(f.status);
          const my = mine[f.key]?.status || null;
          const open = /open now/i.test(f.status) && !gone;
          const d = open ? daysLeft(f.deadline_at) : null;
          return (
            <div key={f.key} style={{ padding: 16, borderRadius: 14, background: "var(--c-surface)", border: "1px solid " + (my === "filled" ? "rgba(48,164,108,0.45)" : "var(--c-border-faint)") }}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div style={{ minWidth: 0, flex: "1 1 320px" }}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{f.institute}</span>
                    <span style={{ fontSize: 11.5, fontWeight: 600, padding: "3px 9px", borderRadius: 999, background: st.bg, color: st.fg }}>{st.label}</span>
                    {d != null && d >= 0 && d <= 7 && my !== "filled" && my !== "not_applying" && (
                      <span style={{ fontSize: 11.5, fontWeight: 700, padding: "3px 9px", borderRadius: 999, background: "rgba(229,72,77,0.12)", color: "#c93338" }}>
                        {d === 0 ? "Closes today" : d === 1 ? "Closes tomorrow" : `Closes in ${d} days`}
                      </span>
                    )}
                  </div>
                  {f.program && <div style={{ fontSize: 13, color: "var(--c-text-secondary)", marginTop: 3 }}>{f.program}</div>}
                  <div style={{ fontSize: 13, color: "var(--c-text-secondary)", marginTop: 6, lineHeight: 1.5 }}>
                    <b style={{ fontWeight: 600, color: "var(--c-text-primary)" }}>Exam:</b> {f.exam || "-"}
                    <br />
                    <b style={{ fontWeight: 600, color: "var(--c-text-primary)" }}>Last date:</b> {f.last_date || "To be announced"}
                  </div>
                </div>
                {f.apply_url && (
                  <a
                    href={f.apply_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                    style={{
                      padding: "8px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap",
                      background: open ? "var(--c-accent-grad, #E9A425)" : "var(--c-surface-muted)", color: open ? "#131316" : "var(--c-text-secondary)",
                    }}
                  >
                    {open ? "Apply" : "Official page"} <ExternalLink size={13} />
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2" style={{ marginTop: 12 }}>
                <span style={{ fontSize: 12, color: "var(--c-text-tertiary)", marginRight: 2 }}>My status:</span>
                {MARKS.map((m) => {
                  const on = my === m.v;
                  return (
                    <button
                      key={m.v}
                      onClick={() => save(f.key, on ? null : m.v)}
                      className="inline-flex items-center gap-1"
                      style={{
                        padding: "6px 12px", borderRadius: 999, fontSize: 12.5, fontWeight: 600, cursor: "pointer",
                        border: "1px solid " + (on ? (m.v === "filled" ? "#1f8a57" : m.v === "applying" ? "var(--c-brand-primary)" : "var(--c-text-tertiary)") : "var(--c-border-soft)"),
                        background: on ? (m.v === "filled" ? "rgba(48,164,108,0.14)" : m.v === "applying" ? "var(--c-brand-primary-tint)" : "var(--c-surface-muted)") : "transparent",
                        color: on ? (m.v === "filled" ? "#1f8a57" : m.v === "applying" ? "var(--c-brand-primary)" : "var(--c-text-secondary)") : "var(--c-text-secondary)",
                      }}
                    >
                      {on && <Check size={13} />} {m.label}
                    </button>
                  );
                })}
                {my === "filled" && (
                  <input
                    value={appNo[f.key] || ""}
                    onChange={(e) => setAppNo((a) => ({ ...a, [f.key]: e.target.value }))}
                    onBlur={() => { if ((appNo[f.key] || "") !== (mine[f.key]?.app_no || "")) save(f.key, "filled", { app_no: appNo[f.key] || "" }); }}
                    placeholder="Application no. (optional)"
                    maxLength={60}
                    style={{ flex: "1 1 180px", maxWidth: 260, padding: "6px 10px", borderRadius: 8, fontSize: 12.5, border: "1px solid var(--c-border-soft)", background: "var(--c-surface)", color: "var(--c-text-primary)" }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p style={{ marginTop: 18, fontSize: 12, color: "var(--c-text-tertiary)", lineHeight: 1.5 }}>
        Dates and links come from our AIR 1 forms tracker and are checked against official websites. Always confirm the last date on the official page before you pay.
      </p>
    </div>
  );
}
