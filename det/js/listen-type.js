// Listen and Type — 한 문장을 듣고 1분 안에 그대로 씁니다(최대 3번 듣기). 단어·철자·문장부호·대소문자 모두 채점.
// 훈련 흐름(교재 분석 반영):
//   ① 듣고 쓰기: 시작하면 자동으로 1번 재생 → 20초·40초에 「다시 듣기」 알림 → 마지막 10초에 점검 목록
//   ② 제출 → 단어별 비교(빠뜨림·철자·대소문자·문장부호) + 유사도 점수 + 한글 뜻
//   ③ 100점이 아니면 → 문장을 보며 따라 치기(타이핑 튜브 방식: 틀린 칸에서 기다림, 「엄격하게」)
// 기록: 정답률은 「단어」 단위(바르게 쓴 단어 ÷ 전체 단어), 복습은 문장 단위(100점이 아니면 1·3·7일 뒤 다시).
(function () {
  const { esc, today, sec } = ET.ui;
  const T = () => DET.config.types.lt;
  const KEY = (it) => "lt:" + it.id;
  const MAX_PLAYS = 3;
  // 난이도 비율(한 회 6문장): 처음 2·3·1 → 70% 미만 3·3·0 / 90% 이상 0·3·3 / 그 사이 1·3·2
  const MIX = { start: [2, 3, 1], low: [3, 3, 0], mid: [1, 3, 2], high: [0, 3, 3], lowBelow: 70, highFrom: 90 };

  let cache = null;
  function items() {
    if (cache) return cache;
    cache = DET.packs.listenType.items.map(([text, lv, ko]) => ({ id: "s:" + text, text, lv, ko }));
    return cache;
  }
  function pick(pid, n = T().count) {
    const acc = ET.picker.recentAcc(DET.store.sessionsOf(pid), "lt");
    return ET.picker.pick({ all: items(), state: DET.store.itemsOf(pid), key: KEY, n, dueMax: 2, today: today(), mix: (m) => ET.picker.levelMix(acc, m, MIX, (w, low) => DET.score.shiftMix(w, DET.score.target(pid), low)) });
  }

  // 단어 비교 결과를 정답 문장 모양으로 그리기
  function diffHtml(cmp) {
    const isWord = ET.typing.isWord;
    const out = [];
    cmp.ops.forEach((o) => {
      const tok = o.want || o.got;
      const gap = out.length && (isWord(tok) || /[("]/.test(tok)) ? " " : "";
      let h;
      if (o.t === "ok") h = `<span class="tk ok">${esc(o.want)}</span>`;
      else if (o.t === "miss") h = `<span class="tk miss" title="빠뜨림">${esc(o.want)}</span>`;
      else if (o.t === "extra") h = `<span class="tk extra" title="덧붙임">${esc(o.got)}</span>`;
      else h = `<span class="tk fix" title="${o.t === "case" ? "대소문자" : o.t === "punct" ? "문장부호" : "철자·단어"}">${esc(o.want)}<sub>${esc(o.got)}</sub></span>`;
      out.push(gap + h);
    });
    return out.join("");
  }
  function countsText(c) {
    const p = [];
    if (c.miss) p.push(`빠뜨린 단어 ${c.miss}`);
    if (c.wrong) p.push(`다른 단어 ${c.wrong}`);
    if (c.spell) p.push(`철자 ${c.spell}`);
    if (c.case) p.push(`대소문자 ${c.case}`);
    if (c.punct) p.push(`문장부호 ${c.punct}`);
    if (c.extra) p.push(`덧붙인 단어 ${c.extra}`);
    return p.join(" · ") || "완벽해요";
  }

  function run(root, { pid, onFinish, onQuit }) {
    const list = pick(pid);
    const answers = [];
    const LIMIT = T().sec * 1000;
    let idx = -1, phase = "intro", ended = false, timer = null, raf = null, startAt = 0;
    let typed = "", plays = 0, speaking = false, firstKeyAt = 0, lastKeyAt = 0, lastKeyEvent = 0, engine = null, flash = false, wrongCh = "";

    root.innerHTML = `
      <section class="panel intro">
        <p class="eyebrow">${esc(T().name)} · ${esc(T().ko)}</p>
        <h1>문장을 듣고 들리는 그대로 쓰세요</h1>
        <ul class="rules">
          <li>한 문장에 <b>1분</b>, <b>최대 ${MAX_PLAYS}번</b> 들을 수 있어요. 문제가 열리면 <b>자동으로 한 번</b> 재생돼요.</li>
          <li>교재 추천 시간표: <b>0초</b> 들리는 대로 바로 쓰기 → <b>20초</b> 다시 듣기 → <b>40초</b> 다시 듣기 → <b>마지막 10초</b> 점검.</li>
          <li>대소문자·마침표·쉼표·띄어쓰기도 채점돼요. <b>a·the·in·to 같은 짧은 단어를 빠뜨리면</b> 철자 실수보다 크게 감점돼요.</li>
          <li>완벽하지 않아도 들린 만큼 쓰세요 — <b>비우지 말고 답하기</b>.</li>
          <li>100점이 아니면 문장을 보며 한 번 따라 쳐요. 오늘 ${list.length}문장${list.some((x) => x.review) ? ` (복습 ${list.filter((x) => x.review).length}개 포함)` : ""}.</li>
        </ul>
        <div class="keys"><span><kbd>Enter</kbd> 제출</span><span><kbd>Shift</kbd>+<kbd>Enter</kbd> 다시 듣기</span><span>실제 시험처럼 <b>커서를 옮겨 중간을 고칠 수 있어요</b></span><span>한글 자판이어도 영어로 들어가요</span></div>
        ${ET.speech.missingEnglish()
          ? `<p class="fb-msg fix">⚠ ${esc(ET.speech.NO_EN)}</p>`
          : `<p class="mini muted">🔊 목소리: ${esc(ET.speech.voiceName())}</p>`}
        <div class="row center"><button class="btn primary big" data-act="start">시작하기 <kbd>Enter</kbd></button></div>
      </section>`;

    const it = () => list[idx];
    const stopTimer = () => { clearTimeout(timer); cancelAnimationFrame(raf); };
    const clock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

    function play() {
      if (speaking || plays >= MAX_PLAYS || phase !== "listen") return;
      plays++; speaking = true; paint();
      ET.speech.say(it().text, { onend: () => { speaking = false; if (phase === "listen") paint(); } });
    }

    function screen() {
      const item = it();
      const a = answers[idx];
      let body = "";
      if (phase === "listen") {
        body = `
          <div class="listen-row">
            <button class="btn listen-btn" data-act="play"></button>
            <p class="hint left" data-role="nudge"></p>
          </div>
          <textarea class="lt-input" data-role="box" rows="3" maxlength="300" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="받아쓰기 칸" placeholder="들리는 대로 영어로 쓰세요 (중간을 눌러 고칠 수 있어요)"></textarea>
          <div class="checklist" data-role="check">점검: <b>문장 첫 글자 대문자</b> · <b>마침표·물음표·쉼표</b> · <b>띄어쓰기</b> · <b>a/the/in/to</b> · <b>시제·-s</b></div>
          <div class="row end"><button class="btn primary" data-act="submit">제출 <kbd>Enter</kbd></button></div>`;
      } else if (phase === "check") {
        const c = a.cmp;
        body = `
          <div class="lt-score ${c.score === 100 ? "is-ok" : "is-fix"}">
            <b>${c.score}<small>점</small></b>
            <span>${c.okWords}/${c.words}단어 · ${esc(countsText(c.counts))}${a.timeout ? " · 시간 끝" : ""}</span>
          </div>
          <p class="diff">${diffHtml(c)}</p>
          <p class="mine">내 답: ${a.typed ? esc(a.typed) : "<i>빈칸</i>"}</p>
          <p class="ko">📖 ${esc(item.ko)}</p>
          <p class="legend"><span class="tk ok">맞음</span> <span class="tk fix">고칠 곳<sub>내 답</sub></span> <span class="tk miss">빠뜨림</span> <span class="tk extra">덧붙임</span></p>
          <div class="row center">
            <button class="btn ghost" data-act="hear">🔊 정답 듣기</button>
            ${c.score === 100
              ? `<button class="btn primary" data-act="next">${idx + 1 < list.length ? "다음 문장" : "결과 보기"} <kbd>Enter</kbd></button>`
              : `<button class="btn ghost" data-act="skip">건너뛰기</button><button class="btn primary" data-act="follow">따라 치기 <kbd>Enter</kbd></button>`}
          </div>`;
      } else if (phase === "follow") {
        body = `
          <p class="hint left">위 문장을 읽고 <b>아래 칸에</b> 그대로 쳐 보세요. 한 덩어리씩 기억해서 치면 받아쓰기 실력이 늘어요. 틀린 글자에서는 맞는 글자를 칠 때까지 기다려요(대소문자·문장부호까지).</p>
          <div class="follow-src">${esc(item.text)}</div>
          <div class="typebox follow-line" data-role="follow" aria-label="따라 치기 칸"></div>
          <p class="ko">📖 ${esc(item.ko)}</p>
          <div class="row center"><button class="btn ghost" data-act="hear">🔊 다시 듣기</button><button class="btn ghost" data-act="skip">건너뛰기</button></div>`;
      }
      root.innerHTML = `
        <section class="drill lt">
          <header class="drill-head">
            <span class="eyebrow">${esc(T().name)}${item.review ? " · 복습" : ""} · ${DET.config.levels[item.lv]}</span>
            <span class="count">${idx + 1} / ${list.length}${phase === "listen" ? ` · <span data-role="clock"></span>` : ""}</span>
            <button class="btn ghost small" data-act="quit">그만하기</button>
          </header>
          <div class="timebar ${phase === "listen" ? "" : "off"}" aria-hidden="true"><i></i></div>
          ${body}
        </section>`;
      paint();
    }

    // 자주 바뀌는 부분만 다시 그림(시계·남은 재생·입력칸·알림)
    function paint() {
      if (phase === "listen") {
        const el = (r) => root.querySelector(`[data-role="${r}"]`);
        const elapsed = performance.now() - startAt, left = LIMIT - elapsed;
        const bar = root.querySelector(".timebar i");
        if (bar) { bar.style.transform = `scaleX(${Math.max(0, left / LIMIT)})`; bar.parentElement.classList.toggle("low", left < 10000); }
        if (el("clock")) el("clock").textContent = clock(left);
        const btn = root.querySelector('[data-act="play"]');
        const remain = MAX_PLAYS - plays;
        if (btn) {
          btn.textContent = speaking ? "🔊 듣는 중…" : remain > 0 ? `🔊 다시 듣기 · 남은 ${remain}번` : "🔇 다 들었어요";
          btn.disabled = speaking || remain <= 0;
          btn.classList.toggle("nudge", !speaking && remain > 0 && ((elapsed > 20000 && plays < 2) || (elapsed > 40000 && plays < 3)));
        }
        const n = el("nudge");
        if (n) {
          let msg = "", warn = false;
          if (left < 10000) { msg = typed.trim() ? "마지막 점검! 대문자·마침표·빠진 짧은 단어" : "비우지 말고 들린 만큼 쓰세요!"; warn = true; }
          else if (remain > 0 && ((elapsed > 20000 && plays < 2) || (elapsed > 40000 && plays < 3))) msg = "지금 다시 들어 보세요 (Shift+Enter)";
          else if (speaking) msg = "들리는 단어부터 바로 쓰세요";
          n.textContent = msg; n.classList.toggle("warn", warn);
        }
        const ch = el("check");
        if (ch) ch.classList.toggle("on", left < 10000);
      } else if (phase === "follow" && engine) {
        const box = root.querySelector('[data-role="follow"]');
        if (!box) return;
        // 친 데까지만 보여 줌(맞음 = 흰 글자, 틀렸다 고친 글자 = 주황), 틀린 순간에는 누른 글자를 주황 칸으로
        const done = Array.from(engine.text.slice(0, engine.pos)).map((c, i) => {
          const st = engine.state[i];
          return `<span class="${st === "fixed" ? "fixed" : "ok"}">${c === " " ? "&nbsp;" : esc(c)}</span>`;
        }).join("");
        const wrong = flash && wrongCh ? `<span class="cur bad">${wrongCh === " " ? "&nbsp;" : esc(wrongCh)}</span>` : "";
        box.innerHTML = done + wrong + (engine.done ? "" : `<span class="caret"></span>`) +
          (engine.pos === 0 && !wrong ? `<span class="ph">여기에 쳐 보세요</span>` : "");
      }
    }

    function show() {
      if (ended) return;
      idx++;
      if (idx >= list.length) return finish(false);
      phase = "listen"; typed = ""; plays = 0; speaking = false; firstKeyAt = 0; lastKeyAt = 0;
      startAt = performance.now();
      screen();
      bindInput(root.querySelector(".lt-input"));
      play(); // 자동 재생 1회
      const tick = () => { if (phase !== "listen" || ended) return; paint(); raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      timer = setTimeout(() => submit(true), LIMIT);
    }

    // 받아쓰기 입력칸: 커서 이동·중간 수정 가능(실제 시험과 같음). 붙여넣기 막음, 한글이 들어오면 자판 위치의 영어로 바꿈
    function bindInput(ta) {
      if (!ta) return;
      ta.focus();
      const touch = () => { const now = performance.now(); if (!firstKeyAt) firstKeyAt = now; lastKeyAt = now; };
      ta.addEventListener("paste", (e) => { e.preventDefault(); ET.ui.toast("실제 시험처럼 붙여넣기는 막혀 있어요."); });
      ta.addEventListener("drop", (e) => e.preventDefault());
      ta.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          e.stopPropagation(); // 문서 전체의 Enter 처리로 두 번 넘어가지 않게
          if (e.repeat) return;
          if (e.shiftKey) play(); else submit(false);
          return;
        }
        if (e.isComposing || e.key === "Process" || /[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(e.key || "")) {
          const ch = ET.typing.keyToChar(e);
          if (ch) { e.preventDefault(); ta.setRangeText(ch, ta.selectionStart, ta.selectionEnd, "end"); typed = ta.value; touch(); paint(); }
        }
      });
      ta.addEventListener("input", () => {
        if (/[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(ta.value)) {
          const pos = ta.selectionStart;
          ta.value = ta.value.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, "");
          ta.selectionStart = ta.selectionEnd = Math.min(pos, ta.value.length);
          ET.ui.toast("한글이 들어와서 지웠어요. 한/영 키로 영어 입력으로 바꿔 주세요.");
        }
        typed = ta.value.replace(/\s+/g, " ");
        touch(); paint();
      });
    }

    function submit(timeout) {
      if (phase !== "listen") return;
      const ta = root.querySelector(".lt-input");
      if (ta) typed = ta.value.replace(/\s+/g, " ");
      stopTimer(); ET.speech.stop(); speaking = false;
      const item = it();
      const ms = timeout ? LIMIT : Math.min(LIMIT, performance.now() - startAt);
      const cmp = ET.typing.compare(item.text, typed);
      const dur = (lastKeyAt - firstKeyAt) / 60000;
      const wpm = typed.length >= 10 && dur > 0.03 ? Math.round(typed.trim().length / 5 / dur) : null;
      answers.push({ item, typed: typed.trim(), cmp, ok: cmp.score === 100, ms, timeout: !!timeout, plays, wpm, followed: false });
      phase = "check"; screen();
    }

    function startFollow() {
      phase = "follow";
      engine = new ET.typing.Engine(it().text, true); // 엄격하게: 대소문자·문장부호까지
      screen();
      ET.speech.say(it().text);
    }
    function followDone() {
      answers[idx].followed = true;
      answers[idx].followWpm = engine.wpm();
      answers[idx].followAcc = engine.accuracy();
      const box = root.querySelector('[data-role="follow"]');
      if (box) box.insertAdjacentHTML("afterend", `<p class="fb-msg ok">따라 치기 완료 · ${engine.wpm()} WPM · 정확도 ${engine.accuracy()}%</p>`);
      setTimeout(show, 1200);
    }

    function finish(quit) {
      if (ended) return;
      ended = true;
      stopTimer(); ET.speech.stop();
      document.removeEventListener("keydown", onKey);
      catcher.remove();
      const lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
      let n = 0, ok = 0, msSum = 0;
      answers.forEach((a) => { lv[a.item.lv][0] += a.cmp.words; lv[a.item.lv][1] += a.cmp.okWords; n += a.cmp.words; ok += a.cmp.okWords; msSum += a.ms; });
      const w = answers.map((a) => a.wpm).filter((x) => x);
      const result = {
        type: "lt", n, ok, msSum, ms: answers.length ? msSum / answers.length : 0, lv, answers,
        unit: "단어", msLabel: "문장당 걸린 시간", wpm: w.length ? Math.round(w.reduce((a, b) => a + b, 0) / w.length) : null
      };
      if (quit) onQuit(result.n ? result : null); else onFinish(result);
    }

    function typeChar(ch) {
      if (phase === "follow" && engine && !engine.done) {
        const r = engine.input(ch);
        flash = r.kind === "wrong";
        wrongCh = flash ? ch : "";
        paint();
        if (engine.done) followDone();
      }
    }

    function onKey(e) {
      if (phase === "intro") { if (e.key === "Enter") { e.preventDefault(); show(); } return; }
      if (e.key === "Enter") {
        e.preventDefault();
        if (e.repeat) return;
        if (phase === "listen") { if (e.shiftKey) play(); else submit(false); }
        else if (phase === "check") { if (answers[idx].ok) show(); else startFollow(); }
        return;
      }
      if (phase === "listen") {
        // 입력칸 밖을 눌러 초점이 빠졌으면 다시 입력칸으로
        const ta = root.querySelector(".lt-input");
        if (ta && e.target !== ta && ET.typing.keyToChar(e) !== null) ta.focus();
        return;
      }
      if (phase !== "follow") return;
      if (e.key === "Backspace") { e.preventDefault(); return; }
      const ch = ET.typing.keyToChar(e);
      if (ch !== null) { e.preventDefault(); typeChar(ch); lastKeyEvent = Date.now(); }
    }
    document.addEventListener("keydown", onKey);

    // 화면 자판만 있는 기기용 숨은 입력칸
    const catcher = document.createElement("input");
    catcher.type = "password"; catcher.className = "catcher";
    catcher.setAttribute("autocomplete", "off"); catcher.setAttribute("aria-label", "답 입력");
    document.body.appendChild(catcher);
    catcher.addEventListener("input", () => {
      if (Date.now() - lastKeyEvent > 60) Array.from(catcher.value).filter((c) => /[\x20-\x7E]/.test(c)).forEach(typeChar);
      catcher.value = "";
    });

    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) { if (phase === "follow" && e.target.closest(".typebox")) catcher.focus({ preventScroll: true }); return; }
      const act = b.dataset.act;
      if (act === "start" && phase === "intro") show();
      else if (act === "play") { play(); const ta = root.querySelector(".lt-input"); if (ta) ta.focus(); }
      else if (act === "submit") submit(false);
      else if (act === "hear") ET.speech.say(it().text);
      else if (act === "follow" && phase === "check") startFollow();
      else if (act === "next" && phase === "check") show();
      else if (act === "skip" && (phase === "check" || phase === "follow")) { ET.speech.stop(); show(); }
      else if (act === "quit") finish(true);
    });
  }

  function reviewHtml(result) {
    const line = (a) => `<li class="${a.ok ? "ok" : "fix"} para">
        <div class="phead"><b>${a.cmp.score}점</b><span class="meta">${a.cmp.okWords}/${a.cmp.words}단어 · 들은 횟수 ${a.plays} · ${sec(a.ms)}초${a.wpm ? ` · ${a.wpm} WPM` : ""}${a.followed ? " · 따라 치기 완료" : ""} · ${DET.config.levels[a.item.lv]}</span></div>
        <p class="diff small">${diffHtml(a.cmp)}</p>
        ${a.ok ? "" : `<p class="mine">내 답: ${a.typed ? esc(a.typed) : "<i>빈칸</i>"} <small>(${esc(countsText(a.cmp.counts))})</small></p>`}
        <p class="ko">📖 ${esc(a.item.ko)}</p></li>`;
    const wrong = result.answers.filter((a) => !a.ok).length;
    return `<h3>${wrong ? `다시 들을 문장 ${wrong}개 <small>— 100점이 아닌 문장은 내일 다시 나와요</small>` : "모두 100점이에요 👏"}</h3>
      <ul class="review">${result.answers.map(line).join("")}</ul>`;
  }

  function noteHtml(it) {
    return `<span class="s">${esc(it.text)}</span><span class="ex"><span class="ko">${esc(it.ko)}</span></span>`;
  }

  DET.listenType = { items, pick, run, reviewHtml, noteHtml, KEY, speedLabel: "단어당 시간(7일)", hasWpm: true };
})();
