// 목표 점수 기준(2026-11-29) — 앱 추정 DET 점수 + 유형별 목표 준비도 + 다음에 할 일
// ※ 공식 점수가 아닙니다. DET는 유형별 배점을 공개하지 않으므로, 이 앱의 기록으로 어림한 「앱 추정치」입니다.
//   공식 연습 시험(englishtest.duolingo.com)의 점수와 견주어 보며 쓰세요.
//
// 계산법(화면에도 그대로 밝힘)
//  · 객관식 유형(RS·FB·RC·LT + 세트 IR·IL): 최근 30일·최근 10회의 난이도별 정답률로
//      추정 = 60 + 25×쉬움 정답률 + 25×보통 정답률 + 40×어려움 정답률   (모두 100%면 150, 어려움을 못 풀면 100점대)
//      난이도 1 쉬움 ≈ B1, 2 보통 ≈ B2, 3 어려움 ≈ C1(130) — 어려운 문제일수록 무게가 큼
//      RS는 평균 반응이 3.5초를 넘으면 −5, LT는 타자 속도가 30 WPM 아래면 −5
//  · 쓰기: 최근 5세트의 분량(5분 120·사진 35·3분 60단어 기준)과 자기평가(1~5)로  50 + 60×분량 + 40×(자기평가−1)/4
//  · 말하기: 최근 5세트의 말한 시간(90초 과제 75%·35초 과제 70% 기준)·가장 긴 침묵(3초)과 자기평가로  50 + 60×유창성 + 40×(자기평가−1)/4
//      (자기평가가 없으면 그 부분은 20점으로 봄)
//  · 영역: Reading = RS·FB·RC·IR 평균, Listening = LT·IL 평균(세트 문제 2026-11-30), Writing, Speaking → 종합 = 영역 평균을 DET처럼 5점 단위로 올림
(function () {
  const { today, addDays } = ET.ui;
  const S = () => DET.store;
  const TYPES = ["rs", "fb", "rc", "lt", "ir", "il"]; // ir·il = 세트 문제(2026-11-30)
  const MIN_UNITS = 20; // 이만큼은 풀어야 추정(단어·칸·문장 수)

  const target = (pid) => ((S().profile(pid) || {}).target) || DET.config.goal;
  const clamp = (x) => Math.max(10, Math.min(160, x));
  const round5up = (x) => Math.ceil(x / 5) * 5;
  const mean = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null);
  // 목표 점수에 필요한 「전체 정답률」 어림(모든 난이도를 같은 비율로 맞힌다고 할 때): 60 + 90×정답률 = 목표
  const accFor = (T) => Math.round(Math.max(0, Math.min(1, (T - 60) / 90)) * 100);

  function recentSessions(pid, type) {
    const since = addDays(today(), -30);
    return S().sessionsOf(pid).filter((s) => s.type === type && s.date >= since).slice(-10);
  }

  // 난이도별 [푼 수, 맞힌 수]로 점수 어림(모의고사 한 회에도 씀, 2026-12-02). extra: { ms(RS 평균 반응), wpm(LT) }
  function estimate(type, lv, { ms = null, wpm = null } = {}) {
    const a = {};
    [1, 2, 3].forEach((l) => { a[l] = lv[l] && lv[l][0] ? lv[l][1] / lv[l][0] : null; });
    if (a[1] === null && a[2] === null && a[3] === null) return null;
    // 안 풀어 본 난이도는 이웃 난이도로 어림(어려움을 안 풀었으면 보통보다 30%p 낮게)
    if (a[3] === null) a[3] = Math.max(0, (a[2] !== null ? a[2] : a[1]) - 0.3);
    if (a[2] === null) a[2] = a[1] !== null ? Math.max(0, a[1] - 0.2) : Math.min(1, a[3] + 0.15);
    if (a[1] === null) a[1] = Math.min(1, a[2] + 0.1);
    let est = 60 + 25 * a[1] + 25 * a[2] + 40 * a[3];
    const notes = [];
    if (type === "rs" && ms && ms > 3500) { est -= 5; notes.push(`평균 반응 ${(ms / 1000).toFixed(1)}초 — 3초 안팎으로`); }
    if (type === "lt" && wpm && wpm < 30) { est -= 5; notes.push(`타자 속도 ${Math.round(wpm)} WPM — 40 WPM 목표`); }
    return { est: clamp(est), acc: a, notes };
  }

  function objective(pid, type) {
    const ss = recentSessions(pid, type);
    const lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
    ss.forEach((s) => [1, 2, 3].forEach((l) => { if (s.lv && s.lv[l]) { lv[l][0] += s.lv[l][0]; lv[l][1] += s.lv[l][1]; } }));
    const n = lv[1][0] + lv[2][0] + lv[3][0];
    if (n < MIN_UNITS) return { type, est: null, n, need: MIN_UNITS - n };
    const r = estimate(type, lv, { ms: mean(ss.map((s) => s.ms).filter(Boolean)), wpm: mean(ss.map((s) => s.wpm).filter(Boolean)) });
    return { type, est: r.est, n, acc: r.acc, tried: { 1: lv[1][0], 2: lv[2][0], 3: lv[3][0] }, notes: r.notes };
  }

  const writing = (pid) => writingEst(S().writingOf(pid).slice(-5));
  function writingEst(sets) {
    if (!sets.length) return { est: null };
    const pick = (kind) => mean([].concat(...sets.map((x) => x.answers.filter((a) => a.kind === kind).map((a) => a.words))));
    const q1 = pick("q1") || 0, ph = pick("photo") || 0, q2 = pick("q2") || 0;
    const len = 0.5 * Math.min(1, q1 / 120) + 0.2 * Math.min(1, ph / 35) + 0.3 * Math.min(1, q2 / 60);
    const selfs = sets.map((x) => x.self).filter(Boolean).map((o) => mean(Object.values(o)));
    const self = mean(selfs);
    const est = clamp(50 + 60 * len + (self ? ((self - 1) / 4) * 40 : 20));
    return { est, q1, ph, q2, self };
  }

  const speaking = (pid) => speakingEst(S().speakingOf(pid).slice(-5));
  function speakingEst(sets) {
    const recs = [].concat(...sets.map((x) => x.items.filter((a) => a.rec)));
    if (!recs.length) return { est: null };
    const ratio = (arr) => { const l = arr.reduce((a, x) => a + x.limit, 0); return l ? arr.reduce((a, x) => a + x.rec.speakingMs, 0) / l : null; };
    const r90 = ratio(recs.filter((a) => a.limit >= 60000)), r35 = ratio(recs.filter((a) => a.limit < 60000));
    const pause = mean(recs.map((a) => a.rec.longestPauseMs)) / 1000;
    const pauseScore = pause <= 3 ? 1 : Math.max(0, 1 - (pause - 3) / 5);
    const fl = 0.4 * Math.min(1, (r90 || 0) / 0.75) + 0.3 * Math.min(1, (r35 || 0) / 0.7) + 0.3 * pauseScore;
    const self = mean(sets.map((x) => x.self).filter(Boolean).map((o) => mean(Object.values(o))));
    const est = clamp(50 + 60 * fl + (self ? ((self - 1) / 4) * 40 : 20));
    return { est, r90, r35, pause, self };
  }

  function summary(pid) {
    const T = target(pid);
    const obj = {};
    TYPES.forEach((t) => { obj[t] = objective(pid, t); });
    const reading = mean(["rs", "fb", "rc", "ir"].map((t) => obj[t].est).filter((x) => x !== null));
    const listening = mean(["lt", "il"].map((t) => obj[t].est).filter((x) => x !== null));
    const w = writing(pid), sp = speaking(pid);
    const areas = { Reading: reading, Listening: listening, Writing: w.est, Speaking: sp.est };
    const have = Object.values(areas).filter((x) => x !== null && x !== undefined);
    const overall = have.length ? clamp(round5up(mean(have))) : null;
    return { T, obj, w, sp, areas, overall, partial: have.length < 4 };
  }

  // 유형별 「다음에 할 일」
  function tip(type, o, T) {
    if (o.est === null) return `${o.need}${type === "rs" ? "단어" : type === "fb" ? "문장" : type === "rc" ? "칸" : type === "ir" || type === "il" ? "점(문항)" : "단어"} 더 풀면 추정해요`;
    if (o.est >= T) return "목표 수준이에요. 어려움 문제로 유지해요";
    const a = o.acc;
    const need3 = Math.min(1, Math.max(0, (T - 60 - 25 * a[1] - 25 * a[2]) / 40));
    const parts = [];
    if (!o.tried[3]) parts.push("어려움 문제를 아직 안 풀었어요");
    else if (a[3] < need3) parts.push(`어려움 정답률 ${Math.round(a[3] * 100)}% → ${Math.round(need3 * 100)}%까지`);
    if (a[2] < 0.85) parts.push(`보통 ${Math.round(a[2] * 100)}% → 85% 이상`);
    return parts.concat(o.notes).join(" · ") || "어려움 문제 정답률을 조금 더 올려요";
  }

  const NAMES = { rs: "Read and Select", fb: "Fill in the Blanks", rc: "Read and Complete", lt: "Listen and Type", ir: "Interactive Reading", il: "Interactive Listening" };
  function panelHtml(pid) {
    const esc = ET.ui.esc;
    const s = summary(pid);
    const T = s.T;
    const pct = s.overall ? Math.min(100, Math.round((s.overall / T) * 100)) : 0;
    const row = (name, est, ok, note) => `<li class="${est === null ? "na" : ok ? "ok" : "fix"}"><span class="nm">${esc(name)}</span>
      <b>${est === null ? "–" : Math.round(est)}</b><span class="mk">${est === null ? "자료 부족" : ok ? "✓ 목표 도달" : `목표까지 ${Math.round(T - est)}`}</span><small>${esc(note)}</small></li>`;
    const wNote = s.w.est === null ? "오늘의 쓰기를 해 보세요" : `5분 ${Math.round(s.w.q1)}/120단어 · 사진 ${Math.round(s.w.ph)}/35 · 3분 ${Math.round(s.w.q2)}/60${s.w.self ? ` · 자기평가 ${s.w.self.toFixed(1)}` : " · 자기평가를 해 주세요"}`;
    const spNote = s.sp.est === null ? "오늘의 말하기를 해 보세요" : `90초 과제 ${Math.round((s.sp.r90 || 0) * 100)}%/75% · 35초 ${Math.round((s.sp.r35 || 0) * 100)}%/70% · 가장 긴 침묵 ${s.sp.pause.toFixed(1)}초/3초${s.sp.self ? ` · 자기평가 ${s.sp.self.toFixed(1)}` : ""}`;
    return `<section class="panel score130">
      <div class="today-head">
        <div><p class="eyebrow">앱 추정 DET 점수 · 공식 점수 아님</p>
          <h1>${s.overall === null ? "아직 추정할 기록이 부족해요" : `약 <span class="accent">${s.overall}</span>점 <small>/ 목표 ${T}</small>`}</h1>
          ${s.overall !== null ? `<div class="goalbar" aria-label="목표 달성 ${pct}%"><i style="transform:scaleX(${pct / 100})"></i></div>
          <p class="muted">목표의 <b>${pct}%</b>${s.overall >= T ? " — 목표 도달! 공식 연습 시험으로 확인해 보세요" : ` — ${T - s.overall}점 더`}${s.partial ? " · 아직 기록이 없는 영역은 빼고 계산했어요" : ""}</p>` : `<p class="muted">유형별로 조금씩 풀면 점수를 어림해 드려요.</p>`}</div>
        <label class="field target-pick"><span>내 목표 점수</span>
          <select data-role="target">${[110, 120, 130, 140].map((v) => `<option value="${v}" ${v === T ? "selected" : ""}>${v}${v === 130 ? " (TOEFL 100)" : ""}</option>`).join("")}</select></label>
      </div>
      <div class="areas">${Object.entries(s.areas).map(([k, v]) => `<div class="score"><b>${v === null || v === undefined ? "–" : round5up(v)}</b><span>${k}</span></div>`).join("")}</div>
      <h3>유형별 목표 준비도</h3>
      <ul class="readiness">
        ${TYPES.map((t) => row(NAMES[t], s.obj[t].est, s.obj[t].est !== null && s.obj[t].est >= T, tip(t, s.obj[t], T))).join("")}
        ${row("쓰기", s.w.est, s.w.est !== null && s.w.est >= T, wNote)}
        ${row("말하기", s.sp.est, s.sp.est !== null && s.sp.est >= T, spNote)}
      </ul>
      <details><summary>이 점수는 어떻게 계산하나요?</summary>
        <p class="mini">DET는 유형별 배점을 공개하지 않아서, 이 점수는 앱 기록으로 어림한 값이에요. 객관식 유형은 최근 30일(최근 10회)의 난이도별 정답률로
        「60 + 25×쉬움 + 25×보통 + 40×어려움」(어려운 문제일수록 무게가 큼), 쓰기·말하기는 분량·말한 시간·침묵과 자기평가로 계산하고,
        영역 평균을 DET처럼 5점 단위로 올림해요. 난이도는 쉬움≈B1, 보통≈B2, 어려움≈C1(130) 기준이에요. <b>공식 연습 시험</b>(무료)의 점수와 꼭 견주어 보세요.</p>
      </details>
    </section>`;
  }

  // 목표에 따라 어려운 문제 비율을 옮김: 110 기준에서 10점 오를 때마다 쉬움 몫의 20%를 어려움으로(힘들어할 때는 절반만)
  function shiftMix(w, T, struggling) {
    const k = Math.max(0, (T - 110) / 10) * (struggling ? 0.5 : 1);
    const move = Math.min(w[0] * 0.8, w[0] * 0.2 * k);
    return [w[0] - move, w[1], w[2] + move];
  }

  DET.score = { target, summary, panelHtml, accFor, shiftMix, estimate, writingEst, speakingEst, round5up, clamp, NAMES };
})();
