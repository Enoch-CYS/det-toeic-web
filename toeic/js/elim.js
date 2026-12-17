// 보기 지우기(2026-12-16 카드 결정) — Part 3~7 문제 화면, 보기 오른쪽 끝의 작은 ⊘ 단추(44px)
//  · 누르면 그 보기에 줄을 긋고 흐리게, 다시 누르면 되살림. 지운 보기를 골라도 되고, 고르면 저절로 되살아남(실전 시험 도구와 같게)
//  · 기억은 그 판(drill.run 한 번, 모의고사 한 회) 안에서만 — 기록·복습에는 남기지 않음
//  · Part 1·2는 넣지 않음(보기 글이 화면에 없음), Part 3~7 모두(12-17 Part 5 추가)
//  쓰는 법: const ex = TOEIC.elim.create(root, saved?) → 보기 단추 html을 ex.wrap(it, i, html)로 감싸 그림 → 판이 끝나면 ex.off()
(function () {
  const TOEIC = (window.TOEIC = window.TOEIC || {});
  const L = "ABCD";
  const PARTS = new Set([3, 4, 5, 6, 7]);
  const key = (id, i) => `${id}:${i}`;

  // saved: 이어 풀기 저장(모의고사 mockrun)처럼 바깥에서 쥐고 있는 배열 — 있으면 그 배열을 그대로 고쳐 씀
  function create(root, saved) {
    const list = Array.isArray(saved) ? saved : [];
    const has = (k) => list.includes(k);
    let onChange = null;
    function set(k, on) {
      const at = list.indexOf(k);
      if (on && at < 0) list.push(k);
      if (!on && at >= 0) list.splice(at, 1);
      if (onChange) onChange(list);
    }
    function wrap(it, i, html) {
      if (!it || !PARTS.has(it.part)) return html;
      const k = key(it.id, i), on = has(k);
      return `<div class="opt-row ${on ? "struck" : ""}">${html}<button type="button" class="opt-x" data-x="${k.replace(/"/g, "&quot;")}" aria-pressed="${on}" aria-label="(${L[i]}) 보기 ${on ? "되살리기" : "지우기"}" title="보기 ${on ? "되살리기" : "지우기"}">⊘</button></div>`;
    }
    function onClick(e) {
      const x = e.target.closest(".opt-x");
      if (x) {
        const row = x.closest(".opt-row"), on = !row.classList.contains("struck");
        row.classList.toggle("struck", on);
        x.setAttribute("aria-pressed", String(on));
        const L2 = x.getAttribute("aria-label").replace(/지우기|되살리기/, on ? "되살리기" : "지우기");
        x.setAttribute("aria-label", L2); x.title = on ? "보기 되살리기" : "보기 지우기";
        set(x.dataset.x, on);
        return;
      }
      // 지운 보기를 고르면 되살림
      const row = e.target.closest(".opt-row.struck");
      if (row && e.target.closest(".q-opt") && !e.target.closest(".q-opt").disabled) {
        const bx = row.querySelector(".opt-x");
        row.classList.remove("struck");
        bx.setAttribute("aria-pressed", "false");
        set(bx.dataset.x, false);
      }
    }
    // 숫자·글자 키로 고를 때도 되살림(단추를 누르지 않았으니 여기서)
    function unstrike(it, i) {
      if (!it || !has(key(it.id, i))) return;
      set(key(it.id, i), false);
      const bx = root.querySelector(`.opt-x[data-x="${CSS.escape(key(it.id, i))}"]`);
      if (bx) { bx.closest(".opt-row").classList.remove("struck"); bx.setAttribute("aria-pressed", "false"); }
    }
    root.addEventListener("click", onClick);
    return {
      wrap, has, unstrike,
      onChange(fn) { onChange = fn; },
      off() { root.removeEventListener("click", onClick); }
    };
  }

  TOEIC.elim = { create, PARTS };
})();
