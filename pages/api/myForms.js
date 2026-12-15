// ============================================================
// /api/myForms — the student's "My forms" list (Dec 15 2026).
// GET  → { forms: [catalog rows], mine: {form_key: {status, app_no}}, synced_at }
// POST { form_key, status: 'applying'|'filled'|'not_applying'|null, app_no? }
//      status null clears the mark.
// Catalog comes from the AIR 1 forms page via lib/formsSync (robot).
// ============================================================
const { getAuthUser } = require("@/lib/apiAuth");
const { svc } = require("@/lib/webPush");

const STATUSES = ["applying", "filled", "not_applying"];

export default async function handler(req, res) {
  const user = await getAuthUser(req);
  if (!user?.email) return res.status(401).json({ error: "Unauthorized" });
  const sb = svc();
  if (!sb) return res.status(500).json({ error: "Server not configured" });
  const email = user.email.toLowerCase();
  try {
    if (req.method === "GET") {
      const [{ data: forms }, { data: mine }] = await Promise.all([
        sb.from("forms_catalog")
          .select("key,institute,program,exam,last_date,deadline_at,status,apply_url,tier,sort,synced_at")
          .eq("active", true)
          .order("sort", { ascending: true }),
        sb.from("student_forms").select("form_key,status,app_no,updated_at").eq("email", email),
      ]);
      const map = {};
      (mine || []).forEach((r) => { map[r.form_key] = { status: r.status, app_no: r.app_no, updated_at: r.updated_at }; });
      const synced = (forms || []).reduce((a, f) => (f.synced_at && f.synced_at > a ? f.synced_at : a), "");
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).json({ forms: forms || [], mine: map, synced_at: synced || null });
    }
    if (req.method === "POST") {
      const { form_key, status } = req.body || {};
      const app_no = req.body?.app_no != null ? String(req.body.app_no).trim().slice(0, 60) : undefined;
      if (!form_key) return res.status(400).json({ error: "form_key required" });
      if (status == null) {
        await sb.from("student_forms").delete().eq("email", email).eq("form_key", form_key);
        return res.status(200).json({ ok: true });
      }
      if (!STATUSES.includes(status)) return res.status(400).json({ error: "bad status" });
      const row = { email, form_key, status, updated_at: new Date().toISOString() };
      if (app_no !== undefined) row.app_no = app_no || null;
      const { error } = await sb.from("student_forms").upsert(row);
      if (error) return res.status(400).json({ error: "Could not save" });
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: "Method not allowed" });
  } catch (e) {
    return res.status(500).json({ error: "Could not load forms" });
  }
}
