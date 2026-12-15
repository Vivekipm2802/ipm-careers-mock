// ============================================================
// Web push without any npm package (Dec 15 2026).
//
// We send "tickle" pushes with NO payload: only a VAPID-signed
// POST to the browser's push endpoint. The service worker
// (public/sw.js) then asks /api/push?latest=1&endpoint=… for the
// newest notification meant for that device and shows it. No
// payload = no aes128gcm encryption code to maintain.
//
// VAPID keys live in public.app_secrets (vapid_public = raw P-256
// public key, base64url; vapid_private = private JWK JSON). They are
// read with the service key only. NEVER log or return the private key.
// ============================================================
const crypto = require("crypto");
const { createClient } = require("@supabase/supabase-js");

function svc() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

let _keys = null;
let _keysAt = 0;
async function getVapidKeys() {
  if (_keys && Date.now() - _keysAt < 10 * 60 * 1000) return _keys;
  const sb = svc();
  if (!sb) return null;
  const { data } = await sb.from("app_secrets").select("name,value").in("name", ["vapid_public", "vapid_private"]);
  const pub = (data || []).find((r) => r.name === "vapid_public");
  const priv = (data || []).find((r) => r.name === "vapid_private");
  if (!pub || !priv) return null;
  _keys = { publicKey: pub.value, privateJwk: JSON.parse(priv.value) };
  _keysAt = Date.now();
  return _keys;
}

function b64url(buf) {
  return Buffer.from(buf).toString("base64url");
}

function vapidJwt(audience, privateJwk) {
  const header = b64url(JSON.stringify({ typ: "JWT", alg: "ES256" }));
  const payload = b64url(
    JSON.stringify({
      aud: audience,
      exp: Math.floor(Date.now() / 1000) + 12 * 3600,
      sub: "mailto:info@ipmcareer.com",
    })
  );
  const data = header + "." + payload;
  const key = crypto.createPrivateKey({ key: privateJwk, format: "jwk" });
  const sig = crypto.sign("sha256", Buffer.from(data), { key, dsaEncoding: "ieee-p1363" });
  return data + "." + b64url(sig);
}

// Send one empty push. Returns { ok, gone, status }.
async function sendTickle(endpoint, keys) {
  try {
    const aud = new URL(endpoint).origin;
    const jwt = vapidJwt(aud, keys.privateJwk);
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    const r = await fetch(endpoint, {
      method: "POST",
      headers: {
        TTL: "86400",
        Urgency: "normal",
        "Content-Length": "0",
        Authorization: "vapid t=" + jwt + ", k=" + keys.publicKey,
      },
      signal: ctrl.signal,
    }).finally(() => clearTimeout(t));
    return { ok: r.status >= 200 && r.status < 300, gone: r.status === 404 || r.status === 410, status: r.status };
  } catch (e) {
    return { ok: false, gone: false, status: 0 };
  }
}

// Push to a list of subscription rows ({endpoint,email}). Cleans up
// dead subscriptions. Runs 20 at a time. Returns counts.
async function pushToSubscriptions(rows) {
  const keys = await getVapidKeys();
  const sb = svc();
  if (!keys || !sb || !rows?.length) return { sent: 0, failed: 0, removed: 0 };
  let sent = 0, failed = 0, removed = 0;
  for (let i = 0; i < rows.length; i += 20) {
    const chunk = rows.slice(i, i + 20);
    const results = await Promise.all(chunk.map((r) => sendTickle(r.endpoint, keys)));
    const okEndpoints = [];
    const goneEndpoints = [];
    results.forEach((res, k) => {
      if (res.ok) { sent++; okEndpoints.push(chunk[k].endpoint); }
      else if (res.gone) { removed++; goneEndpoints.push(chunk[k].endpoint); }
      else failed++;
    });
    if (okEndpoints.length) await sb.from("push_subscriptions").update({ last_ok_at: new Date().toISOString(), fail_count: 0 }).in("endpoint", okEndpoints);
    if (goneEndpoints.length) await sb.from("push_subscriptions").delete().in("endpoint", goneEndpoints);
  }
  return { sent, failed, removed };
}

module.exports = { getVapidKeys, pushToSubscriptions, svc };
