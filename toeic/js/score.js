// Ascend TOEIC 예상 점수(2026-12-09) — ※ 공식 점수가 아닙니다. 이 앱의 기록으로 어림한 「예상」입니다.
//  카드 결정: 진단 + 최근 30일 기록 · 화면은 「약 760 (720~800)」 + LC·RC · 약한 파트는 알려 주고 집중 연습 단추
//
// 계산법(화면 「어떻게 계산하나요?」에도 그대로 밝힘)
//  1) 파트별 정답률 = 마지막 진단의 처음 답 + 최근 30일 풀이의 처음 답(복습·진단 회차는 뺌)
//     진단 몫은 그 파트를 최근에 20문항 풀 때까지 차츰 줄어 30%까지(기록이 쌓일수록 평소 실력 쪽으로)
//     (2026-12-10) 실전 모의고사를 마치면 진단과 모의고사 중 더 최근 것이 「바탕」 — 모의고사는 문항이 많아 그만큼 늦게 줄어듦(파트 문항 수까지)
//  2) 영역 정답률 = 파트 정답률을 실전 문항 수로 섞음(LC: P1 6·P2 25·P3 39·P4 30 / RC: P5 30·P6 16·P7 54)
//     기록이 없는 파트는 같은 영역의 다른 파트 평균으로 채움
//  3) 영역 점수 = 정답률을 널리 알려진 일반 환산표(맞힌 수 → 5~495)의 가운데 값으로 바꿈(앞뒤 칸은 직선으로 이음)
//  4) 범위 = 푼 문항 수가 적을수록 넓게(정답률 ± √(p(1−p)/n), 최소 ±4%p) + 영역마다 ±10
//  목표선: 목표 점수를 LC = 목표/2 + 25, RC = 나머지로 나눔(LC가 보통 조금 높음) → 그 점수에 필요한 정답률
(function () {
  const TOEIC = (window.TOEIC = window.TOEIC || {});
  const W = { lc: { 1: 6, 2: 25, 3: 39, 4: 30 }, rc: { 5: 30, 6: 16, 7: 54 } };
  const SEC_OF = { 1: "lc", 2: "lc", 3: "lc", 4: "lc", 5: "rc", 6: "rc", 7: "rc" };
  // 정답률(%) → 환산 점수. 일반에 알려진 환산표 구간(예: 86~90% → 405~475)의 가운데 값
  const TABLE = {
    lc: [[0, 5], [3, 15], [8, 27], [13, 45], [18, 62], [23, 87], [28, 105], [33, 122], [38, 147], [43, 177], [48, 207], [53, 235], [58, 265], [63, 295], [68, 325], [73, 355], [78, 382], [83, 410], [88, 440], [93, 465], [98, 488], [100, 495]],
    rc: [[0, 5], [3, 17], [8, 25], [13, 42], [18, 60], [23, 77], [28, 97], [33, 120], [38, 147], [43, 177], [48, 202], [53, 232], [58, 262], [63, 292], [68, 322], [73, 350], [78, 375], [83, 405], [88, 430], [93, 457], [98, 478], [100, 495]]
  };
  const DAYS = 30;        // 최근 기록 기간
  const FADE = 20;        // 그 파트를 이만큼 풀면 진단 몫이 가장 작아짐
  const DIAG_MIN = 0.3;   // 진단 몫의 바닥
  const MIN_SEC = 20;     // 진단 없이 점수를 내려면 영역마다 이만큼
  const RECOMMEND = 14;   // 다시 진단을 권하는 날 수(카드 결정)
  const r5 = (x) => Math.round(x / 5) * 5;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  function conv(sec, acc) {
    const t = TABLE[sec], x = clamp(acc, 0, 1) * 100;
    for (let i = 1; i < t.length; i++) {
      if (x <= t[i][0]) { const [x0, y0] = t[i - 1], [x1, y1] = t[i]; return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0); }
    }
    return 495;
  }
  // 점수 → 필요한 정답률(conv의 반대)
  function inv(sec, score) {
    const t = TABLE[sec], y = clamp(score, 5, 495);
    for (let i = 1; i < t.length; i++) {
      if (y <= t[i][1]) { const [x0, y0] = t[i - 1], [x1, y1] = t[i]; return (x0 + ((y - y0) / (y1 - y0)) * (x1 - x0)) / 100; }
    }
    return 1;
  }
  const split = (T) => { const lc = Math.min(495, r5(T / 2 + 25)); return { lc, rc: Math.min(495, T - lc) }; };
  // 문항 열쇠 "s5:t1:101"의 번호로 파트
  function partOfId(id) {
    const m = /:(\d+)$/.exec(id || ""), no = m ? +m[1] : 0;
    return no <= 0 ? 0 : no <= 6 ? 1 : no <= 31 ? 2 : no <= 70 ? 3 : no <= 100 ? 4 : no <= 130 ? 5 : no <= 146 ? 6 : no <= 200 ? 7 : 0;
  }

  // 최근 30일 처음 답(복습·진단 회차, 바탕이 된 모의고사 회차 제외): [{id, ok, tag, date}]
  function recentAnswers(pid, base) {
    const since = ET.ui.addDays(ET.ui.today(), -(DAYS - 1));
    const out = [];
    TOEIC.store.sessionsOf(pid).forEach((s) => {
      if (s.date < since || s.mode === "review" || s.mode === "diag" || (base && s.mode === "mock" && s.at === base.at) || !s.ans) return;
      s.ans.forEach((a) => out.push({ id: a[0], ok: !!a[1], tag: a[4] || "", date: s.date }));
    });
    return out;
  }
  // 바탕 = 마지막 진단과 마지막 모의고사 중 더 최근 것(모의고사 기록은 kind: "half"|"full")
  const lastDiag = (pid) => {
    const d = TOEIC.store.diagOf(pid).slice(-1)[0] || null, m = TOEIC.store.mocksOf(pid).filter((x) => x.ans && x.kind).slice(-1)[0] || null;
    return !d ? m : !m ? d : m.at > d.at ? m : d;
  };

  // diagNow: 막 마친 진단(아직 저장 전)으로 계산할 때
  function summary(pid, T, diagNow) {
    const diag = diagNow || lastDiag(pid), rec = recentAnswers(pid, diag);
    const P = {};
    [1, 2, 3, 4, 5, 6, 7].forEach((p) => { P[p] = { nd: 0, okd: 0, nr: 0, okr: 0 }; });
    if (diag) diag.ans.forEach((a) => { const p = P[partOfId(a[0])]; if (p) { p.nd++; p.okd += a[1] ? 1 : 0; } });
    rec.forEach((a) => { const p = P[partOfId(a.id)]; if (p) { p.nr++; p.okr += a.ok ? 1 : 0; } });
    const goal = split(T);
    const need = { lc: inv("lc", goal.lc), rc: inv("rc", goal.rc) };
    Object.keys(P).forEach((k) => {
      const p = P[k];
      const wd = p.nd ? Math.max(DIAG_MIN, 1 - p.nr / Math.max(FADE, p.nd)) : 0;
      p.n = wd * p.nd + p.nr;
      p.acc = p.n ? (wd * p.okd + p.okr) / p.n : null;
      p.need = need[SEC_OF[k]];
      p.count = p.nd + p.nr;
    });
    const sec = (s) => {
      const parts = Object.keys(W[s]);
      const have = parts.filter((k) => P[k].acc !== null);
      const nEff = parts.reduce((a, k) => a + P[k].n, 0);
      if (!have.length || (!diag && nEff < MIN_SEC)) return { score: null, n: nEff, need: MIN_SEC - nEff };
      const fill = have.reduce((a, k) => a + P[k].acc, 0) / have.length;
      const wsum = parts.reduce((a, k) => a + W[s][k], 0);
      const acc = parts.reduce((a, k) => a + W[s][k] * (P[k].acc !== null ? P[k].acc : fill), 0) / wsum;
      const h = Math.max(0.04, Math.sqrt((acc * (1 - acc)) / Math.max(1, nEff)));
      return { score: r5(conv(s, acc)), lo: r5(clamp(conv(s, acc - h) - 10, 5, 495)), hi: r5(clamp(conv(s, acc + h) + 10, 5, 495)), acc, n: nEff, goal: goal[s] };
    };
    const lc = sec("lc"), rc = sec("rc");
    const total = lc.score !== null && rc.score !== null ? lc.score + rc.score : null;
    // 약한 파트: 목표선보다 낮은 파트 중 차이가 큰 것(적어도 2문항 푼 파트만)
    const weak = Object.keys(P).map(Number).filter((k) => P[k].acc !== null && P[k].count >= 2 && P[k].acc < P[k].need)
      .sort((a, b) => (P[a].acc - P[a].need) - (P[b].acc - P[b].need));
    const since = diag ? Math.round((new Date(ET.ui.today()) - new Date(diag.date)) / 86400000) : null;
    return { T, goal, lc, rc, total, lo: total !== null ? lc.lo + rc.lo : null, hi: total !== null ? lc.hi + rc.hi : null,
      parts: P, weak, diag, since, recommend: !diag || since >= RECOMMEND, baseName: diag && diag.kind ? "모의고사" : "진단" };
  }

  // 유형 묶음(js/tags.js)별 처음 답 — 「진단」은 바탕(마지막 진단 또는 모의고사) [푼 수, 맞힌 수] — days: 최근 며칠(없으면 남은 기록 전부), diag: 마지막 진단도 넣기
  //  복습 회차는 뺌(이미 틀린 문제라 실력보다 낮게 나옴)
  function groupStats(pid, part, bank, { days = null, diag = true } = {}) {
    const tagOf = {};
    (bank || []).forEach((it) => { tagOf[it.id] = it.tag || ""; });
    const t = {};
    const add = (id, ok, tag) => {
      if (partOfId(id) !== part) return;
      const g = TOEIC.tags.of(part, tag || tagOf[id] || "").group;
      const r = (t[g] = t[g] || [0, 0]); r[0]++; r[1] += ok ? 1 : 0;
    };
    const since = days ? ET.ui.addDays(ET.ui.today(), -(days - 1)) : "";
    const d = diag && lastDiag(pid);
    if (d) d.ans.forEach((a) => add(a[0], a[1], "")); // 그 진단 회차 기록은 아래에서 빼서 두 번 세지 않음
    TOEIC.store.sessionsOf(pid).forEach((s) => {
      if (s.date < since || s.mode === "review" || (d && (s.mode === "diag" || s.mode === "mock") && s.at === d.at) || !s.ans) return;
      s.ans.forEach((a) => add(a[0], a[1], a[4]));
    });
    return t;
  }
  // 파트 안의 약한 유형 묶음(처음 답 정답률 75% 아래, 2번 이상 푼 것) — 진단 + 최근 30일
  function weakTags(pid, part, bank) {
    const t = groupStats(pid, part, bank, { days: DAYS });
    return Object.keys(t).filter((k) => k !== "기타" && t[k][0] >= 2 && t[k][1] / t[k][0] < 0.75)
      .sort((a, b) => t[a][1] / t[a][0] - t[b][1] / t[b][0]).map((k) => ({ tag: k, n: t[k][0], acc: Math.round((t[k][1] / t[k][0]) * 100) }));
  }

  const HOW = `이 점수는 <b>공식 점수가 아니라 이 앱의 기록으로 어림한 예상</b>이에요. 파트별 정답률(마지막 진단 또는 실전 모의고사 중 최근 것 + 최근 30일 처음 답, 복습은 뺌)을
    실전 문항 수 비율(LC: Part 1 6·2 25·3 39·4 30 / RC: Part 5 30·6 16·7 54)로 섞은 뒤, 널리 알려진 일반 환산표의 가운데 값으로 LC·RC 각 5~495점으로 바꿔요.
    실제 시험은 회차마다 환산이 달라서, 푼 문항이 적을수록 범위를 넓게 보여 드려요. 기록이 쌓이면 진단보다 평소 실력 쪽으로 옮겨 가요(모의고사는 문항이 많아 더 오래 바탕이 돼요).`;

  TOEIC.score = { summary, weakTags, groupStats, conv, inv, split, partOfId, HOW, RECOMMEND, W };
})();
