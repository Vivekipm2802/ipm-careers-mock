// ============================================================
// /api/formsAdmin — admin "Forms tracker" + "Send an update" (Dec 15 2026).
// requireAdmin on every call.
// GET  ?summary=1[&year=2027]          → { forms:[{...catalog, counts}], audience, subscribers, recent }
// GET  ?form=<key>[&year=][&csv=1]     → { form, rows:[{email,name,phone,city,target_year,status,app_no,updated_at}] } or CSV
// POST { action:'remind', form_key }   → bell + pop-up to students who have NOT marked it filled / not applying
// POST { action:'send', title, body, url?, slug? } → bell + pop-up to everyone
// POST { action:'sync' }               → run the forms robot now
// Audience = students with an active enrollment, plus anyone who marked a form.
// ============================================================
const { requireAdmin } = require("@/lib/apiAuth");
const { svc } = require("@/lib/webPush");
const { createAndPush } = require("@/lib/notify");
const { runFormsSync } = require("@/lib/formsSync");

async function pageAll(build) {
  const out = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await build().range(from, from + 999);
    if (error || !data?.length) break;
    out.push(...data);
    if (data.length < 1000) break;
  }
  return out;
}

async function audience(sb, year) {
  const [enr, marks, profiles] = await Promise.all([
    pageAll(() => sb.from("enrollments").select("email,name,is_expired")),
    pageAll(() => sb.from("student_forms").select("email,form_key,status,app_no,updated_at")),
    pageAll(() => sb.from("student_profiles").select("email,full_name,phone,city,target_year")),
  ]);
  const prof = {};
  profiles.forEach((p) => { if (p.email) prof[p.email.toLowerCase()] = p; });
  const people = {};
  enr.forEach((e) => {
    if (!e.email || e.is_expired === true) return;
    const k = e.email.toLowerCase();
    if (!people[k]) people[k] = { email: k, name: e.name || null };
  });
  marks.forEach((m) => { const k = m.email.toLowerCase(); if (!people[k]) people[k] = { email: k, name: null }; });
  let list = Object.values(people).map((p) => {
    const pr = prof[p.email] || {};
    return { email: p.email, name: pr.full_name || p.name || "", phone: pr.phone || "", city: pr.city || "", target_year: pr.target_year || null };
  });
  if (year) list = list.filter((p) => String(p.target_year || "") === String(year));
  return { list, marks };
}

function csvCell(v) {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

const LABEL = { filled: "Filled", applying: "Applying (not filled yet)", not_applying: "Not applying", "": "Not marked yet" };

export default async function handler(req, res) {
  const admin = await requireAdmin(req);
  if (!admin) return res.status(401).json({ error: "Unauthorized" });
  const sb = svc();
  if (!sb) return res.status(500).json({ error: "Server not configured" });
  const year = req.query.year ? String(req.query.year) : null;

  try {
    if (req.method === "GET" && req.query.summary) {
      const [{ data: forms }, aud, { count: subscribers }, { data: recent }] = await Promise.all([
        sb.from("forms_catalog").select("*").eq("active", true).order("sort"),
        audience(sb, year),
        sb.from("push_subscriptions").select("endpoint", { count: "exact", head: true }),
        sb.from("notifications").select("id,created_at,title,kind,created_by,email").is("email", null).order("created_at", { ascending: false }).limit(15),
      ]);
      const inAud = new Set(aud.list.map((p) => p.email));
      const counts = {};
      aud.marks.forEach((m) => {
        if (!inAud.has(m.email.toLowerCase())) return;
        counts[m.form_key] = counts[m.form_key] || { filled: 0, applying: 0, not_applying: 0 };
        counts[m.form_key][m.status]++;
      });
      const out = (forms || []).map((f) => {
        const c = counts[f.key] || { filled: 0, applying: 0, not_applying: 0 };
        return { ...f, counts: { ...c, unmarked: Math.max(0, aud.list.length - c.filled - c.applying - c.not_applying) } };
      });
      return res.status(200).json({ forms: out, audience: aud.list.length, subscribers: subscribers || 0, recent: recent || [] });
    }

    if (req.method === "GET" && req.query.form) {
      const key = String(req.query.form);
      const [{ data: form }, aud] = await Promise.all([
        sb.from("forms_catalog").select("*").eq("key", key).maybeSingle(),
        audience(sb, year),
      ]);
      if (!form) return res.status(404).json({ error: "Form not found" });
      const mine = {};
      aud.marks.filter((m) => m.form_key === key).forEach((m) => { mine[m.email.toLowerCase()] = m; });
      const order = { filled: 0, applying: 1, not_applying: 3 };
      const rows = aud.list.map((p) => ({ ...p, status: mine[p.email]?.status || "", app_no: mine[p.email]?.app_no || "", updated_at: mine[p.email]?.updated_at || null }))
        .sort((a, b) => (order[a.status] ?? 2) - (order[b.status] ?? 2) || a.name.localeCompare(b.name));
      if (req.query.csv) {
        const head = ["Name", "Email", "Phone", "City", "Target year", "Status", "Application no.", "Marked on"];
        const lines = [head.join(",")].concat(rows.map((r) => [r.name, r.email, r.phone, r.city, r.target_year || "", LABEL[r.status] || r.status, r.app_no, r.updated_at ? r.updated_at.slice(0, 10) : ""].map(csvCell).join(",")));
        res.setHeader("Content-Type", "text/csv; charset=utf-8");
        res.setHeader("Content-Disposition", `attachment; filename="${key}-form-tracker.csv"`);
        return res.status(200).send("﻿" + lines.join("\n"));
      }
      return res.status(200).json({ form, rows });
    }

    if (req.method === "POST") {
      const b = req.body || {};
      if (b.action === "sync") {
        const out = await runFormsSync();
        return res.status(out.ok ? 200 : 502).json(out);
      }
      if (b.action === "remind") {
        const { data: f } = await sb.from("forms_catalog").select("*").eq("key", String(b.form_key || "")).maybeSingle();
        if (!f) return res.status(404).json({ error: "Form not found" });
        const out = await createAndPush({
          kind: "form_reminder",
          title: `Reminder: ${f.institute} form`,
          body: `${f.last_date && !/to be announced/i.test(f.last_date) ? "Last date: " + f.last_date + ". " : ""}Not filled yet? Apply now, then mark it in My Forms.`,
          url: f.apply_url, slug: "myforms", form_key: f.key,
          exclude_statuses: ["filled", "not_applying"],
          created_by: admin.email,
        });
        return res.status(200).json(out);
      }
      if (b.action === "send") {
        const title = String(b.title || "").trim();
        if (!title) return res.status(400).json({ error: "Title required" });
        const url = b.url && /^https?:\/\//.test(String(b.url)) ? String(b.url) : null;
        const out = await createAndPush({ kind: "update", title, body: String(b.body || "").trim() || null, url, slug: b.slug || null, created_by: admin.email });
        return res.status(200).json(out);
      }
      return res.status(400).json({ error: "Unknown action" });
    }
    return res.status(405).json({ error: "Method not allowed" });
  } catch (e) {
    return res.status(500).json({ error: "Forms admin error" });
  }
}
