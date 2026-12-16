// Ascend 입구(2026-12-07)
//  · 기기 저장 칸(localStorage): ascend.last = "det" | "toeic"(각 앱이 열릴 때 적음), ascend.auto = "1"(바로 열기 켬)
//  · 바로 열기가 켜져 있고 마지막 시험이 있으면 화면을 그리기 전에 그 시험으로 넘어감. 주소에 ?stay 가 있으면 넘어가지 않음(「⌂ Ascend」 단추)
//  · 홈 화면 아이콘 하나(manifest.webmanifest, 범위 = 이 폴더 전체) + 이 입구만 저장하는 작은 서비스 워커(sw.js)
(function () {
  const get = (k) => { try { return localStorage.getItem("ascend." + k); } catch (e) { return null; } };
  const set = (k, v) => { try { v == null ? localStorage.removeItem("ascend." + k) : localStorage.setItem("ascend." + k, v); } catch (e) { /* 저장 막힘 */ } };
  const APPS = { det: { name: "Ascend DET", href: "det/index.html" }, toeic: { name: "Ascend TOEIC", href: "toeic/index.html" } };
  const last = APPS[get("last")] ? get("last") : null;
  const stay = /[?&]stay\b/.test(location.search);

  // ── 1) 바로 열기: 그리기 전에 넘어감 ──
  if (!stay && get("auto") === "1" && last) {
    location.replace(APPS[last].href);
    return;
  }

  // ── 2) 입구 화면 ──
  document.addEventListener("DOMContentLoaded", () => {
    if (last) {
      document.querySelector(`.card[data-app="${last}"] .last-mark`).hidden = false;
      const b = document.getElementById("lastBtn");
      b.href = APPS[last].href;
      b.textContent = `마지막 시험 열기 · ${APPS[last].name}`;
      document.getElementById("last").hidden = false;
    }
    // 글자 크기 3단계(2026-12-16) — core/store.js의 ET.view(기기 저장 ascend.fontSize)
    const fsBtns = document.querySelectorAll(".fs-pick [data-fs]");
    const fsShow = () => fsBtns.forEach((b) => b.setAttribute("aria-checked", String(b.dataset.fs === ET.view.fontSize())));
    fsBtns.forEach((b) => b.addEventListener("click", () => { ET.view.setFontSize(b.dataset.fs); fsShow(); }));
    fsShow();
    const box = document.getElementById("autoOpen");
    box.checked = get("auto") === "1";
    box.addEventListener("change", () => set("auto", box.checked ? "1" : null));
  });

  // ── 3) 홈 화면 아이콘(manifest)·서비스 워커: 웹 주소(https)에서만. localhost는 확인용 ascend.swTest = "1"일 때만 ──
  const web = location.protocol === "https:" || location.protocol === "http:";
  if (!web) return;
  const l = document.createElement("link");
  l.rel = "manifest"; l.href = "manifest.webmanifest";
  document.head.appendChild(l);
  if (!("serviceWorker" in navigator)) return;
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (local && get("swTest") !== "1") return;
  const me = document.currentScript;
  const v = ((me && /[?&]v=([^&]+)/.exec(me.src)) || [])[1] || "dev";
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js?v=" + v, { scope: "./" }).catch(() => { /* 등록 실패해도 입구는 그대로 동작 */ });
  });
})();
