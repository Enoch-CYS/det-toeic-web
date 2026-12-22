// 큰 문제은행은 나중에 읽기(2026-12-02, 핸드폰 속도) — 첫 화면에 필요 없는 문제은행을 묶음별로 필요할 때 읽습니다.
//  · index.html에는 앱 코드와 작은 문제은행(RS·FB)만 넣고, 나머지는 여기 GROUPS에 적습니다.
//  · 첫 화면이 그려진 뒤 쉬는 틈에 ORDER 순서로 미리 읽어 두므로, 보통은 단추를 누를 때 이미 읽혀 있습니다.
//  · 서비스 워커(sw.js)도 이 목록을 읽어 미리 저장합니다(importScripts). 그래서 document가 없을 때는 목록만 내놓습니다.
//  · 버전(?v=)은 이 파일 주소의 ?v=를 그대로 씁니다 → 배포하기.bat이 index.html의 ?v=만 바꾸면 모두 따라 바뀝니다.
//  · 순서 주의: *-2.js·*-3.js와 mock-sets.js는 1판 배열에 push하므로 같은 묶음 안에서 1판 뒤에 둡니다.
(function (g) {
  const GROUPS = {
    writing: ["data/writing.js", "data/writing-2.js"], // -2 = 새 Interactive Writing 16주제(2026-12-22)
    ew: ["data/exam-words.js"],
    sets: ["data/interactive-reading.js", "data/interactive-reading-2.js", "data/interactive-listening.js", "data/interactive-listening-2.js", "data/mock-sets.js", "data/interactive-reading-3.js", "data/interactive-listening-3.js"], // -3 = 새 18세트씩(2026-12-22)
    rsNotes: ["data/read-select-notes.js"],
    rc: ["data/read-complete.js", "data/read-complete-trans.js", "data/read-complete-2.js"], // -2 = 새 36문단(2026-12-17), 번역 뒤에
    lt: ["data/listen-type.js"],
    speaking: ["data/speaking.js", "data/speaking-2.js"], // -2 = 새 RTS 16·IS 26주제(2026-12-22)
    mock: ["data/mock.js"],
    spell: ["data/spelling.js"] // 단어장 「철자 연습」(2026-12-02)
  };
  // 화면·유형마다 필요한 묶음
  const NEEDS = {
    rs: ["rsNotes"], fb: [], rc: ["rc"], lt: ["lt"], ir: ["sets"], il: ["sets"],
    quick: ["rsNotes", "ew", "sets"],
    writing: ["writing"], speaking: ["speaking", "writing"],
    all: Object.keys(GROUPS)
  };
  const ORDER = ["writing", "rsNotes", "ew", "sets", "rc", "lt", "speaking", "mock", "spell"]; // 미리 읽는 순서
  g.DET_LAZY = { GROUPS, NEEDS, ORDER };
  if (typeof document === "undefined") return; // 서비스 워커 안

  const me = document.currentScript;
  const v = ((me && /[?&]v=([^&]+)/.exec(me.src)) || [])[1] || "";
  const base = me ? me.src.replace(/js\/lazy\.js.*$/, "") : "";
  const files = {}; // 파일 → Promise
  const groups = {}; // 묶음 → Promise
  const done = {};

  function loadFile(f) {
    if (files[f]) return files[f];
    files[f] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = base + f + (v ? "?v=" + v : "");
      s.async = false; // 넣은 순서대로 실행(1판 → 2판)
      s.onload = () => resolve();
      s.onerror = () => { delete files[f]; reject(new Error(f)); };
      document.head.appendChild(s);
    });
    return files[f];
  }
  function group(name) {
    if (!groups[name]) {
      groups[name] = Promise.all((GROUPS[name] || []).map(loadFile))
        .then(() => { done[name] = true; })
        .catch((e) => { delete groups[name]; throw e; });
    }
    return groups[name];
  }
  const names = (keys) => [].concat(...keys.map((k) => NEEDS[k] || [k]));
  // 필요한 묶음이 모두 읽혔는지(읽혔으면 기다리지 않고 바로 그림)
  const ready = (...keys) => names(keys).every((n) => done[n]);
  const need = (...keys) => Promise.all(names(keys).map(group));
  // 첫 화면을 그린 뒤 쉬는 틈에 차례로 미리 읽기
  function prefetch(onEach) {
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 200));
    let i = 0;
    const step = () => {
      if (i >= ORDER.length) return;
      const n = ORDER[i++];
      group(n).then(() => { if (onEach) onEach(n); idle(step); }, () => idle(step));
    };
    idle(step);
  }

  g.DET = g.DET || {};
  g.DET.lazy = { v, need, ready, prefetch, GROUPS, NEEDS };
})(typeof window !== "undefined" ? window : self);
