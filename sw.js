// Ascend 입구 서비스 워커(2026-12-07) — 입구 화면 파일만 이 기기에 저장해 인터넷 없이도 아이콘이 열리게 합니다.
//  · det/·toeic/ 요청은 건드리지 않습니다(각 앱의 서비스 워커가 맡음).
//  · 버전 = 등록 주소의 ?v= (index.html의 ?v=와 같음, 배포하기.bat이 바꿈) → 바뀌면 예전 저장본을 지움
const V = new URL(self.location.href).searchParams.get("v") || "dev";
const PREFIX = "ascend-entry-";
const CACHE = PREFIX + V;
const SHELL = ["index.html", "manifest.webmanifest", "core/store.js?v=" + V, "core/origin-badge.js?v=" + V, "ascend/ascend.js?v=" + V, "ascend/ascend.css?v=" + V,
  "ascend/icons/icon.svg", "ascend/icons/icon-192.png", "ascend/icons/favicon-32.png", "ascend/icons/apple-touch-icon.png"];
const BASE = new URL("./", self.location.href).href;
const OWN = new Set(SHELL.map((p) => new URL(p, BASE).href).concat([BASE]));

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
});
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  const bare = url.origin + url.pathname;
  if (e.request.method !== "GET" || !(OWN.has(url.href) || OWN.has(bare))) return; // 입구 파일이 아니면 그냥 인터넷으로
  const isPage = e.request.mode === "navigate";
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (isPage) {
      // 입구 화면은 인터넷 먼저(2.5초), 안 되면 저장본
      const net = fetch(bare, { cache: "no-cache" }).then((r) => { if (r.ok) c.put("index.html", r.clone()); return r; });
      try {
        const r = await Promise.race([net, new Promise((res) => setTimeout(res, 2500, null))]);
        if (r) return r;
      } catch (err) { /* 인터넷 없음 */ }
      return (await c.match("index.html")) || net;
    }
    return (await c.match(e.request)) || fetch(e.request);
  })());
});
