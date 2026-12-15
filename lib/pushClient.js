// ============================================================
// Browser side of phone / laptop pop-ups (Dec 15 2026).
// Every network call is time-boxed (CLAUDE.md: no unbounded calls).
// ============================================================
import { getAuthHeaders } from "@/utils/authHeaders";

function withTimeout(p, ms) {
  return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
}

export function pushSupported() {
  if (typeof window === "undefined") return false;
  return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}

// iPhone/iPad Safari only allows pop-ups once the portal is added to the home screen.
export function needsHomeScreen() {
  if (typeof window === "undefined") return false;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator.standalone === true;
  return ios && !standalone;
}

export function pushPermission() {
  if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
  return Notification.permission; // 'default' | 'granted' | 'denied'
}

function b64ToBytes(b64url) {
  const pad = "=".repeat((4 - (b64url.length % 4)) % 4);
  const raw = atob((b64url + pad).replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

async function saveSubscription(sub) {
  const headers = { ...(await getAuthHeaders()), "Content-Type": "application/json" };
  const r = await withTimeout(fetch("/api/push", { method: "POST", headers, body: JSON.stringify({ subscription: sub.toJSON ? sub.toJSON() : sub }) }), 15000);
  return r.ok;
}

async function getRegistration() {
  const reg = await withTimeout(navigator.serviceWorker.register("/sw.js", { scope: "/" }), 15000);
  await withTimeout(navigator.serviceWorker.ready, 15000);
  return reg;
}

// Ask permission (must be called from a click) and save this device.
export async function enablePush() {
  if (!pushSupported()) return { ok: false, reason: "unsupported" };
  if (needsHomeScreen()) return { ok: false, reason: "homescreen" };
  const perm = await Notification.requestPermission();
  if (perm !== "granted") return { ok: false, reason: perm };
  try {
    const reg = await getRegistration();
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      const kr = await withTimeout(fetch("/api/push?key=1"), 15000);
      const { publicKey } = await kr.json();
      if (!publicKey) return { ok: false, reason: "server" };
      sub = await withTimeout(reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(publicKey) }), 20000);
    }
    const saved = await saveSubscription(sub);
    return saved ? { ok: true } : { ok: false, reason: "server" };
  } catch (e) {
    return { ok: false, reason: "error" };
  }
}

// Already allowed earlier: quietly make sure this device is saved for the
// student who is signed in now (handles a different student on the same laptop).
export async function syncPushIfGranted() {
  try {
    if (!pushSupported() || Notification.permission !== "granted") return false;
    const reg = await getRegistration();
    const sub = await reg.pushManager.getSubscription();
    if (!sub) return false;
    return await saveSubscription(sub);
  } catch (e) {
    return false;
  }
}

export async function disablePush() {
  try {
    if (!pushSupported()) return;
    const reg = await navigator.serviceWorker.getRegistration("/");
    const sub = reg && (await reg.pushManager.getSubscription());
    if (!sub) return;
    const headers = { ...(await getAuthHeaders()), "Content-Type": "application/json" };
    await withTimeout(fetch("/api/push", { method: "POST", headers, body: JSON.stringify({ unsubscribe: sub.endpoint }) }), 15000).catch(() => {});
    await sub.unsubscribe();
  } catch (e) { /* ignore */ }
}
