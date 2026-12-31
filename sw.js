const C = "youi-v1";
const FILES = [
 "./",
 "./index.html",
 "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js",
 "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js",
 "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js"
];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
const save = (req, res) => { if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(C).then(c => c.put(req, copy)); } return res; };
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  if (r.mode === "navigate") e.respondWith(fetch(r).then(res => save("./index.html", res)).catch(() => caches.match("./index.html")));
  else if (u.pathname.includes("/firebasejs/") || u.hostname.startsWith("fonts.") || (r.destination === "image"))
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => save(r, res))));
});
