// 문제 고르기 — 모든 유형이 같은 규칙을 씁니다.
//  ① 오늘 복습할 문제(dueMax개까지, 오래 기다린 것부터) → ② 안 해 본 문제(무작위) → ③ 가장 오래전에 본 문제(익힌 것은 맨 뒤)
//  난이도 비율은 최근 정답률로 정합니다(잘할수록 어려운 문제를 더 많이).
(function () {
  const ET = (window.ET = window.ET || {});

  // 최근 k회 정답률(%) — 기록이 없으면 null
  function recentAcc(sessions, type, k = 3) {
    const r = sessions.filter((s) => s.type === type).slice(-k);
    return r.length ? r.reduce((a, s) => a + (s.n ? (s.ok / s.n) * 100 : 0), 0) / r.length : null;
  }

  // w: { start, low, mid, high: [쉬움, 보통, 어려움 비율], lowBelow, highFrom }
  // adjust(선택): (비율, 힘들어하는지) → 새 비율. 앱이 목표 점수에 맞춰 어려운 문제 비율을 옮길 때 씀
  function levelMix(acc, n, w, adjust) {
    let x = acc === null ? w.start : acc < w.lowBelow ? w.low : acc >= w.highFrom ? w.high : w.mid;
    if (adjust) x = adjust(x.slice(), acc !== null && acc < w.lowBelow);
    const total = x[0] + x[1] + x[2];
    const c = x.map((v) => Math.floor((v * n) / total));
    let left = n - c[0] - c[1] - c[2];
    for (let i = 1; left > 0; i = (i + 1) % 3, left--) c[i]++;
    return { 1: c[0], 2: c[1], 3: c[2] };
  }

  // all: 문제 목록(id·lv), state: 문제별 상태, key: 문제 → 상태 열쇠, mix: 남은 수 → 난이도별 수
  // half: 있으면 난이도마다 참/거짓 반반(예: 진짜/가짜 단어)
  function pick({ all, state, key, n, dueMax, mix, half, today }) {
    const st = state;
    const chosen = new Set();
    const due = all
      .filter((it) => ET.srs.isDue(st[key(it)], today))
      .sort((a, b) => st[key(a)].due.localeCompare(st[key(b)].due))
      .slice(0, Math.min(dueMax, n));
    due.forEach((it) => chosen.add(it.id));

    const order = (list) => {
      const unseen = ET.ui.shuffle(list.filter((it) => !st[key(it)]));
      const seen = list.filter((it) => st[key(it)]).sort((a, b) =>
        (st[key(a)].mastered ? 1 : 0) - (st[key(b)].mastered ? 1 : 0) ||
        (st[key(a)].last || "").localeCompare(st[key(b)].last || ""));
      return unseen.concat(seen);
    };
    const take = (list, k) => {
      const out = [];
      for (const it of list) { if (out.length >= k) break; if (!chosen.has(it.id)) { chosen.add(it.id); out.push(it); } }
      return out;
    };

    const m = mix(n - due.length);
    const fresh = [];
    [1, 2, 3].forEach((lv) => {
      const k = m[lv];
      const pool = all.filter((it) => it.lv === lv);
      if (!half) { fresh.push(...take(order(pool), k)); return; }
      const a = Math.ceil(k / 2) - (Math.random() < 0.5 && k % 2 ? 1 : 0);
      fresh.push(...take(order(pool.filter(half)), a));
      fresh.push(...take(order(pool.filter((it) => !half(it))), k - a));
    });
    const list = due.concat(fresh);
    if (list.length < n) list.push(...take(order(all), n - list.length)); // 모자라면 아무 문제로
    return ET.ui.shuffle(list).map((it) => Object.assign({ review: due.includes(it) }, it));
  }

  ET.picker = { recentAcc, levelMix, pick };
})();
