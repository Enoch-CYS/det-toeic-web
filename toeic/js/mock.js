// Ascend TOEIC 실전 모의고사 1판(2026-12-10) — 하프(약 100문항·1시간)·전체(200문항·2시간)
//  카드 결정 5개(모두 추천):
//   · 분량 = 하프·전체 둘 다(시작 화면에서 고름)
//   · 문제 = 넣은 모든 책에서 「안 푼 문제」로 새로 짬(실전 비율·파트 안 난이도 순서). 책 회차는 의심 문항이 빠져 200문항이 안 되므로 섞어 짬
//   · 진행 = 실전과 같게: 해설·힌트 없이 끝에 한꺼번에 채점. Listening은 음원 한 번 + 답할 시간 뒤 자동으로 다음(멈춤 없음),
//            Reading은 시계 하나(하프 38분·전체 75분) + 번호판으로 자유롭게 오감
//   · 결과 = 환산 예상 점수(LC·RC)·파트별 정답률·시간·약한 유형·틀린 문제 해설. 처음 답은 평소 기록·1·3·7일 복습에 넣고,
//            홈 예상 점수는 최근 모의고사를 「바탕」으로(score.js — 진단보다 문항이 많아 오래 바탕이 됨)
//   · 중단 = 이어 풀기: 고른 답·남은 시간을 그때그때 저장(store mockrun.<pid>). Listening은 그 문항·세트 처음부터, Reading은 남은 시간만큼
//            (화면을 떠나 있는 동안 Reading 시계는 멈춤)
//  책 글은 꾸러미(IndexedDB)에서만 읽어 화면에 그림 — 코드에는 없음. 풀이 부품(해설 보며 다시 풀기)은 drill.js run(noSave)
(function () {
  const TOEIC = (window.TOEIC = window.TOEIC || {});
  const { esc, toast, confirmBox, shuffle } = ET.ui;
  const L = "ABCD";
  const S = () => TOEIC.store, D = () => TOEIC.drill;
  const NAME = { 1: "Part 1", 2: "Part 2", 3: "Part 3", 4: "Part 4", 5: "Part 5", 6: "Part 6", 7: "Part 7" };
  const SUB = { 1: "사진 묘사", 2: "질의응답", 3: "짧은 대화", 4: "짧은 담화", 5: "단문 빈칸 채우기", 6: "장문 빈칸 채우기", 7: "독해" };
  const GUIDE = {
    1: "사진을 보고 (A)~(D) 네 문장을 들은 뒤, 사진을 가장 잘 묘사한 문장을 고르세요. 문장은 화면에 나오지 않아요.",
    2: "질문(또는 말)과 세 응답 (A)~(C)를 듣고 가장 알맞은 응답을 고르세요. 화면에는 글이 나오지 않아요.",
    3: "두 사람 이상의 대화를 듣고 세 질문에 답하세요. 질문과 보기는 화면에서 미리 읽을 수 있어요.",
    4: "한 사람의 담화(안내·광고·회의 등)를 듣고 세 질문에 답하세요.",
    5: "문장의 빈칸에 알맞은 것을 고르세요.",
    6: "지문의 빈칸에 알맞은 낱말·구·문장을 고르세요.",
    7: "지문(단일·이중·삼중)을 읽고 질문에 답하세요."
  };
  // 실전 문항 수: LC Part 1 6·2 25·3 39(세트 13)·4 30(세트 10) / RC Part 5 30·6 16(지문 4)·7 54(단일 29 + 이중 2세트 + 삼중 3세트)
  //  하프 = 그 절반 남짓(LC 50 · RC 약 50). Part 3·4·6은 세트(지문) 수, single은 Part 7 단일 지문 문항 수
  const KINDS = {
    half: { name: "하프 모의고사", short: "하프", lc: { 1: 3, 2: 14, 3: 6, 4: 5 }, rc: { 5: 15, 6: 2, single: 17, double: 1, triple: 1 }, rcMin: 38, about: "약 1시간" },
    full: { name: "전체 모의고사", short: "전체", lc: { 1: 6, 2: 25, 3: 13, 4: 10 }, rc: { 5: 30, 6: 4, single: 29, double: 2, triple: 3 }, rcMin: 75, about: "약 2시간" }
  };
  const GAP = { 1: 5, 2: 5, 3: 3, 4: 3 }; // 음원이 끝난 뒤 답할 시간(초) — Part 3·4 음원에는 질문 읽기와 8초 간격이 이미 들어 있음
  const INTRO = 6; // 파트 안내 화면(초)
  const RANGE = { 1: [1, 6], 2: [7, 31], 3: [32, 70], 4: [71, 100], 5: [101, 130], 6: [131, 146], 7: [147, 175] };
  // 아이폰 등은 소리를 처음 낼 때 사용자의 누름이 필요 → 「시작」을 누를 때 아주 짧은 무음을 한 번 틀어 소리 내기를 열어 둠
  const SILENT = "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
  const mmss = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const r5 = (x) => Math.round(x / 5) * 5;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const isLC = (p) => p <= 4;

  // ── 문제 짜기: 안 푼 문제(지난 모의고사에도 없던 것) → 모의고사에만 나왔던 것 → 오래전에 푼 것 ──
  //  파트 안 난이도는 실전 번호대의 비율대로(drill.level), 순서는 쉬운 것 → 어려운 것
  function levelShare(part) {
    const [a, b] = RANGE[part], c = [0, 0, 0];
    for (let no = a; no <= b; no++) c[D().level({ part, no }) - 1]++;
    return c;
  }
  function alloc(n, share) {
    const tot = share.reduce((x, y) => x + y, 0) || 1;
    const raw = share.map((s) => (s * n) / tot), out = raw.map(Math.floor);
    raw.map((r, i) => [r - Math.floor(r), i]).sort((x, y) => y[0] - x[0]).slice(0, n - out.reduce((x, y) => x + y, 0)).forEach(([, i]) => out[i]++);
    return out;
  }
  function compose(bank, pid, kind) {
    const K = KINDS[kind], st = S().itemsOf(pid);
    const inMock = new Set();
    S().mocksOf(pid).forEach((m) => (m.ans || []).forEach((a) => inMock.add(a[0])));
    const rank = (it) => (!st[it.id] ? (inMock.has(it.id) ? "1" : "0") : "2" + (st[it.id].last || ""));
    const byRank = (a, b) => (a.r < b.r ? -1 : a.r > b.r ? 1 : 0);
    // 낱개(Part 1·2·5): 1) 안 푼 것 중 난이도 칸마다 2) 난이도 칸마다 아무거나 3) 남은 자리
    function singles(part, n) {
      const pool = shuffle(bank.filter((it) => it.part === part)).map((it) => ({ x: it, r: rank(it), lv: it.lv })).sort(byRank);
      return fill(pool, n, levelShare(part)).map((e) => e.x);
    }
    function fill(pool, n, share) {
      const want = alloc(Math.min(n, pool.length), share), out = [], used = new Set();
      const take = (e) => { used.add(e); out.push(e); };
      [true, false].forEach((freshOnly) => {
        [1, 2, 3].forEach((lv, i) => {
          const have = out.filter((e) => e.lv === lv).length;
          pool.filter((e) => !used.has(e) && e.lv === lv && (!freshOnly || e.r < "2")).slice(0, Math.max(0, want[i] - have)).forEach(take);
        });
      });
      pool.filter((e) => !used.has(e)).slice(0, n - out.length).forEach(take);
      return out.sort((a, b) => a.lv - b.lv);
    }
    // 세트(Part 3·4·6·7): 빠진 문항 없는 세트 먼저, 세트의 순위 = 가장 늦은 문항
    function groups(part, test) {
      return shuffle(Object.values(D().setGroups(bank, part)).filter((l) => !test || test(l))).map((l) => {
        const full = l.length === (l[0].set.nos || []).length;
        return { x: l, lv: l[0].lv, r: (full ? "" : "9") + l.map(rank).sort().pop() };
      }).sort(byRank);
    }
    const sets = (part, n) => fill(groups(part), n, levelShare(part)).map((e) => e.x);
    // Part 7은 문항 수를 맞춤: 고른 순서대로 넣되 목표를 넘지 않게
    function setsByItems(part, target, test) {
      const out = [];
      let sum = 0;
      groups(part, test).forEach((e) => { if (sum + e.x.length <= target) { out.push(e); sum += e.x.length; } });
      return out.sort((a, b) => a.lv - b.lv || a.x[0].no - b.x[0].no).map((e) => e.x);
    }
    // 지문 수 = 지문 종류 이름표의 「+」로 셈(꾸러미의 docs·--- 나눔은 OCR 때문에 틀린 세트가 있음, 2026-12-10 점검). 실전 이중·삼중은 늘 5문항
    const docs = (l) => { const k = (l[0].set.kind || "").split(/\s*\+\s*/).length; return l[0].set.nos.length === 5 ? Math.max(2, k) : k; };
    const list = [].concat(
      singles(1, K.lc[1]), singles(2, K.lc[2]), sets(3, K.lc[3]).flat(), sets(4, K.lc[4]).flat(),
      singles(5, K.rc[5]), sets(6, K.rc[6]).flat(),
      setsByItems(7, K.rc.single, (l) => docs(l) === 1).flat(),
      groups(7, (l) => docs(l) === 2).slice(0, K.rc.double).map((e) => e.x).flat(),
      groups(7, (l) => docs(l) === 3).slice(0, K.rc.triple).map((e) => e.x).flat()
    );
    return list.map((it) => it.id);
  }

  // 문항 목록 → 단위(Listening: 문항 하나 또는 세트, Reading: 쪽 = Part 5 문항 하나 또는 지문 하나)
  function unitsOf(list) {
    const out = [];
    list.forEach((it) => {
      const last = out[out.length - 1];
      if (it.setId && last && last.items[0].setId === it.setId) last.items.push(it);
      else out.push({ part: it.part, items: [it] });
    });
    return out;
  }

  // ── 시험 ──
  // opts: { pid, bank, kind(새로) | 없으면 이어 풀기, target, onHome, onReview(list, title) }
  function start(root, opts) {
    const { pid, bank } = opts;
    let run = opts.kind ? null : S().mockRunOf(pid);
    if (!run) {
      const ids = compose(bank, pid, opts.kind || "half");
      run = { id: "m" + Date.now().toString(36), kind: opts.kind || "half", at: new Date().toISOString(), ids, picks: {}, ms: {}, sec: "lc", lcPos: 0, rcPage: 0, rcLeft: KINDS[opts.kind || "half"].rcMin * 60000, started: false };
      S().saveMockRun(pid, run);
    }
    const K = KINDS[run.kind];
    // 2026-12-16 실전 도구: 다시 볼 문제(flags), 지운 보기(x), Reading 시계 숨김(hideClock) — 모두 이어 풀기 저장에 함께
    if (!Array.isArray(run.flags)) run.flags = [];
    if (!Array.isArray(run.x)) run.x = [];
    const ex = TOEIC.elim.create(root, run.x);
    ex.onChange(() => save());
    const byId = {};
    bank.forEach((it) => { byId[it.id] = it; });
    const list = run.ids.map((id) => byId[id]).filter(Boolean);
    if (list.length < 20) { S().clearMockRun(pid); toast("모의고사를 짤 문제가 모자라요. 책을 더 넣어 주세요."); return opts.onHome(); }
    const qn = {};
    list.forEach((it, i) => { qn[it.id] = i + 1; });
    const lcUnits = unitsOf(list.filter((it) => isLC(it.part))), rcPages = unitsOf(list.filter((it) => !isLC(it.part)));
    const nLC = lcUnits.reduce((a, u) => a + u.items.length, 0), nRC = list.length - nLC;

    let au = null, tok = 0, timer = null, clock = null, lastTick = 0, saveTick = 0, wake = null, urls = [], paused = false, closed = false;
    let pageAt = 0, imgOn = false, boardOpen = false;
    const save = () => { if (!closed) S().saveMockRun(pid, run); };
    const revoke = () => { urls.forEach((u) => URL.revokeObjectURL(u)); urls = []; };
    const url = async (it, path) => { const u = await TOEIC.books.audioUrl(it.book, path); if (u) urls.push(u); return u; };
    const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };
    function cleanup() {
      closed = true; tok++;
      stopTimer();
      if (clock) clearInterval(clock);
      if (au) { au.pause(); au.onended = null; au.ontimeupdate = null; }
      revoke();
      if (wake) { wake.release().catch(() => {}); wake = null; }
      ex.off();
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVis);
      document.body.classList.remove("mk-on");
    }
    const lockScreen = () => { if (navigator.wakeLock && !wake) navigator.wakeLock.request("screen").then((w) => { wake = w; w.addEventListener("release", () => { wake = null; }); }).catch(() => {}); };

    const counts = (items) => [1, 2, 3, 4, 5, 6, 7].map((p) => [p, items.filter((it) => it.part === p).length]).filter((x) => x[1]);
    const answered = (items) => items.filter((it) => run.picks[it.id]).length;
    function head(title, extra = "") {
      const done = answered(list);
      return `<header class="mk-head">
        <button class="btn ghost small" data-mk="quit" aria-label="잠시 나가기">✕</button>
        <div class="mk-title">${title}</div>
        <span class="mk-count">${extra}</span>
        <div class="mk-prog" aria-hidden="true"><i style="width:${(done / list.length) * 100}%"></i></div>
      </header>`;
    }

    // ── 준비 화면(시작·이어 풀기) — 이 단추를 누를 때 소리 내기를 엶 ──
    function ready() {
      const lcRow = counts(list.filter((it) => isLC(it.part))).map(([p, n]) => `${NAME[p]} ${n}`).join(" · ");
      const rcRow = counts(list.filter((it) => !isLC(it.part))).map(([p, n]) => `${NAME[p]} ${n}`).join(" · ");
      const resume = run.started;
      const where = run.sec === "lc" ? `Listening ${lcUnits[run.lcPos] ? `${qn[lcUnits[run.lcPos].items[0].id]}번` : ""}부터(그 문항·세트를 처음부터 다시 들려줘요)`
        : run.sec === "rcIntro" ? "Reading 시작 전" : `Reading · 남은 시간 ${mmss(run.rcLeft)}`;
      root.innerHTML = `<section class="panel narrow mk-ready">
        <p class="eyebrow">Ascend TOEIC · 실전 모의고사</p>
        <h1>${K.name} <small class="muted">${list.length}문항 · ${K.about}</small></h1>
        <ul class="mk-plan">
          <li><b>🎧 Listening ${nLC}문항</b><span class="muted mini">${lcRow}</span><span>음원은 <b>한 번만</b>, 답할 시간이 지나면 저절로 다음으로 넘어가요(멈춤 없음).</span></li>
          <li><b>📖 Reading ${nRC}문항 · ${K.rcMin}분</b><span class="muted mini">${rcRow}</span><span>시계 하나로 풀고, 번호판으로 앞뒤를 자유롭게 오가요.</span></li>
        </ul>
        <p class="mini muted">해설·힌트는 끝에 한꺼번에 나와요. 소리를 켜고 이어폰을 준비해 주세요. 중간에 나가도 고른 답과 남은 시간이 저장돼요.</p>
        ${list.length < (run.kind === "full" ? 190 : 95) ? `<p class="mini warn-text">넣은 책에 문제가 모자라 실전보다 조금 적게 짰어요.</p>` : ""}
        ${resume ? `<p class="accent">이어 풀기 — ${esc(where)}</p>` : ""}
        <div class="row">
          <button class="btn primary big" data-mk="go">${resume ? "▶ 이어 풀기" : "▶ 시작"}</button>
          <button class="btn" data-mk="home">처음으로</button>
          ${resume ? `<button class="btn ghost" data-mk="drop">이 모의고사 버리기</button>` : ""}
        </div>
      </section>`;
    }
    function go() {
      if (!au) { au = new Audio(); au.src = SILENT; au.play().catch(() => {}); }
      document.body.classList.add("mk-on");
      lockScreen();
      run.started = true; save();
      if (run.sec === "lc") lcUnit(run.lcPos, false);
      else if (run.sec === "rcIntro") rcIntro();
      else rcStart();
    }

    // ── Listening: 단위마다 음원 한 번 → 답할 시간 → 다음(파트 첫 단위 앞에 안내 화면) ──
    function lcUnit(pos, resumed) {
      const my = ++tok;
      stopTimer(); revoke();
      if (au) { au.pause(); au.onended = null; au.ontimeupdate = null; }
      run.lcPos = pos; save();
      const u = lcUnits[pos];
      if (!u) { run.sec = "rcIntro"; save(); return rcIntro(); }
      const first = pos === 0 || lcUnits[pos - 1].part !== u.part;
      if (first && !resumed) return partIntro(u.part, () => { if (my === tok) lcShow(pos); });
      lcShow(pos);
    }
    function partIntro(part, next) {
      let left = INTRO;
      root.innerHTML = `${head(`<b>${isLC(part) ? "Listening" : "Reading"}</b> · ${NAME[part]}`)}
        <section class="panel narrow mk-intro"><p class="eyebrow">${NAME[part]} · ${SUB[part]}</p><p>${GUIDE[part]}</p>
          <p class="muted"><b id="mkleft">${left}</b>초 뒤 시작해요.</p><button class="btn primary" data-mk="introGo">바로 시작</button></section>`;
      const my = tok;
      root._introNext = () => { if (my !== tok) return; stopTimer(); next(); };
      timer = setInterval(() => {
        if (paused) return;
        left--;
        const el = root.querySelector("#mkleft");
        if (el) el.textContent = left;
        if (left <= 0) root._introNext();
      }, 1000);
    }
    const optBtn = (it, i, text) => ex.wrap(it, i, `<button class="btn q-opt ${run.picks[it.id] === L[i] ? "is-pick" : ""}" data-mk="pick" data-id="${esc(it.id)}" data-i="${i}"><span class="k">${L[i]}</span>${text != null ? `<span class="t">${esc(text)}</span>` : ""}</button>`);
    // 다시 볼 문제 깃발(2026-12-16) — 번호판에 금색 테두리, 결과 화면에 「표시한 문제 n개」
    const flagged = (id) => run.flags.includes(id);
    const flagBtn = (it) => { const on = flagged(it.id); return `<button type="button" class="mk-fl ${on ? "on" : ""}" data-mk="flag" data-id="${esc(it.id)}" aria-pressed="${on}" aria-label="${qn[it.id]}번 다시 볼 문제${on ? " 표시 끄기" : "로 표시"}">${on ? "⚑ 표시함" : "⚐ 다시 볼 문제"}</button>`; };
    async function lcShow(pos) {
      const my = tok, u = lcUnits[pos], it = u.items[0];
      const status = `<div class="listen-box mk-status"><p class="mini" id="mkst">🔊 듣는 중…</p><button class="btn primary big play" data-mk="play" hidden>▶ 듣기</button><div class="playbar" aria-hidden="true"><i></i></div></div>`;
      const nos = u.items.map((x) => qn[x.id]);
      let body;
      if (u.part === 1) {
        body = `<div class="p1-wrap"><figure class="p1-photo"><img id="mkimg" alt="${nos[0]}번 사진"></figure>
          <div class="p1-side"><p class="mk-qno">No. ${nos[0]} ${flagBtn(it)}</p>${status}<div class="q-opts abc four">${[0, 1, 2, 3].map((i) => optBtn(it, i)).join("")}</div></div></div>`;
      } else if (u.part === 2) {
        body = `<div class="mk-p2"><p class="mk-qno">No. ${nos[0]} ${flagBtn(it)}</p><p class="mk-mark en">Mark your answer on your answer sheet.</p>${status}
          <div class="q-opts abc">${[0, 1, 2].map((i) => optBtn(it, i)).join("")}</div></div>`;
      } else {
        body = `<div class="mk-p34"><p class="mk-qno">No. ${nos[0]}~${nos[nos.length - 1]} <small class="muted">${esc(it.set.kind || SUB[u.part])}</small></p>${status}
          ${it.set.img ? `<figure class="p34-img"><img id="mkimg" alt="시각자료(표·그림)"></figure>` : ""}
          <div class="p34-qs">${u.items.map((x) => `<div class="p34-q"><p class="q-ask"><b>${qn[x.id]}.</b> <span class="en">${esc(x.q)}</span> ${flagBtn(x)}</p>
            <div class="q-opts long">${x.opts.map((o, i) => optBtn(x, i, o)).join("")}</div></div>`).join("")}</div></div>`;
      }
      root.innerHTML = `${head(`<b>Listening</b> · ${NAME[u.part]} <small class="pc-only">${SUB[u.part]}</small>`, `${nos[0]} / ${list.length}`)}<section class="mk-body ${u.part === 1 ? "quick p1" : "quick"}">${body}</section>`;
      window.scrollTo(0, 0);
      const imgPath = u.part === 1 ? it.img : u.part >= 3 ? it.set.img : null;
      if (imgPath) url(it, imgPath).then((src) => { const im = root.querySelector("#mkimg"); if (my === tok && im && src) im.src = src; });
      const path = u.part >= 3 ? it.set.audio : it.audio;
      const src = await url(it, path);
      if (my !== tok) return;
      if (!src) { setSt("음원을 찾지 못했어요 — 답만 고르고 넘어가요."); return answerGap(pos, u.part, performance.now()); }
      lcPlay(pos, src);
    }
    const setSt = (t) => { const el = root.querySelector("#mkst"); if (el) el.innerHTML = t; };
    function lcPlay(pos, src) {
      const my = tok, u = lcUnits[pos], set = u.items[0].set;
      au.onended = null;
      au.src = src;
      au.ontimeupdate = () => { const bar = root.querySelector(".playbar i"); if (my === tok && bar && au.duration) bar.style.transform = `scaleX(${au.currentTime / au.duration})`; };
      au.onended = () => { if (my === tok) answerGap(pos, u.part); };
      au.play().then(() => {
        if (my !== tok) return;
        // 답 시간 = P1·P2는 음원이 끝난 뒤부터, P3·4는 대화가 끝나고 질문을 읽기 시작한 때(qAt)부터
        run._from = u.part >= 3 ? performance.now() + ((set && set.qAt) || 0) * 1000 : null;
      }).catch(() => {
        if (my !== tok) return;
        setSt("소리를 켤 수 없었어요. ▶ 듣기를 눌러 주세요(이것도 한 번만 들려줘요).");
        const b = root.querySelector('[data-mk="play"]');
        if (b) { b.hidden = false; b.onclick = () => { b.hidden = true; setSt("🔊 듣는 중…"); lcPlay(pos, src); }; }
      });
    }
    function answerGap(pos, part, from) {
      const my = tok;
      if (part <= 2) run._from = from || performance.now();
      let left = GAP[part];
      const say = () => setSt(`✎ 답할 시간 <b>${left}</b>초 — 그다음 저절로 넘어가요`);
      say();
      stopTimer();
      timer = setInterval(() => {
        if (my !== tok || paused) return;
        left--;
        if (left <= 0) { stopTimer(); lcUnit(pos + 1); } else say();
      }, 1000);
    }

    // ── Reading ──
    function rcIntro() {
      tok++; stopTimer(); revoke();
      if (au) au.pause();
      run.sec = "rcIntro"; save();
      root.innerHTML = `${head("<b>Reading</b>")}<section class="panel narrow mk-intro">
        <p class="eyebrow">Listening 끝 · 수고하셨어요</p><h2>📖 Reading ${nRC}문항 · ${mmss(run.rcLeft)}</h2>
        <p>Part 5 → Part 6 → Part 7 순서예요. 아래 <b>번호판</b>으로 어느 문항이든 오갈 수 있고, 시간이 다 되면 저절로 제출돼요.</p>
        <p class="mini muted">실전 시간 배분 예: Part 5 한 문항 20초 · Part 6 지문 하나 2분 · Part 7은 남은 시간(약 55%).</p>
        <button class="btn primary big" data-mk="rcGo">Reading 시작</button></section>`;
      window.scrollTo(0, 0);
    }
    function rcStart() {
      run.sec = "rc"; save();
      lastTick = performance.now();
      if (clock) clearInterval(clock);
      clock = setInterval(tick, 1000);
      rcPage(clamp(run.rcPage || 0, 0, rcPages.length - 1));
    }
    function tick() {
      const now = performance.now();
      if (!paused && !document.hidden) run.rcLeft -= now - lastTick;
      lastTick = now;
      if (run.hideClock && run.rcLeft < 5 * 60000) { run.hideClock = false; toast("5분 남았어요 — 남은 시간을 다시 보여 드려요."); }
      paintClock();
      if (++saveTick % 5 === 0) save();
      if (run.rcLeft <= 0) { toast("시간이 다 됐어요. 고른 답으로 채점해요."); submit(); }
    }
    // Reading 남은 시간: 누르면 숨김/보임(5분 남으면 저절로 다시 보임, 2026-12-16 — 실전 모의고사만)
    function clockHtml() {
      const low = run.rcLeft < 5 * 60000, hide = run.hideClock && !low;
      return `<button type="button" class="mk-clock ${low ? "warn" : ""} ${hide ? "off" : ""}" data-mk="clock" aria-pressed="${!!hide}" aria-label="${hide ? "남은 시간 보이기" : "남은 시간 숨기기"}" title="${hide ? "누르면 남은 시간을 보여요" : "누르면 숨겨요(5분 남으면 다시 보여요)"}">${hide ? "⏱ 시간 보기" : `⏱ ${mmss(run.rcLeft)}`}</button>`;
    }
    function paintClock() { const el = root.querySelector(".mk-clock"); if (el) el.outerHTML = clockHtml(); }
    function toggleFlag(id) {
      const at = run.flags.indexOf(id);
      if (at >= 0) run.flags.splice(at, 1); else run.flags.push(id);
      save();
      const b = root.querySelector(`.mk-fl[data-id="${CSS.escape(id)}"]`), it = list.find((x) => x.id === id);
      if (b && it) b.outerHTML = flagBtn(it);
      const nb = root.querySelector('[data-mk="board"] .fl');
      if (nb) nb.textContent = run.flags.length ? ` · ⚑ ${run.flags.length}` : "";
    }
    // 그 쪽에 머문 시간을 문항마다 나눠 더함(결과의 「한 문항 평균」)
    function leavePage() {
      const pg = rcPages[run.rcPage];
      if (!pg || !pageAt) return;
      const dt = (performance.now() - pageAt) / pg.items.length;
      pg.items.forEach((it) => { run.ms[it.id] = (run.ms[it.id] || 0) + dt; });
      pageAt = 0;
    }
    function gapHtml(it, no) {
      const x = it.set && rcPages[run.rcPage].items.find((y) => y.no === no);
      if (!x) return `<span class="p6-gap"><u>______</u></span>`;
      const p = run.picks[x.id];
      return `<span class="p6-gap ${p ? "mk-picked" : ""}" id="mkgap${x.no}"><b>${qn[x.id]}</b> ${p ? esc(x.opts[L.indexOf(p)] || "") : "<u>______</u>"}</span>`;
    }
    function passHtml(pg) {
      const it = pg.items[0], set = it.set;
      const top = `<p class="p6-kind">${esc(set.kind || "지문")} · ${qn[pg.items[0].id]}~${qn[pg.items[pg.items.length - 1].id]}번</p>`;
      if (pg.part === 6) {
        return top + (set.passage || "").split("\n").map((p) => `<p>${esc(p).replace(/\[(\d{3})\]/g, (m, n) => gapHtml(it, +n))}</p>`).join("");
      }
      const docs = (set.passage || "").split(/\n-{3,}\n/), kinds = (set.kind || "").split(/\s*\+\s*/), C = "①②③④⑤";
      const imgBtn = (set.imgs || []).length ? `<div class="p7-tools"><button class="btn ghost small" data-mk="img">${imgOn ? "🔤 글자로 보기" : "📷 책 그림"}</button></div>` : "";
      if (imgOn) return `${top}${imgBtn}<div class="p7-imgs">${set.imgs.map((_, k) => `<img data-k="${k}" alt="책 쪽 그림 ${k + 1}">`).join("")}</div>`;
      return top + imgBtn + docs.map((d, k) => `<section class="p7-doc">${docs.length > 1 ? `<h4>${C[k]} ${esc(kinds[k] || "")}</h4>` : ""}${d.split("\n").filter((x) => x.trim())
        .map((x) => `<p>${esc(x).replace(/\[([1-4])\]/g, '<b class="p7-slot">[$1]</b>')}</p>`).join("")}</section>`).join("");
    }
    function rcPage(k) {
      leavePage();
      tok++; revoke();
      if (k !== run.rcPage) imgOn = false;
      run.rcPage = k; save();
      const my = tok, pg = rcPages[k], it = pg.items[0], last = k === rcPages.length - 1;
      const nos = pg.items.map((x) => qn[x.id]);
      let body;
      if (pg.part === 5) {
        const p = run.picks[it.id];
        const sent = esc(it.q).replace("_______", `<span class="q-gap ${p ? "fill mk-picked" : ""}" id="mkgap5">${p ? esc(it.opts[L.indexOf(p)]) : "<u>_______</u>"}</span>`);
        body = `<section class="quick mk-p5"><p class="mk-qno">No. ${nos[0]} ${flagBtn(it)}</p><p class="q-sent">${sent}</p>
          <div class="q-opts ${it.opts.some((o) => o.length > 18) ? "long" : ""}">${it.opts.map((o, i) => optBtn(it, i, o)).join("")}</div></section>`;
      } else {
        const qs = pg.items.map((x) => `<div class="p34-q mk-q"><p class="q-ask"><b>${qn[x.id]}.</b> ${pg.part === 6 ? `<span class="muted mini">지문의 ${qn[x.id]}번 빈칸</span>` : `<span class="en">${esc(x.q)}</span>`} ${flagBtn(x)}</p>
          <div class="q-opts ${pg.part === 7 || x.opts.some((o) => o.length > 18) ? "long" : ""}">${x.opts.map((o, i) => optBtn(x, i, o)).join("")}</div></div>`).join("");
        body = `<section class="quick p6 ${pg.part === 7 ? "p7" : ""}"><div class="p6-wrap"><article class="p6-pass" lang="en" tabindex="0" aria-label="지문">${passHtml(pg)}</article>
          <div class="p6-side"><div class="p34-qs">${qs}</div></div></div></section>`;
      }
      const left = rcPages.reduce((a, p) => a + p.items.filter((x) => !run.picks[x.id]).length, 0);
      root.innerHTML = `${head(`<b>Reading</b> · ${NAME[pg.part]}`, clockHtml())}
        <div class="mk-body">${body}</div>
        <nav class="mk-nav">
          <button class="btn" data-mk="prev" ${k ? "" : "disabled"}>← 이전</button>
          <button class="btn" data-mk="board">번호판 <small>${nos.length > 1 ? `${nos[0]}~${nos[nos.length - 1]}` : nos[0]} · 남은 ${left}<span class="fl">${run.flags.length ? ` · ⚑ ${run.flags.length}` : ""}</span></small></button>
          <button class="btn primary" data-mk="next">${last ? "제출" : "다음 →"}</button>
        </nav>${boardOpen ? boardHtml() : ""}`;
      window.scrollTo(0, 0);
      pageAt = performance.now();
      if (imgOn) (it.set.imgs || []).forEach((p, i) => url(it, p).then((src) => { const im = root.querySelector(`.p7-imgs img[data-k="${i}"]`); if (my === tok && im && src) im.src = src; }));
    }
    function boardHtml() {
      const cell = (it) => {
        const lc = isLC(it.part), on = rcPages[run.rcPage] && rcPages[run.rcPage].items.includes(it);
        const fl = flagged(it.id);
        return `<button class="mk-cell ${run.picks[it.id] ? "done" : ""} ${on ? "now" : ""} ${fl ? "flag" : ""}" ${lc || run.sec !== "rc" ? "disabled" : `data-mk="jump" data-id="${esc(it.id)}"`} ${fl ? `aria-label="${qn[it.id]}번 · 다시 볼 문제"` : ""}>${qn[it.id]}${fl ? "<i>⚑</i>" : ""}</button>`;
      };
      const blank = list.filter((it) => !isLC(it.part) && !run.picks[it.id]).length;
      return `<div class="mk-board" role="dialog" aria-label="번호판"><div class="mk-board-in panel">
        <div class="row between"><h3>번호판 <small class="muted">테두리 = 고른 문항 · 흰 굵은 테두리 = 지금 보는 곳 · <span class="accent">금색 ⚑ = 다시 볼 문제 ${run.flags.length}개</span></small></h3><button class="btn ghost small" data-mk="board">닫기</button></div>
        <p class="mini muted">Reading — 누르면 그 문항으로</p><div class="mk-cells">${list.filter((it) => !isLC(it.part)).map(cell).join("")}</div>
        <details class="mk-lc-cells"><summary class="mini muted">Listening(이미 지나감) 고른 답 ${answered(list.filter((it) => isLC(it.part)))}/${nLC}</summary><div class="mk-cells">${list.filter((it) => isLC(it.part)).map(cell).join("")}</div></details>
        <div class="row end"><span class="muted mini">안 고른 Reading ${blank}문항</span><button class="btn primary" data-mk="submit">제출하기</button></div>
      </div></div>`;
    }

    // ── 고르기 ──
    function pick(id, i) {
      const it = list.find((x) => x.id === id);
      if (!it) return;
      const lc = isLC(it.part);
      if (lc ? run.sec !== "lc" : run.sec !== "rc") return;
      ex.unstrike(it, i);
      run.picks[id] = L[i];
      if (lc) run.ms[id] = run._from ? Math.max(0, performance.now() - run._from) : 0;
      root.querySelectorAll(`[data-mk="pick"][data-id="${CSS.escape(id)}"]`).forEach((b) => b.classList.toggle("is-pick", +b.dataset.i === i));
      if (!lc) {
        const g = root.querySelector(it.part === 5 ? "#mkgap5" : `#mkgap${it.no}`);
        if (g) { g.classList.add("mk-picked", "fill"); g.innerHTML = it.part === 6 ? `<b>${qn[id]}</b> ${esc(it.opts[i])}` : esc(it.opts[i]); }
        const nb = root.querySelector('[data-mk="board"] small');
        if (nb) nb.textContent = nb.textContent.replace(/남은 \d+/, `남은 ${list.filter((x) => !isLC(x.part) && !run.picks[x.id]).length}`);
      }
      const bar = root.querySelector(".mk-prog i");
      if (bar) bar.style.width = `${(answered(list) / list.length) * 100}%`;
      save();
    }

    // ── 멈춤·나가기 ──
    function onVis() {
      if (closed || !run.started) return;
      if (document.hidden) {
        if (run.sec === "lc") { paused = true; tok++; stopTimer(); if (au) au.pause(); save(); }
        else if (run.sec === "rc") { leavePage(); save(); }
        return;
      }
      lockScreen();
      if (run.sec === "rc") { lastTick = performance.now(); pageAt = performance.now(); }
      if (run.sec === "lc" && paused) {
        root.insertAdjacentHTML("beforeend", `<div class="mk-board"><div class="mk-board-in panel narrow center-text"><h3>잠시 멈췄어요</h3>
          <p>화면을 떠나 있는 동안 Listening을 멈췄어요. 이 문항(세트)을 처음부터 다시 들려줘요.</p><button class="btn primary big" data-mk="resume">▶ 이어 풀기</button></div></div>`);
      }
    }
    async function quit() {
      const wasLC = run.sec === "lc";
      if (wasLC) { paused = true; if (au) au.pause(); stopTimer(); }
      if (run.sec === "rc") leavePage();
      save();
      const ok = await confirmBox("잠시 나가기", `고른 답${run.sec === "rc" ? "과 남은 시간" : ""}을 저장했어요. 홈의 「실전 모의고사」에서 이어 풀 수 있어요.${wasLC ? " Listening은 이 문항(세트)을 처음부터 다시 들려줘요." : ""}`, "저장하고 나가기");
      if (ok) { cleanup(); return opts.onHome(); }
      paused = false;
      if (run.sec === "rc") { pageAt = performance.now(); lastTick = performance.now(); }
      if (wasLC) lcUnit(run.lcPos, true);
    }

    // ── 제출·채점 ──
    async function submit(ask) {
      if (closed) return;
      if (ask) {
        const blank = list.filter((it) => !isLC(it.part) && !run.picks[it.id]).length;
        if (!(await confirmBox("제출할까요?", `${blank ? `안 고른 문항이 ${blank}개 있어요(틀린 것으로 채점). ` : ""}남은 시간 ${mmss(run.rcLeft)}. 제출하면 다시 고칠 수 없어요.`, "제출"))) return;
        if (closed) return; // 묻는 사이 시간이 다 되어 이미 채점함
      }
      leavePage();
      cleanup();
      const rec = grade(pid, run, list, opts.target);
      S().clearMockRun(pid);
      result(root, { pid, rec, list, target: opts.target, onHome: opts.onHome, onReview: opts.onReview });
    }

    function onKey(e) {
      if (closed || e.repeat || (e.target.closest && e.target.closest("input, textarea, dialog")) || !run.started) return;
      const m = /^(?:Digit|Numpad)([1-4])$/.exec(e.code) || /^Key([A-D])$/.exec(e.code);
      if (m) {
        const i = /\d/.test(m[1]) ? +m[1] - 1 : L.indexOf(m[1]);
        const one = run.sec === "lc" ? lcUnits[run.lcPos] : run.sec === "rc" ? rcPages[run.rcPage] : null;
        if (one && one.items.length === 1 && i < (one.part === 2 ? 3 : 4)) { e.preventDefault(); pick(one.items[0].id, i); }
        return;
      }
      if (run.sec === "rc" && !boardOpen && (e.code === "ArrowRight" || e.code === "ArrowLeft") && !e.target.closest(".p6-pass")) {
        e.preventDefault();
        const k = run.rcPage + (e.code === "ArrowRight" ? 1 : -1);
        if (k >= 0 && k < rcPages.length) rcPage(k);
      }
    }
    root.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-mk]");
      if (!b || b.disabled) return;
      const a = b.dataset.mk;
      if (a === "go") go();
      else if (a === "home") { cleanup(); opts.onHome(); }
      else if (a === "drop") {
        if (await confirmBox("모의고사 버리기", "이 모의고사의 고른 답을 지우고 기록하지 않아요.", "버리기")) { S().clearMockRun(pid); cleanup(); opts.onHome(); }
      }
      else if (a === "introGo") { if (root._introNext) root._introNext(); }
      else if (a === "pick") pick(b.dataset.id, +b.dataset.i);
      else if (a === "quit") quit();
      else if (a === "resume") { paused = false; lcUnit(run.lcPos, true); }
      else if (a === "rcGo") rcStart();
      else if (a === "prev") rcPage(run.rcPage - 1);
      else if (a === "next") { if (run.rcPage < rcPages.length - 1) rcPage(run.rcPage + 1); else { boardOpen = true; rcPage(run.rcPage); } }
      else if (a === "board") { boardOpen = !boardOpen; const bd = root.querySelector(".mk-board"); if (bd) bd.remove(); if (boardOpen) root.insertAdjacentHTML("beforeend", boardHtml()); }
      else if (a === "jump") { boardOpen = false; const k = rcPages.findIndex((p) => p.items.some((x) => x.id === b.dataset.id)); if (k >= 0) rcPage(k); }
      else if (a === "submit") submit(true);
      else if (a === "flag") toggleFlag(b.dataset.id);
      else if (a === "clock") { run.hideClock = !run.hideClock && run.rcLeft >= 5 * 60000; save(); paintClock(); }
      else if (a === "img") { imgOn = !imgOn; const y = (root.querySelector(".p6-pass") || {}).scrollTop; rcPage(run.rcPage); const box = root.querySelector(".p6-pass"); if (box && !imgOn) box.scrollTop = y || 0; }
    });
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVis);
    ready();
  }

  // ── 채점·기록: 처음(유일한) 답으로 평소 기록·복습 일정(drill.save) + 모의고사 기록(store mocks.<pid>) ──
  function estimate(sec, ok, n) {
    if (!n) return null;
    const acc = ok / n, h = Math.max(0.02, Math.sqrt((acc * (1 - acc)) / n)), C = TOEIC.score.conv;
    return { score: r5(C(sec, acc)), lo: r5(clamp(C(sec, acc - h) - 10, 5, 495)), hi: r5(clamp(C(sec, acc + h) + 10, 5, 495)) };
  }
  function grade(pid, run, list, T) {
    const K = KINDS[run.kind];
    const done = list.map((it) => ({ it, ok: run.picks[it.id] === it.ans, ms: Math.round(run.ms[it.id] || 0), pick: run.picks[it.id] || "" }));
    const at = new Date().toISOString();
    D().save(pid, done, { mode: "mock", type: "mock", title: K.name, at });
    const parts = {}, lc = [0, 0], rc = [0, 0];
    done.forEach((d) => {
      const p = (parts["p" + d.it.part] = parts["p" + d.it.part] || [0, 0, 0]);
      p[0]++; p[1] += d.ok ? 1 : 0; p[2] += d.ms;
      const s = isLC(d.it.part) ? lc : rc; s[0]++; s[1] += d.ok ? 1 : 0;
    });
    const el = estimate("lc", lc[1], lc[0]), er = estimate("rc", rc[1], rc[0]);
    const rec = { id: run.id, kind: run.kind, date: ET.ui.today(), at, startedAt: run.at, n: done.length, ok: done.filter((d) => d.ok).length, parts, lc, rc,
      rcUsed: Math.round(K.rcMin * 60000 - Math.max(0, run.rcLeft)), rcLimit: K.rcMin * 60000, blank: done.filter((d) => !d.pick).length,
      est: el && er ? { total: el.score + er.score, lo: el.lo + er.lo, hi: el.hi + er.hi, lc: el.score, rc: er.score, lcLo: el.lo, lcHi: el.hi, rcLo: er.lo, rcHi: er.hi } : null,
      ans: done.map((d) => [d.it.id, d.ok ? 1 : 0, d.it.lv || 0, d.pick, d.ms]),
      flags: (run.flags || []).filter((id) => list.some((it) => it.id === id)) };
    S().addMock(pid, rec);
    return rec;
  }

  // ── 결과(막 끝낸 회차·기록 탭에서 다시 열기 모두) ──
  //  opts: { pid, rec | id, list(없으면 bank로 되살림), bank, target, onHome, onReview }
  function result(root, opts) {
    const { pid } = opts, T = opts.target || 800;
    const rec = opts.rec || S().mocksOf(pid).find((m) => m.id === opts.id);
    if (!rec) { toast("모의고사 기록을 찾지 못했어요."); return opts.onHome(); }
    const K = KINDS[rec.kind] || KINDS.half;
    const byId = {};
    (opts.list || opts.bank || []).forEach((it) => { byId[it.id] = it; });
    const rows = rec.ans.map((a, i) => ({ it: byId[a[0]], ok: !!a[1], pick: a[3] || "", ms: a[4] || 0, qn: i + 1 })).filter((d) => d.it);
    const e = rec.est, goal = TOEIC.score.split(T);
    const prev = S().mocksOf(pid).filter((m) => m.kind === rec.kind && m.at < rec.at && m.est).slice(-1)[0];
    const diff = prev && e ? e.total - prev.est.total : null;
    const pc = (ok, n) => (n ? Math.round((ok / n) * 100) : 0);
    const pbars = [1, 2, 3, 4, 5, 6, 7].filter((p) => rec.parts["p" + p]).map((p) => {
      const [n, ok, ms] = rec.parts["p" + p], sec = isLC(p) ? "lc" : "rc", need = Math.round(TOEIC.score.inv(sec, goal[sec]) * 100);
      const avg = !isLC(p) && n ? ms / n / 1000 : null, pace = D().PACE[p] / 1000;
      return `<div class="pbar ${pc(ok, n) < need ? "weak" : ""}"><div class="pbar-top"><b>${NAME[p]}</b> <span class="muted">${SUB[p]}</span>
          <span class="pbar-val muted">${ok}/${n} · ${pc(ok, n)}%${avg !== null ? ` · 한 문항 ${avg.toFixed(0)}초(목표 ${pace})` : ""}</span></div>
        <div class="bar" title="목표선 ${need}%"><i style="width:${pc(ok, n)}%"></i><u style="left:${need}%"></u></div></div>`;
    }).join("");
    // 약한 유형 묶음(이번 회, 2문항 이상·75% 아래)
    const g = {};
    rows.forEach((d) => { const k = `${d.it.part}|${TOEIC.tags.groupOf(d.it)}`; const r = (g[k] = g[k] || [0, 0]); r[0]++; r[1] += d.ok ? 1 : 0; });
    const weak = Object.keys(g).filter((k) => !k.endsWith("|기타") && g[k][0] >= 2 && g[k][1] / g[k][0] < 0.75).sort((a, b) => g[a][1] / g[a][0] - g[b][1] / g[b][0]).slice(0, 4);
    const wrong = rows.filter((d) => !d.ok);
    const marked = rows.filter((d) => (rec.flags || []).includes(d.it.id)); // 다시 볼 문제(깃발) — 맞힌 것도 함께
    const rcUsed = rec.rcUsed;
    root.innerHTML = `<section class="quick done mk-result">
      <section class="panel score-card center-text">
        <p class="eyebrow">${esc(K.name)} 결과 · ${esc(rec.date)} · 예상 점수 <span class="not-official">공식 점수 아님</span></p>
        ${e ? `<div class="big-score">약 ${e.total}<small> / 990</small></div>
          <p class="score-range">범위 ${e.lo}~${e.hi} · ${e.total >= T ? `<span class="ok-text">목표 ${T}점 선에 닿았어요</span>` : `목표 ${T}점까지 약 ${T - e.total}점`}</p>
          <div class="score-row lr-row">
            <div class="score"><b>${e.lc}</b><span>LC 듣기 · ${rec.lc[1]}/${rec.lc[0]}</span><span class="mini muted">${e.lcLo}~${e.lcHi} · 목표 약 ${goal.lc}</span></div>
            <div class="score"><b>${e.rc}</b><span>RC 읽기 · ${rec.rc[1]}/${rec.rc[0]}</span><span class="mini muted">${e.rcLo}~${e.rcHi} · 목표 약 ${goal.rc}</span></div>
          </div>` : `<div class="big-score">${rec.ok}<small> / ${rec.n}</small></div>`}
        ${diff !== null ? `<p class="${diff >= 0 ? "ok-text" : "muted"}">지난 ${esc(K.short)} 모의고사(${esc(prev.date)}) 약 ${prev.est.total}점 → ${diff >= 0 ? `${diff}점 올랐어요. 꾸준히 쌓은 시간이 보여요!` : `이번엔 ${-diff}점 낮게 나왔어요. 회마다 문제가 달라 오르내림이 있어요 — 틀린 문제를 다시 보면 그만큼 자라요.`}</p>`
          : `<p>끝까지 집중해 풀어 내셨어요. 이 점수가 앞으로 성장을 재는 출발선이에요.</p>`}
        <p class="mini muted">Reading ${mmss(rcUsed)} 사용 / ${mmss(rec.rcLimit)}${rec.blank ? ` · 고르지 못한 문항 ${rec.blank}개(틀린 것으로 채점)` : ""} · 이 결과가 홈 예상 점수의 바탕이 돼요.</p>
      </section>
      <section class="panel score-card"><h2>파트별</h2><div class="pbars">${pbars}</div>
        <p class="muted mini">세로선 = 목표 ${T}점에 필요한 정답률. Reading 「한 문항」은 그 문항(지문)에 머문 시간이에요.</p>
        ${weak.length ? `<p>더 다질 유형: ${weak.map((k) => { const [p, gg] = k.split("|"); return `<b>${NAME[p]} · ${esc(gg)}</b> ${g[k][1]}/${g[k][0]}`; }).join(" · ")}</p>
          <p class="mini muted">기록 탭 「유형별 실력」의 「연습」으로 그 유형만 골라 풀 수 있어요.</p>` : ""}
      </section>
      ${marked.length ? `<section class="panel mk-marked"><h2>⚑ 표시한 문제 ${marked.length}개 <small class="muted">— 시험 중에 다시 보려고 표시한 문제(맞힌 것 ${marked.filter((d) => d.ok).length}개)</small></h2>
        ${opts.onReview ? `<div class="row"><button class="btn primary" data-mr="marked">⚑ 표시한 문제 다시 보기 (${marked.length}문제)</button></div>
          <p class="mini muted">해설·힌트가 있는 풀이 화면으로 다시 풀어요. 기록·복습 일정은 바뀌지 않아요.</p>` : ""}
        <div class="mk-exs">${marked.map((d) => exHtml(d, true)).join("")}</div></section>` : ""}
      <section class="panel"><h2>틀린 문제 ${wrong.length}개 <small class="muted">— 1·3·7일 뒤 복습에 나와요</small></h2>
        ${wrong.length && opts.onReview ? `<div class="row"><button class="btn primary" data-mr="review">해설 보며 다시 풀기 (${wrong.length}문제)</button></div>
          <p class="mini muted">힌트·음원 다시 듣기·대본이 있는 풀이 화면으로 틀린 문제만 다시 풀어요. 기록·복습 일정은 바뀌지 않아요.</p>` : ""}
        ${[1, 2, 3, 4, 5, 6, 7].map((p) => { const w = wrong.filter((d) => d.it.part === p); return w.length ? `<h3 class="mk-ph">${NAME[p]} <small class="muted">${w.length}개</small></h3><div class="mk-exs">${w.map(exHtml).join("")}</div>` : ""; }).join("")}
        ${wrong.length ? "" : `<p class="ok-text">모두 맞혔어요 👏</p>`}
      </section>
      <div class="row center sticky-actions"><button class="btn" data-mr="home">처음으로</button></div>
    </section>`;
    window.scrollTo(0, 0);
    root.onclick = (ev) => {
      const b = ev.target.closest("[data-mr]");
      if (!b) return;
      root.onclick = null;
      if (b.dataset.mr === "home") opts.onHome();
      else if (b.dataset.mr === "marked") opts.onReview(marked.map((d) => d.it), `${K.short} 모의고사 표시한 문제 ${marked.length}개`);
      else opts.onReview(wrong.map((d) => d.it), `${K.short} 모의고사 틀린 문제 ${wrong.length}개`);
    };
  }
  // 틀린 문항 한 줄(펼치면 해설) — 자세한 풀이 화면은 「해설 보며 다시 풀기」
  function exHtml(d, mark) {
    const it = d.it, a = L.indexOf(it.ans), mine = d.pick ? `내 답 (${d.pick})` : "고르지 않음";
    const expl = it.expl;
    const opts = `<ul class="abc-list">${it.opts.map((o, k) => `<li class="${k === a ? "good" : L[k] === d.pick ? "mk-bad" : ""}"><span class="en"><b>(${L[k]})</b> ${esc(o)}</span>
        ${(it.optsKo || [])[k] ? `<span class="ko">${esc(it.optsKo[k])}</span>` : ""}${Array.isArray(expl) && expl[k] ? `<span class="why">${esc(expl[k])}</span>` : ""}</li>`).join("")}</ul>`;
    let q = "";
    if (it.part === 5) q = `<p class="q-line"><span class="en">${esc(it.q).replace("_______", `<span class="q-gap fill">${esc(it.opts[a] || "")}</span>`)}</span>${it.trans ? `<span class="ko">${esc(it.trans)}</span>` : ""}</p>`;
    else if (it.part === 6) q = `<p class="mini muted">${esc(it.set.kind || "지문")}의 빈칸(책 ${it.no}번)</p>`;
    else if (it.part !== 1) q = `<p class="q-line"><span class="en">${esc(it.q || "")}</span>${it.qKo ? `<span class="ko">${esc(it.qKo)}</span>` : ""}</p>`;
    return `<details class="mk-ex"><summary>${mark ? `<b class="${d.ok ? "ok-t" : "fix-t"}">${d.ok ? "✓" : "✗"}</b> ` : ""}<b>${d.qn}번</b> <span class="muted">${mine} → 정답 (${it.ans})</span> <small>${esc(TOEIC.tags.label(it) || "")}</small></summary>
      ${q}${it.part === 5 ? "" : opts}
      ${typeof expl === "string" && expl ? `<p class="q-why">${esc(expl)}</p>` : ""}${it.head ? `<p class="q-why">${esc(it.head)}</p>` : ""}
      ${it.vocab ? `<div class="q-vocab"><b>어휘</b>${TOEIC.words.vocabHtml(it.vocab)}</div>` : ""}
      <p class="mini muted">${esc(it.bookTitle)} · ${it.test}회 ${it.no}번</p></details>`;
  }

  // ── 홈 칸·기록 탭 ──
  function cardHtml(pid, has) {
    if (!has) return "";
    const run = S().mockRunOf(pid), last = S().mocksOf(pid).filter((m) => m.kind).slice(-1)[0];
    let body;
    if (run && run.started) {
      const K = KINDS[run.kind] || KINDS.half, n = Object.keys(run.picks).length;
      body = `<p><b>${K.name}</b> 푸는 중 · ${run.sec === "rc" ? `Reading 남은 ${mmss(run.rcLeft)}` : run.sec === "rcIntro" ? "Reading 시작 전" : "Listening 중"} · 고른 답 ${n}/${run.ids.length}</p>
        <div class="row"><button class="btn primary big" data-act="mockResume">▶ 이어 풀기</button></div>`;
    } else {
      const btn = (k, icon) => `<button class="btn go-btn" data-act="mock" data-k="${k}"><span class="nm">${icon} ${KINDS[k].short}</span><span>${k === "half" ? "약 100" : "200"}문항</span><small>${KINDS[k].about} · LC→RC</small></button>`;
      body = `<div class="go-grid">${btn("half", "📝")}${btn("full", "🏔")}</div>`;
    }
    return `<section class="panel mock-card"><p class="eyebrow">실전 모의고사</p>${body}
      <p class="muted mini center-text">${last && last.est ? `지난 모의고사 ${esc(last.date)} ${esc((KINDS[last.kind] || {}).short || "")} 약 ${last.est.total}점 · 기록 탭에서 다시 보기` : "해설 없이 실전처럼 풀고 끝에 한꺼번에 채점해요. 안 푼 문제로 새로 짜요."}</p></section>`;
  }
  function statsHtml(pid) {
    const list = S().mocksOf(pid).filter((m) => m.kind).slice().reverse();
    return `<section class="panel"><h2>실전 모의고사</h2>
      ${list.length ? `<ul class="hist">${list.map((m) => `<li><span>${esc(m.date)} · ${esc((KINDS[m.kind] || {}).short || "")} ${m.ok}/${m.n}</span>
        <span class="muted">${m.est ? `약 ${m.est.total} · LC ${m.est.lc} · RC ${m.est.rc}` : ""} <button class="btn small" data-act="mockOpen" data-id="${esc(m.id)}">결과 보기</button></span></li>`).join("")}</ul>`
        : `<p class="muted">아직 모의고사 기록이 없어요. 홈의 「실전 모의고사」에서 하프(약 1시간)부터 시작해 보세요.</p>`}
    </section>`;
  }

  TOEIC.mock = { KINDS, compose, start, result, cardHtml, statsHtml };
})();
