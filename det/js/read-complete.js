// Read and Complete — 문단 속 여러 단어의 뒷부분을 3분 안에 채웁니다. 빈칸마다 따로 채점(철자 정확 일치).
// 채점: 정답률은 「칸」 단위(맞힌 칸 ÷ 전체 칸). 복습은 「문단」 단위(한 칸이라도 틀리면 1·3·7일 뒤 다시).
// 훈련 흐름: 제출 → 칸마다 맞음/틀림 표시 → 틀린 칸만 뜻 힌트를 보며 한 번 더 → 정답·요약 확인 → 다음 문단
// 조작: 글자를 치면 칸이 차고, 다 차면 다음 칸으로. Tab·→ 다음 칸, Shift+Tab·← 앞 칸, 칸을 눌러 옮기기, Enter 제출.
(function () {
  const { esc, today, sec } = ET.ui;
  const T = () => DET.config.types.rc;
  const KEY = (it) => "rc:" + it.id;
  // 난이도 비율(한 회 2문단): 처음 쉬움1·보통1 → 65% 미만 쉬움2 / 85% 이상 어려움2 / 그 사이 보통1·어려움1
  const MIX = { start: [1, 1, 0], low: [2, 0, 0], mid: [0, 1, 1], high: [0, 0, 2], lowBelow: 65, highFrom: 85 };

  // 짧은 기능어의 뜻(힌트용). 내용어의 뜻은 문제은행의 {단어|뜻} 표시에서 가져옵니다.
  const FUNC = {
    the: "그(정관사)", an: "하나의(관사)", of: "~의", to: "~에게, ~하기", in: "~안에", on: "~위에", at: "~에서", for: "~을 위해",
    with: "~와 함께", by: "~에 의해", from: "~로부터", as: "~로서, ~처럼", is: "~이다", are: "~이다", was: "~였다", were: "~였다",
    be: "~이다", been: "~였던", it: "그것", its: "그것의", they: "그들", them: "그들을", their: "그들의", we: "우리", our: "우리의",
    you: "너", your: "너의", he: "그", his: "그의", she: "그녀", her: "그녀의", my: "나의", me: "나를", this: "이", that: "저, ~라는",
    these: "이것들", those: "저것들", and: "그리고", but: "그러나", or: "또는", so: "그래서", if: "만약", when: "~할 때", while: "~하는 동안",
    because: "~때문에", than: "~보다", can: "~할 수 있다", could: "~할 수 있었다", will: "~할 것이다", would: "~일 것이다",
    may: "~일지도", might: "~일지도", must: "~해야 한다", should: "~해야 한다", have: "가지다, ~했다", has: "가지다, ~했다", had: "가졌다",
    do: "하다", does: "하다", did: "했다", not: "~아니다", no: "없는", all: "모든", more: "더", most: "가장", many: "많은", much: "많은",
    some: "몇몇", each: "각각", every: "모든", also: "또한", only: "오직", even: "~조차", very: "매우", into: "~안으로", about: "~에 대해",
    over: "~위로, ~동안", after: "~후에", before: "~전에", up: "위로", out: "밖으로", who: "누구, ~하는", what: "무엇", which: "어느, ~하는",
    how: "어떻게", why: "왜", where: "어디", there: "거기", then: "그때", now: "지금", other: "다른", one: "하나", two: "둘", new: "새로운"
  };

  // C-test 규칙(교재 분석 2026-11-28): 둘째 문장 ~ 끝에서 둘째 문장에서 소문자 단어를 하나 걸러 하나씩 비움.
  // 첫·끝 문장은 그대로(공식 2026 규칙), 고유명사·숫자·한 글자 단어(a, I)는 건너뜀 → 빈칸끼리 붙지 않음.
  const MAX_GAPS = 20;
  let cache = null;

  // 「새 문항」 표시(2026-12-17, 문제 늘리기 1판): data/read-complete-2.js의 fresh 제목 중, 관리자가 「검수 끝」을 누르지 않은 것.
  // 검수 끝 목록은 기기 설정(settings.rcChecked)에 둡니다 — 사용자·기록과 상관없는 문제은행 검수 표시라서.
  const checkedList = () => DET.store.settings().rcChecked || [];
  const isFresh = (it) => (DET.packs.readComplete.fresh || []).includes(it.title) && !checkedList().includes(it.title);
  const freshTag = (it) => (isFresh(it) ? `<span class="tag fresh" title="Claude가 새로 지은 지문이에요. 검수가 끝나면 표시가 사라져요.">새 문항</span>` : "");
  const isAdmin = () => { const p = DET.store.profile(DET.store.lastProfile()); return !!p && p.role === "admin"; };
  function markChecked(title) {
    const list = checkedList();
    if (!list.includes(title)) DET.store.saveSettings({ rcChecked: list.concat([title]) });
  }
  function items() {
    if (cache) return cache;
    cache = DET.packs.readComplete.items.map(([title, lv, ko, sents]) => {
      const gloss = Object.assign({}, DET.packs.readComplete.glossary || {});
      const plain = sents.map((s) => s.replace(/\{([^|}]+)\|([^}]*)\}/g, (m, w, k) => { gloss[w.toLowerCase()] = k; return w; }));
      const gaps = [];
      const sparts = [];  // 문장마다 [글 조각, 빈칸 번호, 글 조각, …] — 결과 화면에서 문장별로 보여 줄 때 씀(2026-11-30)
      let n = 0;
      plain.forEach((s, si) => {
        const middle = si > 0 && si < plain.length - 1;
        const sp = [];
        let buf = "";
        s.split(/(\s+)/).forEach((tok) => {
          const m = /^([a-z]{2,})([^a-zA-Z]*)$/.exec(tok); // 소문자로만 된 단어(+끝 문장부호)
          if (middle && m && gaps.length < MAX_GAPS && n++ % 2 === 1) {
            const word = m[1], show = Math.floor(word.length / 2);
            sp.push(buf); buf = "";
            gaps.push({ word, si, ko: gloss[word] || FUNC[word] || "", func: !!FUNC[word] && !gloss[word], prefix: word.slice(0, show), missing: word.slice(show) });
            sp.push(gaps.length - 1);
            buf = m[2];
          } else buf += tok;
        });
        sp.push(buf);
        sparts.push(sp);
      });
      const parts = [];   // 글 조각과 빈칸 번호가 번갈아(문단 전체)
      sparts.forEach((sp, i) => { if (i) parts.push(" "); parts.push(...sp); });
      const tr = ((DET.packs.readComplete.trans || {})[title]) || [];
      return { id: "p:" + title, title, lv, ko, parts, gaps, sparts, sents: plain, tr };
    });
    return cache;
  }

  function pick(pid, n = T().count) {
    const acc = ET.picker.recentAcc(DET.store.sessionsOf(pid), "rc");
    return ET.picker.pick({
      all: items(), state: DET.store.itemsOf(pid), key: KEY, n, dueMax: 1, today: today(),
      mix: (m) => ET.picker.levelMix(acc, m, MIX, (w, low) => DET.score.shiftMix(w, DET.score.target(pid), low))
    });
  }

  // 문단 그리기. view: { typed[], cur, marks[] (null|"good"|"bad"), editable[] , showAnswer[] }
  function passageHtml(it, v) {
    return it.parts.map((p) => {
      if (typeof p === "string") return esc(p);
      const g = it.gaps[p];
      const t = v.typed[p] || "";
      const answer = v.showAnswer && v.showAnswer[p];
      const boxes = Array.from(g.missing).map((ch, i) => {
        if (answer) return `<span class="box ${v.marks[p] === "good" ? "good" : "bad"}">${esc(ch)}</span>`;
        const cls = "box" + (v.editable[p] && p === v.cur && i === t.length ? " cur" : "");
        return `<span class="${cls}">${esc(t[i] || "")}</span>`;
      }).join("");
      const mark = v.marks[p] ? ` ${v.marks[p]}` : "";
      const on = v.editable[p] && p === v.cur ? " on" : "";
      // 실제 화면처럼 미리 보여 주는 앞 글자도 한 글자씩 칸 안에(2026-12-01, 실전모의고사 3회분 RC 화면)
      const given = Array.from(g.prefix).map((ch) => `<span class="box given">${esc(ch)}</span>`).join("");
      return `<span class="gap rc-gap${mark}${on}" data-g="${p}">${given}${boxes}</span>`;
    }).join("");
  }

  function run(root, { pid, onFinish, onQuit }) {
    const list = pick(pid);
    const answers = [];
    const LIMIT = T().sec * 1000;
    let idx = -1, phase = "intro", ended = false, timer = null, raf = null, startAt = 0, lastKeyAt = 0, warnedEmpty = false;
    let v = null; // 지금 문단의 화면 상태

    root.innerHTML = `
      <section class="panel intro">
        <p class="eyebrow">${esc(T().name)} · ${esc(T().ko)}</p>
        <h1>문단을 읽고 빈칸 단어의 나머지 글자를 채우세요</h1>
        <ul class="rules">
          <li>한 문단에 <b>3분</b>. 시간이 끝나면 쓴 데까지 제출돼요. 빈칸마다 따로 채점해요.</li>
          <li>실제 시험처럼 <b>약 두 단어마다 하나씩</b> 빈칸이에요. the·of·are 같은 짧은 단어도 빈칸이 돼요.</li>
          <li><b>문단 전체를 먼저 훑어 읽고</b>, 쉬운 빈칸부터 채우세요. 첫 문장과 끝 문장에는 빈칸이 없어요.</li>
          <li>칸이 다 차면 다음 칸으로 넘어가요. 칸을 눌러 옮길 수도 있어요.</li>
          <li>빈칸으로 두나 틀리나 점수는 같아요 — <b>비우지 말고 답하기</b>.</li>
          <li>틀린 칸은 뜻 힌트를 보고 한 번 더 써 볼 수 있어요(기록은 처음 답으로 남아요). 오늘 ${list.length}문단${list.some((x) => x.review) ? " (복습 포함)" : ""}.</li>
        </ul>
        <div class="keys"><span><kbd>Tab</kbd>·<kbd>→</kbd> 다음 칸</span><span><kbd>Shift+Tab</kbd>·<kbd>←</kbd> 앞 칸</span><span><kbd>Enter</kbd> 제출</span></div>
        <div class="row center"><button class="btn primary big" data-act="start">시작하기 <kbd>Enter</kbd></button></div>
      </section>`;

    const it = () => list[idx];
    const stopTimer = () => { clearTimeout(timer); cancelAnimationFrame(raf); };
    const emptyCount = () => it().gaps.filter((g, i) => v.editable[i] && !v.typed[i]).length;
    const clock = (ms) => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

    function screen() {
      const item = it();
      const a = answers[idx];
      let below = "";
      if (phase === "input") {
        below = `<div class="row between"><p class="hint left" data-role="nudge">${warnedEmpty ? `빈 칸 ${emptyCount()}개가 남았어요. 그래도 제출하려면 Enter를 한 번 더` : "다 채우면 Enter로 제출"}</p>
          <button class="btn primary" data-act="submit">제출 <kbd>Enter</kbd></button></div>`;
      } else if (phase === "retry") {
        const wrong = item.gaps.map((g, i) => ({ g, i })).filter((x) => v.editable[x.i]);
        below = `<div class="fb-msg fix"><p><b>${a.nOk}/${item.gaps.length}칸</b> 맞혔어요. 주황 칸만 한 번 더 써 보세요. 힌트는 그 단어의 뜻이에요.</p>
          <ul class="clues">${wrong.map((x) => `<li>${esc(x.g.prefix)}… = <b>${esc(x.g.ko || "앞뒤 문법으로 추론")}</b></li>`).join("")}</ul></div>
          <div class="row center"><button class="btn ghost" data-act="reveal">정답 보기</button><button class="btn primary" data-act="submit">다시 제출 <kbd>Enter</kbd></button></div>`;
      } else if (phase === "reveal") {
        const fixed = a.retry ? a.retry.filter(Boolean).length : 0;
        below = `<div class="fb-msg ${a.ok ? "ok" : "fix"}"><p><b>${a.nOk}/${item.gaps.length}칸</b> 정답${a.retry ? ` · 다시 써서 ${fixed}칸 더 맞힘` : ""}</p>
          <p class="clue">📖 ${esc(item.ko)}</p></div>
          <div class="row center"><button class="btn primary" data-act="next" autofocus>${idx + 1 < list.length ? "다음 문단" : "결과 보기"} <kbd>Enter</kbd></button></div>`;
      }
      root.innerHTML = `
        <section class="drill rc">
          <header class="drill-head">
            <span class="eyebrow">${esc(T().name)}${item.review ? " · 복습" : ""} ${freshTag(item)}</span>
            <span class="count">${idx + 1} / ${list.length}${phase === "input" ? ` · <span data-role="clock">${clock(LIMIT - (performance.now() - startAt))}</span>` : ""}</span>
            <button class="btn ghost small" data-act="quit">그만하기</button>
          </header>
          <div class="timebar ${phase === "input" ? "" : "off"}" aria-hidden="true"><i></i></div>
          <article class="passage-box ${phase === "input" ? "" : a && a.ok ? "is-ok" : "is-fix"}">
            <h2 class="ptitle">${esc(item.title)}</h2>
            <p class="passage">${passageHtml(item, v)}</p>
            <p class="len">빈칸 ${item.gaps.length}개 · ${DET.config.levels[item.lv]}</p>
          </article>
          ${below}
        </section>`;
      paintTime();
    }

    function paintTime() {
      if (phase !== "input") return;
      const left = Math.max(0, LIMIT - (performance.now() - startAt));
      const bar = root.querySelector(".timebar i");
      if (bar) { bar.style.transform = `scaleX(${left / LIMIT})`; bar.parentElement.classList.toggle("low", left < 30000); }
      const c = root.querySelector('[data-role="clock"]');
      if (c) c.textContent = clock(left);
      if (left < 30000) {
        const n = root.querySelector('[data-role="nudge"]');
        const empty = emptyCount();
        if (n && empty && !n.classList.contains("warn")) { n.classList.add("warn"); n.textContent = `30초 남았어요 — 빈 칸 ${empty}개, 비우지 말고 답하세요!`; }
      }
    }

    function show() {
      if (ended) return;
      idx++;
      if (idx >= list.length) return finish(false);
      const n = it().gaps.length;
      v = { typed: new Array(n).fill(""), cur: 0, marks: new Array(n).fill(null), editable: new Array(n).fill(true), showAnswer: null };
      phase = "input"; warnedEmpty = false;
      startAt = performance.now();
      screen();
      const tick = () => { if (phase !== "input" || ended) return; paintTime(); raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      timer = setTimeout(() => submit(true), LIMIT);
    }

    function grade() {
      return it().gaps.map((g, i) => v.typed[i] === g.missing);
    }

    function submit(force) {
      const item = it();
      if (phase === "input") {
        if (!force && emptyCount() && !warnedEmpty) { warnedEmpty = true; screen(); return; }
        stopTimer();
        const res = grade();
        const ms = force === true ? LIMIT : Math.min(LIMIT, performance.now() - startAt);
        const nOk = res.filter(Boolean).length;
        answers.push({ item, typed: v.typed.slice(), res, nOk, ok: nOk === item.gaps.length, ms, timeout: force === true });
        v.marks = res.map((r) => (r ? "good" : "bad"));
        if (nOk === item.gaps.length) { v.showAnswer = res.map(() => true); v.editable = res.map(() => false); phase = "reveal"; }
        else {
          v.editable = res.map((r) => !r);
          v.typed = v.typed.map((t, i) => (res[i] ? t : ""));
          v.showAnswer = res.map((r) => r); // 맞은 칸은 그대로 보여 줌
          v.cur = res.findIndex((r) => !r);
          phase = "retry";
        }
        screen();
      } else if (phase === "retry") {
        const res = grade();
        answers[idx].retry = res.map((r, i) => (v.editable[i] ? r : false));
        v.marks = res.map((r, i) => (answers[idx].res[i] ? "good" : r ? "good" : "bad"));
        reveal();
      }
    }
    function reveal() {
      v.showAnswer = it().gaps.map(() => true);
      v.editable = v.editable.map(() => false);
      phase = "reveal"; screen();
    }

    // ── 칸 이동·입력 ──
    function editableIdx() { return v.editable.map((e, i) => (e ? i : -1)).filter((i) => i >= 0); }
    function move(dir) {
      const e = editableIdx();
      if (!e.length) return;
      const k = e.indexOf(v.cur);
      v.cur = e[(k + dir + e.length) % e.length];
      screen();
    }
    function typeChar(ch) {
      if (phase !== "input" && phase !== "retry") return;
      const g = it().gaps[v.cur];
      if (!v.editable[v.cur]) return;
      if (v.typed[v.cur].length < g.missing.length) v.typed[v.cur] += ch.toLowerCase();
      if (v.typed[v.cur].length >= g.missing.length) { // 다 찼으면 다음 빈 칸으로
        const e = editableIdx();
        const nextEmpty = e.find((i) => i > v.cur && v.typed[i].length < it().gaps[i].missing.length);
        if (nextEmpty !== undefined) v.cur = nextEmpty;
      }
      warnedEmpty = false;
      screen();
    }
    function backspace() {
      if (phase !== "input" && phase !== "retry") return;
      if (v.typed[v.cur].length) v.typed[v.cur] = v.typed[v.cur].slice(0, -1);
      else {
        const e = editableIdx();
        const prev = e.filter((i) => i < v.cur).pop();
        if (prev !== undefined) { v.cur = prev; v.typed[prev] = v.typed[prev].slice(0, -1); }
      }
      screen();
    }

    function finish(quit) {
      if (ended) return;
      ended = true;
      stopTimer();
      document.removeEventListener("keydown", onKey);
      catcher.remove();
      const lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
      let n = 0, ok = 0, msSum = 0;
      answers.forEach((a) => { const k = a.item.gaps.length; lv[a.item.lv][0] += k; lv[a.item.lv][1] += a.nOk; n += k; ok += a.nOk; msSum += a.ms; });
      const result = { type: "rc", n, ok, msSum, ms: answers.length ? msSum / answers.length : 0, lv, answers, unit: "칸", msLabel: "문단당 걸린 시간" };
      if (quit) onQuit(result.n ? result : null); else onFinish(result);
    }

    function onKey(e) {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (phase === "intro") { if (e.key === "Enter") { e.preventDefault(); show(); } return; }
      if (e.key === "Enter") {
        e.preventDefault();
        if (e.repeat) return;
        if (phase === "input" || phase === "retry") submit(false);
        else if (phase === "reveal") show();
        return;
      }
      if (phase !== "input" && phase !== "retry") return;
      if (e.key === "Tab") { e.preventDefault(); move(e.shiftKey ? -1 : 1); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); move(1); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); return; }
      if (e.key === "Backspace") { e.preventDefault(); backspace(); lastKeyAt = Date.now(); return; }
      if (e.repeat) return;
      const m = /^Key([A-Z])$/.exec(e.code);
      if (m) { e.preventDefault(); typeChar(m[1]); lastKeyAt = Date.now(); }
    }
    document.addEventListener("keydown", onKey);

    // 화면 자판(핸드폰·태블릿)용 숨은 입력칸 — core/typing.js softInput(지우기·⌨ 자판 단추 포함, 2026-12-02)
    const catcher = ET.typing.softInput({ onChar: typeChar, onBack: backspace, busy: () => Date.now() - lastKeyAt < 60 });

    root.addEventListener("click", (e) => {
      const g = e.target.closest("[data-g]");
      if (g && v && v.editable[+g.dataset.g] && (phase === "input" || phase === "retry")) {
        v.cur = +g.dataset.g; screen(); catcher.focus({ preventScroll: true }); return;
      }
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act;
      if (act === "start" && phase === "intro") show();
      else if (act === "submit") submit(false);
      else if (act === "reveal" && phase === "retry") { answers[idx].retry = v.editable.map(() => false); reveal(); }
      else if (act === "next" && phase === "reveal") show();
      else if (act === "quit") finish(true);
    });
  }

  // 결과 화면(2026-11-30): 문장마다 칸별 정답 표시 + 바로 아래 한글 번역 + 🔊·⭐, 결과가 나오면 문단 전체를 한 번 읽어 줌
  const hideTr = () => !!DET.store.settings().rcHideTr;
  function reviewHtml(result) {
    const WB = DET.wordbook;
    const block = (a, ai) => {
      const it = a.item;
      const piece = (p) => {
        if (typeof p === "string") return esc(p);
        const g = it.gaps[p];
        if (a.res[p]) return `<b class="good">${esc(g.word)}</b>`;
        const said = a.typed[p] ? `<s>${esc(g.prefix + a.typed[p])}</s> ` : "";
        return `${said}<b class="bad">${esc(g.word)}</b>`;
      };
      const rows = it.sparts.map((sp, si) => `<li class="rc-s" data-rc="${ai}:${si}">
          <div class="rc-en">${ET.speech.btn(it.sents[si])}<span class="en">${sp.map(piece).join("")}</span>${WB ? WB.starBtn(WB.entry.rcSent(it, si)) : ""}</div>
          ${it.tr[si] ? `<p class="rc-tr">${esc(it.tr[si])}</p>` : ""}</li>`).join("");
      const wrong = it.gaps.filter((g, i) => !a.res[i]);
      return `<li class="${a.ok ? "ok" : "fix"} para">
        <div class="phead"><b>${esc(it.title)}</b>${freshTag(it)}${isFresh(it) && isAdmin() ? `<button type="button" class="btn ghost small" data-rc-act="checked" data-title="${esc(it.title)}">✔ 검수 끝</button>` : ""}<span class="meta">${a.nOk}/${it.gaps.length}칸${a.retry && a.retry.some(Boolean) ? ` · 다시 써서 ${a.retry.filter(Boolean).length}칸 더` : ""} · ${sec(a.ms)}초${a.timeout ? "(시간 끝)" : ""} · ${DET.config.levels[it.lv]}</span></div>
        <ol class="rc-sents">${rows}</ol>
        <p class="ko">📖 ${esc(it.ko)}</p>
        ${wrong.length ? `<p class="words">${wrong.map((g) => `<span><b>${esc(g.word)}</b> ${esc(g.ko)}${WB && !g.func ? WB.starBtn(WB.entry.rcWord(it, g)) : ""}</span>`).join("")}</p>` : ""}
      </li>`;
    };
    const wrongCount = result.answers.filter((a) => !a.ok).length;
    return `<div class="rc-review ${hideTr() ? "hide-tr" : ""}">
      <h3>${wrongCount ? `다시 볼 문단 ${wrongCount}개 <small>— 틀린 칸이 있는 문단은 내일 다시 나와요</small>` : "모든 칸을 맞혔어요 👏"}</h3>
      <div class="row rc-tools"><button type="button" class="btn" data-rc-act="read">⏹ 읽기 멈추기</button>
        <button type="button" class="btn ghost" data-rc-act="tr">${hideTr() ? "번역 보이기" : "번역 숨기기"}</button></div>
      <ul class="review">${result.answers.map(block).join("")}</ul></div>`;
  }

  // 결과 화면이 그려진 뒤(app.js가 부름): 문단 전체를 한 번 자동으로 읽고, 읽는 문장을 표시합니다.
  function afterReview(root, result, { auto = true } = {}) { // auto=false: 자동 읽기 없이(모의고사 결과, 2026-12-02)
    const box = root.querySelector(".rc-review");
    if (!box) return;
    const queue = [];
    result.answers.forEach((a, ai) => a.item.sents.forEach((t, si) => queue.push({ key: `${ai}:${si}`, t })));
    let token = 0, reading = false;
    const readBtn = box.querySelector('[data-rc-act="read"]');
    const mark = (key) => box.querySelectorAll(".rc-s").forEach((el) => el.classList.toggle("reading", el.dataset.rc === key));
    function stop() { token++; reading = false; ET.speech.stop(); mark(null); readBtn.textContent = "▶ 문단 전체 읽기"; }
    function play(from = 0) {
      const my = ++token;
      reading = true; readBtn.textContent = "⏹ 읽기 멈추기";
      const step = (i) => {
        if (my !== token || !box.isConnected) return;
        if (i >= queue.length) { reading = false; mark(null); readBtn.textContent = "▶ 문단 전체 읽기"; return; }
        mark(queue[i].key);
        ET.speech.say(queue[i].t, { onend: () => setTimeout(() => step(i + 1), 300) });
      };
      step(from);
    }
    box.addEventListener("click", (e) => {
      if (e.target.closest("[data-say]")) { if (reading) { token++; reading = false; mark(null); readBtn.textContent = "▶ 문단 전체 읽기"; } return; }
      const b = e.target.closest("[data-rc-act]");
      if (!b) return;
      if (b.dataset.rcAct === "read") { if (reading) stop(); else play(0); }
      else if (b.dataset.rcAct === "checked") {
        markChecked(b.dataset.title);
        const tag = b.parentNode.querySelector(".tag.fresh");
        if (tag) tag.remove();
        b.outerHTML = `<span class="meta accent">✔ 검수 끝</span>`;
        ET.ui.toast("검수 끝으로 표시했어요. 이 기기에서는 「새 문항」 표시가 사라져요.");
      }
      else {
        const hide = !box.classList.contains("hide-tr");
        box.classList.toggle("hide-tr", hide);
        DET.store.saveSettings({ rcHideTr: hide });
        b.textContent = hide ? "번역 보이기" : "번역 숨기기";
      }
    });
    if (auto && ET.speech.ok && !ET.speech.missingEnglish()) setTimeout(() => { if (box.isConnected) play(0); }, 500);
    else stop();
  }

  // 기록 화면(관리자만): 새 지문 검수가 얼마나 남았는지
  function statsHtml() {
    if (!isAdmin()) return "";
    const all = DET.packs.readComplete.fresh || [];
    if (!all.length) return "";
    const left = all.filter((t) => !checkedList().includes(t)).length;
    return `<p class="mini"><span class="tag fresh">새 문항</span> 검수: 새 지문 ${all.length}개 중 <b class="accent">${all.length - left}개</b> 끝 · 남은 ${left}개 <small>(결과 화면의 「✔ 검수 끝」)</small></p>`;
  }

  function noteHtml(it) {
    return `<span class="w">${esc(it.title)}</span><span class="ex"><span class="ko">${esc(it.ko)}</span></span>`;
  }

  DET.readComplete = { items, pick, run, reviewHtml, afterReview, statsHtml, noteHtml, isFresh, KEY, FUNC, speedLabel: "칸당 걸린 시간(7일)" };
})();
