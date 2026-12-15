// ============================================================
// /api/cron/formsSync — the forms robot's trigger (Dec 15 2026).
// Called every 3 hours by a Supabase pg_cron job ("forms-robot-3h",
// pg_net POST with header x-cron-token = app_secrets.cron_token).
// (A GitHub workflow was the first plan, but the owner's GitHub token has
// no "workflow" scope, so pushes containing .github/workflows/* are refused.)
// Also accepts x-health-key = SUPABASE_SERVICE_KEY for manual / health runs.
// ============================================================
const crypto = require("crypto");
const { runFormsSync } = require("@/lib/formsSync");
const { svc } = require("@/lib/webPush");

function same(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length > 0 && x.length === y.length && crypto.timingSafeEqual(x, y);
}

async function authorised(req) {
  if (same(req.headers["x-health-key"], process.env.SUPABASE_SERVICE_KEY)) return true;
  const token = req.headers["x-cron-token"];
  if (!token) return false;
  const sb = svc();
  if (!sb) return false;
  const { data } = await sb.from("app_secrets").select("value").eq("name", "cron_token").maybeSingle();
  return !!data && same(token, data.value);
}

export const config = { maxDuration: 60 };

export default async function handler(req, res) {
  if (!(await authorised(req))) return res.status(401).json({ error: "Unauthorized" });
  try {
    const out = await runFormsSync();
    return res.status(out.ok ? 200 : 502).json(out);
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e?.message || e).slice(0, 200) });
  }
}
