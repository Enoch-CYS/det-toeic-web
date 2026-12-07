// Ascend TOEIC 풀이 화면(2026-12-07) — Part 5(빈칸 4지선다) · Part 2(듣고 3지선다), 한 문제씩 즉시 해설
//  카드 결정: 오늘의 학습 = Reading 10 / Listening 10 골라 풀기 · Part 2 음원은 실전처럼 한 번(틀리면·해설에서 다시 듣기)
//            오답 힌트 = Part 5 유형 이름표 / Part 2 질문 대본 + 다시 듣기 · 시간은 재기만(결과에 평균) · 파트별 연습 = 자동 10 + 회차 순서
//  원칙(DET와 같음): 기록·복습 일정은 「처음 답」 기준, 틀리면 힌트를 보고 한 번 더. 꾸중 대신 힌트, 결과는 성장 칭찬.
//  책 문장은 꾸러미(IndexedDB)에서만 읽어 화면에 그림 — 코드에는 없음
(function () {
  const TOEIC = (window.TOEIC = window.TOEIC || {});
  const { esc } = ET.ui;
  const L = "ABCD";
  const NAME = { 5: "Part 5", 2: "Part 2" };
  const SECTION = { r: { name: "Reading", parts: [5] }, l: { name: "Listening", parts: [2] } };
  const PACE = { 5: 20000, 2: 5000 }; // 실전 목표: Part 5 한 문항 약 20초, Part 2 보기를 다 들은 뒤 약 5초 안에 마킹
  const ACC = { Am: "미국", Cn: "캐나다", Br: "영국", Au: "호주" };
  const who = (s) => { const m = /^([WM])-(\w+)$/.exec(s || ""); return m ? `${m[1] === "W" ? "여자" : "남자"}·${ACC[m[2]] || m[2]}` : ""; };

  // 난이도: 실전 순서대로 뒤로 갈수록 어려움(Part 5 101~110 / 111~120 / 121~130, Part 2 7~14 / 15~23 / 24~31)
  const level = (it) => (it.part === 5 ? (it.no <= 110 ? 1 : it.no <= 120 ? 2 : 3) : it.no <= 14 ? 1 : it.no <= 23 ? 2 : 3);
  const MIX = { start: [3, 5, 2], low: [5, 4, 1], mid: [3, 5, 2], high: [2, 4, 4], lowBelow: 60, highFrom: 85 };

  // ── 문제 모으기(넣은 책 전부) ──
  let bank = null;
  async function loadBank() {
    if (bank) return bank;
    const metas = await TOEIC.books.list();
    const all = [];
    for (const m of metas) {
      const p = await TOEIC.books.get(m.id);
      (p ? p.items : []).forEach((it) => all.push(Object.assign({ book: m.id, bookTitle: m.title, lv: level(it) }, it)));
    }
    bank = all;
    return bank;
  }
  const resetBank = () => { bank = null; };

  // 자동 10문제: 복습(최대 절반) → 안 푼 것 → 오래된 것, 최근 정답률·목표 점수로 난이도 비율
  function pickAuto(all, { pid, parts, n = 10, target = 800 }) {
    const S = TOEIC.store, today = ET.ui.today();
    const pool = all.filter((it) => parts.includes(it.part));
    const acc = ET.picker.recentAcc(S.sessionsOf(pid), parts.join("+"));
    const adjust = (x, struggling) => {
      if (target >= 850 && !struggling) { x[0] = Math.max(1, x[0] - 1); x[2] += 1; }
      if (target <= 650) { x[2] = Math.max(0, x[2] - 1); x[0] += 1; }
      return x;
    };
    return ET.picker.pick({ all: pool, state: S.itemsOf(pid), key: (it) => it.id, n: Math.min(n, pool.length), dueMax: Math.ceil(n / 2),
      mix: (k) => ET.picker.levelMix(acc, k, MIX, adjust), today });
  }
  // 회차 순서: 그 회의 그 파트에서 아직 안 푼 문제부터 번호 순으로 10개(다 풀었으면 처음부터)
  function pickTest(all, { pid, book, test, part, n = 10 }) {
    const st = TOEIC.store.itemsOf(pid);
    const list = all.filter((it) => it.book === book && it.test === test && it.part === part).sort((a, b) => a.no - b.no);
    const left = list.filter((it) => !st[it.id]);
    return (left.length ? left : list).slice(0, n);
  }
  // 복습: 오늘 복습할 문제(오래 기다린 것부터)
  function pickDue(all, { pid, parts, n = 10 }) {
    const st = TOEIC.store.itemsOf(pid), today = ET.ui.today();
    return all.filter((it) => parts.includes(it.part) && ET.srs.isDue(st[it.id], today))
      .sort((a, b) => st[a.id].due.localeCompare(st[b.id].due)).slice(0, n).map((it) => Object.assign({ review: true }, it));
  }

  // ── 기록 ──
  function save(pid, done, meta) {
    const S = TOEIC.store, today = ET.ui.today();
    const st = S.itemsOf(pid);
    const parts = {};
    done.forEach((d) => {
      st[d.it.id] = ET.srs.answer(st[d.it.id], d.ok, today);
      const p = (parts["p" + d.it.part] = parts["p" + d.it.part] || [0, 0, 0]);
      p[0]++; p[1] += d.ok ? 1 : 0; p[2] += d.ms;
    });
    S.saveItems(pid, st);
    Object.keys(parts).forEach((k) => S.addDay(pid, today, k, { n: parts[k][0], ok: parts[k][1], msSum: parts[k][2] }));
    const prev = S.sessionsOf(pid).filter((s) => s.type === meta.type).slice(-1)[0] || null;
    const n = done.length, ok = done.filter((d) => d.ok).length, msSum = done.reduce((a, d) => a + d.ms, 0);
    const entry = { date: today, at: new Date().toISOString(), mode: meta.mode, type: meta.type, title: meta.title, n, ok, msSum, ms: n ? msSum / n : 0, parts,
      ans: done.map((d) => [d.it.id, d.ok ? 1 : 0, Math.round(d.ms), d.retryOk ? 1 : 0, d.it.tag || ""]) };
    S.addSession(pid, entry);
    return { entry, prev };
  }

  // ── 풀이 진행 ──
  // opts: { pid, list, title, type(기록 묶음, 예 "5" · "2" · "5+2"), mode("today"·"auto"·"test"·"review"), onHome, onAgain }
  function run(root, opts) {
    const { pid, list, title } = opts;
    const done = [];
    let idx = -1, phase = "ask", startAt = 0, ended = false, audio = null, audioUrl = null, played = false, heardAt = 0;
    const cur = () => list[idx];

    function stopAudio() {
      if (audio) { audio.pause(); audio.onended = null; audio = null; }
      if (audioUrl) { URL.revokeObjectURL(audioUrl); audioUrl = null; }
    }
    function close() { ended = true; stopAudio(); document.removeEventListener("keydown", onKey); }

    function head() {
      const dots = list.map((x, i) => `<i class="${i === idx ? "now" : done[i] ? (done[i].ok ? "ok" : "fix") : ""}"></i>`).join("");
      return `<header class="q-head">
        <button class="btn ghost small" data-q="quit" aria-label="그만하기">✕</button>
        <div class="q-dots" style="grid-template-columns:repeat(${list.length},1fr)" aria-hidden="true">${dots}</div>
        <span class="count">${idx + 1}/${list.length}</span>
      </header>`;
    }
    const optBtn = (label, i) => `<button class="btn q-opt" data-q="opt" data-i="${i}"><span class="k">${L[i]}</span><span class="t">${label}</span></button>`;
    const sentence = (q, fill) => esc(q).replace("_______", fill == null ? `<span class="q-gap"><u>_______</u></span>` : `<span class="q-gap fill">${esc(fill)}</span>`);

    function body(it) {
      const tagLine = `<p class="q-label">${esc(it.bookTitle)} · ${it.test}회 ${it.no}번${it.review ? ` <span class="q-tag">복습</span>` : ""}</p>`;
      if (it.part === 5) {
        return `${tagLine}
          <p class="q-sent">${sentence(it.q)}</p>
          <div class="q-opts ${it.opts.some((o) => o.length > 18) ? "long" : ""}">${it.opts.map((o, i) => optBtn(esc(o), i)).join("")}</div>`;
      }
      return `${tagLine}
        <div class="listen-box">
          <p class="mini muted">질문(또는 말)과 보기 (A)(B)(C)를 듣고 알맞은 응답을 고르세요. 실전처럼 <b>한 번</b> 들려줘요.</p>
          <button class="btn primary big play" data-q="play">▶ 듣기</button>
          <div class="playbar" aria-hidden="true"><i></i></div>
        </div>
        <div class="q-opts abc">${[0, 1, 2].map((i) => `<button class="btn q-opt" data-q="opt" data-i="${i}"><span class="k">${L[i]}</span></button>`).join("")}</div>`;
    }

    async function play(force) {
      const it = cur();
      if (it.part !== 2 || (played && !force)) return;
      stopAudio();
      audioUrl = await TOEIC.books.audioUrl(it.book, it.audio);
      if (ended || cur() !== it) return;
      if (!audioUrl) { ET.ui.toast("음원을 찾지 못했어요. 책을 다시 넣어 주세요."); return; }
      audio = new Audio(audioUrl);
      const btn = root.querySelector('[data-q="play"]');
      const bar = root.querySelector(".playbar i");
      audio.ontimeupdate = () => { if (bar && audio && audio.duration) bar.style.transform = `scaleX(${audio.currentTime / audio.duration})`; };
      audio.onended = () => { heardAt = performance.now(); if (btn && !force) { btn.textContent = "✓ 들었어요"; } };
      try {
        await audio.play();
        if (!force) { played = true; if (btn) { btn.disabled = true; btn.textContent = "🔊 듣는 중…"; } }
      } catch (e) {
        if (btn) { btn.disabled = false; btn.textContent = "▶ 듣기"; } // 자동 재생이 막힘 → 눌러서 듣기(이것도 한 번)
      }
    }

    function show() {
      stopAudio();
      idx++;
      if (idx >= list.length) return finish(false);
      phase = "ask"; played = false; heardAt = 0;
      const it = cur();
      root.innerHTML = `<section class="quick">${head()}<div class="q-card" data-part="${it.part}">${body(it)}</div><div class="q-after"></div></section>`;
      window.scrollTo(0, 0);
      startAt = performance.now();
      if (it.part === 2) play(false);
    }

    function hint(it) {
      if (it.part === 5) return `💡 유형: <b>${esc(it.tag || "문장 구조")}</b> — 빈칸 앞뒤 낱말의 품사와 문장 뼈대를 먼저 보세요.`;
      return `💡 질문 대본: <span class="en">${esc(it.q || "(대본 없음)")}</span> <button class="btn ghost small" data-q="replay">🔊 다시 듣기</button>`;
    }

    function answer(i) {
      if (phase !== "ask" && phase !== "retry") return;
      const it = cur();
      const btns = root.querySelectorAll('[data-q="opt"]');
      if (!btns[i] || btns[i].disabled) return;
      const ok = L[i] === it.ans;
      if (phase === "ask") {
        const from = it.part === 2 ? (heardAt || performance.now()) : startAt;
        const ms = Math.max(0, performance.now() - from);
        done[idx] = { it, ok, ms, pick: L[i] };
        if (!ok) {
          btns[i].classList.add("is-fix"); btns[i].disabled = true;
          phase = "retry";
          root.querySelector(".q-after").innerHTML = `<p class="q-hint">${hint(it)}</p><p class="mini muted">괜찮아요. 힌트를 보고 한 번 더 골라 보세요.</p>`;
          paintHead();
          return;
        }
      } else {
        done[idx].retryOk = ok;
      }
      btns.forEach((b, k) => {
        b.disabled = true;
        if (L[k] === it.ans) b.classList.add("is-ok");
        else if (k === i) b.classList.add("is-fix");
      });
      reveal();
    }
    function paintHead() { const h = root.querySelector(".q-head"); if (h) h.outerHTML = head(); }

    function explain(it) {
      if (it.part === 5) {
        const a = it.opts[L.indexOf(it.ans)];
        return `<p class="q-line"><span class="en">${sentence(it.q, a)}</span>${it.trans ? `<span class="ko">${esc(it.trans)}</span>` : ""}</p>
          <p class="q-why">${it.tag ? `<span class="q-tag">${esc(it.tag)}</span>` : ""}${esc(it.expl)}</p>
          ${it.vocab ? `<p class="q-vocab"><b>어휘</b> ${esc(it.vocab)}</p>` : ""}`;
      }
      const rows = [0, 1, 2].map((k) => {
        const good = L[k] === it.ans;
        let why = (it.expl[k] || "").replace(/^정답[.,]?\s*/, "");
        const lab = (it.why[k] || "").trim();
        if (lab && why.startsWith(lab)) why = why.slice(lab.length).replace(/^[\s,.:·-]+/, ""); // 이름표가 해설 앞에 되풀이되면 한 번만
        return `<li class="${good ? "good" : ""}"><span class="en"><b>(${L[k]})</b> ${esc(it.opts[k] || "")}</span>
          ${it.optsKo[k] ? `<span class="ko">${esc(it.optsKo[k])}</span>` : ""}
          ${why || it.why[k] ? `<span class="why">${good ? "✓ 정답" : esc(it.why[k] || "오답")}${why ? ` — ${esc(why)}` : ""}</span>` : ""}</li>`;
      }).join("");
      return `<div class="script">
          <p class="q-line"><small>${esc(who(it.spk[0]))}</small> <span class="en">${esc(it.q)}</span>${it.qKo ? `<span class="ko">${esc(it.qKo)}</span>` : ""}</p>
          <p class="mini muted">대답 ${esc(who(it.spk[1]))}</p>
          <ul class="abc-list">${rows}</ul>
        </div>
        ${it.head ? `<p class="q-why"><span class="q-tag">${esc(it.tag)}</span>${esc(it.head)}</p>` : ""}
        ${it.vocab ? `<p class="q-vocab"><b>어휘</b> ${esc(it.vocab)}</p>` : ""}
        <button class="btn ghost" data-q="replay">🔊 다시 듣기</button>`;
    }

    function reveal() {
      phase = "shown";
      paintHead();
      const it = cur(), d = done[idx];
      const good = ["좋아요!", "정확해요!", "바로 그거예요!", "잘했어요!"][Math.floor(Math.random() * 4)];
      const t = d.ok ? `✓ ${good}` : d.retryOk ? "✓ 두 번째에 맞혔어요 — 복습에 넣었어요" : `정답은 (${it.ans}) — 복습에 넣었어요`;
      root.querySelector(".q-after").innerHTML = `<div class="q-fb ${d.ok ? "is-ok" : "is-fix"}" aria-live="polite"><p class="t">${t}</p>
        <div class="ex">${explain(it)}</div>
        <button class="btn primary big q-next" data-q="next">${idx + 1 >= list.length ? "결과 보기" : "다음"} <kbd>Enter</kbd></button></div>`;
      if (!d.ok) { const n = root.querySelector(".q-next"); if (n) n.focus({ preventScroll: true }); }
    }

    function finish(quit) {
      if (ended) return;
      close();
      const answered = done.filter(Boolean);
      if (!answered.length) return opts.onHome();
      const { entry, prev } = save(pid, answered, { mode: opts.mode, type: opts.type, title });
      if (quit) { ET.ui.toast(`푼 ${answered.length}문제는 기록했어요.`); return opts.onHome(); }
      result(entry, prev, answered);
    }

    function result(entry, prev, answered) {
      const acc = ET.ui.pct(entry.ok, entry.n);
      const pr = ET.praise.pick({ acc, ms: entry.ms }, prev && { acc: ET.ui.pct(prev.ok, prev.n), ms: prev.ms }, title);
      const S = TOEIC.store, today = ET.ui.today();
      const todays = S.sessionsOf(pid).filter((s) => s.date === today && s.mode === "today");
      const bothDone = ["5", "2"].every((t) => todays.some((s) => s.type === t));
      const paceRow = Object.keys(entry.parts).map((k) => {
        const [n, ok, msSum] = entry.parts[k], part = +k.slice(1), avg = msSum / n / 1000, goal = PACE[part] / 1000;
        return `<div class="score"><b>${ok}<small>/${n}</small></b><span>${NAME[part]}</span>
          <span class="mini ${avg <= goal ? "ok-text" : "muted"}">평균 ${avg.toFixed(1)}초 · 실전 목표 ${goal}초${part === 2 ? "(다 듣고 난 뒤)" : ""}</span></div>`;
      }).join("");
      const wrong = answered.filter((d) => !d.ok);
      root.innerHTML = `<section class="quick done">
        <section class="panel center-text">
          <p class="eyebrow">${esc(title)}</p>
          <div class="q-big"><b>${entry.ok}</b><small>/${entry.n}</small></div>
          <div class="praise left"><span class="em">${pr.emoji}</span><div><h2>${esc(pr.title)}</h2><p>${esc(pr.message)}</p></div></div>
          <div class="score-row">${paceRow}</div>
          ${bothDone ? `<p class="accent">오늘의 Reading·Listening을 모두 마쳤어요. 오늘은 여기까지 — 쉬어 가는 것도 실력입니다.</p>` : ""}
        </section>
        ${wrong.length ? `<section class="panel"><h3>다시 볼 것 ${wrong.length}개 <small>— 1·3·7일 뒤 다시 나와요</small></h3>
          <ul class="review q-review">${wrong.map((d) => `<li class="q-ex">${d.it.part === 5
            ? `<span class="en">${sentence(d.it.q, d.it.opts[L.indexOf(d.it.ans)])}</span> <small>${esc(d.it.tag)}</small>`
            : `<span class="en">${esc(d.it.q)}</span> → <b>(${d.it.ans})</b> ${esc(d.it.opts[L.indexOf(d.it.ans)] || "")}`}</li>`).join("")}</ul></section>`
          : `<section class="panel center-text"><h3>모두 처음에 맞혔어요 👏</h3></section>`}
        <div class="row center sticky-actions">
          <button class="btn" data-q="home">처음으로</button>
          ${opts.onAgain ? `<button class="btn primary big" data-q="again">10문제 더</button>` : ""}
        </div>
      </section>`;
      window.scrollTo(0, 0);
    }

    function onKey(e) {
      if (ended || e.repeat || (e.target.closest && e.target.closest("input, textarea, dialog"))) return;
      if (e.key === "Enter" && phase === "shown") { e.preventDefault(); show(); return; }
      const m = /^(?:Digit|Numpad)([1-4])$/.exec(e.code) || /^Key([A-D])$/.exec(e.code);
      if (m && (phase === "ask" || phase === "retry")) { e.preventDefault(); answer(/\d/.test(m[1]) ? +m[1] - 1 : L.indexOf(m[1])); }
    }
    document.addEventListener("keydown", onKey);
    root.addEventListener("click", function onClick(e) {
      if (ended && !e.target.closest('[data-q="home"],[data-q="again"]')) return;
      const b = e.target.closest("[data-q]");
      if (!b) return;
      const a = b.dataset.q;
      if (a === "opt") answer(+b.dataset.i);
      else if (a === "play") play(false);
      else if (a === "replay") play(true);
      else if (a === "next") show();
      else if (a === "quit") finish(true);
      else if (a === "home") { root.removeEventListener("click", onClick); opts.onHome(); }
      else if (a === "again") { root.removeEventListener("click", onClick); opts.onAgain(); }
    });

    if (!list.length) { close(); ET.ui.toast("풀 문제가 없어요."); return opts.onHome(); }
    show();
  }

  TOEIC.drill = { SECTION, loadBank, resetBank, pickAuto, pickTest, pickDue, run, level };
})();
