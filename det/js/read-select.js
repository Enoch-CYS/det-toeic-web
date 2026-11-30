// Read and Select — 단어 하나를 5초 동안 보고 진짜/가짜를 고릅니다. 누르면 바로 다음 단어.
// 문제 고르기: ① 오늘 복습할 단어(최대 10개) → ② 안 해 본 단어 → ③ 가장 오래전에 본 단어
//              난이도는 최근 3회 정답률로 정합니다(잘할수록 어려움을 더 많이).
(function () {
  const { esc, today, sec } = ET.ui;
  const T = () => DET.config.types.rs;
  const KEY = (it) => "rs:" + it.id;

  let cache = null;
  function items() {
    if (cache) return cache;
    const p = DET.packs.readSelect;
    const N = DET.packs.readSelectNotes || { real: {}, fake: {} }; // 해설(2026-11-30): 품사·예문 / 바른 철자 뜻·이유
    cache = [
      ...p.real.map(([w, lv, ko]) => {
        const [pos, ex, exKo] = N.real[w] || [];
        return { id: "w:" + w, w, lv, real: true, ko, pos: pos || "", ex: ex || "", exKo: exKo || "" };
      }),
      ...p.fake.map(([w, lv, like, kind]) => {
        const [likeKo, why] = N.fake[w] || [];
        return { id: "w:" + w, w, lv, real: false, like: like || "", kind: kind || "", likeKo: likeKo || "", why: why || "" };
      })
    ];
    return cache;
  }

  // 난이도 비율: 처음 6·8·4 → 정답률 70% 미만 8·8·2 / 85% 이상 3·7·8 / 그 사이 5·8·5
  const MIX = { start: [6, 8, 4], low: [8, 8, 2], mid: [5, 8, 5], high: [3, 7, 8], lowBelow: 70, highFrom: 85 };

  function pick(pid, n = T().count) {
    const acc = ET.picker.recentAcc(DET.store.sessionsOf(pid), "rs");
    return ET.picker.pick({
      all: items(), state: DET.store.itemsOf(pid), key: KEY, n, dueMax: 10, today: today(),
      mix: (m) => ET.picker.levelMix(acc, m, MIX, (w, low) => DET.score.shiftMix(w, DET.score.target(pid), low)),
      half: (it) => it.real // 진짜·가짜 반반쯤
    });
  }

  // 한 회 진행. root에 그리고, 끝나면 onFinish(result), 중간에 그만두면 onQuit(result|null)
  function run(root, { pid, onFinish, onQuit }) {
    const list = pick(pid);
    const answers = [];
    let idx = -1, timer = null, raf = null, startAt = 0, locked = false;
    const LIMIT = T().sec * 1000;

    root.innerHTML = `
      <section class="panel intro">
        <p class="eyebrow">${esc(T().name)} · ${esc(T().ko)}</p>
        <h1>단어를 보고 진짜 영어 단어인지 고르세요</h1>
        <ul class="rules">
          <li>한 단어에 <b>${T().sec}초</b>. 시간이 지나면 오답으로 처리돼요.</li>
          <li><b>아는 단어만</b> 「진짜」를 누르세요. 진짜처럼 보이는 가짜 단어가 섞여 있어요.</li>
          <li>누르면 바로 다음 단어로 넘어가요. 오늘 ${list.length}단어${list.some((x) => x.review) ? ` (복습 ${list.filter((x) => x.review).length}개 포함)` : ""}.</li>
        </ul>
        <div class="keys">
          <span><kbd>Y</kbd> 또는 <kbd>←</kbd> 진짜</span>
          <span><kbd>N</kbd> 또는 <kbd>→</kbd> 가짜</span>
        </div>
        <div class="row center"><button class="btn primary big" data-act="start">시작하기 <kbd>Enter</kbd></button></div>
      </section>`;

    function finish(quit) {
      clearTimeout(timer); cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      const result = summarize();
      if (quit) onQuit(result.n ? result : null);
      else onFinish(result);
    }

    function summarize() {
      const lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
      let ok = 0, msSum = 0;
      answers.forEach((a) => { lv[a.item.lv][0]++; if (a.ok) { lv[a.item.lv][1]++; ok++; } msSum += a.ms; });
      return { type: "rs", n: answers.length, ok, msSum, ms: answers.length ? msSum / answers.length : 0, lv, answers };
    }

    function next() {
      idx++;
      if (idx >= list.length) return finish(false);
      locked = false;
      const it = list[idx];
      root.innerHTML = `
        <section class="drill rs">
          <header class="drill-head">
            <span class="eyebrow">${esc(T().name)}</span>
            <span class="count">${idx + 1} / ${list.length}</span>
            <button class="btn ghost small" data-act="quit">그만하기</button>
          </header>
          <div class="timebar" aria-hidden="true"><i></i></div>
          <div class="word-box" aria-live="polite"><span class="word">${esc(it.w)}</span></div>
          <div class="row center choice">
            <button class="btn choice-btn" data-act="real">진짜 단어<small>Y · ←</small></button>
            <button class="btn choice-btn" data-act="fake">가짜 단어<small>N · →</small></button>
          </div>
          <p class="hint">5초 안에 고르세요. 모르면 「가짜」가 안전해요.</p>
        </section>`;
      const bar = root.querySelector(".timebar i");
      startAt = performance.now();
      const tick = () => {
        const left = Math.max(0, 1 - (performance.now() - startAt) / LIMIT);
        bar.style.transform = `scaleX(${left})`;
        bar.parentElement.classList.toggle("low", left < 0.3);
        if (left > 0) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      timer = setTimeout(() => choose(null), LIMIT);
    }

    function choose(saidReal) {
      if (locked || idx < 0 || idx >= list.length) return;
      locked = true;
      clearTimeout(timer); cancelAnimationFrame(raf);
      const it = list[idx];
      const timeout = saidReal === null;
      const ms = timeout ? LIMIT : Math.min(LIMIT, performance.now() - startAt);
      const ok = !timeout && saidReal === it.real;
      answers.push({ item: it, said: saidReal, ok, ms, timeout });
      const box = root.querySelector(".word-box");
      box.classList.add(ok ? "is-ok" : "is-fix");
      if (timeout) box.insertAdjacentHTML("beforeend", `<span class="flag">시간 초과</span>`);
      setTimeout(next, ok ? 280 : 650);
    }

    function onKey(e) {
      if (e.repeat) return;
      if (idx < 0) {
        if (e.key === "Enter" || e.code === "Space") { e.preventDefault(); next(); }
        return;
      }
      // 한글 자판이 켜져 있어도 누른 자판 위치(e.code)로 알아냅니다.
      if (e.code === "KeyY" || e.code === "ArrowLeft") { e.preventDefault(); choose(true); }
      else if (e.code === "KeyN" || e.code === "ArrowRight") { e.preventDefault(); choose(false); }
    }
    document.addEventListener("keydown", onKey);

    // root는 회차마다 새로 만드는 칸이라, 회차가 끝나면 이 클릭 처리도 함께 사라집니다.
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act;
      if (act === "start" && idx < 0) next();
      else if (act === "real") choose(true);
      else if (act === "fake") choose(false);
      else if (act === "quit") finish(true);
    });
  }

  const POS = { "명": "명사", "동": "동사", "형": "형용사", "부": "부사", "형·명": "형용사·명사", "변": "변화형" };
  const say = (t) => ET.speech.btn(t);
  const star = (it) => (DET.wordbook ? DET.wordbook.starBtn(DET.wordbook.entry.rs(it)) : "");
  // 바른 철자 칸에서 실제 단어만(예: "information (셀 수 없음)" → information)
  const likeWord = (it) => (it.like || "").split(" (")[0];

  // 진짜 단어: 품사·뜻 + 예문·해석·🔊 / 가짜 단어: 바른 철자와 뜻 + 왜 가짜인지
  function explainHtml(it) {
    if (it.real) {
      return `<span class="tag real">진짜</span> ${it.pos ? `<span class="pos">${esc(POS[it.pos] || it.pos)}</span> ` : ""}<span class="ko">${esc(it.ko)}</span>
        ${it.ex ? `<span class="exline">${say(it.ex)}<span class="en">${esc(it.ex)}</span><small class="tr">${esc(it.exKo)}</small></span>` : ""}`;
    }
    const lw = likeWord(it);
    const head = !it.like ? `<span class="ko">영어에 없는 단어</span>`
      : `<span class="ko">${it.kind === "form" ? "바른 꼴" : "바른 철자"}: <b class="good">${esc(it.like)}</b>${it.likeKo ? ` (${esc(it.likeKo)})` : ""}</span> ${say(lw)}`;
    return `<span class="tag fake">가짜</span> ${head}${it.why ? `<span class="exline"><small class="why">왜 가짜? ${esc(it.why)}</small></span>` : ""}`;
  }

  // 결과 화면의 복습 목록(틀린 것 먼저)
  function reviewHtml(result) {
    const line = (a) => {
      const it = a.item;
      const said = a.timeout ? "시간 초과" : a.said ? "진짜라고 고름" : "가짜라고 고름";
      return `<li class="${a.ok ? "ok" : "fix"} rs-line"><span class="w">${esc(it.w)} ${it.real ? say(it.w) : ""}</span><span class="ex">${explainHtml(it)}</span>
        <span class="meta">${a.ok ? "맞음" : said} · ${sec(a.ms)}초 · ${DET.config.levels[it.lv]} ${star(it)}</span></li>`;
    };
    const wrong = result.answers.filter((a) => !a.ok);
    const right = result.answers.filter((a) => a.ok);
    return `
      ${wrong.length ? `<h3>다시 볼 단어 ${wrong.length}개 <small>— 내일 다시 나와요 · 단어장에도 모였어요</small></h3><ul class="review">${wrong.map(line).join("")}</ul>` : `<h3>모두 맞혔어요 👏</h3>`}
      ${right.length ? `<details><summary>맞힌 단어 ${right.length}개 보기 <small>— ⭐를 누르면 단어장에 넣어요</small></summary><ul class="review">${right.map(line).join("")}</ul></details>` : ""}`;
  }

  // 기록 화면 오답 노트 한 줄
  function noteHtml(it) {
    return `<span class="w">${esc(it.w)}</span><span class="ex">${explainHtml(it)}</span>`;
  }

  DET.readSelect = { items, pick, run, reviewHtml, noteHtml, KEY, likeWord };
})();
