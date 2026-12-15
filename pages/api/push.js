// ============================================================
// /api/push — phone / laptop pop-ups (Dec 15 2026).
// GET  ?key=1                     → { publicKey }  (VAPID public key, safe to share)
// GET  ?latest=1&endpoint=<url>   → { item } newest notification for that device
//                                   (called by public/sw.js after a push; the
//                                   endpoint URL itself is the device's secret)
// POST { subscription }           → save this device for the signed-in student
// POST { unsubscribe: endpoint }  → forget this device
// ============================================================
const { getAuthUser } = require("@/lib/apiAuth");
const { getVapidKeys, svc } = require("@/lib/webPush");
const { latestForEndpoint } = require("@/lib/notify");

export default async function handler(req, res) {
  try {
    if (req.method === "GET" && req.query.key) {
      const keys = await getVapidKeys();
      if (!keys) return res.status(503).json({ error: "Pop-ups not configured" });
      return res.status(200).json({ publicKey: keys.publicKey });
    }
    if (req.method === "GET" && req.query.latest) {
      const endpoint = String(req.query.endpoint || "");
      if (!/^https:\/\//.test(endpoint)) return res.status(400).json({ error: "endpoint required" });
      const item = await latestForEndpoint(endpoint);
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).json({ item });
    }
    if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

    const user = await getAuthUser(req);
    if (!user?.email) return res.status(401).json({ error: "Unauthorized" });
    const sb = svc();
    if (!sb) return res.status(500).json({ error: "Server not configured" });
    const body = req.body || {};

    if (body.unsubscribe) {
      await sb.from("push_subscriptions").delete().eq("endpoint", String(body.unsubscribe)).eq("email", user.email.toLowerCase());
      return res.status(200).json({ ok: true });
    }
    const endpoint = body.subscription?.endpoint;
    if (!endpoint || !/^https:\/\//.test(endpoint)) return res.status(400).json({ error: "subscription required" });
    const { error } = await sb.from("push_subscriptions").upsert({
      endpoint,
      email: user.email.toLowerCase(),
      user_agent: String(req.headers["user-agent"] || "").slice(0, 300),
      fail_count: 0,
    });
    if (error) return res.status(500).json({ error: "Could not save" });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: "Push error" });
  }
}
