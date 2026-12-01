// 기출 단어(2026-12-01) — 기출 어휘 목록에서 「단어만」 가져오고, 뜻·예문·예문 해석은 모두 새로 지은 묶음입니다(det/data/exam-words.js).
// 연습 = 예문 빈칸 채우기(Fill in the Blanks 모양): 단어는 첫 1~3글자(약 1/3), 구는 낱말마다 첫 글자를 보여 주고 나머지를 씁니다.
// 구의 약 1/3은 핵심 낱말 하나만 비웁니다(took ______ of). 하루 15개, 그중 구는 1~2개(사용자 결정 2026-12-01).
// 기록·복습(1·3·7일, core/srs.js)은 처음 답 기준. 틀리면 뜻·해석 힌트를 보고 한 번 더 쓰고, 틀린 단어는 단어장에도 모입니다.
// 글자는 누른 자판 위치(e.code)로 받아 한글 자판이어도 영어로 들어갑니다.
(function () {
  const { esc, today, shuffle } = ET.ui;
  const DAILY = 15, MORE = 5, CORE_RATE = 1 / 3;
  // 난이도 비율(15개 기준): 처음 5·6·4 → 정답률 60% 미만 7·6·2 / 80% 이상 2·6·7 / 그 사이 4·7·4
  const MIX = { start: [5, 6, 4], low: [7, 6, 2], mid: [4, 7, 4], high: [2, 6, 7], lowBelow: 60, highFrom: 80 };
  const KEY = (it) => it.id;
  const isLetter = (c) => /[A-Za-z]/.test(c);

  // ── 문제은행 ──
  // 항목: [단어·구, 난이도(1~3), 품사, 뜻, 예문(빈칸은 {중괄호}, 구의 핵심 낱말은 {… ^낱말 …}), 예문 해석]
  let cache = null;
  function items() {
    if (cache) return cache;
    const pack = DET.packs.examWords || { items: [] };
    cache = pack.items.map(([w, lv, pos, ko, ex, exKo]) => {
      const parts = [];
      let last = 0;
      ex.replace(/\{([^}]+)\}/g, (m, inner, at) => {
        if (at > last) parts.push({ t: ex.slice(last, at) });
        inner.split(" ").forEach((tok, i) => {
          if (i) parts.push({ t: " " });
          const core = tok.startsWith("^");
          parts.push({ g: core ? tok.slice(1) : tok, core });
        });
        last = at + m.length;
        return m;
      });
      if (last < ex.length) parts.push({ t: ex.slice(last) });
      const plain = parts.map((p) => (p.t != null ? p.t : p.g)).join("");
      const gaps = parts.filter((p) => p.g);
      return { id: "w:" + w.toLowerCase(), w, lv, pos, ko, exKo, parts, plain, phrase: w.includes(" ") || gaps.length > 1, hasCore: gaps.some((p) => p.core) };
    });
    return cache;
  }

  // 한 문제 만들기: mode "full"(모든 빈칸) | "core"(핵심 낱말만)
  function makeQ(it, mode) {
    const cells = []; // 칸 하나 = 입력할 글자 하나
    const segs = it.parts.map((p) => {
      if (p.t != null) return { t: p.t };
      if (mode === "core" && !p.core) return { given: p.g };
      const letters = Array.from(p.g).filter(isLetter).length;
      const show = it.phrase && mode === "full" ? 1 : Math.min(3, Math.max(1, Math.round(letters / 3)));
      let seen = 0, pre = "";
      const rest = [];
      Array.from(p.g).forEach((c) => {
        if (seen < show || (!isLetter(c) && !rest.length)) { pre += c; if (isLetter(c)) seen++; return; }
        if (isLetter(c)) { rest.push({ ch: c.toLowerCase(), k: cells.length }); cells.push(c.toLowerCase()); }
        else rest.push({ fixed: c });
      });
      return { pre, rest };
    });
    return { it, mode, segs, answer: cells.join("") };
  }

  // ── 저장 ──
  const load = (pid) => DET.store.examWordsOf(pid);
  const save = (pid, ew) => DET.store.saveExamWords(pid, ew);
  function recentAcc(pid) {
    const r = load(pid).recent.slice(-3);
    return r.length ? r.reduce((a, s) => a + (s.n ? (s.ok / s.n) * 100 : 0), 0) / r.length : null;
  }
  function record(pid, it, ok) {
    const ew = load(pid), t = today();
    ew.items[it.id] = ET.srs.answer(ew.items[it.id], ok, t);
    const d = (ew.days[t] = ew.days[t] || { n: 0, ok: 0 });
    d.n++; if (ok) d.ok++;
    save(pid, ew);
    if (!ok && DET.wordbook) DET.wordbook.add(pid, entry(it), "auto"); // 틀린 단어는 내 단어장에도(카드 결정)
  }
  function closeRound(pid, n, ok) {
    if (!n) return;
    const ew = load(pid);
    ew.recent.push({ date: today(), n, ok });
    ew.recent = ew.recent.slice(-30);
    save(pid, ew);
  }
  // 단어장 항목(내 단어장의 「떠올려 치기」에 쓰임): 예문은 빈칸 없는 문장
  const entry = (it) => ({ id: it.id, en: it.w, ko: it.ko, kind: "word", ex: it.plain, exKo: it.exKo, src: "ew" });

  function summary(pid) {
    const ew = load(pid), t = today(), all = items();
    let seen = 0, due = 0, mastered = 0;
    all.forEach((it) => {
      const s = ew.items[it.id];
      if (!s) return;
      seen++;
      if (ET.srs.isDue(s, t)) due++;
      if (s.mastered) mastered++;
    });
    return { total: all.length, phrases: all.filter((x) => x.phrase).length, seen, due, mastered, doneToday: (ew.days[t] || {}).n || 0 };
  }

  // ── 고르기: 구 1~2개 + 단어. 각각 ① 복습 날 → ② 안 해 본 것 → ③ 오래된 것, 난이도는 최근 정답률·목표 점수로 ──
  function pick(pid, n) {
    const st = load(pid).items, t = today(), acc = recentAcc(pid);
    const all = items();
    const mix = (m) => ET.picker.levelMix(acc, m, MIX, (w, low) => (DET.score ? DET.score.shiftMix(w, DET.score.target(pid), low) : w));
    const kp = n >= 10 ? (Math.random() < 0.5 ? 2 : 1) : n >= 5 ? 1 : 0;
    const phrases = all.filter((x) => x.phrase), singles = all.filter((x) => !x.phrase);
    const p = kp ? ET.picker.pick({ all: phrases, state: st, key: KEY, n: kp, dueMax: kp, today: t, mix }) : [];
    const s = ET.picker.pick({ all: singles, state: st, key: KEY, n: n - p.length, dueMax: Math.ceil((n - p.length) * 0.6), today: t, mix });
    return shuffle(p.concat(s)).map((it) => makeQ(it, it.hasCore && Math.random() < CORE_RATE ? "core" : "full"));
  }

  // ── 단어장 탭 안의 「기출 단어」 칸 ──
  function panelHtml(pid) {
    if (!items().length) return "";
    const sm = summary(pid);
    const left = Math.max(0, DAILY - sm.doneToday);
    const btn = left > 0
      ? `<button class="btn primary big" data-ew="start">▶ 오늘의 기출 단어 (${left}개)${sm.due ? ` · 복습 ${sm.due}개 포함` : ""}</button>`
      : `<p class="accent">오늘 분량 ${DAILY}개를 마쳤어요 👏</p><button class="btn" data-ew="more">조금 더 하기 (${MORE}개)</button>`;
    return `
      <section class="panel ew-head">
        <p class="eyebrow">기출 단어</p>
        <h2>시험에 나온 단어, 예문 속에서 익히기</h2>
        <p class="muted">실제 시험에 나왔던 단어 ${sm.total.toLocaleString()}개(구 ${sm.phrases}개)를 새로 지은 예문의 빈칸으로 연습해요.
          단어는 앞 글자 몇 개, 구는 낱말마다 첫 글자를 보고 나머지를 써요. 틀리면 뜻을 보고 한 번 더, 그리고 <b>1·3·7일 뒤</b>에 다시 나와요.</p>
        <div class="score-row">
          <div class="score"><b>${sm.seen}<small>/${sm.total}</small></b><span>만나 본 단어</span></div>
          <div class="score"><b>${sm.due}</b><span>오늘 복습</span></div>
          <div class="score"><b>${sm.mastered}</b><span>익힌 단어</span></div>
          <div class="score"><b>${Math.min(sm.doneToday, 99)}<small>/${DAILY}</small></b><span>오늘 한 것</span></div>
        </div>
        <div class="row">${btn}</div>
      </section>`;
  }

  // ── 연습 ──
  function run(root, { pid, n, onBack, onHome }) {
    const list = pick(pid, n || DAILY);
    if (!list.length) return onBack();
    const answers = [];
    let idx = -1, phase = "input", typed = "", hintUsed = false, ended = false, lastKeyAt = 0, sayToken = 0;
    const q = () => list[idx];

    function speakAnswer() {
      const my = ++sayToken, it = q().it;
      ET.speech.say(it.w, { rate: 0.85, onend: () => {
        if (my !== sayToken || ended) return;
        setTimeout(() => { if (my === sayToken && !ended) ET.speech.say(it.plain); }, 250);
      } });
    }
    function hush() { sayToken++; ET.speech.stop(); }

    // 문장 그리기: show = true면 정답을 채워 보여 줌(맞은 글자 초록·틀린 글자 주황 테두리)
    function sentenceHtml(Q, text, show) {
      return Q.segs.map((s) => {
        if (s.t != null) return esc(s.t);
        if (s.given != null) return `<b class="ew-given">${esc(s.given)}</b>`;
        const boxes = s.rest.map((r) => {
          if (r.fixed != null) return `<span class="ew-fixed">${esc(r.fixed)}</span>`;
          const t = text[r.k] || "";
          if (show) return `<span class="box ${t === r.ch ? "good" : "bad"}">${esc(r.ch)}</span>`;
          return `<span class="box ${r.k === text.length ? "cur" : ""}">${esc(t)}</span>`;
        }).join("");
        return `<span class="gap"><span class="pre">${esc(s.pre)}</span>${boxes}</span>`;
      }).join("");
    }
    const meaning = (it) => `<b>${esc(it.w)}</b> <span class="ko">${esc(it.pos ? it.pos + " · " : "")}${esc(it.ko)}</span>`;
    const sayBtns = (it) => `<div class="row center say-row">${ET.speech.btn(it.w, "🔊 단어", "단어 읽기", "btn")}${ET.speech.btn(it.plain, "🔊 문장", "예문 전체 읽기", "btn")}</div>`;
    const nextBtn = () => `<div class="row center"><button class="btn primary" data-ew="next">${idx + 1 < list.length ? "다음" : "결과 보기"} <kbd>Enter</kbd></button></div>`;

    function screen() {
      const Q = q(), it = Q.it, a = answers[idx];
      let below = "", box = "", text = typed, show = false;
      if (phase === "input") {
        below = `${hintUsed ? `<div class="fb-msg"><p class="clue">💡 ${esc(it.pos ? it.pos + " · " : "")}${esc(it.ko)} <small>(힌트 사용 — 복습 단어로 기록돼요)</small></p></div>` : ""}
          <div class="row between"><p class="hint left">${typed.length ? "Enter로 제출" : Q.mode === "core" ? "구에서 빠진 낱말 하나를 채워요." : it.phrase ? "낱말마다 첫 글자를 보고 구 전체를 채워요." : "앞 글자를 보고 나머지 글자를 써요."}</p>
          ${hintUsed ? "" : `<button class="btn ghost" data-ew="hint">💡 뜻 보기 <kbd>Tab</kbd></button>`}</div>`;
      } else if (phase === "retry") {
        box = "is-fix";
        below = `<div class="fb-msg fix"><p>${a.typed ? "아쉬워요." : "빈칸으로 두었어요."} 뜻과 해석을 보고 한 번 더 써 보세요.</p>
          <p class="clue">💡 ${esc(it.pos ? it.pos + " · " : "")}${esc(it.ko)}</p><p class="tr">📖 ${esc(it.exKo)}</p></div>
          <div class="row center"><button class="btn ghost" data-ew="reveal">정답 보기</button><button class="btn primary" data-ew="submit">다시 제출 <kbd>Enter</kbd></button></div>`;
      } else if (phase === "okshow") {
        box = "is-ok"; text = Q.answer; show = true;
        below = `<div class="fb-msg ${a.ok ? "ok" : "fix"}"><p>${a.ok ? "정답" : "정답이에요 · 뜻을 봐서 복습 단어로 넣었어요"} · ${meaning(it)}</p><p class="tr">📖 ${esc(it.exKo)}</p></div>${sayBtns(it)}${nextBtn()}`;
      } else if (phase === "reveal") {
        box = a.retryOk ? "is-ok" : "is-fix"; text = a.retryTyped || ""; show = true;
        below = `<div class="fb-msg ${a.retryOk ? "ok" : "fix"}"><p>${a.retryOk ? "다시 써서 맞혔어요! " : "정답: "}${meaning(it)}</p><p class="tr">📖 ${esc(it.exKo)}</p>
          <p class="muted small">내일 다시 나와요. 천천히 익히면 됩니다.</p></div>${sayBtns(it)}${nextBtn()}`;
      }
      root.innerHTML = `
        <section class="drill fb ew">
          <header class="drill-head">
            <span class="eyebrow">기출 단어${it.review ? " · 복습" : ""}${it.phrase ? " · 구" : ""}</span>
            <span class="count">${idx + 1} / ${list.length}</span>
            <button class="btn ghost small" data-ew="quit">그만하기</button>
          </header>
          <div class="sentence-box ${box}">
            <p class="sentence">${sentenceHtml(Q, text, show)}</p>
            <p class="len">${Q.answer.length}글자 · ${DET.config.levels[it.lv]}</p>
          </div>
          ${below}
        </section>`;
    }

    function next() {
      if (ended) return;
      idx++;
      if (idx >= list.length) return finish(false);
      hush();
      phase = "input"; typed = ""; hintUsed = false;
      screen();
      catcher.focus({ preventScroll: true });
    }
    function submit() {
      const Q = q();
      if (phase === "input") {
        if (!typed.length && !confirmBlank()) return;
        const correct = typed === Q.answer;
        const ok = correct && !hintUsed;
        answers.push({ q: Q, typed, ok, correct, hint: hintUsed, retryOk: false });
        record(pid, Q.it, ok);
        if (correct) { phase = "okshow"; screen(); speakAnswer(); }
        else { phase = "retry"; typed = ""; screen(); }
      } else if (phase === "retry") {
        if (!typed.length) return;
        answers[idx].retryOk = typed === Q.answer;
        answers[idx].retryTyped = typed;
        phase = "reveal"; screen(); speakAnswer();
      }
    }
    // 처음 Enter를 빈칸으로 누르면 한 번 알려 줌(두 번째 Enter는 빈칸 제출)
    let blankWarned = false;
    function confirmBlank() {
      if (blankWarned) return true;
      blankWarned = true;
      const h = root.querySelector(".hint");
      if (h) { h.textContent = "아는 만큼이라도 써 보세요. 그래도 비우려면 Enter를 한 번 더."; h.classList.add("warn"); }
      return false;
    }
    function typeChar(ch) {
      if (phase !== "input" && phase !== "retry") return;
      if (typed.length >= q().answer.length) return;
      typed += ch.toLowerCase(); blankWarned = false;
      screen();
    }
    function backspace() { if ((phase === "input" || phase === "retry") && typed.length) { typed = typed.slice(0, -1); screen(); } }
    function useHint() { if (phase === "input" && !hintUsed) { hintUsed = true; screen(); } }

    function finish(quit) {
      if (ended) return;
      ended = true; hush();
      document.removeEventListener("keydown", onKey);
      catcher.remove();
      const ok = answers.filter((a) => a.ok).length;
      closeRound(pid, answers.length, ok);
      if (quit && !answers.length) return onBack();
      resultScreen(root, { pid, answers, onBack, onHome });
    }

    function onKey(e) {
      if (!root.isConnected) { ended = true; hush(); catcher.remove(); return document.removeEventListener("keydown", onKey); }
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.target.closest && e.target.closest("dialog")) return;
      if (e.repeat && e.key !== "Backspace") return;
      if (e.key === "Enter") {
        e.preventDefault();
        if (phase === "input" || phase === "retry") submit();
        else next();
        return;
      }
      if (e.key === "Tab") { e.preventDefault(); useHint(); return; }
      if (e.key === "Backspace") { e.preventDefault(); backspace(); lastKeyAt = Date.now(); return; }
      const m = /^Key([A-Z])$/.exec(e.code);
      if (m) { e.preventDefault(); typeChar(m[1]); lastKeyAt = Date.now(); }
    }
    document.addEventListener("keydown", onKey);

    // 화면 자판만 있는 기기용 숨은 입력칸(비밀번호 칸 → 한글 입력기 꺼짐)
    const catcher = document.createElement("input");
    catcher.type = "password"; catcher.className = "catcher";
    catcher.setAttribute("autocomplete", "off"); catcher.setAttribute("aria-label", "답 입력");
    document.body.appendChild(catcher);
    catcher.addEventListener("input", () => {
      if (Date.now() - lastKeyAt > 60) Array.from(catcher.value).filter((c) => /[a-z]/i.test(c)).forEach(typeChar);
      catcher.value = "";
    });

    root.onclick = (e) => {
      if (e.target.closest("[data-say]")) { sayToken++; return; }
      const b = e.target.closest("[data-ew]");
      if (!b) { if (phase === "input" || phase === "retry") catcher.focus({ preventScroll: true }); return; }
      const act = b.dataset.ew;
      if (act === "submit") submit();
      else if (act === "hint") { useHint(); catcher.focus({ preventScroll: true }); }
      else if (act === "reveal" && phase === "retry") { answers[idx].retryOk = false; answers[idx].retryTyped = typed; phase = "reveal"; screen(); speakAnswer(); }
      else if (act === "next" && (phase === "okshow" || phase === "reveal")) next();
      else if (act === "quit") finish(true);
    };
    next();
  }

  // ── 결과: 오늘은 여기까지 + 단어별 뜻·예문·해석·🔊·☆ ──
  function resultScreen(root, { pid, answers, onBack, onHome }) {
    const ok = answers.filter((a) => a.ok).length;
    const sm = summary(pid);
    const line = (a) => {
      const it = a.q.it;
      const ex = it.parts.map((p) => (p.t != null ? esc(p.t) : `<b class="${a.ok ? "good" : "bad"}">${esc(p.g)}</b>`)).join("");
      const said = a.ok ? "맞음" : a.correct && a.hint ? "맞음(뜻 보기 사용)" : a.typed ? "다시 볼 단어" : "빈칸";
      const star = DET.wordbook ? DET.wordbook.starBtn(entry(it)) : "";
      return `<li class="${a.ok ? "ok" : "fix"} sent"><span class="s">${ET.speech.btn(it.plain)} ${ex}</span>
        <span class="ex"><span class="ko">${ET.speech.btn(it.w)} <b>${esc(it.w)}</b> — ${esc(it.pos ? it.pos + " · " : "")}${esc(it.ko)}</span><br><small class="tr">📖 ${esc(it.exKo)}</small></span>
        <span class="meta">${said}${!a.ok && a.retryOk ? " → 다시 써서 맞힘" : ""} · ${DET.config.levels[it.lv]} ${star}</span></li>`;
    };
    const wrong = answers.filter((a) => !a.ok), right = answers.filter((a) => a.ok);
    const left = Math.max(0, DAILY - sm.doneToday);
    root.innerHTML = `
      <section class="panel center-text finish">
        <p class="eyebrow">기출 단어</p>
        <h1>오늘은 여기까지</h1>
        <p class="muted">${ok === answers.length ? "모두 바로 떠올렸어요. 꾸준함이 실력이 됩니다." : "틀린 단어를 다시 붙잡은 그 수고가 실력이 됩니다. 1·3·7일 뒤에 다시 만나요."}</p>
        <p class="verse">“무엇을 하든지 마음을 다하여 주께 하듯 하라” — 골로새서 3:23</p>
        <ul class="today-list">
          <li><span>푼 단어</span><span>${answers.length}개</span></li>
          <li><span>바로 맞힌 단어</span><span>${ok}개</span></li>
          ${wrong.length ? `<li><span>복습 일정에 넣은 단어</span><span>${wrong.length}개 (내 단어장에도 모았어요)</span></li>` : ""}
          <li><span>지금까지 만나 본 단어</span><span>${sm.seen} / ${sm.total}개 (익힘 ${sm.mastered})</span></li>
        </ul>
        <div class="row center">
          <button class="btn" data-ew="book">단어장으로</button>
          ${left > 0 ? `<button class="btn" data-ew="again">남은 ${left}개 이어서</button>` : `<button class="btn" data-ew="more">조금 더 하기 (${MORE}개)</button>`}
          <button class="btn primary" data-ew="home" autofocus>처음으로 <kbd>Enter</kbd></button>
        </div>
      </section>
      <section class="panel">
        ${wrong.length ? `<h3>다시 볼 단어 ${wrong.length}개 <small>— 내일 다시 나와요</small></h3><ul class="review">${wrong.map(line).join("")}</ul>` : `<h3>모두 맞혔어요 👏</h3>`}
        ${right.length ? `<details ${wrong.length ? "" : "open"}><summary>맞힌 단어 ${right.length}개 보기</summary><ul class="review">${right.map(line).join("")}</ul></details>` : ""}
      </section>`;
    root.onclick = (e) => {
      const b = e.target.closest("[data-ew]");
      if (!b) return;
      const act = b.dataset.ew;
      if (act === "book") onBack();
      else if (act === "home") onHome();
      else if (act === "again") run(root, { pid, n: left, onBack, onHome });
      else if (act === "more") run(root, { pid, n: MORE, onBack, onHome });
    };
    const fin = (e) => {
      if (!root.isConnected || !root.querySelector('[data-ew="home"]')) return document.removeEventListener("keydown", fin);
      if (e.key === "Enter" && !(e.target.closest && e.target.closest("dialog"))) { e.preventDefault(); document.removeEventListener("keydown", fin); onHome(); }
    };
    setTimeout(() => document.addEventListener("keydown", fin), 300);
  }

  DET.examWords = { items, makeQ, pick, run, panelHtml, summary, entry, DAILY, MORE };
})();
