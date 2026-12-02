// 단어장(2026-11-30) — 4유형에서 틀리거나 힌트를 쓴 단어·문장 + 결과 화면에서 ☆를 누른 것이 사용자마다 모입니다.
// 연습은 타이핑 튜브(빨모샘) 방식: ① 듣고 따라 치기 → ② 낱말 조각 맞추기 → ③ 한글 뜻과 첫 글자만 보고 떠올려 치기.
// 채점은 ③ 떠올려 치기만: 맞히면 연속 기록 +1(하루 한 번), 3번 연속이면 「익힌 단어」. 틀리면 1·3·7일 복습(core/srs.js)에 들어갑니다.
// 하루 분량은 10개, 끝에 「오늘은 여기까지」. 글자는 누른 자판 위치(e.code)로 받아 한글 자판이어도 영어로 들어갑니다.
(function () {
  const { esc, today, shuffle, toast } = ET.ui;
  const DAILY = 10, MORE = 5, MASTER = 3;
  const SRC = { rs: "RS", fb: "FB", rc: "RC", lt: "LT", ir: "IR", il: "IL", ew: "기출", sp: "철자" };
  const SRC_KO = { rs: "진짜 단어 고르기", fb: "단어 뒷부분 채우기", rc: "문단 빈칸 채우기", lt: "듣고 그대로 쓰기", ir: "Interactive Reading", il: "Interactive Listening", ew: "기출 단어", sp: "철자 연습" };
  const SPELL_N = 5; // 철자 연습(2026-12-02): 한 번 누를 때 단어장에 넣는 수
  let curPid = null;
  const reg = {}; // 결과 화면의 ☆ 단추가 가리키는 항목(id → 항목)

  // ── 항목 만들기: 유형마다 문제 → 단어장 항목 ──
  const wordId = (w) => "w:" + String(w).toLowerCase();
  const sentId = (t) => "s:" + ET.typing.normalizeText(t);
  const entry = {
    rs(it) {
      if (it.real) return { id: wordId(it.w), en: it.w, ko: it.ko, kind: "word", ex: it.ex, exKo: it.exKo, src: "rs" };
      // 가짜 단어는 그 단어 대신 바른 철자(진짜 단어)를 익힙니다. 바른 철자가 없으면 넣지 않음
      const lw = DET.readSelect.likeWord(it);
      if (!lw || !/^[a-z]+$/i.test(lw)) return null;
      const real = DET.readSelect.items().find((x) => x.real && x.w === lw);
      return { id: wordId(lw), en: lw, ko: it.likeKo || (real ? real.ko : ""), kind: "word", ex: real ? real.ex : "", exKo: real ? real.exKo : "", src: "rs" };
    },
    fb(it) { return { id: wordId(it.word), en: it.word, ko: it.ko, kind: "word", ex: it.before + it.word + it.after, exKo: it.tr || "", src: "fb" }; },
    rcWord(it, g) {
      if (g.func || g.word.length < 3) return null; // the·of 같은 기능어는 단어장에 넣지 않음
      return { id: wordId(g.word), en: g.word, ko: g.ko, kind: "word", ex: it.sents[g.si], exKo: it.tr[g.si] || "", src: "rc" };
    },
    rcSent(it, si) { return { id: sentId(it.sents[si]), en: it.sents[si], ko: it.tr[si] || "", kind: "sent", src: "rc" }; },
    lt(it) { return { id: sentId(it.text), en: it.text, ko: it.ko, kind: "sent", src: "lt" }; },
    // 세트 문제(2026-11-30): IR 빈칸 단어·지문 문장, IL 대화 한 줄·빈칸 문장
    irWord(it, g) { return { id: wordId(g.word), en: g.word, ko: g.ko, kind: "word", ex: it.sents[g.si].en, exKo: it.sents[g.si].ko, src: "ir" }; },
    irSent(it, si) { return { id: sentId(it.sents[si].en), en: it.sents[si].en, ko: it.sents[si].ko, kind: "sent", src: "ir" }; },
    ilLine(en, ko) { return en ? { id: sentId(en), en, ko: ko || "", kind: "sent", src: "il" } : null; }
  };

  // ── 저장 ──
  const load = (pid) => DET.store.wordbookOf(pid);
  const save = (pid, wb) => DET.store.saveWordbook(pid, wb);
  // how: "auto"(틀림·힌트) | "star"(☆). 내용은 빈칸이 아닌 값만 덮어씀. 익힌 단어를 또 틀리면 다시 연습으로
  function put(wb, e, how) {
    if (!e) return;
    const t = today();
    const old = wb.items[e.id];
    const x = Object.assign({}, old || { added: t, streak: 0 });
    Object.keys(e).forEach((k) => { if (e[k] || !x[k]) x[k] = e[k]; });
    if (how === "star") x.star = true;
    else {
      x.auto = true;
      if (old && (old.last || old.mastered)) { // 연습하던(또는 익힌) 것을 시험에서 또 틀림 → 연속 기록을 처음부터
        x.streak = 0; delete x.mastered; delete x.masteredAt;
        x.stage = 0; x.due = t;
      }
    }
    wb.items[e.id] = x;
  }
  function add(pid, e, how) { const wb = load(pid); put(wb, e, how); save(pid, wb); }
  function remove(pid, id) { const wb = load(pid); delete wb.items[id]; save(pid, wb); }
  const has = (pid, id) => !!(pid && load(pid).items[id]);

  // 결과를 저장할 때(app.js save) 부름: 틀리거나 힌트 쓴 것을 모읍니다.
  function collect(pid, r) {
    curPid = pid;
    const list = [];
    const wrong = (r.answers || []).filter((a) => !a.ok);
    if (r.type === "rs") wrong.forEach((a) => list.push(entry.rs(a.item)));
    else if (r.type === "fb") wrong.forEach((a) => list.push(entry.fb(a.item)));
    else if (r.type === "lt") wrong.forEach((a) => list.push(entry.lt(a.item)));
    else if (r.type === "rc") r.answers.forEach((a) => a.item.gaps.forEach((g, i) => { if (!a.res[i]) list.push(entry.rcWord(a.item, g)); }));
    else if (r.type === "ir") r.answers.forEach((a) => { const c = a.res.find((x) => x.kind === "cts"); if (c) a.item.gaps.forEach((g, i) => { if (!c.gaps[i]) list.push(entry.irWord(a.item, g)); }); });
    else if (r.type === "il") r.answers.forEach((a) => (a.wordbook || []).forEach((w) => list.push(entry.ilLine(w.en, w.ko))));
    const items = list.filter(Boolean);
    if (!items.length) return 0;
    const wb = load(pid);
    items.forEach((e) => put(wb, e, "auto"));
    save(pid, wb);
    return items.length;
  }

  // ☆ 단추(결과 화면). 누르면 단어장에 넣고, 다시 누르면 뺍니다.
  function starBtn(e) {
    if (!e) return "";
    reg[e.id] = e;
    const on = has(curPid, e.id);
    return `<button type="button" class="ib star ${on ? "on" : ""}" data-wb-star="${esc(e.id)}" aria-pressed="${on}" title="${on ? "단어장에 있어요(누르면 빼기)" : "단어장에 넣기"}">${on ? "★" : "☆"}</button>`;
  }
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest && ev.target.closest("[data-wb-star]");
    if (!b || !curPid) return;
    ev.preventDefault();
    const id = b.dataset.wbStar;
    const on = has(curPid, id);
    if (on) remove(curPid, id); else add(curPid, reg[id], "star");
    document.querySelectorAll(`[data-wb-star="${CSS.escape(id)}"]`).forEach((x) => {
      x.classList.toggle("on", !on); x.textContent = on ? "☆" : "★"; x.setAttribute("aria-pressed", String(!on));
      x.title = on ? "단어장에 넣기" : "단어장에 있어요(누르면 빼기)";
    });
    toast(on ? "단어장에서 뺐어요." : "단어장에 넣었어요 ⭐");
  });

  // ── 오늘 연습할 것 고르기: ① 복습 날이 된 것 → ② 아직 연습 안 한 것 → ③ 복습 일정 밖에서 오래전에 한 것 (오늘 한 것·익힌 것 제외) ──
  function queue(pid, n) {
    const t = today();
    const all = Object.values(load(pid).items).filter((x) => !x.mastered && x.last !== t);
    const isDue = (x) => x.due && x.due <= t;
    const due = all.filter(isDue).sort((a, b) => (a.due < b.due ? -1 : 1));
    const fresh = shuffle(all.filter((x) => !x.last && !x.due));
    const rest = all.filter((x) => x.last && !x.due).sort((a, b) => (a.last < b.last ? -1 : 1));
    return due.concat(fresh, rest).slice(0, n);
  }
  function summary(pid) {
    const wb = load(pid), t = today();
    const list = Object.values(wb.items);
    const live = list.filter((x) => !x.mastered);
    return {
      total: list.length, live: live.length, mastered: list.length - live.length,
      due: live.filter((x) => x.due && x.due <= t).length,
      doneToday: wb.days[t] || 0, ready: queue(pid, 999).length
    };
  }

  // ③ 떠올려 치기 결과 기록
  function record(pid, id, ok) {
    const wb = load(pid), t = today();
    const x = wb.items[id];
    if (!x) return null;
    const firstToday = x.last !== t;
    const prev = {};
    ["seen", "right", "wrong", "stage", "due", "mastered"].forEach((k) => { if (x[k] != null) prev[k] = x[k]; }); // 빈 값이 0을 덮지 않게
    const s = ET.srs.answer(prev, ok, t);
    ["seen", "right", "wrong", "last"].forEach((k) => { x[k] = s[k]; });
    if (s.due) { x.due = s.due; x.stage = s.stage; } else { delete x.due; delete x.stage; }
    if (!ok) x.streak = 0;
    else if (firstToday) x.streak = (x.streak || 0) + 1;
    let newly = false;
    if (ok && (x.streak >= MASTER || s.mastered)) { x.mastered = true; x.masteredAt = t; delete x.due; delete x.stage; newly = true; }
    wb.days[t] = (wb.days[t] || 0) + 1;
    save(pid, wb);
    return Object.assign({}, x, { newlyMastered: newly });
  }

  // ── 낱말 조각 ──
  // 문장: 문장부호를 떼고, 문장 첫 낱말은 소문자로(대문자가 순서를 알려 주지 않게, I는 그대로)
  function sentenceTiles(sentence) {
    const toks = ET.typing.normalizeText(sentence).split(" ");
    return toks.map((tok, i) => {
      let w = tok.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "");
      const starts = i === 0 || /[.!?]$/.test(toks[i - 1]);
      if (starts && !/^I($|')/.test(w)) w = w.charAt(0).toLowerCase() + w.slice(1);
      return w;
    }).filter(Boolean);
  }
  // 단어(예문이 없을 때): 2~3글자 조각
  function letterTiles(word) {
    const size = word.length >= 9 ? 3 : 2;
    const out = [];
    for (let i = 0; i < word.length; i += size) out.push(word.slice(i, i + size));
    if (out.length > 1 && out[out.length - 1].length === 1) out[out.length - 2] += out.pop();
    return out;
  }

  // 글자를 단어 묶음으로 그리기(줄바꿈이 낱말 사이에서만 일어나게). cls(i) → 글자 칸 class·내용
  function charsHtml(text, cell) {
    let html = "", word = "";
    Array.from(text).forEach((c, i) => {
      if (c === " ") { html += `<span class="wd">${word}</span><span class="sp">${cell(i, c)}</span>`; word = ""; }
      else word += cell(i, c);
    });
    return html + `<span class="wd">${word}</span>`;
  }
  const isLetter = (c) => /[A-Za-z0-9]/.test(c);

  // ── 철자 연습(2026-12-02): 자주 틀리는 철자 50개(data/spelling.js) — 누르면 몇 개씩 단어장에 넣어 같은 3단계로 익힘 ──
  const spellLeft = (pid) => {
    const P = DET.packs.spelling, items = load(pid).items;
    return P ? P.items.filter(([right]) => !items[wordId(right)]) : [];
  };
  function spellPanel(pid) {
    const P = DET.packs.spelling;
    if (!P) return "";
    const left = spellLeft(pid);
    return `<section class="panel wb-spell">
        <h3>철자 연습 <small class="muted">자주 틀리는 철자 ${P.items.length}개</small></h3>
        <p class="muted">receive·separate처럼 많이 틀리는 단어를 바른 철자로 익혀요. 누르면 ${SPELL_N}개씩 단어장에 들어가 「오늘의 단어 연습」에서 함께 연습해요.
          (실제 시험의 가짜 단어는 이런 철자 실수 모양이 아니어서, 진짜 단어 고르기 대신 여기서 연습합니다.)</p>
        <div class="row">${left.length ? `<button class="btn" data-wb="spell">✍ 철자 단어 ${Math.min(SPELL_N, left.length)}개 넣기 <small>(남은 ${left.length}개)</small></button>`
          : `<p class="accent">${P.items.length}개를 모두 단어장에 넣었어요.</p>`}</div>
      </section>`;
  }
  function addSpelling(pid) {
    const pickList = spellLeft(pid).slice(0, SPELL_N);
    if (!pickList.length) return 0;
    const wb = load(pid);
    pickList.forEach(([right, bad, ko, why]) => put(wb, { id: wordId(right), en: right, ko, kind: "word", src: "sp", bad, why }, "auto"));
    save(pid, wb);
    return pickList.length;
  }

  // ── 첫 화면(단어장 탭) ──
  function mount(root, { pid, onHome }) {
    curPid = pid;
    const wb = load(pid), t = today();
    const sm = summary(pid);
    const left = Math.max(0, DAILY - sm.doneToday);
    const all = Object.values(wb.items).sort((a, b) => (a.due || "9") < (b.due || "9") ? -1 : (a.due || "9") > (b.due || "9") ? 1 : (a.added < b.added ? 1 : -1));
    const live = all.filter((x) => !x.mastered), done = all.filter((x) => x.mastered);
    const status = (x) => x.mastered ? `익힘 ${x.masteredAt ? x.masteredAt.slice(5).replace("-", "/") : ""}`
      : `${x.due ? (x.due <= t ? "오늘 복습" : x.due.slice(5).replace("-", "/") + " 복습") : x.last ? "연습 중" : "새 항목"} · 연속 ${x.streak || 0}/${MASTER}`;
    const line = (x) => `<li class="${x.mastered ? "ok" : x.due && x.due <= t ? "fix" : ""} wb-item ${x.kind === "sent" ? "sent" : ""}">
        <span class="${x.kind === "sent" ? "s" : "w"}">${ET.speech.btn(x.en)} ${esc(x.en)}</span>
        <span class="ex"><span class="ko">${esc(x.ko || "")}</span>${x.bad ? ` <small class="muted">✗ <s>${esc(x.bad)}</s></small>` : ""}${x.kind === "word" && x.ex ? `<br><small class="en">${esc(x.ex)}</small>` : ""}</span>
        <span class="meta"><span class="tag" title="${esc(SRC_KO[x.src] || "")}">${x.star && !x.auto ? "⭐" : SRC[x.src] || ""}</span>${status(x)}
          <button type="button" class="ib" data-wb="del" data-id="${esc(x.id)}" title="단어장에서 빼기" aria-label="단어장에서 빼기">✕</button></span></li>`;
    const startBtn = !sm.ready ? `<p class="muted">${sm.live ? "오늘 연습할 것을 모두 했어요. 내일 다시 만나요." : ""}</p>`
      : left > 0 ? `<button class="btn primary big" data-wb="start" autofocus>▶ 오늘의 단어 연습 (${Math.min(left, sm.ready)}개) <kbd>Enter</kbd></button>`
      : `<p class="accent">오늘 분량 ${DAILY}개를 마쳤어요 👏</p><button class="btn" data-wb="more">조금 더 하기 (${Math.min(MORE, sm.ready)}개)</button>`;
    root.innerHTML = `
      <section class="panel wb-head">
        <p class="eyebrow">단어장</p>
        <h1>틀린 단어, 다시 내 것으로</h1>
        <p class="muted">훈련에서 틀리거나 힌트를 쓴 단어·문장, 결과 화면에서 ☆를 누른 것이 저절로 모여요.
          ① 듣고 따라 치기 → ② 낱말 조각 맞추기 → ③ 뜻과 첫 글자만 보고 떠올려 치기. <b>서로 다른 날 세 번 연속</b> 떠올리면 「익힌 단어」가 돼요.</p>
        <div class="score-row">
          <div class="score"><b>${sm.live}</b><span>연습 중</span></div>
          <div class="score"><b>${sm.due}</b><span>오늘 복습</span></div>
          <div class="score"><b>${sm.mastered}</b><span>익힌 단어</span></div>
          <div class="score"><b>${Math.min(sm.doneToday, 99)}<small>/${DAILY}</small></b><span>오늘 한 것</span></div>
        </div>
        <div class="row">${startBtn}</div>
      </section>
      ${DET.examWords ? DET.examWords.panelHtml(pid) : ""}
      ${spellPanel(pid)}
      <section class="panel">
        ${all.length ? `<h3>연습 중인 단어·문장 ${live.length}개</h3>
          ${live.length ? `<ul class="review wb-list">${live.map(line).join("")}</ul>` : `<p class="muted">모두 익혔어요. 훈련하다 틀린 것이 생기면 여기에 모여요.</p>`}
          ${done.length ? `<details><summary>익힌 단어 ${done.length}개 보기</summary><ul class="review wb-list">${done.map(line).join("")}</ul></details>` : ""}`
        : `<h3>아직 모인 단어가 없어요</h3><p class="muted">오늘의 훈련에서 틀리거나 힌트를 쓴 단어·문장이 여기에 모여요. 결과 화면의 ☆를 눌러 직접 넣을 수도 있어요.</p>
          <div class="row"><button class="btn" data-wb="home">오늘의 훈련으로</button></div>`}
      </section>`;
    const onKey = (e) => {
      if (!root.isConnected) return document.removeEventListener("keydown", onKey);
      if (e.key === "Enter" && !e.repeat && !(e.target.closest && e.target.closest("input, textarea, dialog"))) {
        const b = root.querySelector('[data-wb="start"], [data-wb="more"], [data-ew="start"], [data-ew="more"]');
        if (b) { e.preventDefault(); b.click(); }
      }
    };
    document.addEventListener("keydown", onKey);
    root.onclick = async (e) => {
      const ew = e.target.closest("[data-ew]"); // 기출 단어(2026-12-01)
      if (ew && (ew.dataset.ew === "start" || ew.dataset.ew === "more")) {
        document.removeEventListener("keydown", onKey);
        DET.examWords.run(root, { pid, n: ew.dataset.ew === "more" ? DET.examWords.MORE : undefined, onBack: () => mount(root, { pid, onHome }), onHome });
        return;
      }
      const b = e.target.closest("[data-wb]");
      if (!b) return;
      const act = b.dataset.wb;
      if (act === "start" || act === "more") {
        document.removeEventListener("keydown", onKey);
        const n = act === "more" ? MORE : Math.max(1, left);
        practice(root, { pid, list: queue(pid, n), onBack: () => mount(root, { pid, onHome }), onHome });
      } else if (act === "home") onHome();
      else if (act === "spell") {
        const k = addSpelling(pid);
        if (k) toast(`철자 단어 ${k}개를 단어장에 넣었어요 ✍`);
        document.removeEventListener("keydown", onKey);
        mount(root, { pid, onHome });
      } else if (act === "del") {
        const x = load(pid).items[b.dataset.id];
        if (!x) return;
        if (!(await ET.ui.confirmBox("단어장에서 뺄까요?", `「${x.en.length > 40 ? x.en.slice(0, 40) + "…" : x.en}」을(를) 단어장에서 뺍니다. 훈련에서 또 틀리면 다시 모여요.`, "빼기"))) return;
        remove(pid, x.id);
        mount(root, { pid, onHome });
      }
    };
  }

  // ── 연습 ──
  function practice(root, { pid, list, onBack, onHome }) {
    if (!list.length) return onBack();
    const results = [];
    let idx = -1, step = 1, eng = null, tiles = null, flash = "", wrongAt = {}, errors = 0, hinted = false, busy = false, lastKeyAt = 0, ended = false, verdict = null;
    let sayToken = 0;
    const it = () => list[idx];
    const STEP_NAME = { 1: "① 듣고 따라 치기", 2: "② 낱말 조각 맞추기", 3: "③ 떠올려 치기" };
    // 말하기: 순서가 꼬이지 않게 번호표(sayToken)를 둡니다.
    function speak(text, then) {
      const my = ++sayToken;
      ET.speech.say(text, { onend: () => { if (my === sayToken && !ended && then) then(); } });
    }
    const tileSource = (x) => (x.kind === "sent" ? x.en : x.ex || "");
    // ③ 예문의 그 단어를 빈칸으로(rescue → rescued처럼 끝이 붙은 꼴도). 예문에서 못 찾으면 해석만 보여 줌(정답이 드러나지 않게)
    const blankEx = (x) => {
      const re = new RegExp(`\\b${x.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[a-z]*\\b`, "i");
      if (!x.ex || !re.test(x.ex)) return "";
      return esc(x.ex).replace(re, `<span class="blank-word">${"＿".repeat(Math.min(8, x.en.length))}</span>`);
    };

    function next() {
      if (ended) return;
      idx++;
      if (idx >= list.length) return finish();
      startStep(1);
    }
    function startStep(n) {
      step = n; flash = ""; busy = false; verdict = null;
      const x = it();
      if (n === 1) { eng = new ET.typing.Engine(x.en, false); render(); speak(x.en); }
      else if (n === 2) {
        const src = tileSource(x);
        const answer = src ? sentenceTiles(src) : letterTiles(x.en);
        let bank = shuffle(answer.map((w, k) => ({ id: k, w, used: false })));
        if (bank.length > 1 && bank.map((b) => b.w).join(" ") === answer.join(" ")) bank = bank.slice(1).concat(bank[0]);
        tiles = { answer, bank, placed: [], bad: -1, letters: !src };
        render();
        speak(src || x.en);
      } else {
        eng = new ET.typing.Engine(x.en, false);
        wrongAt = {}; errors = 0; hinted = false;
        render();
      }
      catcher.focus({ preventScroll: true });
    }

    function render() {
      const x = it();
      const steps = [1, 2, 3].map((k) => `<span class="${k === step ? "on" : k < step ? "done" : ""}">${STEP_NAME[k]}</span>`).join("");
      let body = "";
      if (step === 1) {
        body = `<div class="wb-card"><p class="wb-ko">${esc(x.ko || "")}</p>
            ${x.bad ? `<p class="wb-ex">자주 틀리는 꼴: <s>${esc(x.bad)}</s> ✗ → <b>${esc(x.en)}</b>${x.why ? `<br><small>${esc(x.why)}</small>` : ""}</p>` : ""}
            ${x.kind === "word" && x.ex ? `<p class="wb-ex">${ET.speech.btn(x.ex)} ${esc(x.ex)}${x.exKo ? `<br><small>${esc(x.exKo)}</small>` : ""}</p>` : ""}</div>
          <div class="typebox wb-type ${x.kind === "word" ? "big" : ""}" data-role="type" aria-label="따라 치기 칸">${followHtml()}</div>
          <div class="row between"><p class="hint left">${eng.done ? "잘했어요!" : "들은 대로 보고 따라 쳐요 · Enter = 다시 듣기"}</p>
            <button class="btn ghost" data-wb="again">🔊 다시 듣기</button></div>`;
      } else if (step === 2) {
        const T = tiles;
        const guide = T.letters ? (x.ko || "") : (x.kind === "sent" ? x.ko : x.exKo) || "";
        body = `<div class="wb-card"><p class="wb-ko">${esc(guide)}</p><p class="hint left">${T.letters ? "글자 조각을 순서대로 눌러 단어를 만들어요." : "낱말 조각을 순서대로 눌러 문장을 만들어요."} (숫자 키로도 고를 수 있어요)</p></div>
          <div class="tile-line">${T.placed.map((k) => `<span class="tile placed">${esc(T.bank.find((b) => b.id === k).w)}</span>`).join(T.letters ? "" : " ")}${T.placed.length < T.answer.length ? `<span class="caret"></span>` : ""}</div>
          <div class="tile-bank">${T.bank.map((b, i) => `<button type="button" class="tile ${b.used ? "used" : ""} ${T.bad === b.id ? "bad" : ""}" data-tile="${b.id}" ${b.used ? "disabled" : ""}>${i < 9 ? `<small>${i + 1}</small>` : ""}${esc(b.w)}</button>`).join("")}</div>
          <div class="row end"><button class="btn ghost" data-wb="again">🔊 다시 듣기</button></div>`;
      } else {
        const done = eng.done;
        body = `<div class="wb-card"><p class="wb-ko big">${esc(x.ko || "(뜻 없음 — 예문을 보고 떠올려요)")}</p>
            ${x.kind === "word" && x.ex ? `<p class="wb-ex">${done ? esc(x.ex) : blankEx(x)}${x.exKo ? `<small>${esc(x.exKo)}</small>` : ""}</p>` : ""}</div>
          <div class="typebox wb-type recall ${x.kind === "word" ? "big" : ""} ${verdict ? (verdict.ok ? "is-ok" : "is-fix") : ""}" data-role="type" aria-label="떠올려 치기 칸">${done ? followHtml() : recallHtml()}</div>
          ${verdict ? verdictHtml() : `<div class="row between"><p class="hint left">${x.kind === "word" ? "뜻과 첫 글자를 보고 단어를 떠올려 쳐요." : "뜻과 낱말마다 첫 글자를 보고 문장을 떠올려 쳐요."} 같은 칸에서 세 번 틀리면 그 글자를 알려 줘요.</p>
            <span class="row"><button class="btn ghost" data-wb="listen">🔊 소리 힌트</button><button class="btn ghost" data-wb="giveup">정답 보기</button></span></div>`}`;
      }
      root.innerHTML = `
        <section class="drill wb-drill">
          <header class="drill-head">
            <span class="eyebrow">단어장 연습${x.due ? " · 복습" : ""}</span>
            <span class="count">${idx + 1} / ${list.length}</span>
            <button class="btn ghost small" data-wb="quit">그만하기</button>
          </header>
          <p class="wb-steps">${steps}</p>
          ${body}
        </section>`;
    }
    function followHtml() {
      return charsHtml(eng.text, (i, c) => {
        const ch = c === " " ? " " : esc(c);
        if (i < eng.pos) return `<span class="${eng.state[i] === "fixed" ? "fixed" : "ok"}">${ch}</span>`;
        if (i === eng.pos) return flash ? `<span class="cur bad">${esc(flash)}</span>` : `<span class="cur">${ch}</span>`;
        return `<span class="todo">${ch}</span>`;
      });
    }
    // 떠올려 치기: 친 글자만 보이고, 낱말마다 첫 글자는 흐리게 힌트, 나머지는 밑줄
    function recallHtml() {
      const t = eng.text;
      return charsHtml(t, (i, c) => {
        if (i < eng.pos) return `<span class="${eng.state[i] === "fixed" ? "fixed" : "ok"}">${esc(c)}</span>`;
        const cur = i === eng.pos ? " cur" : "";
        if (i === eng.pos && flash) return `<span class="cur bad">${esc(flash)}</span>`;
        if (c === " ") return `<span class="todo${cur}"> </span>`;
        if (!isLetter(c)) return `<span class="todo${cur}">${esc(c)}</span>`;
        const first = i === 0 || !isLetter(t[i - 1]) && t[i - 1] !== "'";
        return first ? `<span class="hintch${cur}">${esc(c)}</span>` : `<span class="blank${cur}">_</span>`;
      });
    }
    function verdictHtml() {
      const v = verdict, x = it();
      const msg = v.ok
        ? (v.rec && v.rec.newlyMastered ? `🎉 「익힌 단어」가 되었어요! 꾸준함이 열매를 맺었네요.` : `떠올려 맞혔어요! 연속 ${v.rec ? v.rec.streak : 1}/${MASTER}${v.rec && v.rec.last && v.sameDay ? " (오늘은 이미 한 번 셌어요)" : ""}`)
        : `괜찮아요. ${v.reason} — 내일 다시 만나요. 천천히 익히면 됩니다.`;
      return `<div class="fb-msg ${v.ok ? "ok" : "fix"}"><p>${msg}</p><p><b>${esc(x.en)}</b> ${ET.speech.btn(x.en)} <span class="ko">${esc(x.ko || "")}</span></p></div>
        <div class="row center"><button class="btn primary" data-wb="next" autofocus>${idx + 1 < list.length ? "다음" : "마치기"} <kbd>Enter</kbd></button></div>`;
    }

    // ── 한 단계 끝 ──
    function followDone() {
      busy = true; render();
      speak(it().en, () => setTimeout(() => { if (!ended && step === 1) startStep(2); }, 300));
    }
    function tilesDone() {
      busy = true; render();
      const x = it();
      speak(tileSource(x) || x.en, () => setTimeout(() => { if (!ended && step === 2) startStep(3); }, 300));
    }
    function recallDone(reason) {
      if (verdict) return;
      const x = it();
      const limit = x.kind === "word" ? 0 : 2; // 문장은 오타 2번까지 봐줌
      const ok = !reason && !hinted && errors <= limit;
      const sameDay = x.last === today();
      const rec = record(pid, x.id, ok);
      verdict = { ok, rec, sameDay, reason: reason || (hinted ? "힌트를 써서 복습으로 넣었어요" : `틀린 글자 ${errors}개`) };
      results.push({ x, ok, mastered: !!(rec && rec.newlyMastered) });
      if (reason) while (!eng.done) eng.input(eng.text[eng.pos]); // 정답 보기: 남은 글자를 채워 보여 줌
      render();
      speak(x.en);
    }

    // ── 입력 ──
    function typeChar(ch) {
      if (busy || !eng || step === 2 || verdict) return;
      if (eng.done) return;
      const r = eng.input(ch);
      if (r.kind === "wrong") {
        flash = ch;
        if (step === 3) {
          errors++;
          wrongAt[eng.pos] = (wrongAt[eng.pos] || 0) + 1;
          if (wrongAt[eng.pos] >= 3) { hinted = true; flash = ""; eng.input(eng.text[eng.pos]); }
        }
        render();
        setTimeout(() => { if (flash === ch) { flash = ""; if (!ended) render(); } }, 350);
      } else { flash = ""; render(); }
      if (eng.done) { if (step === 1) followDone(); else if (step === 3) recallDone(); }
    }
    function pickTile(id) {
      if (busy || step !== 2) return;
      const T = tiles;
      const b = T.bank.find((t) => t.id === id);
      if (!b || b.used) return;
      // 같은 낱말이 둘 이상이면 어느 조각이든 그 자리에 맞으면 정답
      if (b.w === T.answer[T.placed.length]) {
        b.used = true; T.placed.push(id); T.bad = -1;
        if (!T.letters) ET.speech.say(b.w, { rate: 1 });
        render();
        if (T.placed.length === T.answer.length) tilesDone();
      } else {
        T.bad = id; render();
        setTimeout(() => { if (T.bad === id) { T.bad = -1; if (!ended && step === 2) render(); } }, 500);
      }
    }

    function finish(quit) {
      if (ended) return;
      ended = true; sayToken++; ET.speech.stop();
      document.removeEventListener("keydown", onKey);
      catcher.remove();
      if (quit && !results.length) return onBack();
      const ok = results.filter((r) => r.ok).length;
      const mastered = results.filter((r) => r.mastered).length;
      const sm = summary(pid);
      root.innerHTML = `
        <section class="panel center-text finish">
          <p class="eyebrow">단어장 연습</p>
          <h1>오늘은 여기까지</h1>
          <p class="muted">수고했어요. 틀렸던 단어를 다시 붙잡은 그 수고가 실력이 됩니다.</p>
          <p class="verse">“선을 행하되 낙심하지 말지니 포기하지 아니하면 때가 이르매 거두리라” — 갈라디아서 6:9</p>
          <ul class="today-list">
            <li><span>연습한 것</span><span>${results.length}개</span></li>
            <li><span>바로 떠올린 것</span><span>${ok}개</span></li>
            ${mastered ? `<li><span>새로 익힌 단어</span><span class="accent">${mastered}개 🎉</span></li>` : ""}
            <li><span>단어장에 남은 것</span><span>${sm.live}개 (익힌 단어 ${sm.mastered}개)</span></li>
          </ul>
          <div class="row center"><button class="btn" data-wb="book">단어장 보기</button><button class="btn primary" data-wb="home" autofocus>처음으로</button></div>
        </section>`;
      root.onclick = (e) => {
        const b = e.target.closest("[data-wb]");
        if (b && b.dataset.wb === "book") onBack();
        else if (b && b.dataset.wb === "home") onHome();
      };
      const fin = (e) => {
        if (!root.isConnected) return document.removeEventListener("keydown", fin);
        if (e.key === "Enter") { e.preventDefault(); document.removeEventListener("keydown", fin); onHome(); }
      };
      setTimeout(() => document.addEventListener("keydown", fin), 300);
    }

    function onKey(e) {
      if (!root.isConnected) { ended = true; sayToken++; catcher.remove(); return document.removeEventListener("keydown", onKey); }
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.target.closest && e.target.closest("dialog")) return;
      if (e.key === "Enter") {
        e.preventDefault();
        if (e.repeat) return;
        if (verdict) return next();
        if (step !== 3 && !busy) speak(step === 2 ? tileSource(it()) || it().en : it().en);
        return;
      }
      if (step === 2) {
        const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
        if (m) { e.preventDefault(); const b = tiles.bank[+m[1] - 1]; if (b) pickTile(b.id); }
        return;
      }
      if (e.key === "Backspace" || e.key === "Tab") { e.preventDefault(); return; } // 타자 엔진은 틀린 칸에서 기다리므로 지울 것이 없음
      const ch = ET.typing.keyToChar(e);
      if (ch !== null) { e.preventDefault(); lastKeyAt = Date.now(); typeChar(ch); }
    }
    document.addEventListener("keydown", onKey);

    // 화면 자판만 있는 기기용 숨은 입력칸(비밀번호 칸 → 한글 입력기 꺼짐)
    const catcher = document.createElement("input");
    catcher.type = "password"; catcher.className = "catcher";
    catcher.setAttribute("autocomplete", "off"); catcher.setAttribute("aria-label", "답 입력");
    document.body.appendChild(catcher);
    catcher.addEventListener("input", () => {
      if (Date.now() - lastKeyAt > 60) Array.from(catcher.value).forEach(typeChar);
      catcher.value = "";
    });

    root.onclick = (e) => {
      if (e.target.closest("[data-say]")) { sayToken++; return; }
      const tb = e.target.closest("[data-tile]");
      if (tb) return pickTile(+tb.dataset.tile);
      const b = e.target.closest("[data-wb]");
      if (!b) { if (e.target.closest(".typebox")) catcher.focus({ preventScroll: true }); return; }
      const act = b.dataset.wb, x = it();
      if (act === "quit") finish(true);
      else if (act === "next" && verdict) next();
      else if (act === "again") speak(step === 2 ? tileSource(x) || x.en : x.en);
      else if (act === "listen" && step === 3 && !verdict) { hinted = true; speak(x.en); catcher.focus({ preventScroll: true }); }
      else if (act === "giveup" && step === 3 && !verdict) recallDone("정답을 먼저 봤어요");
    };
    next();
  }

  DET.wordbook = { setPid: (p) => { curPid = p; }, entry, add, remove, has, collect, starBtn, summary, mount, DAILY };
})();
