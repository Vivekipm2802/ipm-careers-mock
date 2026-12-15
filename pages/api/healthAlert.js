// ============================================================
// POST /api/healthAlert — emails the daily health-check result
// (2026-12-14, owner: "health check also does not come mail").
//
// GitHub only emails a failed scheduled run to the GitHub account that
// last edited the schedule, and our commits carry a machine address
// (ipmcareer@IPMs-MacBook-Air.local) that belongs to no account, so the
// owner never heard about failures. The health check now calls this
// route itself; the email goes out through the portal's normal mailer.
//
// Auth: header x-health-key must equal SUPABASE_SERVICE_KEY (present in
// Vercel and as a GitHub Actions secret already, so no new setup).
// Recipients: HEALTH_ALERT_TO (comma list) if set, else ADMIN_EMAILS.
// Body: { ok: boolean, title: string, report: string (markdown) }
// ============================================================

import crypto from "crypto";
const { getTransporter, getFromAddress } = require("@/lib/emailTransporter");

function sameKey(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length > 0 && x.length === y.length && crypto.timingSafeEqual(x, y);
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function mdToHtml(md) {
  return String(md || "")
    .split("\n")
    .map((line) => {
      let l = esc(line).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
      if (/^#{1,3} /.test(line)) return `<h3 style="margin:18px 0 6px;font-size:16px">${l.replace(/^#{1,3} /, "")}</h3>`;
      if (/^\s*- /.test(line)) return `<div style="margin:4px 0 4px ${line.startsWith("  ") ? 22 : 8}px">• ${l.replace(/^\s*- /, "")}</div>`;
      return l ? `<div style="margin:4px 0">${l}</div>` : "";
    })
    .join("\n");
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!sameKey(req.headers["x-health-key"], process.env.SUPABASE_SERVICE_KEY)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const to = String(process.env.HEALTH_ALERT_TO || process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!to.length) return res.status(500).json({ error: "No recipients configured (HEALTH_ALERT_TO / ADMIN_EMAILS)" });

  const { ok, title, report } = req.body || {};
  const subject = `${ok ? "✅" : "❌"} Portal health check: ${String(title || (ok ? "all good" : "problems found")).slice(0, 140)}`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#1b1b1b;max-width:720px">
    <p style="margin:0 0 12px">Daily check of study.ipmcareer.com by the robot student.</p>
    ${mdToHtml(report)}
    <p style="margin:18px 0 0;color:#777;font-size:12px">Sent automatically by the portal health check.</p>
  </div>`;
  let senders = [];
  try {
    const transporter = getTransporter();
    senders = transporter.senders || [];
    await transporter.sendMail({ from: getFromAddress(), to: to.join(", "), subject, html, text: String(report || "") });
    return res.status(200).json({ sent: to.length, senders });
  } catch (e) {
    // sender ids + their errors only (no passwords) so a failing mail setup can be diagnosed
    return res.status(500).json({ error: e.message || "Could not send", senders, attempts: e.attempts || [] });
  }
}
