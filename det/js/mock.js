// 실전 모의고사(2026-12-02) — 새 교재(실전모의고사 3회분, 2025.09)의 8섹션 흐름을 실제 시험과 비슷한 흰 화면으로.
//  섹션: RS → FB → Mixed Language Skills(RC·LT 섞임) → IR 2지문 → IL 2상황 → Writing → Speaking → Writing & Speaking Sample
//  길이: 전체(약 75분) 또는 섹션 하나. 준비 과정(room·ear scan) 안내는 전체에서.
//  적응형(카드 결정): 문항마다 계단식 — 맞히면 다음 문제 한 단계 어렵게, 틀리면 쉽게(능력값 1~3). 문항 수는 범위 안에서 회마다 다름.
//  문제: 안 푼 문제 먼저(모의고사 전용 IR·IL 지문이 있으면 그것부터), 같은 회에 겹치지 않게.
//  「?」 헷갈림 표시: 시험 중 F2 또는 위의 단추(시간은 그대로). 끝난 뒤 문항 목록에서 더 고를 수 있음.
//  결과: 예상 점수(score.js 기준 재사용)·4영역·목표 차이·약한 유형 2개 처방 + 틀린 문항·? 문항 해설(유형별 reviewHtml 재사용)
//        + 맞힌 문항 「복습에 넣기」 + 쓰기·말하기 자기평가·Claude 첨삭 문구 복사. 기록은 훈련 기록·복습에도 모두 넣음(카드 결정).
//  기존 유형 모듈 재사용: IR·IL·쓰기·말하기는 각 모듈의 run(…, {mock: true}), RS·FB·RC·LT는 문제은행(items)·채점 모양을 그대로 쓰고 화면만 시험처럼.
(function () {
  const { esc, today, addDays, toast, confirmBox, modal, shuffle } = ET.ui;
  const S = () => DET.store;
  const R = () => ({ rs: DET.readSelect, fb: DET.fillBlanks, rc: DET.readComplete, lt: DET.listenType, ir: DET.interactiveReading, il: DET.interactiveListening });
  const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
  const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const uid = () => "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const clockStr = (ms) => DET.sets.clock(ms);

  const SECS = {
    rs: { name: "Read and Select", ko: "진짜 영어 단어 고르기", nq: "15 to 18", time: "0:05 per question", min: 2 },
    fb: { name: "Fill in the Blanks", ko: "단어 뒷부분 채우기", nq: "6 to 9", time: "0:20 per question", min: 3 },
    mix: { name: "Mixed Language Skills", ko: "Read and Complete + Listen and Type가 섞여 나와요", nq: "9 to 13", time: "RC 3:00 · LT 1:00", min: 18 },
    ir: { name: "Interactive Reading", ko: "지문 2개 · 지문마다 6문항", nq: "2 passages", time: "7:00 + 8:00", min: 15 },
    il: { name: "Interactive Listening", ko: "상황 2개 · 빈칸 4 + 대답 5 + 요약", nq: "2 scenarios", time: "15:30", min: 16 },
    wr: { name: "Writing", ko: "사진 묘사 3장 + Interactive Writing", nq: "4", time: "1:00 × 3 · 5:00 · 3:00", min: 12 },
    sp: { name: "Speaking", ko: "사진 · Read, Then Speak · Interactive Speaking", nq: "8", time: "1:30 × 2 · 0:35 × 6", min: 8 },
    ws: { name: "Writing & Speaking Sample", ko: "준비 30초 → 쓰기 5분 · 말하기 최대 3분", nq: "2", time: "5:00 · 3:00", min: 10 }
  };
  const ORDER = ["rs", "fb", "mix", "ir", "il", "wr", "sp", "ws"];
  const TNAME = { rs: "Read and Select", fb: "Fill in the Blanks", rc: "Read and Complete", lt: "Listen and Type", ir: "Interactive Reading", il: "Interactive Listening", wr: "쓰기(Writing)", sp: "말하기(Speaking)" };
  const TSHORT = { rs: "RS", fb: "FB", rc: "RC", lt: "LT", ir: "IR", il: "IL", wr: "쓰기", sp: "말하기", ws: "Sample" };
  // 약한 유형 처방(다음 주 훈련 권유)
  const RX = {
    rs: "오늘의 훈련 RS를 매일 하고 기출 단어 15개를 함께. 진짜처럼 보이는 가짜(접미사·철자 바꾼 꼴)를 3초 안에 가려내는 연습.",
    fb: "오늘의 훈련 FB를 💡 힌트 없이 먼저. 문장 안의 반대말·짝말·이유 단서를 찾고, 오답 노트의 단어는 철자까지 써 보기.",
    rc: "유형별 연습 RC를 하루 2문단. 기능어(the·of·which…) 칸부터 빠르게 채우고, 남은 시간에 내용어를 문맥으로.",
    lt: "LT 하루 6문장 + 따라 치기로 타자 40 WPM. 20초·40초에 다시 듣고 마지막 10초는 대문자·마침표 점검.",
    ir: "오늘의 세트 IR을 하루 1세트. 세트 시계를 보며 문항당 1분 안팎, 마지막 제목 문제에 1분 남기기.",
    il: "오늘의 세트 IL을 하루 1세트. 요약은 상황 → 요지 → 결말 3문장, 대화 표현을 그대로 베끼지 않기.",
    wr: "오늘의 쓰기 주 4회. 5분 답 120단어 목표, 끝나면 「Claude 첨삭 문구 복사」로 고칠 점 받기.",
    sp: "오늘의 말하기 주 4회. 침묵 3초 이하, 막히면 응급 문장으로 이어 가고 90초를 끝까지 쓰기."
  };
  const PREP_ITEMS = [
    ["조용한 방에 혼자 있어요", "실제 시험은 다른 사람이 보이거나 소리가 들리면 무효가 될 수 있어요."],
    ["책상 위를 치웠어요 (room scan)", "시험 전에 카메라로 방과 책상을 한 바퀴 보여 줘요. 종이·책·휴대폰은 치워요."],
    ["양쪽 귀가 보여요 (ear scan)", "이어폰·헤드폰은 쓸 수 없어요. 머리카락을 넘겨 양쪽 귀를 카메라에 보여 줘요."],
    ["시험 중 화면에서 눈을 떼지 않아요", "다른 곳을 오래 보거나 자리를 뜨면 안 돼요. 메모·사전·번역기도 금지예요."],
    ["타자·마이크·스피커를 확인했어요", "아래 단추로 마이크와 소리를 확인하세요. 붙여넣기는 막혀 있어요."]
  ];

  let ctx = null;   // 화면: { root, pid, save, onHome }
  let st = null;    // 시험 진행 상태

  // ───────── 문제 고르기 ─────────
  // 점수 = (모의고사 전용·안 푼 = 0 / 안 푼 = 10 / 푼 것 = 20 + 오래된 순) + 난이도 차이 × 15 → 가장 작은 것
  function pickOne(type, lv, pred) {
    const run = R()[type];
    const state = S().itemsOf(ctx.pid);
    const pool = run.items().filter((it) => !st.used.has(`${type}:${it.id}`) && (!pred || pred(it)));
    if (!pool.length) return null;
    const seen = pool.filter((it) => state[run.KEY(it)]).sort((a, b) => (state[run.KEY(a)].last || "").localeCompare(state[run.KEY(b)].last || ""));
    const rank = new Map(seen.map((it, i) => [it.id, i / Math.max(1, seen.length)]));
    let best = null, bs = Infinity;
    pool.forEach((it) => {
      const s0 = state[run.KEY(it)];
      const tier = !s0 ? (it.mock ? 0 : 10) : 20 + rank.get(it.id) * 5;
      const sc = tier + Math.abs(it.lv - lv) * 15 + Math.random() * 2;
      if (sc < bs) { bs = sc; best = it; }
    });
    st.used.add(`${type}:${best.id}`);
    return best;
  }
  const level = () => (st.ab >= 2.5 ? 3 : st.ab < 1.5 ? 1 : 2);
  function step(ok, size = 0.5) { if (ok === true) st.ab = Math.min(3, st.ab + size); else if (ok === false) st.ab = Math.max(1, st.ab - size); }

  // ───────── 시험 화면 틀 ─────────
  const clockHtml = (ms, label = "for this question") => `<p class="mk-clock">⏱ <b data-role="clock">${clockStr(ms)}</b> <span>${label}</span></p>`;
  const card = (top, title, body, foot = "") => `<div class="mk-card">${top}${title ? `<h2 class="mk-title">${title}</h2>` : ""}${body}${foot ? `<div class="mk-foot">${foot}</div>` : ""}</div>`;
  const CONT = (label = "CONTINUE", dis = false) => `<button class="mk-continue" data-m="next" ${dis ? "disabled" : ""}>${label}</button>`;
  function stageHtml(html) {
    const s = document.createElement("div");
    s.className = "mk-stage";
    s.innerHTML = html;
    const old = ctx.root.querySelector(".mk-stage");
    if (old) old.replaceWith(s); else ctx.root.querySelector(".mk-exam").appendChild(s);
    const af = s.querySelector("[autofocus]");
    if (af) af.focus();
    return s;
  }
  function setCur(key, label) {
    st.cur = key ? { key, label } : null;
    paintTop();
  }
  function paintTop() {
    if (!st) return;
    const q = ctx.root.querySelector('[data-role="qlabel"]');
    if (q) q.textContent = st.cur ? st.cur.label : "";
    const f = ctx.root.querySelector('[data-m="flag"]');
    if (f) {
      const on = !!(st.cur && st.flags.has(st.cur.key));
      f.disabled = !st.cur;
      f.classList.toggle("on", on);
      f.innerHTML = `${on ? "✓ ? 표시함" : "? 헷갈림 표시"} <kbd>F2</kbd>`;
    }
    const sl = ctx.root.querySelector('[data-role="sec"]');
    if (sl && st.secs[st.si]) sl.textContent = `${st.secs.length > 1 ? `Section ${st.si + 1} of ${st.secs.length} · ` : ""}${SECS[st.secs[st.si]].name}`;
  }
  function toggleFlag() {
    if (!st || !st.cur) return;
    const k = st.cur.key;
    if (st.flags.has(k)) st.flags.delete(k); else st.flags.add(k);
    paintTop();
  }
  const clearRunner = () => { if (st) { if (st.timer) st.timer.stop(); st.timer = null; st.onKey = null; st.click = null; st.typeChar = null; } };

  // 글자 칸(앞 글자는 칸 안에 미리)
  function boxes(prefix, missing, typed, cur) {
    return Array.from(prefix).map((c) => `<span class="bx given">${esc(c)}</span>`).join("") +
      Array.from(missing).map((c, i) => `<span class="bx${cur && i === Math.min(typed.length, missing.length - 1) ? " cur" : ""}">${esc(typed[i] || "")}</span>`).join("");
  }

  // 한 유형 결과(훈련과 같은 모양 → app.js save·reviewHtml 그대로)
  function result(type, answers) {
    const lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
    let n = 0, ok = 0, msSum = 0;
    answers.forEach((a) => {
      const u = type === "rc" ? a.item.gaps.length : type === "lt" ? a.cmp.words : 1;
      const g = type === "rc" ? a.nOk : type === "lt" ? a.cmp.okWords : a.ok ? 1 : 0;
      lv[a.item.lv][0] += u; lv[a.item.lv][1] += g; n += u; ok += g; msSum += a.ms;
    });
    const r = { type, n, ok, msSum, ms: answers.length ? msSum / answers.length : 0, lv, answers };
    if (type === "rc") Object.assign(r, { unit: "칸", msLabel: "문단당 걸린 시간" });
    if (type === "lt") { const w = answers.map((a) => a.wpm).filter(Boolean); Object.assign(r, { unit: "단어", msLabel: "문장당 걸린 시간", wpm: w.length ? Math.round(mean(w)) : null }); }
    return r;
  }

  // ───────── 섹션: Read and Select ─────────
  function secRS(done) {
    const n = rint(15, 18), answers = [];
    let i = 0;
    function show() {
      clearRunner();
      if (i >= n) return done([result("rs", answers)]);
      const real = Math.random() < 0.5;
      const it = pickOne("rs", level(), (x) => x.real === real) || pickOne("rs", level());
      const LIMIT = 5000;
      let locked = false;
      setCur(`rs:${it.id}`, `${i + 1} / ${n}`);
      const s = stageHtml(card(clockHtml(LIMIT), "Is this a real English word?",
        `<div class="mk-word">${esc(it.w)}</div>
         <div class="mk-yn"><button data-m="yes"><span class="ic">✓</span>Yes<small>Y · ←</small></button><button data-m="no"><span class="ic">✕</span>No<small>N · →</small></button></div>`));
      const t0 = performance.now();
      st.timer = DET.sets.timer(s, LIMIT, () => choose(null), { lowMs: 2000 });
      const choose = (said) => {
        if (locked) return;
        locked = true;
        if (st.timer) st.timer.stop();
        const timeout = said === null;
        const ok = !timeout && said === it.real;
        answers.push({ item: it, said, ok, ms: timeout ? LIMIT : Math.min(LIMIT, performance.now() - t0), timeout });
        step(ok, 0.34);
        i++;
        setTimeout(show, 120);
      };
      st.onKey = (e) => {
        if (e.repeat) return;
        if (e.code === "KeyY" || e.code === "ArrowLeft") { e.preventDefault(); choose(true); }
        else if (e.code === "KeyN" || e.code === "ArrowRight") { e.preventDefault(); choose(false); }
      };
      st.click = (m) => { if (m === "yes") choose(true); else if (m === "no") choose(false); };
    }
    show();
  }

  // ───────── 섹션: Fill in the Blanks ─────────
  function secFB(done) {
    const n = rint(6, 9), answers = [];
    let i = 0;
    function show() {
      clearRunner();
      if (i >= n) return done([result("fb", answers)]);
      const it = pickOne("fb", level());
      const LIMIT = 20000;
      let typed = "", fin = false;
      setCur(`fb:${it.id}`, `${i + 1} / ${n}`);
      const s = stageHtml(card(clockHtml(LIMIT), "Complete the sentence with the correct word",
        `<p class="mk-sent">${esc(it.before)}<span class="mk-gap" data-role="gap"></span>${esc(it.after)}</p>`, CONT()));
      const paint = () => { s.querySelector('[data-role="gap"]').innerHTML = boxes(it.prefix, it.missing, typed, true); };
      paint();
      const t0 = performance.now();
      st.timer = DET.sets.timer(s, LIMIT, () => submit(true), { lowMs: 5000 });
      const submit = (timeout) => {
        if (fin) return;
        fin = true;
        if (st.timer) st.timer.stop();
        const correct = typed === it.missing;
        answers.push({ item: it, typed, ok: correct, correct, hint: false, ms: timeout ? LIMIT : Math.min(LIMIT, performance.now() - t0), timeout: !!timeout, blank: !typed.length, retryOk: false });
        step(correct);
        i++;
        show();
      };
      st.typeChar = (ch) => { if (typed.length < it.missing.length) { typed += ch.toLowerCase(); paint(); } };
      st.onKey = (e) => {
        if (e.ctrlKey || e.altKey || e.metaKey) return;
        if (e.key === "Enter") { e.preventDefault(); if (!e.repeat) submit(false); return; }
        if (e.key === "Backspace") { e.preventDefault(); typed = typed.slice(0, -1); paint(); return; }
        const m = /^Key([A-Z])$/.exec(e.code);
        if (m) { e.preventDefault(); st.typeChar(m[1]); }
      };
      st.click = (m) => { if (m === "next") submit(false); };
    }
    show();
  }

  // ───────── 섹션: Mixed Language Skills (RC·LT 섞임) ─────────
  function mixOrder(nRC, nLT) {
    for (let t = 0; t < 40; t++) {
      const list = ["lt", "lt", "rc"].concat(shuffle(new Array(nRC - 1).fill("rc").concat(new Array(nLT - 2).fill("lt"))));
      if (!list.some((x, i) => x === "rc" && list[i + 1] === "rc")) return list;
    }
    return ["lt", "lt", "rc"].concat(new Array(nLT - 2).fill("lt"), new Array(nRC - 1).fill("rc"));
  }
  function secMix(done) {
    const order = mixOrder(rint(3, 4), rint(6, 9));
    const rcA = [], ltA = [];
    let i = 0;
    function next() {
      clearRunner();
      if (i >= order.length) return done([result("rc", rcA), result("lt", ltA)]);
      const t = order[i++];
      const it = pickOne(t, level());
      const label = `${i} / ${order.length}`;
      if (t === "rc") runRC(it, rcA, next, label); else runLT(it, ltA, next, label);
    }
    next();
  }
  function runRC(it, answers, next, label) {
    const LIMIT = 180000;
    const typed = it.gaps.map(() => "");
    let cur = 0, fin = false;
    setCur(`rc:${it.id}`, `${label} · Read and Complete`);
    const s = stageHtml(card(clockHtml(LIMIT), "Complete the text with the correct words",
      `<div class="mk-rc-box"><h3>${esc(it.title)}</h3><p class="mk-rc" data-role="rc"></p></div>`, CONT()));
    const paint = () => {
      s.querySelector('[data-role="rc"]').innerHTML = it.parts.map((p) => (typeof p === "string" ? esc(p)
        : `<span class="mk-gap" data-m="gap" data-g="${p}">${boxes(it.gaps[p].prefix, it.gaps[p].missing, typed[p], p === cur)}</span>`)).join("");
    };
    paint();
    const t0 = performance.now();
    st.timer = DET.sets.timer(s, LIMIT, () => submit(true), { lowMs: 30000 });
    const last = it.gaps.length - 1;
    const submit = (timeout) => {
      if (fin) return;
      fin = true;
      if (st.timer) st.timer.stop();
      const res = it.gaps.map((g, k) => typed[k] === g.missing);
      const nOk = res.filter(Boolean).length;
      answers.push({ item: it, typed: typed.slice(), res, nOk, ok: nOk === it.gaps.length, ms: timeout ? LIMIT : Math.min(LIMIT, performance.now() - t0), timeout: !!timeout });
      step(nOk / it.gaps.length >= 0.8 ? true : nOk / it.gaps.length < 0.6 ? false : null);
      next();
    };
    st.typeChar = (ch) => {
      const g = it.gaps[cur];
      if (typed[cur].length < g.missing.length) typed[cur] += ch.toLowerCase();
      if (typed[cur].length >= g.missing.length && cur < last) cur++;
      paint();
    };
    st.onKey = (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === "Enter") { e.preventDefault(); if (!e.repeat) submit(false); return; }
      if (e.key === "Backspace") {
        e.preventDefault();
        if (typed[cur]) typed[cur] = typed[cur].slice(0, -1);
        else if (cur > 0) { cur--; typed[cur] = typed[cur].slice(0, -1); }
        paint(); return;
      }
      if (e.key === "Tab" || e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        cur = (e.key === "ArrowLeft" || e.shiftKey) ? Math.max(0, cur - 1) : Math.min(last, cur + 1);
        paint(); return;
      }
      const m = /^Key([A-Z])$/.exec(e.code);
      if (m) { e.preventDefault(); st.typeChar(m[1]); }
    };
    st.click = (m, el) => { if (m === "next") submit(false); else if (m === "gap") { cur = +el.dataset.g; paint(); } };
  }
  function runLT(it, answers, next, label) {
    const LIMIT = 60000;
    let plays = 0, playing = false, fin = false, firstKey = 0, lastKey = 0;
    setCur(`lt:${it.id}`, `${label} · Listen and Type`);
    const s = stageHtml(card(clockHtml(LIMIT), "Type what you hear",
      `<button class="mk-speaker" data-m="play" aria-label="다시 듣기">🔊</button><p class="mk-replays" data-role="rep"></p>
       <textarea class="mk-resp" placeholder="Your response" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" lang="en" aria-label="들은 문장 쓰기"></textarea>`, CONT()));
    const ta = s.querySelector("textarea");
    const paint = () => {
      s.querySelector('[data-role="rep"]').textContent = `REPLAYS LEFT: ${Math.max(0, 3 - Math.max(1, plays))}`;
      s.querySelector('[data-m="play"]').disabled = playing || plays >= 3;
    };
    const play = () => {
      if (playing || plays >= 3 || fin) return;
      plays++; playing = true; paint();
      ET.speech.say(it.text, { onend: () => { playing = false; if (!fin) paint(); } });
    };
    const t0 = performance.now();
    st.timer = DET.sets.timer(s, LIMIT, () => submit(true), { lowMs: 10000 });
    const HANGUL = /[ㄱ-ㆎ가-힣]/g;
    ta.addEventListener("input", () => {
      if (HANGUL.test(ta.value)) { ta.value = ta.value.replace(HANGUL, ""); toast("한글이 들어갔어요. 한/영 키를 눌러 영어로 바꿔 주세요."); }
      const now = performance.now(); if (!firstKey) firstKey = now; lastKey = now;
    });
    ta.addEventListener("paste", (e) => { e.preventDefault(); toast("붙여넣기는 막혀 있어요."); });
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (!e.repeat) submit(false); } });
    const submit = (timeout) => {
      if (fin) return;
      fin = true;
      if (st.timer) st.timer.stop();
      ET.speech.stop();
      const typed = ta.value.replace(/\s+/g, " ").trim();
      const cmp = ET.typing.compare(it.text, typed);
      const dur = (lastKey - firstKey) / 60000;
      const wpm = typed.length >= 10 && dur > 0.03 ? Math.round(typed.length / 5 / dur) : null;
      answers.push({ item: it, typed, cmp, ok: cmp.score === 100, ms: timeout ? LIMIT : Math.min(LIMIT, performance.now() - t0), timeout: !!timeout, plays, wpm, followed: false });
      step(cmp.score >= 85 ? true : cmp.score < 60 ? false : null);
      next();
    };
    st.click = (m) => { if (m === "play") play(); else if (m === "next") submit(false); };
    paint();
    ta.focus();
    setTimeout(() => { if (!fin) play(); }, 400); // 처음 한 번은 저절로(남은 다시 듣기 2번)
  }

  // ───────── 섹션: IR·IL(세트 모듈 재사용) ─────────
  function secIR(done) {
    const mins = shuffle([7, 8]); // 공식: 적어도 한 지문은 8분
    let k = 0;
    function next() {
      clearRunner();
      if (k >= 2) return done([]);
      const kk = k++;
      const item = pickOne("ir", level());
      const s = stageHtml("");
      st.handle = DET.interactiveReading.run(s, {
        pid: ctx.pid, item, min: mins[kk], mock: true,
        onQ: (qi, name) => setCur(`ir:${item.id}:q${qi}`, `Passage ${kk + 1} of 2 · ${qi + 1}. ${name}`),
        onFinish: (r) => { st.handle = null; st.results.push(r); step(r.ok / r.n >= 0.75 ? true : r.ok / r.n < 0.5 ? false : null); next(); },
        onQuit: () => {}
      });
    }
    next();
  }
  function secIL(done) {
    let k = 0;
    function next() {
      clearRunner();
      if (k >= 2) return done([]);
      const kk = k++;
      const item = pickOne("il", level());
      const s = stageHtml("");
      st.handle = DET.interactiveListening.run(s, {
        pid: ctx.pid, item, mock: true,
        onQ: (key, name) => setCur(`il:${item.id}:${key}`, `Scenario ${kk + 1} of 2 · ${name}`),
        onFinish: (r) => { st.handle = null; st.results.push(r); step(r.ok / r.n >= 0.75 ? true : r.ok / r.n < 0.5 ? false : null); next(); },
        onQuit: () => {}
      });
    }
    next();
  }
  function secWR(done) {
    clearRunner();
    const s = stageHtml("");
    st.handle = DET.writing.run(s, {
      pid: ctx.pid, mock: true,
      onQ: (key, label) => setCur(`wr:${key}`, label),
      onDone: (set) => { st.handle = null; st.wset = set; done([]); },
      onQuit: () => {}
    });
  }
  function secSP(done) {
    clearRunner();
    const s = stageHtml("");
    st.handle = DET.speaking.run(s, {
      pid: ctx.pid, mock: true, transcribe: !!S().settings().transcribe,
      onQ: (key, label) => setCur(`sp:${key}`, label),
      onDone: (set) => { st.handle = null; st.sset = set; done([]); },
      onQuit: () => {}
    });
  }

  // ───────── 섹션: Writing & Speaking Sample ─────────
  function samples() { return (DET.packs.mock && DET.packs.mock.samples) || []; }
  function pickSamples() {
    const used = {};
    S().mocksOf(ctx.pid).forEach((m) => { [m.wsample, m.ssample].forEach((x) => { if (x) used[x.id] = m.at; }); });
    const all = samples();
    const unseen = shuffle(all.filter((x) => !used[x.id]));
    const seen = all.filter((x) => used[x.id]).sort((a, b) => used[a.id].localeCompare(used[b.id]));
    const list = unseen.concat(seen);
    return [list[0], list[1] || list[0]];
  }
  function secWS(done) {
    const [wq, sq] = pickSamples();
    const transcribe = !!S().settings().transcribe;
    // ① 쓰기: 준비 30초 → 5분
    function wPrep() {
      clearRunner();
      setCur("ws:w", "Writing Sample · 준비");
      const s = stageHtml(card(clockHtml(30000, "to prepare"), "Prepare to write about the topic below",
        `<p class="mk-sub">You will have 5 minutes to write</p><div class="mk-topic">${esc(wq.q)}</div>`, CONT()));
      st.timer = DET.sets.timer(s, 30000, wWrite, { lowMs: 10000 });
      st.click = (m) => { if (m === "next") wWrite(); };
      st.onKey = (e) => { if (e.key === "Enter" && !e.repeat) { e.preventDefault(); wWrite(); } };
    }
    function wWrite() {
      clearRunner();
      setCur("ws:w", "Writing Sample · 5분");
      const s = stageHtml(card(clockHtml(300000, "to write"), "Write about the topic below for 5 minutes",
        `<p class="mk-q">${esc(wq.q)}</p>
         <textarea class="mk-resp tall" placeholder="Your response" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" lang="en" aria-label="답 쓰기"></textarea>
         <p class="mini muted" data-role="wc">0 words</p>`, CONT()));
      const ta = s.querySelector("textarea");
      const HANGUL = /[ㄱ-ㆎ가-힣]/g;
      ta.addEventListener("input", () => {
        if (HANGUL.test(ta.value)) { ta.value = ta.value.replace(HANGUL, ""); toast("한글이 들어갔어요. 한/영 키를 눌러 영어로 바꿔 주세요."); }
        s.querySelector('[data-role="wc"]').textContent = `${DET.writing.words(ta.value).length} words`;
      });
      ta.addEventListener("paste", (e) => { e.preventDefault(); toast("붙여넣기는 막혀 있어요."); });
      ta.focus();
      const t0 = performance.now();
      let fin = false;
      const save = (timeout) => {
        if (fin) return;
        fin = true;
        const text = ta.value.trim();
        st.wsample = { id: wq.id, q: wq.q, text, words: DET.writing.words(text).length, ms: Math.round(timeout ? 300000 : performance.now() - t0), timeout: !!timeout };
        sPrep();
      };
      st.timer = DET.sets.timer(s, 300000, () => save(true), { lowMs: 30000 });
      st.click = async (m) => {
        if (m !== "next") return;
        if (!ta.value.trim() && !(await confirmBox("빈칸으로 제출할까요?", "빈칸은 점수가 없어요. 아는 만큼이라도 써 보세요.", "그래도 제출"))) return;
        save(false);
      };
    }
    // ② 말하기: 준비 30초 → 최대 3분(1분 뒤부터 끝낼 수 있음)
    function sPrep() {
      clearRunner();
      setCur("ws:s", "Speaking Sample · 준비");
      const s = stageHtml(card(clockHtml(30000, "to prepare"), "Prepare to speak about the topic below",
        `<p class="mk-sub">You will have 3 minutes to speak</p><div class="mk-topic">${esc(sq.q)}</div>`, CONT("RECORD NOW")));
      st.timer = DET.sets.timer(s, 30000, sRec, { lowMs: 10000 });
      st.click = (m) => { if (m === "next") sRec(); };
    }
    async function sRec() {
      clearRunner();
      setCur("ws:s", "Speaking Sample · 말하기");
      let session = null;
      try { session = await ET.recorder.start({ transcribe }); }
      catch (e) { toast("마이크를 쓸 수 없어 녹음 없이 진행해요. 소리 내어 말해 보세요."); }
      if (!st) { if (session) session.stop(); return; }
      st.session = session;
      const LIMIT = 180000;
      const s = stageHtml(card(clockHtml(LIMIT, "to speak"), "Speak about the topic below",
        `<div class="mk-topic">${esc(sq.q)}</div>
         <div class="meter mk-meter"><i data-role="meter"></i></div>
         <p class="mk-sub" data-role="tip">🔴 ${session ? "녹음 중" : "녹음 없이 연습 중"} — 1분이 지나면 끝낼 수 있어요</p>`, CONT("NEXT", true)));
      const t0 = performance.now();
      let fin = false, raf = 0;
      const loop = () => {
        if (fin) return;
        const m = s.querySelector('[data-role="meter"]');
        if (m && session) m.style.transform = `scaleX(${Math.max(0.03, Math.min(1, session.level() * 3))})`;
        const b = s.querySelector('[data-m="next"]');
        if (b && b.disabled && performance.now() - t0 >= 60000) b.disabled = false;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      setTimeout(() => { const b = s.querySelector('[data-m="next"]'); if (b && !fin) b.disabled = false; }, 60000); // 화면이 가려져 그리기가 멈춰도 1분 뒤 켜짐
      const stop = async (timeout) => {
        if (fin) return;
        fin = true;
        cancelAnimationFrame(raf);
        if (st.timer) st.timer.stop();
        const ms = Math.round(performance.now() - t0);
        let rec = null, clipId = null;
        if (session) {
          stageHtml(card("", "", `<p class="mk-sub">녹음을 저장하는 중…</p>`));
          const r = await session.stop();
          st && (st.session = null);
          rec = { ms: r.ms, speakingMs: r.speakingMs, longestPauseMs: r.longestPauseMs, pauses: r.pauses, transcript: r.transcript };
          try { clipId = await ET.audioStore.save("det", ctx.pid, { item: "ws:" + sq.id, kind: "sample", blob: r.blob, mime: r.mime }); } catch (e) { /* 보관 실패는 넘어감 */ }
        }
        ET.recorder.release();
        if (!st) return;
        st.ssample = { id: sq.id, q: sq.q, ms, limit: LIMIT, timeout: !!timeout, rec, clipId };
        clearRunner();
        done([]);
      };
      st.timer = DET.sets.timer(s, LIMIT, () => stop(true), { lowMs: 30000 });
      st.click = (m) => { if (m === "next" && performance.now() - t0 >= 60000) stop(false); };
    }
    wPrep();
  }

  const RUN = { rs: secRS, fb: secFB, mix: secMix, ir: secIR, il: secIL, wr: secWR, sp: secSP, ws: secWS };

  // ───────── 시험 진행 ─────────
  function begin(mode, secs) {
    st = { mode, secs, si: 0, ab: 2, used: new Set(), flags: new Set(), results: [], cur: null, timer: null, handle: null,
      onKey: null, click: null, typeChar: null, wset: null, sset: null, wsample: null, ssample: null, session: null, t0: Date.now() };
    document.body.classList.add("mock-on");
    ctx.root.innerHTML = `<div class="mk-exam">
        <div class="mk-top"><span class="mk-sec" data-role="sec"></span><span class="mk-qn" data-role="qlabel"></span><span class="grow"></span>
          <button class="mk-flag" data-m="flag" disabled>? 헷갈림 표시 <kbd>F2</kbd></button>
          <button class="mk-quit" data-m="quit">그만두기</button></div>
        <div class="mk-stage"></div></div>`;
    window.scrollTo(0, 0);
    section();
  }
  function section() {
    clearRunner();
    if (!st) return;
    if (st.si >= st.secs.length) return finish(false);
    const key = st.secs[st.si];
    const sec = SECS[key];
    setCur(null);
    stageHtml(card("", "", `<div class="mk-secintro">
        ${st.secs.length > 1 ? `<p class="mk-secno">SECTION ${st.si + 1} OF ${st.secs.length}</p>` : `<p class="mk-secno">SECTION</p>`}
        <h1>${esc(sec.name)}</h1><p class="mk-sub">${esc(sec.ko)}</p>
        <div class="mk-meta"><div><small>NUMBER OF QUESTIONS</small><b>${esc(sec.nq)}</b></div><div><small>TIME</small><b>${esc(sec.time)}</b></div></div></div>`,
      `<button class="mk-continue" data-m="next" autofocus>CONTINUE</button>`));
    const go = () => { clearRunner(); RUN[key]((rs) => { if (!st) return; st.results.push(...rs.filter((r) => r.answers.length)); st.si++; section(); }); };
    st.click = (m) => { if (m === "next") go(); };
    st.onKey = (e) => { if (e.key === "Enter" && !e.repeat) { e.preventDefault(); go(); } };
  }
  async function quitExam() {
    if (!st) return;
    const has = st.results.length || st.wset || st.sset || st.wsample;
    if (!(await confirmBox("모의고사를 그만둘까요?", has ? "지금 풀던 섹션은 저장되지 않고, 다 마친 섹션까지만 결과를 만들어요." : "아직 마친 섹션이 없어 기록이 남지 않아요.", "그만두기"))) return;
    if (!st) return;
    const handle = st.handle;
    st.handle = null;
    clearRunner();
    ET.speech.stop();
    if (st.session) { try { await st.session.stop(); } catch (e) { /* 무시 */ } st.session = null; }
    ET.recorder.release();
    const keep = st;
    st = null; // 멈춘 모듈이 부르는 콜백은 무시
    if (handle) { try { handle.stop(); } catch (e) { /* 무시 */ } }
    st = keep;
    // 다 마친 섹션만 남김: 지금 섹션의 IR·IL 일부 결과는 그대로 두되(이미 다 푼 세트), 쓰기·말하기는 마친 것만
    if (has) finish(true); else { exitExam(); home(); }
  }
  function exitExam() {
    document.body.classList.remove("mock-on");
    if (st) clearRunner();
    st = null;
  }

  // 키·클릭(한 번만 붙임)
  document.addEventListener("keydown", (e) => {
    if (!st) return;
    if (e.target && e.target.closest && e.target.closest("dialog")) return;
    if (e.code === "F2") { e.preventDefault(); toggleFlag(); return; }
    if (st.onKey) st.onKey(e);
  }, true);

  // ───────── 끝: 기록·채점 ─────────
  const ser = (r) => Object.assign({}, r, { answers: r.answers.map((a) => Object.assign({}, a, { item: a.item.id })) });
  function hydrate(rec) {
    const results = (rec.results || []).map((r) => {
      const run = R()[r.type];
      const byId = new Map(run.items().map((it) => [it.id, it]));
      return Object.assign({}, r, { answers: r.answers.map((a) => Object.assign({}, a, { item: byId.get(a.item) })).filter((a) => a.item) });
    }).filter((r) => r.answers.length);
    const wset = rec.wsetId ? S().writingOf(ctx.pid).find((w) => w.id === rec.wsetId) || null : null;
    const sset = rec.ssetId ? S().speakingOf(ctx.pid).find((w) => w.id === rec.ssetId) || null : null;
    return { results, wset, sset };
  }
  const selfMean = (o) => (o && Object.keys(o).length ? mean(Object.values(o)) : null);
  function estimateAll(rec, L) {
    const types = {};
    ["rs", "fb", "rc", "lt", "ir", "il"].forEach((t) => {
      const rs = L.results.filter((r) => r.type === t);
      if (!rs.length) return;
      const lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
      rs.forEach((r) => [1, 2, 3].forEach((l) => { lv[l][0] += r.lv[l][0]; lv[l][1] += r.lv[l][1]; }));
      const e = DET.score.estimate(t, lv, { ms: t === "rs" ? mean([].concat(...rs.map((r) => r.answers.map((a) => a.ms)))) : null, wpm: t === "lt" ? rs[0].wpm : null });
      if (e) types[t] = Math.round(e.est);
    });
    const C = DET.score.clamp;
    const w = [];
    if (L.wset) { const x = DET.score.writingEst([Object.assign({}, L.wset, { self: rec.wself || L.wset.self })]); if (x.est !== null) w.push(x.est); }
    if (rec.wsample) { const sm = selfMean(rec.wself); w.push(C(50 + 60 * Math.min(1, rec.wsample.words / 120) + (sm ? ((sm - 1) / 4) * 40 : 20))); }
    if (w.length) types.wr = Math.round(mean(w));
    const sp = [];
    if (L.sset) { const x = DET.score.speakingEst([Object.assign({}, L.sset, { self: rec.sself || L.sset.self })]); if (x.est !== null) sp.push(x.est); }
    if (rec.ssample && rec.ssample.rec) {
      const r = rec.ssample.rec, sm = selfMean(rec.sself);
      const pause = r.longestPauseMs / 1000;
      const fl = 0.6 * Math.min(1, r.speakingMs / 90000) + 0.4 * (pause <= 3 ? 1 : Math.max(0, 1 - (pause - 3) / 5));
      sp.push(C(50 + 60 * fl + (sm ? ((sm - 1) / 4) * 40 : 20)));
    }
    if (sp.length) types.sp = Math.round(mean(sp));
    const pickMean = (ks) => { const v = ks.map((k) => types[k]).filter((x) => x !== undefined); return v.length ? DET.score.round5up(mean(v)) : null; };
    const areas = { Reading: pickMean(["rs", "fb", "rc", "ir"]), Listening: pickMean(["lt", "il"]), Writing: pickMean(["wr"]), Speaking: pickMean(["sp"]) };
    const have = Object.values(areas).filter((x) => x !== null);
    return { types, areas, overall: have.length ? C(DET.score.round5up(mean(have))) : null };
  }
  function finish(partial) {
    const live = st;
    const L = { results: live.results.slice(), wset: live.wset, sset: live.sset };
    exitExam();
    const rec = {
      id: uid(), date: today(), at: new Date().toISOString(), mode: live.mode, secs: live.secs.slice(0, partial ? live.si : live.secs.length), partial: !!partial,
      durMs: Date.now() - live.t0, target: DET.score.target(ctx.pid), flags: Array.from(live.flags),
      results: L.results.map(ser), wsetId: L.wset ? L.wset.id : null, ssetId: L.sset ? L.sset.id : null,
      wsample: live.wsample, ssample: live.ssample, added: [], wself: null, sself: null
    };
    L.results.forEach((r) => ctx.save(r)); // 훈련 기록·복습 일정·단어장에도(카드 결정: 모두 넣기)
    rec.est = estimateAll(rec, L);
    S().addMock(ctx.pid, rec);
    showResult(rec, L, true);
  }

  // ───────── 결과 화면 ─────────
  const rowKey = (type, a) => `${type}:${a.item.id}`;
  function rowsOf(rec, L) {
    const out = [];
    L.results.forEach((r) => {
      if (r.type === "ir") {
        const a = r.answers[0];
        a.res.forEach((x, qi) => out.push({ key: `ir:${a.item.id}:q${qi}`, type: "ir", item: a.item, set: true,
          label: `${a.item.title} · ${qi + 1}. ${DET.interactiveReading.Q_NAMES[x.kind]}`,
          st: x.ok ? "ok" : (x.kind === "cts" && x.nOk > 0) || (x.kind === "hl" && x.part >= 0.3) ? "part" : "fix",
          note: x.kind === "cts" ? `${x.nOk}/${a.item.gaps.length}칸` : x.kind === "hl" && x.sel ? `겹침 ${Math.round((x.part || 0) * 100)}%` : "" }));
      } else if (r.type === "il") {
        const a = r.answers[0], it = a.item;
        const lcOk = a.lc.filter((x) => x.ok).length;
        out.push({ key: `il:${it.id}:lc`, type: "il", item: it, set: true, label: `${it.topic || it.id} · Listen and Complete`, st: lcOk === a.lc.length ? "ok" : lcOk ? "part" : "fix", note: `${lcOk}/${a.lc.length}` });
        a.lr.forEach((x, t) => out.push({ key: `il:${it.id}:lr${t}`, type: "il", item: it, set: true, label: `${it.topic || it.id} · Listen and Respond ${t + 1}`, st: x.ok ? "ok" : "fix" }));
        out.push({ key: `il:${it.id}:sum`, type: "il", item: it, set: true, label: `${it.topic || it.id} · Summarize`, st: "self", note: `${a.sum.words}단어` });
      } else {
        r.answers.forEach((a) => {
          const it = a.item;
          let label = "", stv = a.ok ? "ok" : "fix", note = "";
          if (r.type === "rs") { label = `${it.w} (${it.real ? "진짜" : "가짜"})`; note = a.timeout ? "시간 초과" : ""; }
          else if (r.type === "fb") { label = `${it.prefix}… → ${it.word}`; note = a.blank ? "빈칸" : ""; }
          else if (r.type === "rc") { label = it.title; note = `${a.nOk}/${it.gaps.length}칸`; if (!a.ok && a.nOk) stv = "part"; }
          else if (r.type === "lt") { label = it.text.split(" ").slice(0, 6).join(" ") + (it.text.split(" ").length > 6 ? " …" : ""); note = `${a.cmp.score}점`; if (!a.ok && a.cmp.score >= 50) stv = "part"; }
          out.push({ key: rowKey(r.type, a), type: r.type, item: it, label, st: stv, note });
        });
      }
    });
    if (L.wset) {
      let p = 0;
      L.wset.answers.forEach((a) => out.push({ key: `wr:${a.kind === "photo" ? "photo" + p++ : a.kind}`, type: "wr", label: a.kind === "photo" ? `Write About the Photo ${p}` : DET.writing.KIND[a.kind], st: "self", note: `${a.words}단어` }));
    }
    if (L.sset) L.sset.items.forEach((a, i) => out.push({ key: `sp:s${i}`, type: "sp", label: a.label, st: "self", note: a.rec ? `말함 ${Math.round(a.rec.speakingMs / 1000)}초` : "녹음 없음" }));
    if (rec.wsample) out.push({ key: "ws:w", type: "ws", label: "Writing Sample", st: "self", note: `${rec.wsample.words}단어` });
    if (rec.ssample) out.push({ key: "ws:s", type: "ws", label: "Speaking Sample", st: "self", note: rec.ssample.rec ? `말함 ${Math.round(rec.ssample.rec.speakingMs / 1000)}초` : "녹음 없음" });
    return out;
  }

  function scoreHtml(rec) {
    const e = rec.est, T = rec.target;
    const diff = e.overall === null ? "" : e.overall >= T ? `목표 ${T}점 도달! 공식 연습 시험으로도 확인해 보세요.` : `목표 ${T}점까지 <b class="accent">${T - e.overall}점</b> 남았어요.`;
    const tile = (k, v) => `<div class="score"><b>${v === null || v === undefined ? "–" : v}</b><span>${k}</span></div>`;
    return `<p class="eyebrow">실전 모의고사 결과 · ${esc(rec.date)} · ${rec.mode === "full" ? "전체" : "섹션: " + esc(SECS[rec.secs[0]] ? SECS[rec.secs[0]].name : "")}${rec.partial ? " · 중간에 멈춤" : ""} · ${Math.round(rec.durMs / 60000)}분</p>
      <h1>${e.overall === null ? "점수를 어림할 자료가 없어요" : `앱 추정 DET 약 <span class="accent">${e.overall}</span>점 <small>/ 목표 ${T}</small>`}</h1>
      <p class="muted">${diff} ${rec.mode !== "full" || rec.partial ? "· 푼 섹션만으로 어림한 값이에요." : ""} 공식 점수가 아니라 이 앱의 기준(훈련 기록과 같은 계산)으로 어림한 값이에요.</p>
      <div class="areas">${Object.entries(e.areas).map(([k, v]) => tile(k, v)).join("")}</div>
      <p class="mini muted">유형별: ${Object.keys(TNAME).filter((t) => e.types[t] !== undefined).map((t) => `${TSHORT[t]} <b>${e.types[t]}</b>`).join(" · ") || "-"}</p>`;
  }
  function rxHtml(rec) {
    const T = rec.target;
    const weak = Object.entries(rec.est.types).sort((a, b) => a[1] - b[1]).slice(0, 2);
    if (!weak.length) return "";
    const below = weak.filter(([, v]) => v < T);
    return `<h2>약한 유형 2개와 다음 주 훈련 <small>· 점수가 낮은 순</small></h2>
      <ol class="mk-rx">${weak.map(([t, v]) => `<li><b>${esc(TNAME[t])}</b> <span class="${v >= T ? "ok-t" : "fix-t"}">약 ${v}점${v >= T ? " (목표 도달)" : ` (목표까지 ${T - v})`}</span><p>${esc(RX[t])}</p></li>`).join("")}</ol>
      <p class="mini">📅 <b>다음 주 권유</b>: 월~토 매일 오늘의 훈련(약 19분) + ${below.length ? below.map(([t]) => TSHORT[t]).join("·") + " 하루 한 번 더" : "어려움 문제 위주로 유지"}, 일요일에는 ${below.length ? `가장 약한 ${esc(TNAME[weak[0][0]])}이(가) 든 섹션만 모의고사로` : "전체 모의고사로"} 확인해요.</p>`;
  }
  function listHtml(rec, rows) {
    const flags = new Set(rec.flags);
    const added = new Set(rec.added || []);
    const items = S().itemsOf(ctx.pid);
    const mark = { ok: "✓", fix: "✗", part: "△", self: "✎" };
    const reviewCell = (r) => {
      if (!r.item || r.st !== "ok") return "";
      const k = R()[r.type].KEY(r.item);
      if (added.has(k)) return `<span class="mini muted">✓ 복습에 넣음</span>`;
      if (ET.srs.inReview(items[k])) return `<span class="mini muted">복습 예정</span>`;
      return `<button class="btn small" data-m="addrev" data-k="${esc(r.key)}">복습에 넣기</button>`;
    };
    let sec = "";
    return `<h2>문항 목록 <small>· ✓ 맞음 · △ 부분 · ✗ 틀림 · ✎ 자기평가 · 「?」를 눌러 헷갈린 문항을 더 고르면 해설에 함께 나와요</small></h2>
      <table class="mk-list"><tbody>${rows.map((r, i) => {
        const head = TSHORT[r.type] !== sec ? `<tr class="grp"><th colspan="5">${esc(TNAME[r.type] || SECS.ws.name)}</th></tr>` : "";
        sec = TSHORT[r.type];
        return `${head}<tr class="${r.st}"><td class="mk">${mark[r.st]}</td>
          <td><button class="qflag ${flags.has(r.key) ? "on" : ""}" data-m="qflag" data-k="${esc(r.key)}" aria-pressed="${flags.has(r.key)}" title="헷갈림 표시">?</button></td>
          <td class="lb">${esc(r.label)}</td><td class="nt">${esc(r.note || "")}</td><td class="ac">${reviewCell(r)}</td></tr>`;
      }).join("")}</tbody></table>`;
  }
  // 해설: 틀린 문항 + ? 문항(유형별 결과 화면 재사용)
  function explHtml(rec, L) {
    const flags = new Set(rec.flags);
    const parts = [];
    L.results.forEach((r, ri) => {
      let keep;
      if (r.type === "ir" || r.type === "il") {
        const a = r.answers[0];
        const anyFlag = rec.flags.some((k) => k.startsWith(`${r.type}:${a.item.id}:`));
        keep = !a.ok || anyFlag ? r.answers : [];
      } else keep = r.answers.filter((a) => !a.ok || flags.has(rowKey(r.type, a)));
      if (!keep.length) return;
      const fr = Object.assign({}, r, { answers: keep });
      parts.push({ ri, fr, html: `<section class="panel mk-rev" data-ri="${ri}"><p class="eyebrow">${esc(TNAME[r.type])}${r.type === "ir" || r.type === "il" ? ` · ${esc(r.answers[0].item.title || r.answers[0].item.topic || "")}` : ""}</p>${R()[r.type].reviewHtml(fr)}</section>` });
    });
    return parts;
  }
  function paintExpl(rec, L) {
    const box = ctx.root.querySelector("#mk-expl");
    if (!box) return;
    const parts = explHtml(rec, L);
    box.innerHTML = parts.length ? `<h2 class="section-title">해설 · 틀린 문항과 「?」 문항</h2>${parts.map((p) => p.html).join("")}`
      : `<section class="panel"><h2>해설</h2><p class="muted">틀린 문항도 「?」 문항도 없어요. 👏 맞힌 문항을 다시 보고 싶으면 목록에서 「?」를 눌러 주세요.</p></section>`;
    parts.forEach((p) => {
      const el = box.querySelector(`.mk-rev[data-ri="${p.ri}"]`);
      const run = R()[p.fr.type];
      if (!el || !run.afterReview) return;
      if (p.fr.type === "rc") run.afterReview(el, p.fr, { auto: false }); else run.afterReview(el, p.fr);
    });
    box.querySelectorAll(".mk-rev details").forEach((d) => { if (!d.closest(".set-review")) d.open = true; }); // ? 표시한 맞힌 문항도 바로 보이게
  }

  const sampleModel = (id) => (samples().find((x) => x.id === id) || {});
  function writingHtml(rec, L) {
    if (!L.wset && !rec.wsample) return "";
    const W = DET.writing;
    let p = 0;
    const block = (title, q, img, a, model, kind) => `<article class="wreview"><div class="phead"><h3>${esc(title)}</h3><span class="meta">${a.words}단어${a.timeout ? " · 시간 끝" : ""}</span></div>
      ${img ? `<img class="wphoto small" src="photos/${esc(img)}" alt="">` : `<p class="q small en">${esc(q)}</p>`}
      <p class="mytext">${a.text ? esc(a.text) : "<i>빈칸</i>"}</p>
      ${kind ? `<ul class="checks">${W.check(kind, a.text).map((c) => `<li class="${c.ok ? "ok" : "fix"}">${esc(c.msg)}</li>`).join("")}</ul>` : ""}
      ${model ? `<details><summary>모범 답안 보기</summary><p class="model">${esc(model)}</p></details>` : ""}</article>`;
    const blocks = (L.wset ? L.wset.answers.map((a) => (a.kind === "photo" ? block(`사진 묘사 ${++p}`, "", a.file, a, a.model, "photo") : block(W.KIND[a.kind], a.question, "", a, a.model, a.kind))) : [])
      .concat(rec.wsample ? [block("Writing Sample · 5분", rec.wsample.q, "", rec.wsample, sampleModel(rec.wsample.id).model, "q1")] : []).join("");
    const self = rec.wself || (L.wset && L.wset.self) || {};
    return `<section class="panel"><h2>쓰기 점검 <small>· 자동 점검 → 모범 답안 → 자기평가 → Claude 첨삭</small></h2>${blocks}
      <h3>자기평가 <small>(공식 쓰기 4기준, 1~5) — 점수에 반영돼요</small></h3>
      <div class="selfeval">${W.CRITERIA.map((c) => `<div class="crit"><div><b>${esc(c.name)}</b><small>${esc(c.desc)}</small></div>
        <div class="scale">${[1, 2, 3, 4, 5].map((v) => `<button class="btn small sc ${self[c.key] === v ? "on" : ""}" data-m="wself" data-key="${c.key}" data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}</div>
      <div class="row"><button class="btn" data-m="wcopy">📋 쓰기 Claude 첨삭 문구 복사</button><span class="mini muted">claude.ai 새 대화에 붙여 넣으면 첨삭을 받을 수 있어요(앱에는 AI 키가 없어요).</span></div></section>`;
  }
  function speakingHtml(rec, L) {
    if (!L.sset && !rec.ssample) return "";
    const SP = DET.speaking;
    const items = (L.sset ? L.sset.items : []).map((a) => Object.assign({}, a))
      .concat(rec.ssample ? [{ label: "Speaking Sample · 최대 3분", question: rec.ssample.q, rec: rec.ssample.rec, clipId: rec.ssample.clipId, limit: 120000, model: sampleModel(rec.ssample.id).model }] : []);
    const self = rec.sself || (L.sset && L.sset.self) || {};
    return `<section class="panel"><h2>말하기 점검 <small>· 다시 듣기 → 침묵 분석 → 자기평가 → Claude 첨삭</small></h2>
      ${items.map((a) => `<article class="wreview"><div class="phead"><h3>${esc(a.label)}</h3></div><p class="q small en">${esc(a.question)}</p>
        ${a.clipId ? `<audio controls preload="none" data-clip="${esc(a.clipId)}"></audio>` : ""}
        <ul class="checks">${SP.metrics(a).map((c) => `<li class="${c.ok ? "ok" : "fix"}">${esc(c.msg)}</li>`).join("")}</ul>
        ${a.rec && a.rec.transcript ? `<p class="mytext">${esc(a.rec.transcript)}</p>` : ""}
        ${a.model ? `<details><summary>모범 답변 보기 ${ET.speech.btn(a.model)}</summary><p class="model">${esc(a.model)}</p></details>` : ""}</article>`).join("")}
      <h3>자기평가 <small>(공식 말하기 6기준, 1~5) — 점수에 반영돼요</small></h3>
      <div class="selfeval">${SP.CRITERIA.map((c) => `<div class="crit"><div><b>${esc(c.name)}</b><small>${esc(c.desc)}</small></div>
        <div class="scale">${[1, 2, 3, 4, 5].map((v) => `<button class="btn small sc ${self[c.key] === v ? "on" : ""}" data-m="sself" data-key="${c.key}" data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}</div>
      <div class="row"><button class="btn" data-m="scopy">📋 말하기 Claude 첨삭 문구 복사</button><span class="mini muted">${S().settings().transcribe ? "받아쓴 글이 함께 들어가요." : "받아쓰기가 꺼져 있으면 말한 시간·침묵만 들어가요(설정에서 켤 수 있음)."}</span></div></section>`;
  }
  function writingPrompt(rec, L) {
    let t = DET.writing.reviewPrompt(L.wset || { answers: [] });
    if (rec.wsample) t += `\n[Writing Sample · 제한 5분] 주제: ${rec.wsample.q}\n내 답: ${rec.wsample.text ? `${rec.wsample.text}\n(단어 ${rec.wsample.words}개 · 목표 120개 이상${rec.wsample.timeout ? " · 시간이 끝나 제출됨" : ""})` : "(빈칸 — 시간 안에 쓰지 못함)"}\n`;
    return t;
  }
  function speakingPrompt(rec, L) {
    let t = DET.speaking.reviewPrompt(L.sset || { items: [] });
    const s = rec.ssample;
    if (s) t += `\n[Speaking Sample · 제한 3분] ${s.q}\n말한 시간: ${s.rec ? (s.rec.speakingMs / 1000).toFixed(1) : 0}초, 가장 긴 침묵: ${s.rec ? (s.rec.longestPauseMs / 1000).toFixed(1) : "-"}초\n받아쓴 답: ${(s.rec && s.rec.transcript) || "(받아쓰기 없음)"}\n`;
    return t;
  }
  async function copy(text) {
    if (await DET.writing.copyText(text)) return toast("복사했어요. claude.ai 새 대화에 붙여 넣으세요.");
    modal({ title: "직접 복사해 주세요", message: "자동 복사가 막혀 있어요. 아래 글을 모두 선택해 Ctrl+C로 복사하세요.", fields: [{ label: "첨삭 요청 문구", type: "textarea", value: text }], ok: "닫기", cancel: "" });
    const ta = document.querySelector("dialog.modal textarea");
    if (ta) { ta.focus(); ta.select(); }
  }

  function showResult(rec, L, fresh) {
    const rows = rowsOf(rec, L);
    ctx.root.innerHTML = `
      <section class="panel score130 mk-result" data-role="score">${scoreHtml(rec)}</section>
      ${fresh ? `<section class="panel"><p class="muted">끝까지 집중한 ${Math.round(rec.durMs / 60000)}분이 그대로 실력이 됩니다. 틀린 문항은 내일부터 1·3·7일 복습으로 다시 만나요.</p></section>` : ""}
      <section class="panel" data-role="rx">${rxHtml(rec)}</section>
      <section class="panel" data-role="list">${listHtml(rec, rows)}</section>
      <div id="mk-expl"></div>
      ${writingHtml(rec, L)}
      ${speakingHtml(rec, L)}
      <div class="row end sticky-actions"><button class="btn ghost" data-m="mockhome">모의고사 처음으로</button><button class="btn primary" data-m="home">첫 화면으로</button></div>`;
    window.scrollTo(0, 0);
    paintExpl(rec, L);
    // 녹음 다시 듣기 주소
    ctx.root.querySelectorAll("audio[data-clip]").forEach(async (au) => {
      try { const c = await ET.audioStore.get(au.dataset.clip); if (c && c.blob) au.src = URL.createObjectURL(c.blob); else au.replaceWith(Object.assign(document.createElement("span"), { className: "mini muted", textContent: "(녹음이 보관함에서 지워졌어요)" })); } catch (e) { /* 무시 */ }
    });
    const save = (patch) => { Object.assign(rec, patch); S().updateMock(ctx.pid, rec.id, patch); };
    const rescore = () => {
      save({ est: estimateAll(rec, L) });
      ctx.root.querySelector('[data-role="score"]').innerHTML = scoreHtml(rec);
      ctx.root.querySelector('[data-role="rx"]').innerHTML = rxHtml(rec);
    };
    ctx.click = async (m, el) => {
      if (m === "qflag") {
        const k = el.dataset.k, f = new Set(rec.flags);
        if (f.has(k)) f.delete(k); else f.add(k);
        save({ flags: Array.from(f) });
        el.classList.toggle("on", f.has(k)); el.setAttribute("aria-pressed", f.has(k));
        paintExpl(rec, L);
      } else if (m === "addrev") {
        const r = rows.find((x) => x.key === el.dataset.k);
        if (!r) return;
        const run = R()[r.type], k = run.KEY(r.item);
        const items = S().itemsOf(ctx.pid);
        const s0 = Object.assign({ seen: 0, right: 0, wrong: 0 }, items[k] || {});
        s0.stage = 0; s0.due = addDays(today(), 1); delete s0.mastered;
        items[k] = s0; S().saveItems(ctx.pid, items);
        save({ added: (rec.added || []).concat(k) });
        ctx.root.querySelectorAll(`[data-m="addrev"]`).forEach((b) => { const rr = rows.find((x) => x.key === b.dataset.k); if (rr && R()[rr.type].KEY(rr.item) === k) b.outerHTML = `<span class="mini muted">✓ 복습에 넣음</span>`; });
        toast("내일부터 1·3·7일 복습에 넣었어요.");
      } else if (m === "wself" || m === "sself") {
        const key = m === "wself" ? "wself" : "sself";
        const self = Object.assign({}, rec[key] || (m === "wself" ? L.wset && L.wset.self : L.sset && L.sset.self) || {}, { [el.dataset.key]: +el.dataset.v });
        save({ [key]: self });
        if (m === "wself" && L.wset) { L.wset.self = self; S().updateWriting(ctx.pid, L.wset.id, { self }); }
        if (m === "sself" && L.sset) { L.sset.self = self; S().updateSpeaking(ctx.pid, L.sset.id, { self }); }
        el.parentElement.querySelectorAll(".sc").forEach((b) => b.classList.toggle("on", b === el));
        rescore();
      } else if (m === "wcopy") copy(writingPrompt(rec, L));
      else if (m === "scopy") copy(speakingPrompt(rec, L));
      else if (m === "mockhome") home();
      else if (m === "home") ctx.onHome();
    };
  }

  // ───────── 모의고사 첫 화면 ─────────
  function chartHtml(list) {
    const pts = list.filter((m) => m.est && m.est.overall !== null).slice(-12);
    if (pts.length < 2) return "";
    const W = 640, H = 170, P = 30;
    const lo = Math.min(...pts.map((m) => m.est.overall), ...pts.map((m) => m.target)) - 10, hi = Math.max(...pts.map((m) => m.est.overall), ...pts.map((m) => m.target)) + 10;
    const x = (i) => P + (i * (W - 2 * P)) / (pts.length - 1), y = (v) => H - P - ((v - lo) / (hi - lo)) * (H - 2 * P);
    const T = pts[pts.length - 1].target;
    return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="모의고사 점수 흐름">
      <line x1="${P}" y1="${y(T)}" x2="${W - P}" y2="${y(T)}" class="target"/><text x="${W - P}" y="${y(T) - 6}" class="tl" text-anchor="end">목표 ${T}</text>
      <polyline points="${pts.map((m, i) => `${x(i)},${y(m.est.overall)}`).join(" ")}" class="mk-line"/>
      ${pts.map((m, i) => `<circle cx="${x(i)}" cy="${y(m.est.overall)}" r="5" class="mk-dot"><title>${m.date} ${m.est.overall}점 (${m.mode === "full" ? "전체" : "섹션"})</title></circle><text x="${x(i)}" y="${H - 8}" class="ax" text-anchor="middle">${m.date.slice(5).replace("-", "/")}</text>`).join("")}</svg>`;
  }
  function home() {
    exitExam();
    const list = S().mocksOf(ctx.pid);
    const total = ORDER.reduce((a, k) => a + SECS[k].min, 0);
    ctx.root.innerHTML = `
      <section class="panel">
        <p class="eyebrow">실전 모의고사 · 8섹션 · 약 ${total}분</p>
        <h1>실제 시험처럼 한 번에 풀어 보기</h1>
        <p class="muted">새 교재(실전모의고사 3회분, 2025 개정)의 순서와 시간 그대로예요. 문항마다 실력에 맞춰 난이도가 오르내리고(적응형), 문항 수도 회마다 조금씩 달라요.
          헷갈린 문항은 <b>F2</b>(또는 위의 「?」 단추)로 표시해 두면 끝난 뒤 해설에 함께 나와요. 시간은 그대로 흘러요.</p>
        <div class="row"><button class="btn primary big" data-m="full">▶ 전체 모의고사 시작 <small>약 ${total}분</small></button></div>
      </section>
      <h2 class="section-title">섹션 하나만 풀기 <small>· 시간이 부족한 날, 약한 섹션만</small></h2>
      <div class="mk-secs">${ORDER.map((k, i) => `<button class="mk-secbtn" data-m="one" data-k="${k}"><span class="no">${i + 1}</span><b>${esc(SECS[k].name)}</b><small>${esc(SECS[k].ko)} · 약 ${SECS[k].min}분</small></button>`).join("")}</div>
      <section class="panel"><h2>지난 모의고사 <small>· ${list.length}회</small></h2>
        ${list.length ? `${chartHtml(list)}<table class="mk-hist"><thead><tr><th>날짜</th><th>범위</th><th>추정</th><th>R · L · W · S</th><th></th></tr></thead><tbody>
          ${list.slice().reverse().map((m) => `<tr><td>${esc(m.date)}</td><td>${m.mode === "full" ? "전체" : esc(SECS[m.secs[0]] ? SECS[m.secs[0]].name : "섹션")}${m.partial ? " (멈춤)" : ""}</td>
            <td><b>${m.est && m.est.overall !== null ? m.est.overall : "–"}</b></td>
            <td>${m.est ? ["Reading", "Listening", "Writing", "Speaking"].map((k) => m.est.areas[k] ?? "–").join(" · ") : ""}</td>
            <td><button class="btn small" data-m="open" data-id="${esc(m.id)}">결과·해설 보기</button></td></tr>`).join("")}</tbody></table>`
          : `<p class="muted">아직 모의고사 기록이 없어요. 처음에는 섹션 하나로 화면에 익숙해져도 좋아요.</p>`}
      </section>`;
    ctx.click = (m, el) => {
      if (m === "full") prep("full", ORDER.slice());
      else if (m === "one") prep("section", [el.dataset.k]);
      else if (m === "open") {
        const rec = S().mocksOf(ctx.pid).find((x) => x.id === el.dataset.id);
        if (rec) showResult(rec, hydrate(rec), false);
      }
    };
  }
  // 시험 전 준비(전체: room·ear scan 안내 + 마이크·소리 확인 / 섹션: 규칙만)
  function prep(mode, secs) {
    const full = mode === "full";
    const needMic = secs.some((k) => k === "sp" || k === "ws");
    const needVoice = secs.some((k) => k === "mix" || k === "il" || k === "sp");
    document.body.classList.add("mock-on");
    ctx.root.innerHTML = `<div class="mk-exam"><div class="mk-card mk-prep">
      <p class="mk-secno">${full ? "BEFORE THE TEST · 약 5분" : "SECTION PRACTICE"}</p>
      <h1>${full ? "시험 전 준비" : esc(SECS[secs[0]].name)}</h1>
      ${full ? `<p class="mk-sub">실제 시험은 시작 전에 신분증·방·귀를 카메라로 확인해요. 이 앱은 카메라를 쓰지 않으니, 스스로 하나씩 확인해 주세요.</p>
        <ul class="mk-check">${PREP_ITEMS.map(([t, d], i) => `<li><label><input type="checkbox" data-c="${i}"><span><b>${esc(t)}</b><small>${esc(d)}</small></span></label></li>`).join("")}</ul>`
        : `<p class="mk-sub">${esc(SECS[secs[0]].ko)} · ${esc(SECS[secs[0]].time)}</p>`}
      <ul class="mk-rules">
        <li>문항마다 제한 시간이 있고, <b>앞 문항으로 돌아갈 수 없어요.</b> 시간이 끝나면 쓴 데까지 제출돼요.</li>
        <li>빈칸으로 두나 틀리나 점수는 같아요 — <b>비우지 말고 답하기.</b></li>
        <li>헷갈린 문항은 <b>F2</b> 또는 위의 「? 헷갈림 표시」(실제 시험에는 없는 연습용 기능, 시간은 그대로 흘러요).</li>
        <li>힌트·정답 확인은 없어요. 해설은 모두 끝난 뒤에 봐요.</li>
      </ul>
      <div class="row center">
        ${needMic || full ? `<button class="btn" data-m="mic">🎙 마이크 확인</button>` : ""}
        ${needVoice || full ? `<button class="btn" data-m="snd">🔊 소리 확인</button>` : ""}
      </div>
      <p class="mk-sub" data-role="chk">${needVoice && ET.speech.missingEnglish() ? `⚠ ${esc(ET.speech.NO_EN)}` : ""}</p>
      <div class="mk-foot"><button class="btn ghost" data-m="back">돌아가기</button><button class="mk-continue" data-m="go" ${full ? "disabled" : ""}>${full ? "모두 확인하면 시작" : "시작하기"}</button></div>
    </div></div>`;
    window.scrollTo(0, 0);
    const go = ctx.root.querySelector('[data-m="go"]');
    ctx.root.querySelectorAll("[data-c]").forEach((c) => c.addEventListener("change", () => {
      const all = Array.from(ctx.root.querySelectorAll("[data-c]")).every((x) => x.checked);
      go.disabled = !all; go.textContent = all ? "시험 시작" : "모두 확인하면 시작";
    }));
    const chk = (t) => { const el = ctx.root.querySelector('[data-role="chk"]'); if (el) el.textContent = t; };
    ctx.click = async (m) => {
      if (m === "back") { document.body.classList.remove("mock-on"); home(); }
      else if (m === "mic") {
        try { await ET.recorder.getMic(); chk("✓ 마이크가 연결됐어요."); }
        catch (e) { chk("마이크를 쓸 수 없어요. 말하기는 녹음 없이 소리 내어 연습하고 자기평가만 할 수 있어요."); }
      } else if (m === "snd") {
        if (ET.speech.missingEnglish()) return chk(`⚠ ${ET.speech.NO_EN}`);
        ET.speech.say("This is a sound check. If you can hear this sentence clearly, you are ready.");
        chk("🔊 문장이 또렷이 들리면 준비 완료예요.");
      } else if (m === "go" && !go.disabled) begin(mode, secs);
    };
  }

  // ───────── 앱과 잇기 ─────────
  // root: 모의고사 화면 칸, save(r): app.js의 기록 저장(훈련과 같은 방식), onHome: 첫 화면으로
  function mount(root, { pid, save, onHome }) {
    ctx = { root, pid, save, onHome, click: null };
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-m]");
      if (!b || b.disabled) return;
      const m = b.dataset.m;
      if (st) {
        if (m === "flag") return toggleFlag();
        if (m === "quit") return quitExam();
        if (st.click) st.click(m, b, e);
        return;
      }
      if (ctx.click) ctx.click(m, b, e);
    });
    // 화면 자판(태블릿)용 숨은 입력칸: FB·RC 글자 칸
    root.addEventListener("click", (e) => {
      if (!st || !st.typeChar || e.target.closest("button, textarea, input")) return;
      let c = document.querySelector(".mk-catcher");
      if (!c) {
        c = Object.assign(document.createElement("input"), { type: "password", className: "catcher mk-catcher" });
        c.setAttribute("autocomplete", "off"); c.setAttribute("aria-label", "답 입력");
        document.body.appendChild(c);
        c.addEventListener("input", () => { if (st && st.typeChar) Array.from(c.value).filter((ch) => /[a-z]/i.test(ch)).forEach((ch) => st.typeChar(ch)); c.value = ""; });
      }
      c.focus({ preventScroll: true });
    });
    home();
  }

  // 첫 화면 카드·기록 화면 칸(app.js가 부름)
  function cardHtml(pid) {
    const list = S().mocksOf(pid);
    const last = list[list.length - 1];
    return `<section class="panel wcard mockcard">
      <div class="today-head">
        <div><p class="eyebrow">실전 모의고사 · 8섹션 · 지금까지 ${list.length}회${last && last.est && last.est.overall !== null ? ` · 최근 약 ${last.est.overall}점` : ""}</p>
          <h2>실제 시험 화면으로 1시간 남짓 · 섹션 하나만도 돼요</h2>
          <p class="muted">끝나면 예상 점수·4영역·약한 유형 처방, 틀린 문항과 「?」 표시한 문항의 해설을 봐요.</p></div>
        <div class="row"><button class="btn big" data-act="mock">📝 모의고사 열기</button></div>
      </div></section>`;
  }
  function statsHtml(pid) {
    const list = S().mocksOf(pid);
    if (!list.length) return `<section class="panel soon"><h2>실전 모의고사 <small>8섹션</small></h2><p class="muted">아직 모의고사 기록이 없어요.</p><div class="row"><button class="btn" data-act="mock">모의고사 열기</button></div></section>`;
    const last = list[list.length - 1];
    const full = list.filter((m) => m.mode === "full" && !m.partial && m.est && m.est.overall !== null);
    return `<section class="panel"><h2>실전 모의고사 <small>· ${list.length}회 (전체 ${full.length}회)</small></h2>
      <div class="score-row">
        <div class="score"><b>${last.est && last.est.overall !== null ? last.est.overall : "–"}</b><span>최근 (${esc(last.date)} · ${last.mode === "full" ? "전체" : "섹션"})</span></div>
        <div class="score"><b>${full.length ? Math.max(...full.map((m) => m.est.overall)) : "–"}</b><span>전체 모의고사 최고</span></div>
        ${last.est ? ["Reading", "Listening", "Writing", "Speaking"].map((k) => `<div class="score"><b>${last.est.areas[k] ?? "–"}</b><span>${k}</span></div>`).join("") : ""}
      </div>
      <div class="row"><button class="btn" data-act="mock">모의고사 기록·해설 보기</button></div></section>`;
  }

  DET.mock = { mount, cardHtml, statsHtml, SECS, ORDER };
})();
