/* IPM Careers study portal: service worker for phone / laptop pop-ups (Dec 15 2026).
 * Pushes arrive WITHOUT a payload. We ask /api/push for the newest update meant
 * for this device and show it. No fetch handler on purpose: the portal itself
 * is never cached or changed by this worker. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) { event.waitUntil(self.clients.claim()); });

self.addEventListener("push", function (event) {
  event.waitUntil((async function () {
    var item = null;
    try {
      var sub = await self.registration.pushManager.getSubscription();
      if (sub) {
        var r = await fetch("/api/push?latest=1&endpoint=" + encodeURIComponent(sub.endpoint), { cache: "no-store" });
        var j = await r.json();
        item = j && j.item;
      }
    } catch (e) { /* show the generic note below */ }
    var title = (item && item.title) || "IPM Careers";
    var body = (item && item.body) || "You have a new update on your study portal.";
    var url = item && item.slug ? "/?p=" + encodeURIComponent(item.slug) : (item && item.url) || "/";
    await self.registration.showNotification(title, {
      body: body,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      tag: item ? "ipm-" + item.id : "ipm-update",
      data: { url: url },
    });
  })());
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || "/";
  event.waitUntil((async function () {
    var all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (var i = 0; i < all.length; i++) {
      var c = all[i];
      if (new URL(c.url).origin === self.location.origin && "focus" in c) {
        if (url.charAt(0) === "/" && "navigate" in c) { try { await c.navigate(url); } catch (e) {} }
        return c.focus();
      }
    }
    return self.clients.openWindow(url);
  })());
});
