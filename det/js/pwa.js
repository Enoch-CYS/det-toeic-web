// 설치형 웹앱(PWA)·기기 모양(2026-12-02)
//  1) 기기 모양: phone(좁은 화면) · fold(터치 + 넓은 화면, 펼친 폴더블·태블릿) · pc(마우스)
//     → <html>에 dev-phone / dev-fold / dev-pc 이름표를 달아 CSS가 화면을 맞추고, DET.device()로 앱이 첫 화면을 고릅니다.
//  2) manifest 연결과 서비스 워커(sw.js) 등록: 웹 주소(https)에서만. 버전은 이 파일 주소의 ?v=를 그대로 넘깁니다.
//     로컬 서버(localhost)에서는 고친 파일이 바로 보이도록 서비스 워커를 쓰지 않습니다(확인할 때만 localStorage det.swTest = "1").
//     file://(더블클릭)에서는 아무것도 하지 않습니다.
(function () {
  window.DET = window.DET || {};
  const html = document.documentElement;
  const me = document.currentScript;
  const v = ((me && /[?&]v=([^&]+)/.exec(me.src)) || [])[1] || "dev";
  try { localStorage.setItem("ascend.last", "det"); } catch (e) { /* Ascend 입구의 「마지막 시험」(2026-12-07) */ }

  // ── 1) 기기 모양 ──
  const coarse = window.matchMedia("(pointer: coarse)");
  function device() {
    const w = window.innerWidth;
    if (w < 640) return "phone";
    if (coarse.matches && w < 1200) return "fold";
    return "pc";
  }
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
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(mark, 150); }); // 접었다 펴기·화면 돌리기
  DET.device = () => cur;
  DET.onDevice = (fn) => listeners.push(fn);
  if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) html.classList.add("is-app");

  // ── 2) manifest·서비스 워커 ──
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const web = location.protocol === "https:" || location.protocol === "http:";
  if (!web) return;
  const link = (rel, href, extra) => { const l = document.createElement("link"); l.rel = rel; l.href = href; Object.assign(l, extra || {}); document.head.appendChild(l); };
  link("manifest", "manifest.webmanifest");
  if (!("serviceWorker" in navigator)) return;
  let test = false;
  try { test = localStorage.getItem("det.swTest") === "1"; } catch (e) { /* 저장 막힘 */ }
  if (local && !test) {
    // 로컬 확인 중에는 예전에 깔린 서비스 워커를 지워 늘 새 파일을 봅니다.
    navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => r.unregister())).catch(() => {});
    return;
  }
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js?v=" + v, { scope: "./" }).then((reg) => {
      // 새 판이 다 받아져 기다리고 있으면 바로 바꾸라고 알림(예전 저장본은 새 서비스 워커가 지움)
      const skip = (w) => { if (w) w.postMessage("skip"); };
      skip(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const w = reg.installing;
        if (w) w.addEventListener("statechange", () => { if (w.state === "installed") skip(w); });
      });
    }).catch(() => { /* 등록 실패해도 앱은 그대로 동작 */ });
  });
})();
