// Ascend TOEIC 진단 테스트·홈 예상 점수 칸·집중 연습(2026-12-09) — 계산은 js/score.js, 풀이 화면은 js/drill.js 그대로
//  카드 결정: 20문항 약 15분(LC 10 = P1 1·P2 3·P3 세트 1·P4 세트 1 / RC 10 = P5 4·P6 지문 1·P7 단일 지문 세트 1(2문항 세트 먼저))
//            안 푼 문제로 · 난이도 고르게 · 끝까지 풀어야 진단 기록(그만두면 푼 문제만 평소 기록으로)
//            홈 = 「약 760 (720~800)」 + LC·RC + 파트 막대(목표선) + 약한 파트 「집중 연습」 · 14일 지나면 다시 진단 권하기
//  원칙: 기록·복습 일정은 처음 답 기준(drill.js save 그대로), 진단 중에도 해설·힌트는 평소처럼(점수는 처음 답으로만)
(function () {
  const TOEIC = (window.TOEIC = window.TOEIC || {});
  const { esc } = ET.ui;
  const SET_PARTS = [3, 4, 6, 7];
  const NAME = { 1: "Part 1", 2: "Part 2", 3: "Part 3", 4: "Part 4", 5: "Part 5", 6: "Part 6", 7: "Part 7" };
  const rnd = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

  // ── 진단 문제 고르기: 안 푼 문제 → (모두 풀었으면) 가장 오래전에 푼 문제 ──
  function pick(bank, pid) {
    const st = TOEIC.store.itemsOf(pid), used = new Set();
    const last = (it) => (st[it.id] && st[it.id].last) || "";
    function single(part, lvs) {
      const pool = bank.filter((it) => it.part === part);
      const out = [];
      lvs.forEach((lv) => {
        const free = pool.filter((it) => !used.has(it.id));
        const c = rnd(free.filter((it) => !st[it.id] && it.lv === lv))[0] || rnd(free.filter((it) => !st[it.id]))[0]
          || free.sort((a, b) => last(a).localeCompare(last(b)))[0];
        if (c) { used.add(c.id); out.push(c); }
      });
      return out.sort((a, b) => a.no - b.no);
    }
    function set(part, lv, len) {
      const g = {};
      bank.filter((it) => it.part === part && it.setId).forEach((it) => { (g[it.setId] = g[it.setId] || []).push(it); });
      let groups = Object.values(g).map((l) => l.sort((a, b) => a.no - b.no));
      if (part === 7) groups = groups.filter((l) => (l[0].set.docs || 1) === 1 && l.length <= 4); // 단일 지문만
      if (!groups.length) return [];
      const seen = (l) => l.some((it) => st[it.id]);
      const lastOf = (l) => l.reduce((m, it) => (last(it) > m ? last(it) : m), "");
      const fresh = rnd(groups.filter((l) => !seen(l)))
        .sort((a, b) => (len ? Math.abs(a.length - len) - Math.abs(b.length - len) : 0) || Math.abs(a[0].lv - lv) - Math.abs(b[0].lv - lv));
      return fresh[0] || groups.sort((a, b) => lastOf(a).localeCompare(lastOf(b)))[0];
    }
    // 실전 순서: Listening(Part 1 → 2 → 3 → 4) → Reading(Part 5 → 6 → 7)
    return [].concat(single(1, [2]), single(2, [1, 2, 3]), set(3, 2), set(4, 2), single(5, [1, 2, 2, 3]), set(6, 2), set(7, 1, 2));
  }

  // ── 진단을 마친 뒤(drill.js afterSave): 진단 기록 + 결과 화면 맨 위 칸 ──
  function record(pid, T, entry, answered) {
    const prev = TOEIC.store.diagOf(pid).slice(-1)[0] || null;
    const rec = { id: "d" + Date.now().toString(36), date: entry.date, at: entry.at, n: entry.n, ok: entry.ok, parts: entry.parts,
      ans: answered.map((d) => [d.it.id, d.ok ? 1 : 0, d.it.lv || 0]) };
    const s = TOEIC.score.summary(pid, T, rec);
    rec.est = s.total !== null ? { total: s.total, lo: s.lo, hi: s.hi, lc: s.lc.score, rc: s.rc.score } : null;
    TOEIC.store.addDiag(pid, rec);
    const e = rec.est;
    const diff = e && prev && prev.est ? e.total - prev.est.total : null;
    const weak = s.weak.slice(0, 2).map((p) => `${NAME[p]} ${Math.round(s.parts[p].acc * 100)}%`);
    return `<section class="panel score-card diag-result center-text">
      <p class="eyebrow">진단 테스트 결과 · 예상 점수 <span class="not-official">공식 점수 아님</span></p>
      ${e ? `<div class="big-score">약 ${e.total}<small> / 990</small></div>
        <p class="score-range">범위 ${e.lo}~${e.hi} · LC 약 ${e.lc} · RC 약 ${e.rc}</p>` : `<p>문제가 모자라 점수를 내지 못했어요. 책을 더 넣어 주세요.</p>`}
      ${diff !== null ? `<p class="${diff >= 0 ? "ok-text" : "muted"}">지난 진단(${esc(prev.date)}) 약 ${prev.est.total}점 → ${diff >= 0 ? `${diff}점 올랐어요. 꾸준히 쌓은 덕분이에요!` : `이번엔 ${-diff}점 낮게 나왔어요. 20문제라 오르내림이 있어요 — 평소 기록이 함께 반영돼요.`}</p>` : ""}
      ${weak.length ? `<p>목표 ${T}점 기준으로 더 다지면 좋은 파트: <b>${weak.join(" · ")}</b> — 홈의 「집중 연습」으로 이어 가요.</p>` : e ? `<p class="ok-text">모든 파트가 목표 ${T}점 선 위에 있어요. 실전 속도를 함께 챙겨 봐요.</p>` : ""}
      <p class="muted mini">20문제로 어림한 값이라 범위가 넓어요. 오늘의 학습을 할수록 평소 실력에 맞춰 점수가 다듬어져요.</p>
    </section>`;
  }

  // ── 유형 묶음 연습(2026-12-09, js/tags.js): 고른 묶음(들)의 문제 먼저 ──
  //  Part 1·2·5 = 복습(최대 절반) → 그 묶음 안 푼 것 → 그 묶음 오래된 것 → 다른 유형
  //  지문·세트 파트(3·4·6·7) = 그 묶음 문항이 든 세트를 같은 순서로(복습 세트 먼저), 세트 수는 파트별 연습과 같음
  function pickGroups(bank, { pid, part, groups, target, onlyGroup = false }) {
    const D = TOEIC.drill, today = ET.ui.today(), st = TOEIC.store.itemsOf(pid);
    const inG = (it) => groups.includes(TOEIC.tags.groupOf(it));
    const pool = bank.filter((it) => it.part === part);
    const old = (l) => l.filter((it) => st[it.id] && !ET.srs.isDue(st[it.id], today)).sort((a, b) => (st[a.id].last || "").localeCompare(st[b.id].last || ""));
    if (SET_PARTS.includes(part)) {
      const g = {};
      pool.forEach((it) => { (g[it.setId] = g[it.setId] || []).push(it); });
      const sets = Object.values(g).map((l) => l.sort((a, b) => a.no - b.no));
      const k = part === 6 ? D.P6_SETS : part === 7 ? D.P7_SETS : D.P34_SETS;
      const due = sets.filter((l) => l.some((it) => ET.srs.isDue(st[it.id], today)));
      const fresh = (w) => rnd(sets.filter((l) => !l.some((it) => st[it.id]) && l.some(inG) === w));
      const lastOf = (l) => l.reduce((m, it) => (st[it.id] && st[it.id].last > m ? st[it.id].last : m), "");
      const oldS = (w) => sets.filter((l) => l.some((it) => st[it.id]) && !due.includes(l) && l.some(inG) === w).sort((a, b) => lastOf(a).localeCompare(lastOf(b)));
      const order = due.filter((l) => l.some(inG)).concat(fresh(true), oldS(true), onlyGroup ? [] : due.filter((l) => !l.some(inG)), onlyGroup ? [] : fresh(false));
      const out = [];
      order.forEach((l) => { if (out.length < k && !out.includes(l)) out.push(l); });
      return out.flat();
    }
    const n = part === 1 ? D.P1_N : 10;
    const due = pool.filter((it) => ET.srs.isDue(st[it.id], today)).sort((a, b) => inG(b) - inG(a)).slice(0, Math.ceil(n / 2));
    const fresh = rnd(pool.filter((it) => !st[it.id]));
    const seen = new Set(), out = [];
    due.concat(fresh.filter(inG), old(pool.filter(inG)), onlyGroup ? [] : fresh.filter((it) => !inG(it)), onlyGroup ? [] : old(pool.filter((it) => !inG(it)))).forEach((it) => {
      if (out.length < n && !seen.has(it.id)) { seen.add(it.id); out.push(it); }
    });
    return out;
  }
  // 집중 연습(홈): 약한 파트에서 약한 유형 묶음 먼저(약한 묶음을 모르면 평소 자동 고르기)
  function pickFocus(bank, { pid, part, target }) {
    const tags = TOEIC.score.weakTags(pid, part, bank);
    if (!tags.length) return { list: TOEIC.drill.pickAuto(bank, { pid, parts: [part], target }), tags };
    return { list: pickGroups(bank, { pid, part, groups: tags.map((t) => t.tag), target }), tags };
  }

  // ── 홈 첫 화면 칸(카드 결정: 숫자 + 범위 + LC·RC, 파트 막대에 목표선, 약한 파트 집중 연습, 14일 뒤 다시 진단) ──
  function homeHtml(pid, T, PARTS, hasBooks) {
    const s = TOEIC.score.summary(pid, T);
    const pc = (x) => Math.round(x * 100);
    const bars = PARTS.map((P) => {
      const p = s.parts[P.part];
      return `<div class="pbar ${s.weak[0] === P.part ? "weak" : ""}">
        <div class="pbar-top"><b>${P.name}</b> <span class="muted">${P.sub}</span><span class="pbar-val muted">${p.acc !== null ? `${pc(p.acc)}% · ${p.count}문항` : "기록 없음"}</span></div>
        <div class="bar" title="목표선 ${pc(p.need)}%"><i style="width:${p.acc !== null ? pc(p.acc) : 0}%"></i><u style="left:${pc(p.need)}%"></u></div>
      </div>`;
    }).join("");
    const top = s.total !== null
      ? `<div class="big-score">약 ${s.total}<small> / 990</small></div>
        <p class="score-range">범위 <b>${s.lo}~${s.hi}</b> · ${s.total >= T ? `<span class="ok-text">목표 ${T}점 선에 닿았어요</span>` : `목표 ${T}점까지 약 ${T - s.total}점`}</p>
        <div class="score-row lr-row">
          <div class="score"><b>${s.lc.score}</b><span>LC 듣기</span><span class="mini muted">${s.lc.lo}~${s.lc.hi} · 목표 약 ${s.goal.lc}</span></div>
          <div class="score"><b>${s.rc.score}</b><span>RC 읽기</span><span class="mini muted">${s.rc.lo}~${s.rc.hi} · 목표 약 ${s.goal.rc}</span></div>
        </div>`
      : `<div class="big-score">?<small> / 990</small></div>
        <p class="muted">${hasBooks ? "진단 테스트(약 20문제·15분)를 마치면 예상 점수와 파트별 실력이 여기에 나와요." : "책을 넣고 진단 테스트를 하면 예상 점수가 나와요."}</p>
        ${hasBooks ? `<button class="btn primary big today-go" data-act="diag">진단 테스트 시작 <small>20문제 · 약 15분</small></button>` : ""}`;
    const w = s.weak[0];
    const weakBox = w && hasBooks ? `<div class="weak-box">
        <div><p class="eyebrow">더 다질 파트</p><b>${NAME[w]}</b> <span class="muted">${esc(PARTS.find((P) => P.part === w).sub)}</span>
          <p class="mini muted">지금 ${pc(s.parts[w].acc)}% · 목표 ${T}점 선 ${pc(s.parts[w].need)}%${s.weak.length > 1 ? ` · 다음: ${s.weak.slice(1, 3).map((p) => NAME[p]).join(", ")}` : ""}</p></div>
        <button class="btn primary" data-act="focus" data-p="${w}">집중 연습</button></div>`
      : s.total !== null ? `<p class="mini ok-text">모든 파트가 목표 ${T}점 선 위에 있어요.</p>` : "";
    const again = s.diag && s.recommend && hasBooks
      ? `<p class="mini again-diag">마지막 ${s.baseName} ${s.since}일 전 · <button class="btn small" data-act="diag">다시 진단해 볼까요?</button></p>` : "";
    // 핸드폰 첫 화면 = 예상 점수 → 오늘의 학습 → 파트별 실력(app.js가 그 순서로 놓음)
    return { top: `<section class="panel score-card">
      <p class="eyebrow">예상 점수 <span class="not-official">공식 점수 아님</span></p>
      ${top}
      ${again}
    </section>`, detail: `<section class="panel score-card part-card-panel">
      <h2>파트별 실력</h2>
      ${weakBox}
      <div class="pbars">${bars}</div>
      <p class="muted mini">막대 = 파트별 정답률(진단·모의고사 + 최근 30일 처음 답) · 세로선 = 목표 ${T}점에 필요한 정답률. 목표는 설정에서 바꿔요.</p>
      <details class="how"><summary>이 점수는 어떻게 계산하나요?</summary><p class="mini">${TOEIC.score.HOW}</p></details>
    </section>` };
  }

  // ── 기록 탭: 진단 기록 + 다시 보기(언제든) ──
  function statsHtml(pid, T, hasBooks) {
    const list = TOEIC.store.diagOf(pid).slice().reverse();
    const s = TOEIC.score.summary(pid, T);
    return `<section class="panel">
      <h2>진단 테스트</h2>
      ${s.total !== null ? `<p>지금 예상 점수 <b class="accent">약 ${s.total}</b> (${s.lo}~${s.hi}) · LC ${s.lc.score} · RC ${s.rc.score} <span class="not-official">공식 점수 아님</span></p>` : ""}
      ${list.length ? `<ul class="hist">${list.map((d) => `<li><span>${esc(d.date)} · ${d.ok}/${d.n}</span><span class="muted">${d.est ? `약 ${d.est.total}(${d.est.lo}~${d.est.hi}) · LC ${d.est.lc} · RC ${d.est.rc}` : "점수 없음"}</span></li>`).join("")}</ul>`
        : `<p class="muted">아직 진단 기록이 없어요.</p>`}
      ${hasBooks ? `<div class="row"><button class="btn ${list.length ? "" : "primary"}" data-act="diag">${list.length ? "다시 진단하기" : "진단 테스트 시작"} <small>20문제 · 약 15분</small></button></div>` : ""}
      <p class="muted mini">진단은 언제든 다시 볼 수 있고, 14일이 지나면 홈에서 권해 드려요. 진단 중 처음 답이 기록·복습에도 들어가요.</p>
    </section>`;
  }

  // ── 기록 탭: 유형별 실력(카드 결정) — 파트마다 접는 칸, 묶음마다 정답률 막대 + 「연습」 ──
  //  남은 풀이 기록 전부의 처음 답(복습 회차 제외) + 마지막 진단
  function typesHtml(pid, bank, PARTS) {
    const parts = PARTS.map((P) => {
      const have = {};
      bank.filter((it) => it.part === P.part).forEach((it) => { const g = TOEIC.tags.groupOf(it); have[g] = (have[g] || 0) + 1; });
      const groups = TOEIC.tags.GROUPS[P.part].filter((g) => have[g]);
      if (!groups.length) return "";
      const t = TOEIC.score.groupStats(pid, P.part, bank);
      const solved = groups.reduce((a, g) => a + (t[g] ? t[g][0] : 0), 0);
      const rows = groups.map((g) => {
        const r = t[g], acc = r ? Math.round((r[1] / r[0]) * 100) : null, weak = r && r[0] >= 2 && acc < 75 && g !== "기타";
        return `<li class="type-row ${weak ? "weak" : ""}">
          <div class="pbar-top"><b>${esc(g)}</b><span class="pbar-val muted">${r ? `${acc}% · ${r[0]}문항` : "아직 안 풀어 봄"} <small>(책 ${have[g]}문항)</small></span></div>
          <div class="type-line"><div class="bar"><i style="width:${acc || 0}%"></i><u style="left:75%"></u></div>
            <button class="btn small" data-act="grp" data-p="${P.part}" data-g="${esc(g)}">연습</button></div>
        </li>`;
      }).join("");
      return `<details class="type-part" ${solved ? "open" : ""}><summary><b>${P.name}</b> <span class="muted">${esc(P.sub)} · ${solved}문항 풀어 봄</span></summary>
        <ul class="type-list">${rows}</ul></details>`;
    }).join("");
    return `<section class="panel">
      <h2>유형별 실력</h2>
      <p class="muted mini">책 해설의 유형 이름을 묶음으로 정리해 처음 답 정답률을 보여 줘요(복습은 빼고, 진단은 넣음). 세로선 = 75%, 주황 = 더 다질 유형.
        「연습」은 그 유형 문제만 골라 내요.</p>
      ${parts || `<p class="muted">책을 넣으면 유형별 실력이 보여요.</p>`}
    </section>`;
  }

  TOEIC.diag = { pick, record, pickFocus, pickGroups, typesHtml, homeHtml, statsHtml };
})();
