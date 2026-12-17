// 「자동 원본 저장 켜짐 (컴퓨터 이름)」 작은 표시(2026-12-16)
//  컴퓨터의 Ascend 서버(tools/serve.py, localhost)에서 열었고 교재 폴더(Books)를 찾았을 때만 화면 왼쪽 아래에 늘 보임.
//  웹 주소(github.io)·핸드폰·파일로 열면 아무것도 하지 않음. 누르면 교재 폴더 위치를 알려 줌.
(function () {
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  function show(st) {
    const b = document.createElement("div");
    b.className = "origin-badge";
    b.setAttribute("role", "status");
    const on = st.booksOk !== false;
    b.textContent = on ? "● 자동 원본 저장 켜짐 (" + (st.machine || "이 컴퓨터") + ")" : "○ 원본 저장 꺼짐 — 교재 폴더를 찾지 못함";
    b.title = (on ? "토익 ✎ 고치기가 교재 폴더의 원본 꾸러미에도 저장돼요.\n" : "") + "교재 폴더: " + (st.booksDir || "");
    b.style.cssText = "position:fixed;left:.4rem;bottom:.35rem;z-index:40;padding:.15rem .55rem;border-radius:999px;" +
      "font-size:.9rem;line-height:1.5;background:rgba(18,20,22,.88);border:1px solid " + (on ? "rgba(45,212,191,.55)" : "rgba(245,158,11,.6)") +
      ";color:" + (on ? "#9fe8dc" : "#f5c27a") + ";pointer-events:auto;cursor:help;max-width:calc(100vw - .8rem);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.85";
    // 핸드폰 폭(아래 탭 막대가 있음)에서는 막대 위로
    const lift = () => { b.style.bottom = document.documentElement.classList.contains("dev-phone") ? "4.6rem" : ".35rem"; };
    lift();
    window.addEventListener("resize", lift);
    // 실전 모의고사 중(토익 body.mk-on·DET body.mock-on)에는 숨김 — 아래 막대의 「← 이전」 단추를 가리지 않게(12-17)
    const css = document.createElement("style");
    css.textContent = "body.mk-on .origin-badge, body.mock-on .origin-badge { display: none; }";
    document.head.appendChild(css);
    document.body.appendChild(b);
  }
  function go() {
    fetch("/api/toeic/status", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((st) => { if (st && st.machine) show(st); })
      .catch(() => {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
