const CACHE="artifact-pwa-v2";
const ASSETS=[
  "./",
  "index.html",
  "app.js",
  "sw.js",
  "manifest.webmanifest",
  "slides/Fossils.png",
  "slides/Shark Teeth.png",
  "slides/Arrowheads.png",
  "slides/Obsidian.png",
  "slides/Historical House Items.png",
  "slides/Precious Stones.png",
  "icons/icon-192.png",
  "icons/icon-192-maskable.png",
  "icons/icon-512.png",
  "icons/icon-512-maskable.png",
  "icons/apple-touch-180.png",
  "icons/favicon-32.png"
];

self.addEventListener("install",(e)=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
});

self.addEventListener("activate",(e)=>{
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  );
});

self.addEventListener("fetch",(e)=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
