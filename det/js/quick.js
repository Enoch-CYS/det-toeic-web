// 5분 빠른 한 판(2026-12-02, 핸드폰 첫 화면) — 산타 앱처럼 한 화면에 한 문제, 큰 단추, 누르면 바로 채점·짧은 칭찬.
//  20문제 = RS 8(진짜/가짜, 5초) · FB 4(빈칸 단어 보기 4개) · 기출 단어 4(예문 빈칸 보기 4개) · IL 4(상대의 말 듣고 대답 고르기)
//  (사용자 결정 2026-12-02: 20문제 고정, 핸드폰에서는 FB·기출도 「보기 고르기」 — 철자 쓰기는 컴퓨터 훈련이 맡음)
//  오답 처리 원칙: 기록·복습 일정은 처음 답 기준. 틀리면 힌트를 보고 한 번 더 고를 기회(RS는 둘 중 하나라 해설만).
//  기록: RS·FB = app.js의 save(결과, "quick") → 문제별 1·3·7일 복습·하루 통계·단어장이 훈련과 같이 쌓임
//        기출 = DET.examWords.record/closeRound(기출 단어 기록), IL 대답 = 문제별 상태 "ilr:<세트>:<번호>"
//        한 판 요약 = store quick.<pid> (지난번과 비교 칭찬)
(function () {
  const { esc, today, shuffle, pct, sec } = ET.ui;
  const S = () => DET.store;
  const PLAN = "RRFEIRRFEIRRFEIRRFEI"; // R=RS F=FB E=기출 I=IL → 8·4·4·4
  const NAME = { rs: "진짜 단어 고르기", fb: "빈칸 단어", ew: "기출 단어", il: "듣고 대답하기" };
  const RS_MS = 5000;
  const ilKey = (q) => `ilr:${q.set.id}:${q.i}`;

  // ── 문제 만들기 ──
  // 보기 3개: 같은 첫 글자·비슷한 길이를 먼저(눈으로 헷갈릴 만한 것), 모자라면 아무 단어
  function distract(answer, pool, n = 3) {
    const a = answer.toLowerCase();
    // 같은 낱말의 다른 꼴(belong·belongs, decide·decided)은 둘 다 맞을 수 있어 뺌
    const stem = (w) => w.replace(/(ies|es|s|ed|ing|ly|er|est)$/, "").slice(0, Math.max(4, w.length - 3));
    const sameWord = (w) => w.startsWith(stem(a)) || a.startsWith(stem(w));
    const uniq = Array.from(new Set(pool.map((w) => w.toLowerCase()))).filter((w) => w !== a && !w.includes(" ") && !sameWord(w));
    const score = (w) => (w[0] === a[0] ? 0 : 2) + Math.min(2, Math.abs(w.length - a.length) / 2) + Math.random();
    return uniq.sort((x, y) => score(x) - score(y)).slice(0, n);
  }
  function ilTurns(pid, n) {
    const st = S().itemsOf(pid), t = today();
    const sets = DET.interactiveListening.items().filter((x) => !x.mock);
    const all = [];
    sets.forEach((set) => set.talk.forEach((tk, i) => { if (!tk.open) all.push({ set, i, tk }); }));
    const due = all.filter((q) => ET.srs.isDue(st[ilKey(q)], t));
    const fresh = shuffle(all.filter((q) => !st[ilKey(q)]));
    const old = all.filter((q) => st[ilKey(q)] && !ET.srs.isDue(st[ilKey(q)], t)).sort((a, b) => (st[ilKey(a)].last || "").localeCompare(st[ilKey(b)].last || ""));
    const out = [], used = new Set();
    for (const q of shuffle(due).concat(fresh, old)) {
      if (out.length >= n) break;
      if (used.has(q.set.id)) continue; // 한 판에 같은 대화는 한 번
      used.add(q.set.id); out.push(q);
    }
    return out;
  }
  function build(pid) {
    const rs = DET.readSelect.pick(pid, 8);
    // FB 보기: 화면에 보이는 앞 글자로 시작하는 단어만 보기로(앞 글자만 보고 답이 드러나지 않게).
    //  같은 앞 글자 단어가 3개 모자라면 앞 글자를 한 글자로 줄이고, 그래도 모자라면 앞 글자를 숨김
    const vocab = Array.from(new Set(DET.fillBlanks.items().map((x) => x.word)
      .concat(DET.examWords.items().filter((x) => !x.phrase).map((x) => x.w), DET.readSelect.items().filter((x) => x.real).map((x) => x.w))
      .map((w) => w.toLowerCase()).filter((w) => /^[a-z]+$/.test(w))));
    const fb = DET.fillBlanks.pick(pid, 4).map((it) => {
      const word = it.word.toLowerCase();
      let pre = it.prefix.toLowerCase(), wrong = [];
      for (const p of [pre, pre.slice(0, 1), ""]) {
        wrong = distract(word, vocab.filter((w) => w.startsWith(p) && w !== word));
        if (wrong.length >= 3) { pre = p; break; }
      }
      return { kind: "fb", it, pre, opts: shuffle([word].concat(wrong)), answer: word };
    });
    const ewAll = DET.examWords.items().filter((x) => !x.phrase);
    const ew = DET.examWords.pick(pid, 4).map((q) => q.it).filter((it) => !it.phrase).map((it) => {
      const g = it.parts.find((p) => p.g).g;
      const same = ewAll.filter((x) => x.pos === it.pos && x.id !== it.id && Math.abs(x.lv - it.lv) <= 1).map((x) => x.w);
      return { kind: "ew", it, gap: g, opts: shuffle([g.toLowerCase()].concat(distract(g, same.length >= 3 ? same : ewAll.map((x) => x.w)))), answer: g.toLowerCase() };
    });
    const il = ilTurns(pid, 4).map((q) => {
      const opts = q.tk.opts.map((t, k) => ({ t, ok: k === 0 }));
      return { kind: "il", q, opts: shuffle([opts[0]].concat(shuffle(opts.slice(1)).slice(0, 3))) };
    });
    const bag = { R: rs.map((it) => ({ kind: "rs", it })), F: fb, E: ew, I: il };
    const list = [];
    Array.from(PLAN).forEach((c) => { const x = bag[c].shift(); if (x) list.push(x); });
    Object.values(bag).forEach((rest) => list.push(...rest)); // 혹시 남으면 뒤에
    return list;
  }

  // ── 저장 ──
  const lvBox = () => ({ 1: [0, 0], 2: [0, 0], 3: [0, 0] });
  function saveAll(pid, done, save) {
    const t = today();
    ["rs", "fb"].forEach((type) => {
      const a = done.filter((x) => x.kind === type);
      if (!a.length) return;
      const lv = lvBox();
      let ok = 0, msSum = 0;
      const answers = a.map((x) => {
        lv[x.it.lv][0]++; if (x.ok) { lv[x.it.lv][1]++; ok++; } msSum += x.ms;
        return type === "rs" ? { item: x.it, said: x.said, ok: x.ok, ms: x.ms, timeout: x.timeout } : { item: x.it, ok: x.ok, ms: x.ms, quick: true };
      });
      save({ type, n: a.length, ok, msSum, ms: msSum / a.length, lv, answers });
    });
    const ew = done.filter((x) => x.kind === "ew");
    ew.forEach((x) => DET.examWords.record(pid, x.it, x.ok));
    if (ew.length) DET.examWords.closeRound(pid, ew.length, ew.filter((x) => x.ok).length);
    const il = done.filter((x) => x.kind === "il");
    if (il.length) {
      const items = S().itemsOf(pid);
      il.forEach((x) => { const k = ilKey(x.q); items[k] = ET.srs.answer(items[k], x.ok, t); });
      S().saveItems(pid, items);
    }
    const parts = {};
    done.forEach((x) => { const p = (parts[x.kind] = parts[x.kind] || [0, 0]); p[0]++; if (x.ok) p[1]++; });
    const ok = done.filter((x) => x.ok).length;
    const ms = done.reduce((a, x) => a + x.ms, 0) / (done.length || 1);
    const prev = S().quickOf(pid).slice(-1)[0] || null;
    const entry = { date: t, at: new Date().toISOString(), n: done.length, ok, ms: Math.round(ms), parts };
    S().addQuick(pid, entry);
    return { entry, prev };
  }

  // ── 첫 화면 카드 ──
  function summary(pid) {
    const list = S().quickOf(pid);
    const t = today();
    const todayList = list.filter((x) => x.date === t);
    return { total: list.length, today: todayList.length, last: list[list.length - 1] || null };
  }
  function cardHtml(pid, { hero = false } = {}) {
    const sm = summary(pid);
    const last = sm.last;
    return `<section class="panel quick-card ${hero ? "hero" : ""}">
      <p class="eyebrow">5분 빠른 한 판 · 20문제${sm.today ? ` · 오늘 ${sm.today}판` : ""}</p>
      <h2>${hero ? "한 화면에 한 문제, 톡톡 눌러 5분" : "핸드폰처럼 빠르게 한 판"}</h2>
      <p class="muted">진짜 단어 8 · 빈칸 단어 4 · 기출 단어 4 · 듣고 대답 4 — 누르면 바로 채점, 틀린 것은 1·3·7일 뒤 다시 나와요.${last ? ` 지난번 <b class="accent">${last.ok}/${last.n}</b>.` : ""}</p>
      <div class="row"><button class="btn primary big quick-go" data-act="quick" ${hero ? "autofocus" : ""}>⚡ ${sm.today ? "한 판 더" : "빠른 한 판 시작"}</button></div>
    </section>`;
  }

  // ── 해설 한 덩어리(문제 뒤 피드백·결과 화면 공통, 2026-12-03 사용자 요청) ──
  //  모든 문항에 영어 문장(보통 글씨) + 🔊 + 한글 해석. 정답 문장도 같은 모양.
  const say = (t, who) => ET.speech.btn(t, "🔊", "읽어 주기", "ib", who || "");
  const sentLine = (en, ko, who, label) => `<p class="q-line">${label ? `<span class="q-tag">${label}</span>` : ""}${say(en, who)} <span class="en">${esc(en)}</span>${ko ? `<span class="ko">${esc(ko)}</span>` : ""}</p>`;
  function explain(x) {
    const it = x.it;
    if (x.kind === "rs") {
      if (it.real) return `<p class="q-word-line"><b>${esc(it.w)}</b> ${say(it.w)} <span class="ko">진짜 · ${esc(it.pos ? it.pos + " " : "")}${esc(it.ko)}</span></p>${it.ex ? sentLine(it.ex, it.exKo) : ""}`;
      if (it.like) return `<p class="q-word-line"><s>${esc(it.w)}</s> → <b class="good">${esc(it.like)}</b> ${say(it.like)} <span class="ko">가짜 · 바른 ${it.kind === "form" ? "꼴" : "철자"}${it.likeKo ? ` — ${esc(it.likeKo)}` : ""}</span></p>${it.why ? `<p class="q-why">${esc(it.why)}</p>` : ""}`;
      return `<p class="q-word-line"><s>${esc(it.w)}</s> <span class="ko">가짜 — 영어에 없는 단어</span></p>${it.why ? `<p class="q-why">${esc(it.why)}</p>` : ""}`;
    }
    if (x.kind === "fb") return `<p class="q-word-line"><b>${esc(it.word)}</b> ${say(it.word)} <span class="ko">${esc(it.ko || "")}</span></p>${sentLine(it.before + it.word + it.after, it.tr)}`;
    if (x.kind === "ew") return `<p class="q-word-line"><b>${esc(it.w)}</b> ${say(it.w)} <span class="ko">${esc(it.ko)}</span></p>${sentLine(it.plain, it.exKo)}`;
    const { set, tk } = x.q;
    return sentLine(tk.t, tk.ko, set.themWho, "상대") + sentLine(tk.opts[0], tk.oko, set.meWho || "", "정답");
  }
  // 피드백에서 저절로 읽을 글(fb·ew = 문장, rs 진짜 = 단어, il = 정답 대답)
  function autoText(x) {
    if (x.kind === "fb") return [x.it.before + x.it.word + x.it.after];
    if (x.kind === "ew") return [x.it.plain];
    if (x.kind === "il") return [x.q.tk.opts[0], x.q.set.meWho || ""];
    return null;
  }

  // ── 진행 ──
  function run(root, { pid, save, onHome, onAgain }) {
    const list = build(pid);
    const done = [];
    let idx = -1, phase = "ask", startAt = 0, timer = null, raf = null, advT = null, tries = 0, firstWrong = null, ended = false, auto = false;
    const cur = () => list[idx];
    const noVoice = () => ET.speech.missingEnglish() || !ET.speech.ok;

    function clearTimers() { clearTimeout(timer); clearTimeout(advT); cancelAnimationFrame(raf); }
    function close() { ended = true; clearTimers(); ET.speech.stop(); document.removeEventListener("keydown", onKey); }

    function head() {
      const dots = list.map((x, i) => {
        const d = done[i];
        return `<i class="${i === idx ? "now" : d ? (d.ok ? "ok" : "fix") : ""}"></i>`;
      }).join("");
      return `<header class="q-head">
        <button class="btn ghost small" data-q="quit" aria-label="그만하기">✕</button>
        <div class="q-dots" aria-hidden="true">${dots}</div>
        <span class="count">${idx + 1}/${list.length}</span>
      </header>`;
    }
    const optBtn = (label, i, extra = "") => `<button class="btn q-opt ${extra}" data-q="opt" data-i="${i}"><span class="k">${i + 1}</span><span class="t">${label}</span></button>`;

    function body(x) {
      if (x.kind === "rs") {
        return `<p class="q-label">진짜 영어 단어일까요?</p>
          <div class="timebar" aria-hidden="true"><i></i></div>
          <div class="q-word word-box"><span class="word">${esc(x.it.w)}</span></div>
          <div class="q-yn"><button class="btn q-opt" data-q="yn" data-v="1">진짜</button><button class="btn q-opt" data-q="yn" data-v="0">가짜</button></div>`;
      }
      if (x.kind === "fb") {
        const it = x.it;
        return `<p class="q-label">빈칸에 들어갈 단어는?</p>
          <p class="q-sent">${esc(it.before)}<span class="q-gap">${esc(x.pre)}<u>${"_".repeat(Math.max(3, it.word.length - x.pre.length))}</u></span>${esc(it.after)}</p>
          <div class="q-opts">${x.opts.map((w, i) => optBtn(esc(w), i)).join("")}</div>`;
      }
      if (x.kind === "ew") {
        const it = x.it;
        const sent = it.parts.map((p) => (p.t != null ? esc(p.t) : `<span class="q-gap"><u>＿＿＿＿</u></span>`)).join("");
        return `<p class="q-label">기출 단어 · 빈칸에 알맞은 단어는?</p>
          <p class="q-sent">${sent}</p>
          <div class="q-opts">${x.opts.map((w, i) => optBtn(esc(w), i)).join("")}</div>`;
      }
      const { set, i, tk } = x.q;
      const prevMe = i > 0 ? set.talk[i - 1].opts[0] : "";
      const role = set.kind === "prof" ? "교수님" : "친구";
      return `<p class="q-label">듣고 대답하기 · ${esc(set.topic)}</p>
        <div class="q-talk">
          ${prevMe ? `<p class="me"><small>나</small> ${esc(prevMe)}</p>` : ""}
          <p class="them"><small>${esc(set.them.name || role)} (${role})</small>
            ${noVoice() ? esc(tk.t) : `<button class="btn ghost small" data-q="replay">🔊 다시 듣기</button>`}</p>
        </div>
        <div class="q-opts long">${x.opts.map((o, k) => optBtn(esc(o.t), k)).join("")}</div>`;
    }

    function feedback(x, d) {
      const ex = explain(x);
      const good = ["좋아요!", "정확해요!", "바로 그거예요!", "잘했어요!"][Math.floor(Math.random() * 4)];
      const title = d.ok ? `✓ ${good}` : d.retryOk ? "✓ 두 번째에 맞혔어요 — 복습에 넣었어요" : d.timeout ? "시간이 지났어요 — 복습에 넣었어요" : "괜찮아요 — 복습에 넣었어요";
      return `<div class="q-fb ${d.ok ? "is-ok" : "is-fix"}" aria-live="polite"><p class="t">${title}</p><div class="ex">${ex}</div>
        <button class="btn primary big q-next" data-q="next">${idx + 1 >= list.length ? "결과 보기" : "다음"} <kbd>Enter</kbd></button></div>`;
    }
    function hint(x) {
      if (x.kind === "fb") return `💡 ${esc(x.it.hint || x.it.ko || "문장의 다른 부분에서 단서를 찾아보세요.")}`;
      if (x.kind === "ew") return `💡 뜻: ${esc(x.it.ko)} · ${esc(x.it.exKo)}`;
      return `💡 상대의 말: ${esc(x.q.tk.t)}${x.q.tk.ko ? ` <small>(${esc(x.q.tk.ko)})</small>` : ""}`;
    }

    function show() {
      clearTimers(); ET.speech.stop(); auto = false;
      idx++;
      if (idx >= list.length) return finish(false);
      phase = "ask"; tries = 0; firstWrong = null;
      const x = cur();
      root.innerHTML = `<section class="quick">${head()}<div class="q-card" data-kind="${x.kind}">${body(x)}</div><div class="q-after"></div></section>`;
      startAt = performance.now();
      if (x.kind === "rs") {
        const bar = root.querySelector(".timebar i");
        const tick = () => {
          const left = Math.max(0, 1 - (performance.now() - startAt) / RS_MS);
          bar.style.transform = `scaleX(${left})`;
          bar.parentElement.classList.toggle("low", left < 0.3);
          if (left > 0) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        timer = setTimeout(() => answerRs(null), RS_MS);
      }
      if (x.kind === "il" && !noVoice()) setTimeout(() => { if (!ended && cur() === x) ET.speech.say(x.q.tk.t, { who: x.q.set.themWho }); }, 250);
    }

    function answerRs(saidReal) {
      if (phase !== "ask") return;
      clearTimers();
      const x = cur();
      const timeout = saidReal === null;
      const ms = timeout ? RS_MS : Math.min(RS_MS, performance.now() - startAt);
      const d = { kind: "rs", it: x.it, said: saidReal, ok: !timeout && saidReal === x.it.real, ms, timeout };
      done[idx] = d;
      const box = root.querySelector(".q-word");
      box.classList.add(d.ok ? "is-ok" : "is-fix");
      root.querySelectorAll('[data-q="yn"]').forEach((b) => {
        b.disabled = true;
        if ((b.dataset.v === "1") === x.it.real) b.classList.add("is-ok");
        else if (!timeout && (b.dataset.v === "1") === saidReal) b.classList.add("is-fix");
      });
      reveal(d);
    }

    function answerOpt(i) {
      if (phase !== "ask" && phase !== "retry") return;
      const x = cur();
      const btns = root.querySelectorAll('[data-q="opt"]');
      if (!btns[i] || btns[i].disabled) return;
      const ok = x.kind === "il" ? x.opts[i].ok : x.opts[i] === x.answer;
      if (phase === "ask") {
        const ms = performance.now() - startAt;
        if (ok) { done[idx] = { kind: x.kind, it: x.it, q: x.q, ok: true, ms }; }
        else {
          // 처음 답이 틀림 → 기록은 오답, 힌트를 보고 한 번 더
          done[idx] = { kind: x.kind, it: x.it, q: x.q, ok: false, ms };
          btns[i].classList.add("is-fix"); btns[i].disabled = true;
          phase = "retry";
          root.querySelector(".q-after").innerHTML = `<p class="q-hint">${hint(x)}</p><p class="mini muted">한 번 더 골라 보세요.</p>`;
          paintHead();
          return;
        }
      } else {
        done[idx].retryOk = ok;
      }
      btns.forEach((b, k) => {
        b.disabled = true;
        const right = x.kind === "il" ? x.opts[k].ok : x.opts[k] === x.answer;
        if (right) b.classList.add("is-ok");
        else if (k === i) b.classList.add("is-fix");
      });
      reveal(done[idx]);
    }
    function paintHead() { const h = root.querySelector(".q-head"); if (h) h.outerHTML = head(); }

    function reveal(d) {
      phase = "shown";
      paintHead();
      root.querySelector(".q-after").innerHTML = feedback(cur(), d);
      const x = cur();
      // 처음에 맞히면 해설을 다 읽어 준 뒤(+ 잠깐 쉼) 저절로 다음 — 읽는 도중에 넘어가지 않게(2026-12-03 사용자 요청).
      // 누르면 바로 넘어가고, 🔊를 누르면 저절로 넘어가기를 멈춤. 틀리면 해설을 읽도록 기다림.
      const said = autoText(x);
      const go = () => { if (!ended && cur() === x && phase === "shown" && auto) advT = setTimeout(() => { if (!ended && cur() === x && auto) show(); }, d.ok ? 1200 : 0); };
      auto = d.ok;
      if (said && !noVoice()) ET.speech.say(said[0], { who: said[1] || undefined, onend: go });
      else if (d.ok) advT = setTimeout(show, x.kind === "rs" ? 1500 : 3500);
      if (!d.ok) { const n = root.querySelector(".q-next"); if (n) n.focus({ preventScroll: true }); }
    }

    function finish(quit) {
      if (ended) return;
      close();
      const answered = done.filter(Boolean);
      if (!answered.length) return onHome();
      const { entry, prev } = saveAll(pid, answered, save);
      if (quit) { ET.ui.toast(`푼 ${answered.length}문제는 기록했어요.`); return onHome(); }
      resultScreen(entry, prev, answered);
    }

    function resultScreen(entry, prev, answered) {
      const acc = pct(entry.ok, entry.n);
      const pr = ET.praise.pick({ acc, ms: entry.ms }, prev && { acc: pct(prev.ok, prev.n), ms: prev.ms }, "5분 빠른 한 판");
      const sm = summary(pid);
      const wrong = answered.filter((d) => !d.ok);
      const line = (d) => `<li class="fix q-ex">${explain(d)}</li>`;
      const part = (k) => entry.parts[k] ? `<div class="score"><b>${entry.parts[k][1]}<small>/${entry.parts[k][0]}</small></b><span>${NAME[k]}</span></div>` : "";
      root.innerHTML = `<section class="quick done">
        <section class="panel center-text">
          <p class="eyebrow">5분 빠른 한 판 · 오늘 ${sm.today}판째</p>
          <div class="q-big"><b>${entry.ok}</b><small>/${entry.n}</small></div>
          <div class="praise left"><span class="em">${pr.emoji}</span><div><h2>${esc(pr.title)}</h2><p>${esc(pr.message)}</p></div></div>
          <div class="score-row">${["rs", "fb", "ew", "il"].map(part).join("")}</div>
          ${sm.today >= 3 ? `<p class="accent">오늘 ${sm.today}판이나 했어요. 오늘은 여기까지 해도 충분해요 — 쉬어 가는 것도 실력입니다.</p>` : ""}
        </section>
        ${wrong.length ? `<section class="panel"><h3>다시 볼 것 ${wrong.length}개 <small>— 1·3·7일 뒤 다시 나와요</small></h3><ul class="review q-review">${wrong.map(line).join("")}</ul></section>` : `<section class="panel center-text"><h3>모두 처음에 맞혔어요 👏</h3></section>`}
        <div class="row center sticky-actions">
          <button class="btn" data-q="home">처음으로</button>
          <button class="btn primary big" data-q="again">⚡ 한 판 더</button>
        </div>
      </section>`;
      window.scrollTo(0, 0);
    }

    function onKey(e) {
      if (e.repeat || (e.target.closest && e.target.closest("input, textarea, dialog"))) return;
      if (ended) return;
      const x = cur();
      if (e.key === "Enter" && phase === "shown") { e.preventDefault(); show(); return; }
      if (!x) return;
      if (x.kind === "rs" && phase === "ask") {
        if (e.code === "KeyY" || e.code === "ArrowLeft") { e.preventDefault(); answerRs(true); }
        else if (e.code === "KeyN" || e.code === "ArrowRight") { e.preventDefault(); answerRs(false); }
        return;
      }
      const m = /^(?:Digit|Numpad)([1-4])$/.exec(e.code);
      if (m && (phase === "ask" || phase === "retry")) { e.preventDefault(); answerOpt(+m[1] - 1); }
    }
    document.addEventListener("keydown", onKey);

    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-say]")) { auto = false; clearTimeout(advT); return; } // 🔊 = 더 듣고 싶음 → 저절로 넘어가지 않음
      const b = e.target.closest("[data-q]");
      if (!b) { if (phase === "shown" && e.target.closest(".q-card")) show(); return; }
      const a = b.dataset.q;
      if (a === "yn") answerRs(b.dataset.v === "1");
      else if (a === "opt") answerOpt(+b.dataset.i);
      else if (a === "next") show();
      else if (a === "replay") { const x = cur(); ET.speech.say(x.q.tk.t, { who: x.q.set.themWho }); }
      else if (a === "quit") finish(true);
      else if (a === "home") onHome();
      else if (a === "again") onAgain();
    });

    if (!list.length) { close(); ET.ui.toast("문제를 준비하지 못했어요."); return onHome(); }
    show();
  }

  DET.quick = { run, cardHtml, summary, build };
})();
