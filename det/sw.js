// 서비스 워커(2026-12-02) — 앱 파일을 이 기기에 미리 저장해 두고 빨리(인터넷 없이도) 켜지게 합니다.
//  · 버전 = 등록 주소의 ?v= (index.html의 ?v=와 같음). 배포하기.bat이 ?v=를 바꾸면 새 서비스 워커가 깔리고, 예전 저장본은 지웁니다.
//  · 첫 화면(index.html)은 「인터넷 먼저」: 새 배포를 바로 받고, 인터넷이 없거나 느리면(2.5초) 저장본을 씁니다.
//  · ?v=가 붙은 파일(코드·문제은행)은 「저장본 먼저」: 버전이 주소에 들어 있으니 바뀔 일이 없습니다.
//  · 사진(photos/)은 처음 볼 때 따로 저장합니다(크기가 커서 미리 받지 않음, 버전과 무관하게 유지).
const V = new URL(self.location.href).searchParams.get("v") || "dev";
const PREFIX = "ascend-det-";
const CACHE = PREFIX + V;
const PHOTOS = PREFIX + "photos";
importScripts("js/lazy.js?v=" + V);

const LAZY = [].concat(...Object.values(self.DET_LAZY.GROUPS)).map((f) => f + "?v=" + V);
const SHELL = ["manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];

self.addEventListener("install", (e) => {
  self.skipWaiting(); // 다 받으면 예전 서비스 워커를 기다리지 않고 바로 바꿈
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const res = await fetch("index.html", { cache: "no-cache" });
    const page = await res.clone().text();
    // index.html에 적힌 ?v= 파일(코드·CSS·작은 문제은행)을 그대로 모음 → 목록을 따로 고칠 일이 없음
    const assets = Array.from(page.matchAll(/(?:src|href)="([^"]+\?v=[^"]+)"/g), (m) => m[1]);
    await c.put("index.html", res);
    await c.addAll(Array.from(new Set(assets.concat(LAZY, SHELL))));
  })());
});

// 페이지가 「새 서비스 워커가 기다리는 중」을 보면 보내는 신호 → 바로 바꿈(js/pwa.js)
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); });

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE && k !== PHOTOS).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function pageFirstFromNetwork(req) {
  const c = await caches.open(CACHE);
  // 페이지 이동 요청(mode: navigate)은 옵션을 붙여 다시 쓸 수 없어 주소로 새로 요청
  const net = fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then((res) => {
    if (res.ok) c.put("index.html", res.clone());
    return res;
  });
  const timeout = new Promise((resolve) => setTimeout(resolve, 2500, null));
  try {
    const res = await Promise.race([net, timeout]);
    if (res) return res;
  } catch (err) { /* 인터넷 없음 → 저장본 */ }
  const saved = await c.match("index.html");
  return saved || net;
}

async function savedFirst(req, cacheName) {
  const c = await caches.open(cacheName);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) c.put(req, res.clone());
  return res;
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") { e.respondWith(pageFirstFromNetwork(req)); return; }
  if (url.pathname.includes("/photos/")) { e.respondWith(savedFirst(req, PHOTOS)); return; }
  if (url.searchParams.has("v") || url.pathname.includes("/icons/") || url.pathname.endsWith(".webmanifest")) e.respondWith(savedFirst(req, CACHE));
});
