// ============================================================
// Portal notifications (Dec 15 2026): the bell + phone pop-ups.
//
// A notification row is either for everyone (email null) or for one
// student (email set). Form reminders carry form_key +
// exclude_statuses so students who already marked that form
// "filled" / "not applying" never see (or get pushed) the nudge.
// ============================================================
const { svc, pushToSubscriptions } = require("./webPush");

const MAX_AGE_DAYS = 60;

function isVisible(n, email, myStatus) {
  if (n.email && n.email.toLowerCase() !== String(email || "").toLowerCase()) return false;
  if (n.form_key && Array.isArray(n.exclude_statuses) && n.exclude_statuses.length) {
    const st = myStatus[n.form_key];
    if (st && n.exclude_statuses.includes(st)) return false;
  }
  return true;
}

async function myStatusMap(sb, email) {
  const { data } = await sb.from("student_forms").select("form_key,status").eq("email", email.toLowerCase());
  const m = {};
  (data || []).forEach((r) => { m[r.form_key] = r.status; });
  return m;
}

async function listForUser(email, limit = 30) {
  const sb = svc();
  if (!sb || !email) return { items: [], unread: 0 };
  const lower = email.toLowerCase();
  const since = new Date(Date.now() - MAX_AGE_DAYS * 864e5).toISOString();
  const [{ data: rows }, statuses, { data: seen }] = await Promise.all([
    sb.from("notifications")
      .select("id,created_at,title,body,slug,url,kind,email,form_key,exclude_statuses")
      .or(`email.is.null,email.eq.${lower}`)
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(120),
    myStatusMap(sb, lower),
    sb.from("notification_seen").select("last_seen_at").eq("email", lower).maybeSingle(),
  ]);
  const visible = (rows || []).filter((n) => isVisible(n, lower, statuses)).slice(0, limit);
  const lastSeen = seen?.last_seen_at ? new Date(seen.last_seen_at).getTime() : 0;
  const items = visible.map((n) => ({
    id: n.id, created_at: n.created_at, title: n.title, body: n.body, slug: n.slug, url: n.url, kind: n.kind,
    unread: new Date(n.created_at).getTime() > lastSeen,
  }));
  return { items, unread: items.filter((i) => i.unread).length };
}

async function markSeen(email) {
  const sb = svc();
  if (!sb || !email) return;
  await sb.from("notification_seen").upsert({ email: email.toLowerCase(), last_seen_at: new Date().toISOString() });
}

// Which push subscriptions should get this notification?
async function subscriptionsFor(sb, n) {
  if (n.email) {
    const { data } = await sb.from("push_subscriptions").select("endpoint,email").eq("email", n.email.toLowerCase());
    return data || [];
  }
  const all = [];
  for (let from = 0; ; from += 1000) {
    const { data } = await sb.from("push_subscriptions").select("endpoint,email").range(from, from + 999);
    if (!data?.length) break;
    all.push(...data);
    if (data.length < 1000) break;
  }
  if (n.form_key && n.exclude_statuses?.length) {
    const { data: ex } = await sb.from("student_forms").select("email").eq("form_key", n.form_key).in("status", n.exclude_statuses);
    const skip = new Set((ex || []).map((r) => r.email.toLowerCase()));
    return all.filter((s) => !skip.has(s.email.toLowerCase()));
  }
  return all;
}

// Insert a notification and push it. dedupe_key makes robot alerts
// idempotent: a second call with the same key does nothing.
async function createAndPush(n, { push = true } = {}) {
  const sb = svc();
  if (!sb) return { created: false, error: "no database" };
  const row = {
    title: String(n.title || "").slice(0, 160),
    body: n.body ? String(n.body).slice(0, 600) : null,
    slug: n.slug || null,
    url: n.url || null,
    kind: n.kind || "update",
    email: n.email ? n.email.toLowerCase() : null,
    form_key: n.form_key || null,
    exclude_statuses: n.exclude_statuses || null,
    created_by: n.created_by || null,
    dedupe_key: n.dedupe_key || null,
  };
  if (!row.title) return { created: false, error: "title required" };
  if (row.dedupe_key) {
    const { data: ex } = await sb.from("notifications").select("id").eq("dedupe_key", row.dedupe_key).maybeSingle();
    if (ex) return { created: false, duplicate: true, id: ex.id };
  }
  const { data, error } = await sb.from("notifications").insert(row).select("id").single();
  if (error) return { created: false, error: error.message };
  let pushed = { sent: 0, failed: 0, removed: 0 };
  if (push) {
    const subs = await subscriptionsFor(sb, row);
    pushed = await pushToSubscriptions(subs);
    await sb.from("notifications").update({ pushed_at: new Date().toISOString() }).eq("id", data.id);
  }
  return { created: true, id: data.id, pushed };
}

// The service worker asks this after a push: newest notification
// (last 2 days) visible to the device's student.
async function latestForEndpoint(endpoint) {
  const sb = svc();
  if (!sb || !endpoint) return null;
  const { data: sub } = await sb.from("push_subscriptions").select("email").eq("endpoint", endpoint).maybeSingle();
  if (!sub) return null;
  const { items } = await listForUser(sub.email, 5);
  const fresh = items.find((i) => Date.now() - new Date(i.created_at).getTime() < 2 * 864e5);
  return fresh || null;
}

module.exports = { listForUser, markSeen, createAndPush, latestForEndpoint, isVisible };
