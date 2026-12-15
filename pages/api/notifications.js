// ============================================================
// /api/notifications — the student's bell (Dec 15 2026).
// GET              → { items: [{id,created_at,title,body,slug,url,kind,unread}], unread }
// POST {seen:true} → marks everything up to now as read
// Service-role read through lib/notify (tables have no RLS policies).
// ============================================================
const { getAuthUser } = require("@/lib/apiAuth");
const { listForUser, markSeen } = require("@/lib/notify");

export default async function handler(req, res) {
  const user = await getAuthUser(req);
  if (!user?.email) return res.status(401).json({ error: "Unauthorized" });
  try {
    if (req.method === "GET") {
      const out = await listForUser(user.email, 30);
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).json(out);
    }
    if (req.method === "POST") {
      await markSeen(user.email);
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: "Method not allowed" });
  } catch (e) {
    return res.status(500).json({ error: "Could not load notifications" });
  }
}
