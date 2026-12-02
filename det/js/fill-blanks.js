// Fill in the Blanks — 문장 속 한 단어의 뒷부분을 20초 안에 씁니다. 철자가 정확히 같아야 정답.
// 훈련 흐름(문제마다 즉시 피드백):
//   맞으면 → 뜻을 잠깐 보여 주고 다음 문제
//   틀리면 → 기록은 처음 답 그대로 남기고, 문맥 단서(힌트)를 보며 한 번 더 써 봄 → 정답·뜻 확인 → 다음 문제
// 글자 입력은 누른 자판 위치(e.code)로 받아 한글 자판이 켜져 있어도 영어로 들어갑니다.
(function () {
  const { esc, today, sec } = ET.ui;
  const T = () => DET.config.types.fb;
  const KEY = (it) => "fb:" + it.id;
  // 난이도 비율: 처음 3·3·2 → 정답률 60% 미만 4·3·1 / 80% 이상 1·3·4 / 그 사이 2·4·2
  const MIX = { start: [3, 3, 2], low: [4, 3, 1], mid: [2, 4, 2], high: [1, 3, 4], lowBelow: 60, highFrom: 80 };

  let cache = null;
  function items() {
    if (cache) return cache;
    cache = DET.packs.fillBlanks.items.map(([text, lv, ko, hint, clue]) => {
      const m = text.match(/^(.*)\{([^}]+)\}(.*)$/);
      const word = m[2];
      // 공식 Questions Guide 2026: "단어의 뒷부분 절반이 비어 있음"(예: early → ea + 3칸) → 앞 절반(내림)만 보여 줌
      // (2026-12-02 공식 화면 확인으로 바꿈. 그전 2판은 약 1/3·1~3글자였음)
      const show = Math.max(1, Math.floor(word.length / 2));
      const tr = (DET.packs.fillBlanks.trans || {})[word.toLowerCase()] || "";
      return { id: "b:" + word.toLowerCase(), lv, ko, hint, clue: clue || "ctx", tr, word, before: m[1], after: m[3], prefix: word.slice(0, show), missing: word.slice(show) };
    });
    return cache;
  }

  function pick(pid, n = T().count) {
    const acc = ET.picker.recentAcc(DET.store.sessionsOf(pid), "fb");
    const state = DET.store.itemsOf(pid);
    const list = ET.picker.pick({
      all: items(), state, key: KEY, n, dueMax: 4, today: today(),
      mix: (m) => ET.picker.levelMix(acc, m, MIX, (w, low) => DET.score.shiftMix(w, DET.score.target(pid), low))
    });
    return ensureClues(list, state);
  }

  // 공식 규칙(2026-12-02): 한 회에 유의어·반의어 단서 1개 이상 + 연어 단서 1개 이상.
  // 빠졌으면 뒤에서부터 한 문제를 그 단서 문제로 바꿉니다(난이도가 가장 가깝고 안 풀어 본 것 먼저, 복습 문제는 바꾸지 않음).
  const NEED = [["syn", "ant"], ["col"]];
  function ensureClues(list, state) {
    if (list.length < 2) return list;
    const out = list.slice();
    NEED.forEach((kinds) => {
      if (out.some((x) => kinds.includes(x.clue))) return;
      const ids = new Set(out.map((x) => x.id));
      for (let i = out.length - 1; i >= 0; i--) {
        const x = out[i];
        const st = state[KEY(x)];
        if (st && ET.srs.isDue(st, today())) continue; // 복습 날이 된 문제는 그대로
        const rest = out.filter((_, j) => j !== i);
        if (NEED.some((k) => k !== kinds && k.includes(x.clue) && !rest.some((o) => k.includes(o.clue)))) continue; // 다른 필수 단서를 지키는 문제
        const cand = ET.ui.shuffle(items().filter((y) => kinds.includes(y.clue) && !ids.has(y.id)))
          .sort((a, b) => Math.abs(a.lv - x.lv) - Math.abs(b.lv - x.lv) || (state[KEY(a)] ? 1 : 0) - (state[KEY(b)] ? 1 : 0))[0];
        if (cand) out[i] = cand;
        break;
      }
    });
    return out;
  }

  // 문장 그리기: 앞부분 + [보이는 글자 + 칸들] + 뒷부분
  function sentenceHtml(it, typed, mode) {
    const boxes = Array.from(it.missing).map((ch, i) => {
      const t = typed[i] || "";
      let cls = "box";
      if (mode === "input" && i === typed.length) cls += " cur";
      if (mode === "show") return `<span class="box ${t === ch ? "good" : "bad"}">${esc(ch)}</span>`;
      return `<span class="${cls}">${esc(t)}</span>`;
    }).join("");
    return `${esc(it.before)}<span class="gap"><span class="pre">${esc(it.prefix)}</span>${boxes}</span>${esc(it.after)}`;
  }

  function run(root, { pid, onFinish, onQuit }) {
    const list = pick(pid);
    const answers = [];
    const LIMIT = T().sec * 1000;
    let idx = -1, phase = "intro", typed = "", timer = null, raf = null, startAt = 0, lastKeyAt = 0, hintUsed = false;

    root.innerHTML = `
      <section class="panel intro">
        <p class="eyebrow">${esc(T().name)} · ${esc(T().ko)}</p>
        <h1>빈칸에 들어갈 단어의 나머지 글자를 쓰세요</h1>
        <ul class="rules">
          <li>한 문제에 <b>${T().sec}초</b>. 시간이 끝나면 쓴 데까지 제출돼요.</li>
          <li>앞 글자를 보고 <b>나머지 글자만</b> 씁니다. 철자가 정확해야 정답이에요.</li>
          <li>문장의 나머지(반대말·짝이 되는 말·이유)에서 <b>단서</b>를 찾으세요.</li>
          <li>빈칸으로 두나 틀리나 점수는 같아요 — <b>비우지 말고 답하기</b>.</li>
          <li>막히면 <b>💡 힌트</b>(Tab)를 볼 수 있어요. 대신 힌트를 쓰면 맞혀도 <b>복습 문제</b>로 기록돼요.</li>
          <li>틀리면 힌트를 보고 한 번 더 써 볼 수 있어요(기록은 처음 답으로 남아요). 오늘 ${list.length}문제${list.some((x) => x.review) ? ` (복습 ${list.filter((x) => x.review).length}개 포함)` : ""}.</li>
        </ul>
        <div class="keys"><span>글자 입력 후 <kbd>Enter</kbd> 제출</span><span><kbd>Tab</kbd> 힌트</span><span><kbd>Backspace</kbd> 지우기</span><span>한글 자판이어도 영어로 들어가요</span></div>
        <div class="row center"><button class="btn primary big" data-act="start">시작하기 <kbd>Enter</kbd></button></div>
      </section>`;

    const it = () => list[idx];
    const trLine = (item) => (item.tr ? `<p class="tr">📖 ${esc(item.tr)}</p>` : "");
    // 정답 화면에서 읽어 주기(2026-11-30): 정답 단어 → 이어서 문장 전체. 다음 문제로 넘어가면 멈춥니다.
    const full = (item) => item.before + item.word + item.after;
    let sayToken = 0;
    function speakAnswer() {
      const my = ++sayToken, item = it();
      ET.speech.say(item.word, { rate: 0.85, onend: () => {
        if (my !== sayToken || ended) return;
        setTimeout(() => { if (my === sayToken && !ended) ET.speech.say(full(item)); }, 250);
      } });
    }
    function hush() { sayToken++; ET.speech.stop(); }
    const sayBtns = (item) => `<div class="row center say-row">${ET.speech.btn(item.word, "🔊 단어", "정답 단어 읽기", "btn")}${ET.speech.btn(full(item), "🔊 문장", "문장 전체 읽기", "btn")}</div>`;
    const stopTimer = () => { clearTimeout(timer); cancelAnimationFrame(raf); };

    function screen() {
      const item = it();
      const a = answers[idx];
      const mode = phase === "input" || phase === "retry" ? "input" : "show";
      let below = "";
      if (phase === "input") {
        below = `${hintUsed ? `<p class="fb-msg"><span class="clue">💡 ${esc(item.hint)}</span> <small>(힌트 사용 — 복습 문제로 기록돼요)</small></p>` : ""}
          <div class="row between"><p class="hint left" data-role="nudge">${typed.length ? "Enter로 제출" : "20초 안에 써 보세요"}</p>
          ${hintUsed ? "" : `<button class="btn ghost" data-act="hint">💡 힌트 <kbd>Tab</kbd></button>`}</div>`;
      } else if (phase === "okshow") {
        below = `<div class="fb-msg ${a.ok ? "ok" : "fix"}"><p>${a.ok ? "정답" : "정답이에요 · 힌트를 써서 복습 문제로 넣었어요"} · <b>${esc(item.word)}</b> <span class="ko">${esc(item.ko)}</span></p>
          ${trLine(item)}</div>${sayBtns(item)}
          <div class="row center"><button class="btn primary" data-act="next">${idx + 1 < list.length ? "다음 문제" : "결과 보기"} <kbd>Enter</kbd></button></div>`;
      } else if (phase === "retry") {
        below = `<div class="fb-msg fix"><p>${a.blank ? "빈칸으로 두었어요." : `「${esc(item.prefix + a.typed)}」 — 아쉬워요.`} 힌트를 보고 한 번 더 써 보세요.</p>
          <p class="clue">💡 ${esc(item.hint)}</p></div>
          <div class="row center"><button class="btn ghost" data-act="reveal">정답 보기</button><button class="btn primary" data-act="submit">다시 제출 <kbd>Enter</kbd></button></div>`;
      } else if (phase === "reveal") {
        below = `<div class="fb-msg ${a.retryOk ? "ok" : "fix"}"><p>${a.retryOk ? "다시 써서 맞혔어요! " : ""}정답: <b>${esc(item.word)}</b> <span class="ko">${esc(item.ko)}</span></p>
          <p class="clue">💡 ${esc(item.hint)}</p>${trLine(item)}</div>${sayBtns(item)}
          <div class="row center"><button class="btn primary" data-act="next">${idx + 1 < list.length ? "다음 문제" : "결과 보기"} <kbd>Enter</kbd></button></div>`;
      }
      const shown = phase === "reveal" || phase === "okshow" ? item.missing : typed;
      root.innerHTML = `
        <section class="drill fb">
          <header class="drill-head">
            <span class="eyebrow">${esc(T().name)}${item.review ? " · 복습" : ""}</span>
            <span class="count">${idx + 1} / ${list.length}</span>
            <button class="btn ghost small" data-act="quit">그만하기</button>
          </header>
          <div class="timebar ${phase === "input" ? "" : "off"}" aria-hidden="true"><i></i></div>
          <div class="sentence-box ${phase === "okshow" ? "is-ok" : phase === "input" ? "" : phase === "reveal" && a.retryOk ? "is-ok" : "is-fix"}">
            <p class="sentence">${sentenceHtml(item, shown, mode)}</p>
            <p class="len">${item.missing.length}글자 · ${DET.config.levels[item.lv]}</p>
          </div>
          ${below}
        </section>`;
    }

    let ended = false;
    function show() {
      if (ended) return;
      idx++;
      if (idx >= list.length) return finish(false);
      hush();
      phase = "input"; typed = ""; hintUsed = false;
      startAt = performance.now();
      screen();
      const tick = () => {
        const bar = root.querySelector(".timebar i");
        if (!bar || phase !== "input") return;
        const left = Math.max(0, 1 - (performance.now() - startAt) / LIMIT);
        bar.style.transform = `scaleX(${left})`;
        bar.parentElement.classList.toggle("low", left < 0.25);
        if (left < 0.25 && !typed.length) {
          const n = root.querySelector('[data-role="nudge"]');
          if (n && !n.classList.contains("warn")) { n.classList.add("warn"); n.textContent = "비우지 말고 답하세요 — 아는 만큼이라도!"; }
        }
        if (left > 0) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      timer = setTimeout(() => submit(true), LIMIT);
    }

    function submit(timeout) {
      const item = it();
      if (phase === "input") {
        stopTimer();
        const ms = timeout ? LIMIT : Math.min(LIMIT, performance.now() - startAt);
        const correct = typed === item.missing;
        const ok = correct && !hintUsed; // 힌트를 쓰면 맞혀도 복습 문제로(2026-11-29 결정)
        answers.push({ item, typed, ok, correct, hint: hintUsed, ms, timeout: !!timeout, blank: !typed.length, retryOk: false });
        if (correct) { phase = "okshow"; screen(); speakAnswer(); }
        else { phase = "retry"; typed = ""; screen(); }
      } else if (phase === "retry") {
        if (!typed.length) return;
        answers[idx].retryOk = typed === item.missing;
        answers[idx].retryTyped = typed;
        phase = "reveal"; screen(); speakAnswer();
      }
    }

    function useHint() {
      if (phase !== "input" || hintUsed) return;
      hintUsed = true;
      screen();
      const bar = root.querySelector(".timebar i");
      if (bar) bar.style.transform = `scaleX(${Math.max(0, 1 - (performance.now() - startAt) / LIMIT)})`;
    }

    function typeChar(ch) {
      if (phase !== "input" && phase !== "retry") return;
      if (typed.length >= it().missing.length) return;
      typed += ch.toLowerCase();
      screen();
      if (phase === "input") { // 다시 그린 시간 막대를 이어서 줄입니다.
        const bar = root.querySelector(".timebar i");
        if (bar) bar.style.transform = `scaleX(${Math.max(0, 1 - (performance.now() - startAt) / LIMIT)})`;
      }
    }
    function backspace() {
      if ((phase === "input" || phase === "retry") && typed.length) { typed = typed.slice(0, -1); screen(); }
    }

    function finish(quit) {
      if (ended) return;
      ended = true;
      stopTimer(); hush();
      document.removeEventListener("keydown", onKey);
      catcher.remove();
      const lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
      let ok = 0, msSum = 0;
      answers.forEach((a) => { lv[a.item.lv][0]++; if (a.ok) { lv[a.item.lv][1]++; ok++; } msSum += a.ms; });
      const result = { type: "fb", n: answers.length, ok, msSum, ms: answers.length ? msSum / answers.length : 0, lv, answers };
      if (quit) onQuit(result.n ? result : null); else onFinish(result);
    }

    function onKey(e) {
      if (e.repeat && e.key !== "Backspace") return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (phase === "intro") { if (e.key === "Enter") { e.preventDefault(); show(); } return; }
      if (e.key === "Enter") {
        e.preventDefault();
        if (phase === "input" || phase === "retry") submit(false);
        else if (phase === "reveal" || phase === "okshow") show();
        return;
      }
      if (e.key === "Tab") { e.preventDefault(); useHint(); return; }
      if (e.key === "Backspace") { e.preventDefault(); backspace(); lastKeyAt = Date.now(); return; }
      const m = /^Key([A-Z])$/.exec(e.code);
      if (m) { e.preventDefault(); typeChar(m[1]); lastKeyAt = Date.now(); }
    }
    document.addEventListener("keydown", onKey);

    // 화면 자판(핸드폰·태블릿)용 숨은 입력칸 — core/typing.js softInput(지우기·⌨ 자판 단추 포함, 2026-12-02)
    const catcher = ET.typing.softInput({ onChar: typeChar, onBack: backspace, busy: () => Date.now() - lastKeyAt < 60 });

    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-say]")) { sayToken++; return; } // 🔊 단추를 누르면 자동 읽기 이어 가기를 멈춤
      const b = e.target.closest("[data-act]");
      if (!b) { if (phase === "input" || phase === "retry") catcher.focus({ preventScroll: true }); return; }
      const act = b.dataset.act;
      if (act === "start" && phase === "intro") show();
      else if (act === "submit") submit(false);
      else if (act === "reveal" && phase === "retry") { answers[idx].retryOk = false; phase = "reveal"; screen(); speakAnswer(); }
      else if (act === "next" && (phase === "reveal" || phase === "okshow")) show();
      else if (act === "hint") useHint();
      else if (act === "quit") finish(true);
    });
  }

  function reviewHtml(result) {
    const line = (a) => {
      const it = a.item;
      const full = `${esc(it.before)}<b class="${a.ok ? "good" : "bad"}">${esc(it.word)}</b>${esc(it.after)}`;
      const said = a.ok ? "맞음" : a.correct && a.hint ? "맞음(힌트 사용)" : a.blank ? (a.timeout ? "빈칸(시간 초과)" : "빈칸") : `내 답: ${esc(it.prefix + a.typed)}`;
      const sayAll = ET.speech.btn(it.before + it.word + it.after);
      const star = DET.wordbook ? DET.wordbook.starBtn(DET.wordbook.entry.fb(it)) : "";
      return `<li class="${a.ok ? "ok" : "fix"} sent"><span class="s">${sayAll} ${full}</span>
        <span class="ex"><span class="ko">${esc(it.word)} — ${esc(it.ko)}</span>${it.tr ? `<br><small class="tr">📖 ${esc(it.tr)}</small>` : ""}${a.ok ? "" : `<br><small>💡 ${esc(it.hint)}</small>`}</span>
        <span class="meta">${said}${!a.ok && a.retryOk ? " → 다시 써서 맞힘" : ""} · ${sec(a.ms)}초 · ${DET.config.levels[it.lv]} ${star}</span></li>`;
    };
    const wrong = result.answers.filter((a) => !a.ok);
    const right = result.answers.filter((a) => a.ok);
    return `
      ${wrong.length ? `<h3>다시 볼 문장 ${wrong.length}개 <small>— 내일 다시 나와요</small></h3><ul class="review">${wrong.map(line).join("")}</ul>` : `<h3>모두 맞혔어요 👏</h3>`}
      ${right.length ? `<details><summary>맞힌 문장 ${right.length}개 보기</summary><ul class="review">${right.map(line).join("")}</ul></details>` : ""}`;
  }

  // 기록 화면 오답 노트 한 줄
  function noteHtml(it) {
    return `<span class="s">${esc(it.before)}<b class="good">${esc(it.word)}</b>${esc(it.after)}</span><span class="ex"><span class="ko">${esc(it.ko)}</span>${it.tr ? `<br><small class="tr">📖 ${esc(it.tr)}</small>` : ""}</span>`;
  }

  DET.fillBlanks = { items, pick, run, reviewHtml, noteHtml, KEY };
})();
