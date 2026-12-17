import { useCallback, useEffect, useState } from "react";
import { getAuthHeaders } from "@/utils/authHeaders";

/**
 * Admin: Forms Tracker + Send an update (Dec 15 2026).
 * · Per form: how many students marked Filled / Applying / Not applying /
 *   nothing, a "Remind not-yet students" button (bell + phone pop-up to
 *   everyone who hasn't marked it filled or not applying) and an Excel (CSV)
 *   download with names and phone numbers for counsellors.
 * · "Send an update": one message to every student's bell + phone.
 * · "Sync now": run the forms robot (normally every 3 hours).
 */

function timed(p, ms) {
  return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
}

async function api(path, opts = {}) {
  const headers = { ...(await getAuthHeaders()), ...(opts.body ? { "Content-Type": "application/json" } : {}) };
  const r = await timed(fetch(path, { ...opts, headers }), 60000);
  const ct = r.headers.get("content-type") || "";
  const data = ct.includes("json") ? await r.json() : await r.blob();
  if (!r.ok) throw new Error(data?.error || "Request failed");
  return data;
}

const LABEL = { filled: "Filled", applying: "Applying", not_applying: "Not applying", "": "Not marked" };
const card = { background: "var(--c-surface)", border: "1px solid var(--c-border-faint)", borderRadius: 14, padding: 16 };
const btn = (primary) => ({
  padding: "7px 13px", borderRadius: 999, fontSize: 12.5, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
  border: primary ? "none" : "1px solid var(--c-border-soft)",
  background: primary ? "var(--c-accent-grad, #E9A425)" : "var(--c-surface)",
  color: primary ? "#131316" : "var(--c-text-secondary)",
});
const input = { width: "100%", padding: "8px 10px", borderRadius: 8, fontSize: 13, border: "1px solid var(--c-border-soft)", background: "var(--c-surface)", color: "var(--c-text-primary)" };

export default function FormsTracker() {
  const [data, setData] = useState(null);
  const [year, setYear] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState("");
  const [sel, setSel] = useState(null);
  const [rows, setRows] = useState(null);
  const [rowFilter, setRowFilter] = useState("all");
  const [upd, setUpd] = useState({ title: "", body: "", url: "" });

  const load = useCallback(async () => {
    try {
      setData(await api("/api/formsAdmin?summary=1" + (year ? "&year=" + year : "")));
    } catch (e) {
      setMsg("Couldn't load: " + e.message);
      setData({ forms: [], audience: 0, subscribers: 0, recent: [] });
    }
  }, [year]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!sel) return undefined;
    let alive = true;
    setRows(null);
    api("/api/formsAdmin?form=" + encodeURIComponent(sel) + (year ? "&year=" + year : ""))
      .then((j) => { if (alive) setRows(j.rows || []); })
      .catch((e) => { if (alive) { setRows([]); setMsg("Couldn't load students: " + e.message); } });
    return () => { alive = false; };
  }, [sel, year]);

  const run = async (label, fn) => {
    setBusy(label);
    setMsg("");
    try { setMsg(await fn()); } catch (e) { setMsg("Failed: " + e.message); }
    setBusy("");
  };

  const sync = () => run("sync", async () => {
    const j = await api("/api/formsAdmin", { method: "POST", body: JSON.stringify({ action: "sync" }) });
    await load();
    return `Forms list updated from the AIR 1 page: ${j.rows} forms${j.opened?.length ? ", newly open: " + j.opened.join(", ") : ""}${j.alerts ? `, ${j.alerts} alert(s) sent` : ""}.`;
  });

  const remind = (f) => {
    if (!window.confirm(`Send a reminder about ${f.institute} to every student who hasn't marked it Filled or Not applying (${f.counts.applying + f.counts.unmarked} students)?`)) return;
    run("remind:" + f.key, async () => {
      const j = await api("/api/formsAdmin", { method: "POST", body: JSON.stringify({ action: "remind", form_key: f.key }) });
      await load();
      return `Reminder posted in the bell. Phone pop-ups delivered to ${j.pushed?.sent || 0} device(s).`;
    });
  };

  const download = (f) => run("csv:" + f.key, async () => {
    const blob = await api("/api/formsAdmin?form=" + encodeURIComponent(f.key) + "&csv=1" + (year ? "&year=" + year : ""));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${f.key}-form-tracker.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return "Downloaded. It opens in Excel.";
  });

  const send = () => {
    if (!upd.title.trim()) { setMsg("Write a title first."); return; }
    if (!window.confirm(`Send "${upd.title.trim()}" to every student's bell and phone?`)) return;
    run("send", async () => {
      const j = await api("/api/formsAdmin", { method: "POST", body: JSON.stringify({ action: "send", ...upd }) });
      setUpd({ title: "", body: "", url: "" });
      await load();
      return `Sent. It's in every student's bell, and popped up on ${j.pushed?.sent || 0} device(s).`;
    });
  };

  if (!data) return <div style={{ padding: 40, color: "var(--c-text-tertiary)" }}>Loading…</div>;

  const synced = (data.forms || []).reduce((a, f) => (f.synced_at && f.synced_at > a ? f.synced_at : a), "");
  const selForm = (data.forms || []).find((f) => f.key === sel);
  const shown = (rows || []).filter((r) => rowFilter === "all" || r.status === (rowFilter === "unmarked" ? "" : rowFilter));

  return (
    <div className="w-full" style={{ maxWidth: 1100, margin: "0 auto", padding: "18px 14px 80px", color: "var(--c-text-primary)" }}>
      <h1 className="ds-display" style={{ fontSize: 26, margin: "0 0 4px" }}>Forms Tracker</h1>
      <p style={{ color: "var(--c-text-secondary)", fontSize: 13.5, marginBottom: 14 }}>
        {data.audience} students (active enrolments{year ? `, target ${year}` : ""}) · {data.subscribers} device(s) have phone alerts on
        {synced && <> · forms copied from the AIR 1 page {new Date(synced).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</>}
      </p>

      {msg && <div style={{ marginBottom: 12, padding: "10px 12px", borderRadius: 10, background: "var(--c-brand-gold-tint)", fontSize: 13 }}>{msg}</div>}

      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", marginBottom: 14 }}>
        <div style={card}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Send an update to all students</div>
          <input style={{ ...input, marginBottom: 6 }} placeholder="Title, e.g. Hash IPMAT Mock 5 is live" value={upd.title} maxLength={160} onChange={(e) => setUpd({ ...upd, title: e.target.value })} />
          <textarea style={{ ...input, marginBottom: 6, minHeight: 60 }} placeholder="Message (optional)" value={upd.body} maxLength={600} onChange={(e) => setUpd({ ...upd, body: e.target.value })} />
          <input style={{ ...input, marginBottom: 8 }} placeholder="Link (optional), https://…" value={upd.url} onChange={(e) => setUpd({ ...upd, url: e.target.value })} />
          <button style={btn(true)} disabled={busy === "send"} onClick={send}>{busy === "send" ? "Sending…" : "Send to bell + phones"}</button>
        </div>
        <div style={card}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Forms robot</div>
          <p style={{ fontSize: 13, color: "var(--c-text-secondary)", lineHeight: 1.5, marginBottom: 10 }}>
            Every 3 hours it copies register.ipmcareer.com/air1commandcenter/forms. When a form opens, a last date changes, or a deadline is 7, 3 or 1 day(s) away, students get it in the bell and on their phones automatically.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button style={btn(false)} disabled={busy === "sync"} onClick={sync}>{busy === "sync" ? "Syncing…" : "Sync now"}</button>
            <select value={year} onChange={(e) => { setYear(e.target.value); }} style={{ ...input, width: "auto" }}>
              <option value="">All target years</option>
              {["2027", "2028", "2029", "2030"].map((y) => <option key={y} value={y}>Target {y}</option>)}
            </select>
          </div>
          {data.recent?.length > 0 && (
            <div style={{ marginTop: 12, fontSize: 12.5, color: "var(--c-text-secondary)" }}>
              <div style={{ fontWeight: 600, marginBottom: 4, color: "var(--c-text-primary)" }}>Last updates sent</div>
              {data.recent.slice(0, 5).map((n) => (
                <div key={n.id} style={{ padding: "3px 0" }}>{new Date(n.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · {n.title}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={{ ...card, padding: 0, overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: "left", color: "var(--c-text-tertiary)", fontSize: 12 }}>
              {["Form", "Status", "Last date", "Filled", "Applying", "Not applying", "Not marked", ""].map((h) => (
                <th key={h} style={{ padding: "10px 12px", borderBottom: "1px solid var(--c-border-faint)", fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(data.forms || []).map((f) => (
              <tr key={f.key} style={{ borderBottom: "1px solid var(--c-border-faint)", background: sel === f.key ? "var(--c-brand-primary-tint)" : "transparent" }}>
                <td style={{ padding: "9px 12px", fontWeight: 600 }}>
                  {f.institute}
                  {f.tier === "main" && <span style={{ marginLeft: 6, fontSize: 10, color: "var(--c-brand-gold)", fontWeight: 700 }}>IPM</span>}
                </td>
                <td style={{ padding: "9px 12px", color: /open now/i.test(f.status) && !(f.deadline_at && new Date(f.deadline_at) < new Date()) ? "#1f8a57" : "var(--c-text-secondary)" }}>{/open now/i.test(f.status) && f.deadline_at && new Date(f.deadline_at) < new Date() ? "Last date passed" : f.status}</td>
                <td style={{ padding: "9px 12px", color: "var(--c-text-secondary)" }}>{f.last_date}</td>
                <td style={{ padding: "9px 12px", color: "#1f8a57", fontWeight: 700 }}>{f.counts.filled}</td>
                <td style={{ padding: "9px 12px" }}>{f.counts.applying}</td>
                <td style={{ padding: "9px 12px", color: "var(--c-text-tertiary)" }}>{f.counts.not_applying}</td>
                <td style={{ padding: "9px 12px", color: "var(--c-text-tertiary)" }}>{f.counts.unmarked}</td>
                <td style={{ padding: "9px 12px" }}>
                  <div className="flex gap-1">
                    <button style={btn(false)} onClick={() => { setSel(sel === f.key ? null : f.key); setRowFilter("all"); }}>{sel === f.key ? "Hide" : "Students"}</button>
                    <button style={btn(false)} disabled={busy === "remind:" + f.key} onClick={() => remind(f)}>Remind</button>
                    <button style={btn(false)} disabled={busy === "csv:" + f.key} onClick={() => download(f)}>Excel</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sel && (
        <div style={{ ...card, marginTop: 14 }}>
          <div className="flex flex-wrap items-center justify-between gap-2" style={{ marginBottom: 10 }}>
            <div style={{ fontWeight: 600 }}>{selForm?.institute}: students</div>
            <div className="flex flex-wrap gap-1">
              {[["all", "All"], ["filled", "Filled"], ["applying", "Applying"], ["unmarked", "Not marked"], ["not_applying", "Not applying"]].map(([v, l]) => (
                <button key={v} style={{ ...btn(false), ...(rowFilter === v ? { borderColor: "var(--c-brand-primary)", color: "var(--c-brand-primary)" } : {}) }} onClick={() => setRowFilter(v)}>{l}</button>
              ))}
            </div>
          </div>
          {rows == null ? (
            <div style={{ color: "var(--c-text-tertiary)", fontSize: 13 }}>Loading…</div>
          ) : (
            <div style={{ overflowX: "auto", maxHeight: 480, overflowY: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
                <thead>
                  <tr style={{ textAlign: "left", color: "var(--c-text-tertiary)" }}>
                    {["Name", "Phone", "Email", "City", "Target", "Status", "Application no."].map((h) => <th key={h} style={{ padding: "6px 8px", fontWeight: 600 }}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {shown.slice(0, 500).map((r) => (
                    <tr key={r.email} style={{ borderTop: "1px solid var(--c-border-faint)" }}>
                      <td style={{ padding: "6px 8px" }}>{r.name || "-"}</td>
                      <td style={{ padding: "6px 8px" }}>{r.phone || "-"}</td>
                      <td style={{ padding: "6px 8px", color: "var(--c-text-secondary)" }}>{r.email}</td>
                      <td style={{ padding: "6px 8px" }}>{r.city || "-"}</td>
                      <td style={{ padding: "6px 8px" }}>{r.target_year || "-"}</td>
                      <td style={{ padding: "6px 8px", fontWeight: 600, color: r.status === "filled" ? "#1f8a57" : "inherit" }}>{LABEL[r.status] || r.status}</td>
                      <td style={{ padding: "6px 8px" }}>{r.app_no || ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {shown.length > 500 && <div style={{ padding: 8, fontSize: 12, color: "var(--c-text-tertiary)" }}>Showing 500 of {shown.length}. Use Excel for the full list.</div>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
