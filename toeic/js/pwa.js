// Ascend TOEIC — 기기 모양·설치형 웹앱(2026-12-07, DET js/pwa.js와 같은 방식)
//  1) <html>에 dev-phone / dev-fold / dev-pc 이름표 → CSS가 화면을 맞춤. TOEIC.device()
//  2) 홈 화면 아이콘은 Ascend 하나: 맨 위 폴더의 manifest(../manifest.webmanifest)를 연결 → 설치하면 Ascend 입구가 열림
//  3) 서비스 워커(sw.js): 웹 주소(https)에서만. localhost는 확인할 때만(localStorage toeic.swTest = "1"). file://에서는 아무것도 안 함
//  4) Ascend 입구의 「마지막 시험」 = toeic
(function () {
  window.TOEIC = window.TOEIC || {};
  const html = document.documentElement;
  const me = document.currentScript;
  const v = ((me && /[?&]v=([^&]+)/.exec(me.src)) || [])[1] || "dev";
  try { localStorage.setItem("ascend.last", "toeic"); } catch (e) { /* 저장 막힘 */ }

  const coarse = window.matchMedia("(pointer: coarse)");
  const device = () => (window.innerWidth < 640 ? "phone" : coarse.matches && window.innerWidth < 1200 ? "fold" : "pc");
  let cur = "";
  const listeners = [];
  function mark() {
    const d = device();
    if (d === cur) return;
    const first = !cur;
    if (cur) html.classList.remove("dev-" + cur);
    cur = d;
    html.classList.add("dev-" + d);
    if (!first) listeners.forEach((fn) => fn(d));
  }
  mark();
  let rt;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(mark, 150); });
  TOEIC.device = () => cur;
  TOEIC.onDevice = (fn) => listeners.push(fn);
  if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) html.classList.add("is-app");

  const web = location.protocol === "https:" || location.protocol === "http:";
  if (!web) return;
  const l = document.createElement("link");
  l.rel = "manifest"; l.href = "../manifest.webmanifest";
  document.head.appendChild(l);
  if (!("serviceWorker" in navigator)) return;
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  let test = false;
  try { test = localStorage.getItem("toeic.swTest") === "1"; } catch (e) { /* 저장 막힘 */ }
  if (local && !test) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js?v=" + v, { scope: "./" }).then((reg) => {
      const skip = (w) => { if (w) w.postMessage("skip"); };
      skip(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const w = reg.installing;
        if (w) w.addEventListener("statechange", () => { if (w.state === "installed") skip(w); });
      });
    }).catch(() => { /* 등록 실패해도 앱은 그대로 */ });
  });
})();
