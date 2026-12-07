// Ascend TOEIC 서비스 워커(2026-12-07, DET sw.js와 같은 방식) — 앱 파일을 이 기기에 저장해 빨리(인터넷 없이도) 켜지게 합니다.
//  · 버전 = 등록 주소의 ?v= (index.html의 ?v=와 같음). 배포하기.bat이 ?v=를 바꾸면 새로 깔리고 예전 저장본은 지움
//  · 첫 화면(index.html)은 인터넷 먼저(2.5초), ?v= 파일은 저장본 먼저
//  · 책 내용(글·음원)은 여기에 없음 — js/books.js가 IndexedDB에 따로 보관
const V = new URL(self.location.href).searchParams.get("v") || "dev";
const PREFIX = "ascend-toeic-";
const CACHE = PREFIX + V;

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const res = await fetch("index.html", { cache: "no-cache" });
    const page = await res.clone().text();
    const assets = Array.from(page.matchAll(/(?:src|href)="([^"]+\?v=[^"]+)"/g), (m) => m[1]);
    await c.put("index.html", res);
    await c.addAll(Array.from(new Set(assets.concat(["../ascend/icons/favicon-32.png", "../ascend/icons/apple-touch-icon.png", "../manifest.webmanifest"]))));
  })());
});
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (e.request.mode === "navigate") {
      const net = fetch(url.origin + url.pathname, { cache: "no-cache" }).then((r) => { if (r.ok) c.put("index.html", r.clone()); return r; });
      try {
        const r = await Promise.race([net, new Promise((res) => setTimeout(res, 2500, null))]);
        if (r) return r;
      } catch (err) { /* 인터넷 없음 */ }
      return (await c.match("index.html")) || net;
    }
    return (await c.match(e.request)) || fetch(e.request);
  })());
});
