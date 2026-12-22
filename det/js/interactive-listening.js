// Interactive Listening(2026-11-30) — 공식 Question Guide 2026 + 비법서 화면 배치.
//  ① 상황 듣기(자동 1번) → ② Listen and Complete: 상황을 몇 번이든 다시 들으며 「나」의 문장 빈칸 쓰기(철자는 너그럽게, 부분 점수)
//  → ③ Listen and Respond: 상대(교수님·친구)의 말은 한 번만 재생, 내 대답 3개 중 고르기 → 바로 ✓ 표시, 대화가 이어짐
//  → ④ Summarize the Conversation: 75초 안에 대화 요약(완전한 문장, 상황·요지·결말)
//  시계: ②+③이 6분 30초를 함께 씀(엄격, 0초면 남은 문항은 빈 답), ④는 따로 75초.
//  두 목소리: 상대 = them.sex, 나·상황 설명 = 반대 목소리(core/speech.js의 pair). 화면에 말하는 사람 표시.
//  다 풀면 틀린 문항만 힌트(뜻·상대의 말 글자)를 보고 한 번 더(기록·복습은 처음 답 기준). 요약은 점수에 넣지 않고 따로 점검·자기평가.
(function () {
  const { esc, shuffle, toast } = ET.ui;
  const T = () => DET.config.types.il;
  const KEY = (it) => "il:" + it.id;
  const LIMIT = 390000, SUM_LIMIT = 75000;
  const SUM_TARGET = { sents: 3, words: 40 };
  const COPY_RUN = 8; // 이만큼 이어서 대화와 같으면 「그대로 옮김」
  const CRITERIA = [
    { key: "content", name: "내용 (상황·요지·결말)" },
    { key: "own", name: "내 말로 바꿔 쓰기" },
    { key: "grammar", name: "문법·철자·문장부호" }
  ];
  const OPINION = /\b(i think|i believe|in my opinion|i feel|personally|i guess|i agree|i disagree|should have|it would be better)\b/gi;

  // 「새 문항」 표시·검수(2026-12-22, 3판): data/interactive-listening-3.js의 fresh
  const fresh = DET.sets.freshKit({ type: "il", list: () => DET.packs.interactiveListening.fresh || [], setting: "ilChecked" });

  // ── 문제은행 ──
  let cache = null;
  function items() {
    if (cache) return cache;
    cache = DET.packs.interactiveListening.items.map((x) => {
      const meWho = x.them.sex === "f" ? "m" : "f";
      const scenText = x.scen.join(" ");
      const lc = x.lc.map((q) => {
        const si = x.scen.findIndex((s) => s.toLowerCase().includes(q.a.toLowerCase()));
        if (si < 0) console.warn("IL: 빈칸 답이 상황 설명에 없음", x.key, q.a);
        return Object.assign({}, q, { si, full: `${q.pre} ${q.a}${q.post || "."}`.replace(/\s+([.,?!])/g, "$1") });
      });
      return { id: x.key, lv: x.lv, mock: !!x.mock, kind: x.kind, them: x.them, meWho, themWho: x.them.sex, scen: x.scen, scenKo: x.scenKo, scenText, lc, talk: x.talk, end: x.end, sum: x.sum, topic: x.topic };
    });
    return cache;
  }
  const pick = (pid) => DET.sets.pickSet(pid, "il", items().filter((x) => !x.mock), KEY); // mock = 모의고사 전용(2026-12-02)

  // 대화 전체(요약 베끼기 확인·결과 화면 읽기용): [{ who: "them"|"me"|"scen", en, ko }]
  function transcript(it) {
    const out = it.scen.map((en, i) => ({ who: "scen", en, ko: it.scenKo[i] || "" }));
    it.talk.forEach((t) => { if (!t.open) out.push({ who: "them", en: t.t, ko: t.ko }); out.push({ who: "me", en: t.opts[0], ko: t.oko || "" }); });
    out.push({ who: "them", en: it.end.t, ko: it.end.ko });
    return out;
  }

  // ── 요약 점검: 문장 수·단어 수·핵심어·그대로 옮긴 부분·의견 표현 ──
  function checkSummary(it, text) {
    const N = DET.sets.norm;
    const words = N(text).split(" ").filter(Boolean);
    const sents = String(text).replace(/\b(Dr|Mr|Mrs|Ms|Prof)\./g, "$1").split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).length >= 3).length;
    const padded = ` ${N(text)} `;
    const keys = it.sum.keys.map((k) => k.k.some((v) => new RegExp(`\\b${N(v).replace(/ /g, "\\s+")}(s|es|d|ed|ing)?\\b`).test(padded)));
    // 대화의 여덟 낱말 이상을 그대로 이어 쓴 부분(사실·이름을 되풀이하는 짧은 묶음은 괜찮음)
    const G = COPY_RUN;
    const src = N(transcript(it).map((l) => l.en).join(" ")).split(" ");
    const grams = new Set();
    for (let i = 0; i + G <= src.length; i++) grams.add(src.slice(i, i + G).join(" "));
    const hit = words.map(() => false);
    for (let i = 0; i + G <= words.length; i++) if (grams.has(words.slice(i, i + G).join(" "))) for (let k = i; k < i + G; k++) hit[k] = true;
    const copied = [];
    let run = [];
    words.forEach((w, i) => { if (hit[i]) run.push(w); else { if (run.length) copied.push(run.join(" ")); run = []; } });
    if (run.length) copied.push(run.join(" "));
    const opinion = (String(text).match(OPINION) || []).map((s) => s.toLowerCase());
    return { words: words.length, sents, keys, copied, opinion };
  }

  // 소리 막대(장식). playing이면 움직임
  const wave = (playing) => `<span class="wave ${playing ? "on" : ""}" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--h:${30 + ((i * 37) % 60)}%"></i>`).join("")}</span>`;

  // 모의고사(2026-12-02): item을 받아 안내 없이 바로 시작, 다시 풀기 없이 끝, onQ(열쇠, 이름)로 지금 문항을 알림. 돌려줌 { stop }
  function run(root, { pid, onFinish, onQuit, item, mock = false, onQ }) {
    const it = item || pick(pid)[0];
    const noVoice = ET.speech.missingEnglish() || !ET.speech.ok;
    const lcIn = it.lc.map(() => "");
    const lcRes = it.lc.map(() => null);
    const order = it.talk.map((t) => shuffle(t.opts.map((o, i) => ({ t: o, ok: i === 0 }))));
    const lrRes = it.talk.map(() => null);
    let phase = "intro", ended = false, clockT = null, sumT = null, playing = false, heard = false, warned = false;
    let turn = 0, choice = -1, lrShown = false, timeout = false, mainMs = 0;
    let sumText = "", sumMs = 0, sumRes = null;
    let retry = [], ri = 0, rShown = false, rInput = "", rChoice = -1;
    const log = []; // 대화 기록(화면): { who, en, mark }
    let token = 0;

    const themName = esc(it.them.name);
    const speak = (text, who, done) => {
      const my = ++token;
      playing = true; paintPlay();
      ET.speech.say(text, { who, rate: 0.92, onend: () => { if (my !== token) return; playing = false; paintPlay(); if (done) done(); } });
    };
    const stopSpeak = () => { token++; playing = false; ET.speech.stop(); };
    function paintPlay() {
      root.querySelectorAll(".wave").forEach((w) => w.classList.toggle("on", playing));
      const b = root.querySelector('[data-act="replay"]');
      if (b) b.disabled = playing;
    }

    root.innerHTML = `
      <section class="panel intro">
        <p class="eyebrow">${esc(T().name)} · 세트 문제</p>
        <h1>상황을 듣고, 대화하고, 요약하기</h1>
        <ul class="rules">
          <li><b>① 상황 듣기</b> — 시작하면 상황 설명이 한 번 자동으로 나와요. 누가 누구와 무엇 때문에 이야기하는지 잡으세요.</li>
          <li><b>② 듣고 빈칸 채우기</b> — 상황은 <b>몇 번이든 다시 들을 수 있어요.</b> 빈칸은 두세 낱말일 때가 많아요. 철자는 조금 틀려도 괜찮아요.</li>
          <li><b>③ 듣고 대답하기</b> — 먼저 <b>내가 대화를 여는 말</b>을 고르고, 그다음 ${themName}의 말(<b>한 번만 재생</b>)에 이어질 내 대답을 고르세요(보기 5개). 고르면 바로 ✓가 표시되고 대화가 이어져요.</li>
          <li>②+③은 <b>6분 30초</b>를 함께 써요(0초가 되면 남은 문항은 빈 답). <b>④ 요약 쓰기</b>는 따로 <b>75초</b>.</li>
          <li>요약은 완전한 문장 <b>3개</b>(상황 → 요지 → 결말), 대화를 그대로 베끼거나 내 의견을 넣지 않기.</li>
          <li>다 풀면 틀린 문항만 힌트를 보고 한 번 더 풀어요(기록은 처음 답으로). 결과에서 대화 전체를 두 목소리로 다시 들어요.</li>
        </ul>
        ${noVoice ? `<p class="warn-text">⚠ ${esc(ET.speech.NO_EN)} (지금은 말소리 대신 글자로 보여 줘요)</p>` : `<p class="mini muted">🗣 목소리: ${esc(ET.speech.pairName())}</p>`}
        <div class="row center"><button class="btn primary big" data-act="start">시작하기 <kbd>Enter</kbd></button></div>
      </section>`;

    // ── 화면 ──
    function head(label, clockHtml) {
      return `<header class="drill-head">
          <span class="eyebrow">${esc(T().name)}${it.review ? " · 복습" : ""} · ${label} ${mock ? "" : fresh.tag(it.id)}</span>
          <span class="count">${clockHtml}</span>
          <button class="btn ghost small" data-act="quit">그만하기</button>
        </header>`;
    }
    const mainClock = () => `⏱ <b data-role="clock">${DET.sets.clock(clockT ? clockT.left() : LIMIT)}</b> <small>for ${it.lc.length + it.talk.length} questions</small>`;
    const player = (label = "상황 다시 듣기") => `<div class="il-player">${wave(playing)}
        <button class="btn" data-act="replay" ${playing ? "disabled" : ""}>▶ ${label}</button></div>`;
    const who = (w) => (w === "them" ? `<span class="spk">${it.kind === "prof" ? "👩‍🏫" : "🧑‍🎓"} ${themName}</span>` : w === "me" ? `<span class="spk me">🙋 나</span>` : `<span class="spk">📢 상황</span>`);

    function screen() {
      let body = "", foot = "";
      if (phase === "lc") {
        body = `<h2 class="en center-text">Listen to the scenario and then answer questions</h2>
          <p class="mini muted center-text">상황 설명을 듣고, 「나」의 문장 빈칸을 채우세요. 몇 번이든 다시 들을 수 있어요.</p>
          ${player()}
          ${noVoice ? `<p class="il-text en">${esc(it.scenText)}</p>` : ""}
          ${heard ? `<div class="il-lc">${it.lc.map((q, i) => `<label class="il-q"><span class="en q">${esc(q.q)}</span>
              <span class="il-line en">${esc(q.pre)} <input data-lc="${i}" value="${esc(lcIn[i])}" autocomplete="off" autocapitalize="off" spellcheck="false" lang="en">${esc(q.post || ".")}</span></label>`).join("")}</div>`
            : `<p class="center-text muted">🎧 먼저 끝까지 들어 보세요. 다 들으면 문제가 나와요.</p>`}`;
        foot = `<p class="hint left" data-role="nudge">${warned ? "빈칸이 남았어요. 그래도 넘어가려면 한 번 더 누르세요" : "다 쓰면 Enter"}</p>
          <button class="btn primary" data-act="submit" ${heard ? "" : "disabled"}>제출 <kbd>Enter</kbd></button>`;
      } else if (phase === "lr") {
        const opts = order[turn];
        const done = lrShown;
        const opening = !!it.talk[turn].open; // 첫 문항 = 내가 대화를 여는 말(소리 없음, 2026-12-01 실전 3회분 화면)
        body = opening
          ? `<p class="en center-text il-warn">Participate in a conversation about this scenario</p>
          ${player("상황 다시 듣기")}
          <h2 class="en">Pick the best option to start the conversation</h2>
          <p class="mini muted">${themName}에게 내가 먼저 건넬 첫마디를 고르세요.</p>`
          : `<p class="en center-text il-warn">Listen closely! Audio clips only play once.</p>
          <div class="il-chat">${log.map((l) => `<div class="bub ${l.who}">${who(l.who)}<span class="en">${l.html || esc(l.en)}</span></div>`).join("")}
            <div class="bub them now">${who("them")}${wave(playing)}${noVoice || done ? `<span class="en">${esc(it.talk[turn].t)}</span>` : ""}</div></div>
          <h2 class="en">Select the best response</h2>`;
        body += `
          <div class="ir-opts">${opts.map((o, i) => {
            const mark = done ? (o.ok ? " good" : i === choice ? " bad" : "") : "";
            return `<button type="button" class="opt${choice === i ? " on" : ""}${mark}" data-o="${i}" ${done ? "disabled" : ""}><kbd>${i + 1}</kbd><span>${esc(o.t)}</span></button>`;
          }).join("")}</div>`;
        foot = `<span class="mini muted">대답 ${turn + 1} / ${it.talk.length}</span>
          <button class="btn primary" data-act="submit" ${choice >= 0 && !done ? "" : "disabled"}>제출 <kbd>Enter</kbd></button>`;
      } else if (phase === "end") {
        body = `<div class="il-chat">${log.map((l) => `<div class="bub ${l.who}">${who(l.who)}<span class="en">${l.html || esc(l.en)}</span></div>`).join("")}</div>
          <p class="center-text"><b class="en">The conversation is complete</b><br><small>대화가 끝났어요. 다음은 75초 요약 쓰기예요.</small></p>`;
        foot = `<button class="btn primary" data-act="continue" autofocus>CONTINUE <kbd>Enter</kbd></button>`;
      } else if (phase === "sum") {
        body = `<h2 class="en center-text">Write a summary of the conversation you just had</h2>
          <p class="mini muted center-text">완전한 문장 3개: 상황(누구와 무엇) → 요지(무엇을 알게 됐나) → 결말(어떻게 하기로 했나). 대화 베끼기·내 의견은 빼기.</p>
          <textarea class="il-sum en" data-role="sum" rows="7" placeholder="Your response" autocomplete="off" autocapitalize="sentences" spellcheck="false" lang="en">${esc(sumText)}</textarea>
          <p class="mini muted" data-role="wc">${DET.sets.norm(sumText).split(" ").filter(Boolean).length}단어 · 목표 ${SUM_TARGET.words}단어 이상</p>`;
        foot = `<button class="btn primary" data-act="submit">제출 <kbd>Ctrl+Enter</kbd></button>`;
      } else if (phase === "retry") {
        body = retryHtml();
        foot = rShown ? `<button class="btn primary" data-act="next" autofocus>${ri + 1 < retry.length ? "다음 문항" : "결과 보기"} <kbd>Enter</kbd></button>`
          : `<button class="btn primary" data-act="submit">다시 제출 <kbd>Enter</kbd></button>`;
      }
      const label = { lc: "Listen and Complete", lr: "Listen and Respond", end: "Listen and Respond", sum: "Summarize the Conversation", retry: "다시 풀기" }[phase];
      const clock = phase === "sum" ? `⏱ <b data-role="clock">${DET.sets.clock(sumT ? sumT.left() : SUM_LIMIT)}</b> <small>to write</small>`
        : phase === "retry" ? `틀린 문항 ${ri + 1} / ${retry.length}` : mainClock();
      const focusId = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.lc : undefined;
      const caret = document.activeElement && document.activeElement.selectionStart;
      root.innerHTML = `<section class="drill setq il">${head(label, clock)}
          <div class="timebar ${phase === "retry" || phase === "end" ? "off" : ""}" aria-hidden="true"><i></i></div>
          <div class="il-stage">${body}</div>
          <div class="row between">${foot}</div></section>`;
      if (phase === "sum" && sumT) sumT.paint(); else if (clockT) clockT.paint();
      if (focusId !== undefined) { const el = root.querySelector(`[data-lc="${focusId}"]`); if (el) { el.focus(); try { el.setSelectionRange(caret, caret); } catch (e) { /* 무시 */ } } }
      const ta = root.querySelector('[data-role="sum"]');
      if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
      const chat = root.querySelector(".il-chat");
      if (chat) chat.scrollTop = chat.scrollHeight;
      if (onQ) { if (phase === "lc") onQ("lc", "Listen and Complete"); else if (phase === "lr") onQ("lr" + turn, `Listen and Respond ${turn + 1}`); else if (phase === "sum") onQ("sum", "Summarize the Conversation"); }
      const af = root.querySelector("[autofocus]");
      if (af) af.focus();
    }

    // ── 진행 ──
    function start() {
      phase = "lc";
      clockT = DET.sets.timer(root, LIMIT, timeUp);
      screen();
      speak(it.scenText, it.meWho, () => { if (!heard) { heard = true; if (phase === "lc") { screen(); const f = root.querySelector("[data-lc]"); if (f) f.focus(); } } });
      if (noVoice) { heard = true; screen(); }
    }
    function gradeLc(i, typed) {
      const q = it.lc[i];
      return DET.sets.matchWords(typed, [q.a].concat(q.alt || []));
    }
    function submitLc(force) {
      if (!heard) return;
      if (!force && lcIn.some((x) => !x.trim()) && !warned) { warned = true; screen(); return; }
      it.lc.forEach((q, i) => { lcRes[i] = Object.assign({ typed: lcIn[i] }, gradeLc(i, lcIn[i])); });
      stopSpeak();
      phase = "lr"; turn = 0; choice = -1; lrShown = false;
      screen(); playTurn();
    }
    function playTurn() {
      if (phase !== "lr" || it.talk[turn].open) return; // 대화를 여는 말은 소리 없이 고름
      speak(it.talk[turn].t, it.themWho);
    }
    function submitLr() {
      if (choice < 0 || lrShown) return;
      const o = order[turn][choice];
      lrRes[turn] = { pick: o.t, ok: o.ok };
      lrShown = true;
      stopSpeak();
      screen();
      const correct = it.talk[turn].opts[0];
      if (!it.talk[turn].open) log.push({ who: "them", en: it.talk[turn].t });
      log.push({ who: "me", en: correct, html: o.ok ? `✓ ${esc(correct)}` : `<s>${esc(o.t)}</s><br>✓ ${esc(correct)}` });
      setTimeout(() => {
        if (ended || phase !== "lr") return;
        turn++; choice = -1; lrShown = false;
        if (turn >= it.talk.length) return toEnd();
        screen(); playTurn();
      }, o.ok ? 900 : 2200);
    }
    function toEnd() {
      phase = "end";
      if (clockT) { mainMs = clockT.used(); clockT.stop(); }
      log.push({ who: "them", en: it.end.t });
      screen();
      speak(it.end.t, it.themWho);
    }
    function timeUp() {
      if (ended || (phase !== "lc" && phase !== "lr")) return;
      timeout = true; mainMs = LIMIT;
      stopSpeak();
      if (phase === "lc") it.lc.forEach((q, i) => { lcRes[i] = Object.assign({ typed: lcIn[i], timeout: true }, gradeLc(i, lcIn[i])); });
      it.talk.forEach((t, i) => { if (!lrRes[i]) lrRes[i] = { pick: "", ok: false, timeout: true }; });
      toast("6분 30초가 끝났어요. 남은 문항은 빈 답으로 제출하고 요약으로 넘어가요.");
      toSum();
    }
    function toSum() {
      stopSpeak();
      phase = "sum";
      sumT = DET.sets.timer(root, SUM_LIMIT, () => submitSum(true), { lowMs: 15000 });
      screen();
    }
    function submitSum(force) {
      if (phase !== "sum") return;
      if (!force && !sumText.trim()) { toast("한 문장이라도 써 보세요. 비우지 말고 답하기!"); return; }
      sumMs = sumT ? sumT.used() : SUM_LIMIT;
      if (sumT) sumT.stop();
      if (force) toast("75초가 끝나 쓴 데까지 제출했어요.");
      sumRes = checkSummary(it, sumText);
      retry = [];
      it.lc.forEach((q, i) => { if (!lcRes[i].ok) retry.push({ kind: "lc", i }); });
      it.talk.forEach((t, i) => { if (!lrRes[i].ok) retry.push({ kind: "lr", i }); });
      if (!retry.length || mock) return finish(false);
      phase = "retry"; ri = 0; rShown = false; rInput = ""; rChoice = -1;
      screen();
    }

    // ── 다시 풀기 ──
    function retryHtml() {
      const r = retry[ri];
      if (r.kind === "lc") {
        const q = it.lc[r.i];
        const res = rShown ? gradeLc(r.i, rInput) : null;
        return `<p class="qname"><b>Listen and Complete</b> <small>다시 쓰기</small></p>
          ${player()}
          <label class="il-q"><span class="en q">${esc(q.q)}</span>
            <span class="il-line en">${esc(q.pre)} <input data-ri value="${esc(rInput)}" autocomplete="off" spellcheck="false" lang="en" ${rShown ? "disabled" : ""}>${esc(q.post || ".")}</span></label>
          <p class="hintko">💡 뜻: ${esc(q.ko || "")} · 처음 답: ${lcRes[r.i].typed ? esc(lcRes[r.i].typed) : "(빈 답)"} · 첫 글자 「${esc(q.a[0])}」</p>
          ${rShown ? `<div class="fb-msg ${res.ok ? "ok" : "fix"}"><p>${res.ok ? "✓ 다시 써서 맞혔어요." : `정답: <b>${esc(q.a)}</b>`}</p></div>` : ""}`;
      }
      const t = it.talk[r.i];
      const opts = order[r.i];
      return `<p class="qname"><b>Listen and Respond</b> <small>다시 고르기 — 이번에는 글자와 뜻을 보며</small></p>
        ${t.open ? `<p class="en"><b>Pick the best option to start the conversation</b></p><p class="hintko">💡 상황: ${esc(it.scenKo.join(" "))}</p>`
          : `<div class="bub them">${who("them")}<span class="en">${esc(t.t)}</span> ${ET.speech.btn(t.t, "🔊", "다시 듣기", "ib", it.themWho)}</div>
        <p class="hintko">💡 ${esc(t.ko)}</p>`}
        <div class="ir-opts">${opts.map((o, i) => {
          const mark = rShown ? (o.ok ? " good" : i === rChoice ? " bad" : "") : "";
          return `<button type="button" class="opt${rChoice === i ? " on" : ""}${mark}" data-o="${i}" ${rShown ? "disabled" : ""}><kbd>${i + 1}</kbd><span>${esc(o.t)}</span></button>`;
        }).join("")}</div>
        ${rShown ? `<div class="fb-msg ${opts[rChoice].ok ? "ok" : "fix"}"><p>${opts[rChoice].ok ? "✓ 다시 골라 맞혔어요." : "정답을 확인해요."} ${t.why ? esc(t.why) : ""}</p></div>` : ""}`;
    }
    function submitRetry() {
      const r = retry[ri];
      if (rShown) return;
      if (r.kind === "lc") { if (!rInput.trim()) return toast("한 번 써 보세요."); lcRes[r.i].retry = gradeLc(r.i, rInput).ok; }
      else { if (rChoice < 0) return; lrRes[r.i].retry = order[r.i][rChoice].ok; }
      stopSpeak();
      rShown = true; screen();
    }
    function nextRetry() { ri++; rShown = false; rInput = ""; rChoice = -1; if (ri >= retry.length) return finish(false); screen(); }

    // ── 끝 ──
    function finish(quit) {
      if (ended) return;
      ended = true;
      stopSpeak();
      if (clockT) clockT.stop();
      if (sumT) sumT.stop();
      document.removeEventListener("keydown", onKey);
      if (quit) return onQuit(null); // 세트를 다 풀지 않았으면 기록하지 않음
      const n = it.lc.length + it.talk.length;
      const nOk = lcRes.filter((r) => r.ok).length + lrRes.filter((r) => r.ok).length;
      const lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
      lv[it.lv] = [n, nOk];
      const wordbook = [];
      it.lc.forEach((q, i) => { if (!lcRes[i].ok) wordbook.push({ en: q.full, ko: q.ko }); });
      it.talk.forEach((t, i) => { if (!lrRes[i].ok) wordbook.push({ en: t.opts[0], ko: t.oko }); });
      const rec = { id: "s" + Date.now().toString(36), date: ET.ui.today(), at: new Date().toISOString(), type: "il", setId: it.id, lv: it.lv,
        summary: sumText, words: sumRes.words, sents: sumRes.sents, keys: sumRes.keys.filter(Boolean).length, keysN: sumRes.keys.length,
        copied: sumRes.copied.length, opinion: sumRes.opinion.length, sumMs: Math.round(sumMs), score: [nOk, n] };
      DET.store.addSet(pid, rec);
      const answer = { item: it, ok: nOk === n, nOk, n, lc: lcRes, lr: lrRes, order: order.map((o) => o.map((x) => x.t)), sum: Object.assign({ text: sumText, ms: sumMs }, sumRes), recId: rec.id, ms: mainMs, timeout, wordbook };
      onFinish({ type: "il", n, ok: nOk, msSum: mainMs, ms: mainMs / n, lv, answers: [answer], unit: "점", msLabel: "문항당 걸린 시간" });
    }

    // ── 입력 ──
    function onKey(e) {
      if (ended || e.altKey || e.metaKey) return;
      if (phase === "intro") { if (e.key === "Enter") { e.preventDefault(); start(); } return; }
      const inText = e.target && e.target.closest && e.target.closest("textarea");
      if (e.key === "Enter" && !e.repeat) {
        if (phase === "sum") { if (e.ctrlKey) { e.preventDefault(); submitSum(false); } return; }
        if (inText) return;
        e.preventDefault();
        if (phase === "lc") submitLc(false);
        else if (phase === "lr") submitLr();
        else if (phase === "end") toSum();
        else if (phase === "retry") { if (rShown) nextRetry(); else submitRetry(); }
        return;
      }
      if (e.ctrlKey || inText || (e.target && e.target.closest && e.target.closest("input"))) return;
      const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
      if (m) { e.preventDefault(); chooseOpt(+m[1] - 1); }
    }
    function chooseOpt(i) {
      if (phase === "lr" && !lrShown && i < order[turn].length) { choice = i; screen(); }
      else if (phase === "retry" && !rShown && retry[ri].kind === "lr" && i < order[retry[ri].i].length) { rChoice = i; screen(); }
    }
    document.addEventListener("keydown", onKey);

    // 한글이 들어오면 지우고 알려 줌(한/영 키), 붙여넣기 막기(요약)
    const HANGUL = /[ㄱ-ㆎ가-힣]/g;
    root.addEventListener("input", (e) => {
      const el = e.target;
      if (HANGUL.test(el.value)) { el.value = el.value.replace(HANGUL, ""); toast("한글이 들어갔어요. 한/영 키를 눌러 영어로 바꿔 주세요."); }
      if (el.dataset.lc !== undefined) { lcIn[+el.dataset.lc] = el.value; if (warned) { warned = false; const n = root.querySelector('[data-role="nudge"]'); if (n) n.textContent = "다 쓰면 Enter"; } }
      else if (el.dataset.ri !== undefined) rInput = el.value;
      else if (el.dataset.role === "sum") { sumText = el.value; const wc = root.querySelector('[data-role="wc"]'); if (wc) wc.textContent = `${DET.sets.norm(sumText).split(" ").filter(Boolean).length}단어 · 목표 ${SUM_TARGET.words}단어 이상`; }
    });
    root.addEventListener("paste", (e) => { if (e.target.dataset && e.target.dataset.role === "sum") { e.preventDefault(); toast("요약은 직접 써야 해요(붙여넣기 막힘)."); } });
    root.addEventListener("click", (e) => {
      const o = e.target.closest("[data-o]");
      if (o) return chooseOpt(+o.dataset.o);
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act;
      if (act === "start" && phase === "intro") start();
      else if (act === "replay" && !playing) speak(it.scenText, it.meWho, () => { if (!heard) { heard = true; screen(); } });
      else if (act === "submit") {
        if (phase === "lc") submitLc(false); else if (phase === "lr") submitLr(); else if (phase === "sum") submitSum(false); else if (phase === "retry") submitRetry();
      } else if (act === "continue") toSum();
      else if (act === "next") nextRetry();
      else if (act === "quit") finish(true);
    });
    if (mock) start();
    return { stop: () => finish(true) };
  }

  // ── 결과 화면(2026-11-30): 대화 전체(두 목소리 🔊·⭐·번역) + 문항별 내 답·정답·근거 + 요약은 모범 답과 나란히·점검·자기평가 ──
  function reviewHtml(result) {
    const a = result.answers[0];
    const it = a.item;
    const WB = DET.wordbook;
    const L = DET.sets.lineHtml;
    const star = (en, ko) => (WB ? WB.starBtn(WB.entry.ilLine(en, ko)) : "");
    const themLabel = `${it.kind === "prof" ? "👩‍🏫" : "🧑‍🎓"} ${esc(it.them.name)}`;
    const lines = transcript(it).map((l) => L({
      en: l.en, ko: l.ko, star: star(l.en, l.ko),
      who: l.who === "them" ? it.themWho : it.meWho,
      label: l.who === "them" ? themLabel : l.who === "me" ? "🙋 나" : "📢 상황", cls: `il-${l.who}`
    })).join("");
    const mark = (r) => (r.ok ? `<span class="okm">✓</span>` : r.retry ? `<span class="fixm">처음엔 틀림 → 다시 풀어 맞힘</span>` : `<span class="fixm">${r.timeout ? "시간 끝" : "틀림"}</span>`);
    const lc = it.lc.map((q, i) => {
      const r = a.lc[i];
      return `<li class="${r.ok ? "ok" : "fix"} para"><div class="phead"><b class="en">${esc(q.q)}</b>${mark(r)}</div>
        <p class="en">${esc(q.pre)} ${r.ok ? `<b class="good">${esc(r.typed)}</b>` : `${r.typed ? `<s>${esc(r.typed)}</s> → ` : "(빈 답) → "}<b class="bad">${esc(q.a)}</b>`}${esc(q.post || ".")}
          ${r.ok ? "" : `<small>· 맞은 정도 ${Math.round(r.score * 100)}%</small>`} ${star(q.full, q.ko)}</p>
        ${q.si >= 0 ? `<blockquote class="evq"><span class="en">${esc(it.scen[q.si])}</span> ${ET.speech.btn(it.scen[q.si], "🔊", "읽어 주기", "ib", it.meWho)}<small>${esc(it.scenKo[q.si] || "")}</small></blockquote>` : ""}</li>`;
    }).join("");
    const lr = it.talk.map((t, i) => {
      const r = a.lr[i];
      return `<li class="${r.ok ? "ok" : "fix"} para"><div class="phead"><span class="en">${t.open ? "🙋 대화 시작 (Pick the best option to start the conversation)" : `${themLabel}: ${esc(t.t)}`}</span>${mark(r)}</div>
        ${r.ok ? "" : `<p class="mine">내 답: ${r.pick ? `<s>${esc(r.pick)}</s>` : "(빈 답)"}</p>`}
        <p class="en">정답: <b class="good">${esc(t.opts[0])}</b> ${ET.speech.btn(t.opts[0], "🔊", "읽어 주기", "ib", it.meWho)} <small>${esc(t.oko || "")}</small></p>
        ${t.why ? `<p class="why">💡 ${esc(t.why)}</p>` : ""}</li>`;
    }).join("");
    const s = a.sum;
    const keyList = it.sum.keys.map((k, i) => `<span class="${s.keys[i] ? "good-t" : "fix-t"}">${s.keys[i] ? "✓" : "✗"} ${esc(k.ko)} <small class="en">(${esc(k.k[0])})</small></span>`).join("");
    const rec = DET.store.setsOf(DET.store.lastProfile()).find((x) => x.id === a.recId) || {};
    const self = rec.self || {};
    return `<div class="set-review ${DET.sets.hideTr() ? "hide-tr" : ""}">
      <h3>${a.ok ? "모든 문항을 맞혔어요 👏" : `다시 볼 문항 ${a.n - a.nOk}개 <small>— 이 세트는 내일 다시 나와요</small>`}
        <small>· ${DET.config.levels[it.lv]} · ${it.kind === "prof" ? "학생–교수" : "학생–학생"} · ${esc(it.topic || "")}${a.timeout ? " · 시간 끝" : ""}</small> ${fresh.tag(it.id)}${fresh.button(it.id)}</h3>

      <h3>④ 대화 요약 <small>— 점수에는 넣지 않고 따로 점검해요</small></h3>
      <div class="sum-grid">
        <div class="sum-col"><p class="eyebrow">내 요약 · ${s.words}단어 · ${s.sents}문장 · ${Math.round(s.ms / 1000)}초</p>
          <p class="mytext en">${s.text ? esc(s.text) : "(쓰지 않음)"}</p></div>
        <div class="sum-col model-col"><p class="eyebrow">모범 요약 ${ET.speech.btn(it.sum.model, "🔊", "모범 요약 읽기", "ib", it.meWho)}</p>
          <p class="model">${esc(it.sum.model)}</p><p class="rc-tr">${esc(it.sum.ko || "")}</p></div>
      </div>
      <ul class="checks">
        <li class="${s.sents >= SUM_TARGET.sents ? "ok" : "fix"}">문장 수 <b>${s.sents}</b> / 목표 ${SUM_TARGET.sents} — 상황 → 요지 → 결말</li>
        <li class="${s.words >= SUM_TARGET.words ? "ok" : "fix"}">단어 수 <b>${s.words}</b> / 목표 ${SUM_TARGET.words}+</li>
        <li class="${s.keys.every(Boolean) ? "ok" : "fix"}">핵심 내용 ${s.keys.filter(Boolean).length}/${s.keys.length}: ${keyList}</li>
        <li class="${s.copied.length ? "fix" : "ok"}">${s.copied.length ? `대화를 그대로 옮긴 부분 ${s.copied.length}곳: ${s.copied.slice(0, 3).map((c) => `<span class="en">「${esc(c)}」</span>`).join(" ")} — 내 말로 바꿔 써 보세요` : "대화를 그대로 베끼지 않았어요"}</li>
        <li class="${s.opinion.length ? "fix" : "ok"}">${s.opinion.length ? `의견 표현 ${esc(s.opinion.join(", "))} — 요약에는 사실만` : "의견 없이 사실만 썼어요"}</li>
      </ul>
      <div class="selfeval" data-rec="${esc(a.recId)}"><p class="mini"><b>자기평가</b> (1~5) — 모범 요약과 견주어 보고 눌러 주세요</p>
        ${CRITERIA.map((c) => `<div class="crit"><span>${esc(c.name)}</span><div class="scale">${[1, 2, 3, 4, 5].map((v) => `<button type="button" class="ib ${self[c.key] === v ? "on" : ""}" data-self="${c.key}" data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}</div>
      <details class="mini"><summary>요약 문장 틀 보기</summary>
        <p class="en">In this conversation, I talked with [누구] about [무엇]. / [누구] explained that [요지]. / In the end, I decided to [결말].</p>
        <p class="muted">틀은 뼈대만 쓰고, 내용은 매번 내 말로 바꿔 써요.</p></details>

      <h3>② 듣고 빈칸 채우기</h3><ul class="review">${lc}</ul>
      <h3>③ 듣고 대답하기</h3><ul class="review">${lr}</ul>
      <h3>대화 전체 <small>· 두 목소리로 다시 듣기</small></h3>
      ${DET.sets.toolsHtml()}
      <ol class="rc-sents il-script">${lines}</ol>
    </div>`;
  }

  // 검수 화면(2026-12-22): 풀지 않고 상황·대화·보기·정답·해설·모범 요약을 한 번에. app.js freshPage가 그림
  function checkHtml(it) {
    const themLabel = `${it.kind === "prof" ? "👩‍🏫" : "🧑‍🎓"} ${esc(it.them.name)}`;
    const line = (en, ko, who, label, cls) => DET.sets.lineHtml({ en, ko, who, label, cls });
    const lines = (list) => `<ol class="rc-sents il-script">${list.join("")}</ol>`;
    return `<div class="set-review il-check ${DET.sets.hideTr() ? "hide-tr" : ""}">
      <h2>${esc(it.topic)} ${fresh.tag(it.id)}${fresh.button(it.id)}</h2>
      <p class="mini muted">${DET.config.levels[it.lv]} · ${it.kind === "prof" ? "학생–교수" : "학생–학생"} · 상대 ${esc(it.them.name)} · ${it.mock ? "모의고사 전용" : "훈련용"}</p>
      ${DET.sets.toolsHtml()}
      <h3>① 상황</h3>
      ${lines(it.scen.map((s, i) => line(s, it.scenKo[i], it.meWho, "📢 상황", "il-scen")))}
      <h3>② 듣고 빈칸 채우기</h3>
      <ul class="review">${it.lc.map((q) => `<li class="para"><div class="phead"><b class="en">${esc(q.q)}</b></div>
        <p class="en">${esc(q.pre)} <b class="good">${esc(q.a)}</b>${esc(q.post || ".")}${q.alt ? ` <small>(${q.alt.map(esc).join(" · ")}도 정답)</small>` : ""}</p><p class="rc-tr">${esc(q.ko)}</p></li>`).join("")}</ul>
      <h3>③ 듣고 대답하기</h3>
      <ul class="review">${it.talk.map((t, i) => `<li class="para"><div class="phead"><b>${i + 1}. ${t.open ? "🙋 내가 대화를 여는 말" : "상대의 말에 이어질 대답"}</b></div>
        ${t.open ? "" : lines([line(t.t, t.ko, it.themWho, themLabel, "il-them")])}
        <ul class="ck-opts en">${t.opts.map((o, k) => `<li class="${k ? "" : "ok"}">${k ? "" : "✓ "}${esc(o)}</li>`).join("")}</ul>
        <p class="rc-tr">${esc(t.oko)}</p><p class="why">💡 ${esc(t.why)}</p></li>`).join("")}</ul>
      ${lines([line(it.end.t, it.end.ko, it.themWho, `${themLabel} (마지막 말)`, "il-them")])}
      <h3>④ 모범 요약 ${ET.speech.btn(it.sum.model, "🔊", "모범 요약 읽기", "ib", it.meWho)}</h3>
      <p class="model">${esc(it.sum.model)}</p><p class="rc-tr">${esc(it.sum.ko)}</p>
      <p class="mini">핵심 내용: ${it.sum.keys.map((k) => `${esc(k.ko)} <small class="en">(${k.k.map(esc).join(", ")})</small>`).join(" · ")}</p>
    </div>`;
  }
  function afterReview(root) {
    DET.sets.reviewTools(root);
    const box = root.querySelector(".selfeval");
    if (!box) return;
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-self]");
      if (!b) return;
      const pid = DET.store.lastProfile();
      const rec = DET.store.setsOf(pid).find((x) => x.id === box.dataset.rec);
      if (!rec) return;
      const self = Object.assign({}, rec.self || {}, { [b.dataset.self]: +b.dataset.v });
      DET.store.updateSet(pid, rec.id, { self });
      box.querySelectorAll(`[data-self="${b.dataset.self}"]`).forEach((x) => x.classList.toggle("on", x === b));
    });
  }

  // 기록 화면: 최근 5세트 요약 통계
  function statsHtml(pid) {
    const check = fresh.statsHtml(items());
    const list = DET.store.setsOf(pid).filter((x) => x.type === "il").slice(-5);
    if (!list.length) return check;
    const avg = (f) => Math.round(list.reduce((a, x) => a + f(x), 0) / list.length);
    const selfs = list.map((x) => x.self).filter(Boolean);
    const sv = selfs.length ? (selfs.reduce((a, o) => a + Object.values(o).reduce((p, q) => p + q, 0) / Object.values(o).length, 0) / selfs.length).toFixed(1) : "-";
    return `<p class="mini">요약(최근 ${list.length}세트): 평균 <b>${avg((x) => x.words)}</b>단어 · ${avg((x) => x.sents)}문장 · 핵심 내용 ${avg((x) => (x.keysN ? (x.keys / x.keysN) * 100 : 0))}% · 베낀 곳 있음 ${list.filter((x) => x.copied).length}회 · 자기평가 ${sv}</p>${check}`;
  }

  function noteHtml(it) {
    return `<span class="w">${esc(it.topic || it.id)}</span><span class="ex"><span class="ko">${DET.config.levels[it.lv]} · ${it.kind === "prof" ? "학생–교수" : "학생–학생"} · ${esc(it.them.name)}</span></span>`;
  }

  DET.interactiveListening = { items, pick, run, reviewHtml, afterReview, checkHtml, statsHtml, isFresh: fresh.isFresh, noteHtml, KEY, CRITERIA, checkSummary, speedLabel: "문항당 걸린 시간(7일)" };
})();
