// 쓰기 훈련 — 「오늘의 쓰기」 한 세트: Write About the Photo(1분 × 3장) → Interactive Writing(준비 30초 · 5분 · 이어지는 질문 3분)
// → 점검(자동 점검 · 모범 답안 · 공식 4기준 자기평가 · Claude 첨삭 문구 복사) → 「내 글 모음」에 저장
// 결정(2026-11-28): 템플릿은 단계적으로 줄임(1~5세트 전체 → 6~10세트 구조 이름만 → 11세트부터 숨김, 버튼으로 잠깐 보기 가능)
//                  근거 문장은 지어낸 통계 대신 사실·관찰·경험. 붙여넣기·자동 교정은 실제 시험처럼 막음.
(function () {
  const { esc, today, toast, modal } = ET.ui;
  const P = () => DET.packs.writing;
  const PHOTO_SEC = 60, PREP_SEC = 30, Q1_SEC = 300, Q2_SEC = 180;
  const TARGET = { photo: 30, q1: 100, q2: 50 }; // 목표 단어 수(모범 답안: 5분 106~125단어, 3분 51~66단어)
  const KIND = { photo: "Write About the Photo", q1: "Interactive Writing · 5분", q2: "이어지는 질문 · 3분" };
  const STOP = new Set("a an the and or but so to of in on at for with by from as is are was were be been being am i you he she it we they me him her us them my your his its our their this that these those there here not no do does did have has had will would can could should may might must if when while because than then also very more most such just about into over after before up out what which who whom whose how why where all some any each every other one".split(" "));
  const CRITERIA = [
    { key: "content", name: "Content (내용)", desc: "질문에 정확히 답하고, 이유와 예시가 충분한가" },
    { key: "coherence", name: "Discourse coherence (구성)", desc: "순서가 논리적이고 연결어가 자연스러운가" },
    { key: "grammar", name: "Grammar (문법)", desc: "시제·수 일치·관사·문장 구조가 정확한가" },
    { key: "lexis", name: "Lexis (어휘)", desc: "같은 단어를 되풀이하지 않고 다양하고 정확한 단어를 썼는가" }
  ];

  const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  const words = (t) => (t.match(/[A-Za-z0-9]+(?:['-][A-Za-z]+)*/g) || []);
  const wpmOf = (text, ms) => (ms > 3000 && text.length >= 10 ? Math.round(text.trim().length / 5 / (ms / 60000)) : null);

  // 「새 문항」 표시·검수(2026-12-22, 5판): data/writing-2.js의 fresh. 검수 목록·화면은 app.js freshPage가 씀
  const fresh = DET.sets.freshKit({ type: "wr", list: () => P().fresh || [], setting: "wrChecked" });
  const items = () => P().essays.map((x) => Object.assign({ where: "Interactive Writing" }, x));
  function checkHtml(it) {
    const part = (q, m, name) => `<li class="para"><p class="mini muted">${name}</p><div class="phead"><b class="en">${esc(q)}</b>${ET.speech.btn(q, "🔊", "질문 읽기", "ib")}</div>
      <p class="model">${esc(m)} ${ET.speech.btn(m, "🔊", "모범 답안 읽기", "ib")}</p><p class="mini muted">${words(m).length}단어</p></li>`;
    return `<div class="set-review"><h2>${esc(it.topic)} ${fresh.tag(it.id)}${fresh.button(it.id)}</h2>
      <p class="mini muted">${DET.config.levels[it.lv]} · ${it.where}</p>
      <ul class="review">${part(it.q1, it.m1, "준비 30초 → 5분 쓰기")}${part(it.q2, it.m2, "이어지는 질문 · 3분")}</ul></div>`;
  }

  // ── 문제 고르기: 안 써 본 것 먼저(쉬움·보통·어려움 번갈아), 다 쓰면 가장 오래전에 쓴 것 ──
  function pickEssay(pid) {
    const hist = DET.store.writingOf(pid);
    const last = {};
    hist.forEach((h) => { last[h.essayId] = h.at; });
    const all = P().essays.slice();
    const unseen = DET.sets.byTurns(all, (e) => !!last[e.id]);
    if (unseen.length) return unseen[0];
    return all.sort((a, b) => (last[a.id] || "").localeCompare(last[b.id] || ""))[0];
  }
  function pickPhotos(pid, n = 3) {
    const all = P().photos.slice();
    if (!all.length) return [];
    const last = {};
    DET.store.writingOf(pid).forEach((h) => (h.photos || []).forEach((f) => { last[f] = h.at; }));
    const unseen = ET.ui.shuffle(all.filter((p) => !last[p.file]));
    const seen = all.filter((p) => last[p.file]).sort((a, b) => last[a.file].localeCompare(last[b.file]));
    return unseen.concat(seen).slice(0, n);
  }
  // 템플릿 단계: 지금까지 마친 세트 수로
  function templateStage(pid) {
    const n = DET.store.writingOf(pid).length;
    return n < 5 ? "full" : n < 10 ? "names" : "hidden";
  }

  // ── 자동 점검 ──
  function check(kind, text) {
    const out = [];
    const ws = words(text);
    const n = ws.length;
    const target = TARGET[kind];
    out.push(n >= target
      ? { ok: true, msg: `단어 ${n}개 — 목표 ${target}개 이상 ✓` }
      : { ok: false, msg: `단어 ${n}개 — 목표 ${target}개보다 적어요. ${kind === "photo" ? "형용사·위치 표현으로 더 자세히" : "이유나 예시를 하나 더"} 써 보세요.` });
    if (!n) return out;
    // 3번 이상 되풀이한 내용어
    const count = {};
    ws.forEach((w) => { const k = w.toLowerCase(); if (!STOP.has(k) && k.length > 2) count[k] = (count[k] || 0) + 1; });
    const rep = Object.keys(count).filter((k) => count[k] >= 3).sort((a, b) => count[b] - count[a]);
    out.push(rep.length
      ? { ok: false, msg: `3번 이상 되풀이한 단어: ${rep.map((k) => `${k}(${count[k]})`).join(", ")} — 다른 말(동의어)로 바꿔 보세요.` }
      : { ok: true, msg: "같은 단어를 3번 이상 되풀이하지 않았어요 ✓" });
    // 문장 시작 대문자·끝 문장부호·소문자 i·띄어쓰기
    const sents = text.trim().split(/(?<=[.!?])\s+/).filter(Boolean);
    const lowerStart = sents.filter((s) => /^[a-z]/.test(s)).length;
    const noEnd = /[.!?]["')]?\s*$/.test(text.trim()) ? 0 : 1;
    const loneI = (text.match(/(^|\s)i(\s|'|$)/g) || []).length;
    const spacing = (text.match(/\s[,.!?]|[,.!?][A-Za-z]/g) || []).length;
    const mech = [];
    if (lowerStart) mech.push(`소문자로 시작한 문장 ${lowerStart}개`);
    if (noEnd) mech.push("마지막 문장에 마침표 없음");
    if (loneI) mech.push(`「I」를 소문자로 ${loneI}번`);
    if (spacing) mech.push(`쉼표·마침표 앞뒤 띄어쓰기 ${spacing}곳`);
    out.push(mech.length ? { ok: false, msg: `기본 점검: ${mech.join(" · ")} — 비법서: 이런 기본 오류는 큰 감점이에요.` } : { ok: true, msg: "대문자·마침표·띄어쓰기 기본 점검 통과 ✓" });
    // 연결어(의견 글)
    if (kind !== "photo") {
      const low = " " + text.toLowerCase().replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ") + " ";
      const used = P().connectors.filter((c) => low.includes(" " + c + " "));
      const need = kind === "q1" ? 3 : 2;
      out.push(used.length >= need ? { ok: true, msg: `연결어 ${used.length}개 (${used.slice(0, 6).join(", ")}) ✓` } : { ok: false, msg: `연결어 ${used.length}개 — First of all, In addition, For example 같은 연결어로 흐름을 보여 주세요.` });
      // 템플릿 시작 표현을 그대로 3개 이상
      const starters = [].concat(...P().templates.essay.map((t) => t.starters), ...P().templates.followup.map((t) => t.starters))
        .map((s) => s.split("___")[0].trim().toLowerCase()).filter((s) => s.length > 8);
      const copied = starters.filter((s) => text.toLowerCase().includes(s));
      if (copied.length >= 3) out.push({ ok: false, msg: `문장 틀 표현을 그대로 ${copied.length}번 썼어요. 교재 조언: 구조는 같게, 표현은 내 말로 바꿔 쓰기.` });
      // 지어낸 통계처럼 보이는 문장
      if (/\d+\s?(%|percent)|research (shows|has shown|suggests)|studies (show|have shown)|according to (a |recent )?(study|survey|research)/i.test(text))
        out.push({ ok: false, msg: "숫자·연구를 근거로 썼어요. 실제로 아는 사실이 아니라면, 관찰이나 경험으로 바꿔 쓰세요(정직하게 쓰기)." });
    }
    return out;
  }

  // ── 첨삭 요청 문구 ──
  function reviewPrompt(set) {
    const lines = [
      "다음은 DET(Duolingo English Test) 쓰기 연습 답안입니다. 목표 점수는 DET 130(CEFR C1)이고, 쓴 사람은 고등학생입니다.",
      "1) 공식 채점 기준 네 가지(Content, Discourse coherence, Grammar, Lexis)로 각각 1~5점과 이유를 한국어로 알려 주세요.",
      "2) 문법·표현 오류를 「원문 → 수정 → 이유」 표로 고쳐 주세요.",
      "3) 더 수준 높은 표현을 3개 제안하고, 마지막에 제 글을 살려 고쳐 쓴 글을 보여 주세요.",
      "4) 근거에 지어낸 숫자나 연구가 있으면 지적해 주세요.",
      "5) 빈칸이거나 목표보다 훨씬 짧은 답은, 같은 질문에 대해 고등학생이 제한 시간 안에 쓸 수 있는 짧은 모범 답안을 보여 주세요.",
      "※ 사진은 볼 수 없으니 「사진 내용」 설명을 기준으로 판단해 주세요. 시간 제한 때문에 끝맺지 못한 답일 수 있다는 점도 고려해 주세요.",
      ""
    ];
    const target = { photo: TARGET.photo, q1: TARGET.q1, q2: TARGET.q2 };
    const mine = (a) => (a.text
      ? `${a.text}\n(단어 ${a.words}개 · 목표 ${target[a.kind]}개 이상${a.timeout ? " · 시간이 끝나 제출됨" : ""})`
      : "(빈칸 — 시간 안에 쓰지 못함)");
    let photoNo = 0;
    set.answers.forEach((a) => {
      if (a.kind === "photo") lines.push(`[사진 묘사 ${++photoNo} · 제한 1분] 사진 내용: ${a.place || "(사진)"}`, `내 답: ${mine(a)}`, "");
      else lines.push(`[${a.kind === "q1" ? "Interactive Writing · 제한 5분" : "이어지는 질문 · 제한 3분"}] 질문: ${a.question}`, `내 답: ${mine(a)}`, "");
    });
    return lines.join("\n");
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
      ta.remove(); return ok;
    }
  }

  // ── 문장 틀 그리기 ──
  function templateHtml(kind, stage, peek) {
    const list = P().templates[kind === "photo" ? "photo" : kind === "q1" ? "essay" : "followup"];
    if (stage === "hidden" && !peek) return `<aside class="tpl hidden-tpl"><p class="muted">문장 틀 없이 써 보는 단계예요.</p><button class="btn ghost small" data-act="peek">틀 잠깐 보기</button></aside>`;
    const showStarters = stage === "full" || peek;
    return `<aside class="tpl">
      <p class="eyebrow">문장 틀 ${stage === "full" ? "" : stage === "names" ? "· 구조만" : "· 잠깐 보기"}</p>
      <ol>${list.map((t) => `<li><b>${esc(t.part)}</b><small>${esc(t.tip)}</small>
        ${showStarters ? `<ul>${t.starters.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ol>
      ${kind !== "photo" ? `<p class="mini muted">⑤ 근거는 지어낸 숫자 대신 사실·관찰·경험으로. 틀 표현은 그대로 쓰지 말고 내 말로 바꿔 쓰기.</p>` : `<p class="mini muted">이름만 대지 말고 색·크기·동작까지. 긴 도입부는 피하기.</p>`}
      ${stage !== "full" && !peek ? `<button class="btn ghost small" data-act="peek">시작 표현 보기</button>` : ""}
    </aside>`;
  }

  // ── 한 세트 진행 ──
  // 모의고사(2026-12-02): mock이면 안내 없이 바로 시작, 점검 화면 없이 저장 후 onDone(set). 돌려줌 { stop }
  function run(root, { pid, onDone, onQuit, mock = false, onQ }) {
    const essay = pickEssay(pid);
    const photos = pickPhotos(pid);
    const stage = templateStage(pid);
    const steps = photos.map((p, i) => ({ kind: "photo", photo: p, idx: i, sec: PHOTO_SEC }))
      .concat([{ kind: "prep", sec: PREP_SEC }, { kind: "q1", sec: Q1_SEC }, { kind: "q2", sec: Q2_SEC }]);
    const answers = [];
    let si = -1, timer = null, raf = null, startAt = 0, firstKeyAt = 0, ended = false, peek = false;

    root.innerHTML = `
      <section class="panel intro">
        <p class="eyebrow">오늘의 쓰기 · 약 15분</p>
        <h1>사진 묘사 ${photos.length}장과 Interactive Writing 한 세트</h1>
        <ul class="rules">
          ${photos.length ? `<li><b>Write About the Photo</b>: 사진마다 <b>1분</b>. 장소·핵심 → 주변(위치) → 배경·분위기 순서로.</li>` : `<li class="warn-text">사진은 준비 중이라 이번에는 Interactive Writing만 해요.</li>`}
          <li><b>Interactive Writing</b>: 질문을 <b>30초</b> 읽고 계획 → <b>5분</b> 쓰기 → 같은 주제의 다른 질문에 <b>3분</b>. 두 답을 함께 채점해요.</li>
          <li>오늘의 주제: <b>${esc(essay.topic)}</b> · ${DET.config.levels[essay.lv]} ${fresh.tag(essay.id)}</li>
          <li>실제 시험처럼 <b>붙여넣기·자동 교정은 꺼져 있어요</b>. 한글 자판이 켜져 있어도 영어로 들어가요.</li>
          <li>시간이 끝나면 쓴 데까지 저장돼요. 마지막 30초는 철자·대문자·마침표 점검에 쓰세요.</li>
        </ul>
        <div class="row center"><button class="btn primary big" data-act="start">시작하기 <kbd>Enter</kbd></button></div>
      </section>`;

    const step = () => steps[si];
    const stopTimer = () => { clearTimeout(timer); cancelAnimationFrame(raf); };
    const clock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

    function screen() {
      const st = step();
      const head = `<header class="drill-head">
          <span class="eyebrow">${st.kind === "photo" ? `${KIND.photo} · ${st.idx + 1}/${photos.length}` : st.kind === "prep" ? "Interactive Writing · 준비" : KIND[st.kind]} ${mock || st.kind === "photo" ? "" : fresh.tag(essay.id)}</span>
          <span class="count" data-role="clock"></span>
          <button class="btn ghost small" data-act="quit">그만하기</button>
        </header><div class="timebar" aria-hidden="true"><i></i></div>`;
      let body;
      if (st.kind === "prep") {
        body = `<div class="question-box"><p class="eyebrow">30초 동안 계획하세요</p><p class="q">${esc(essay.q1)}</p>
          <p class="mini muted">입장 → 이유·예시 2~3개 → 결론을 머릿속으로 정리해 보세요. 5분 동안 쓰고, 이어서 3분짜리 질문이 나와요.</p></div>
          <div class="row end"><button class="btn primary" data-act="next">바로 쓰기 시작 <kbd>Enter</kbd></button></div>`;
      } else {
        const q = st.kind === "photo" ? "Write one or more sentences that describe the image." : st.kind === "q1" ? essay.q1 : essay.q2;
        body = `<div class="write-grid">
          <div class="write-main">
            ${st.kind === "photo" ? `<img class="wphoto" src="photos/${esc(st.photo.file)}" alt="묘사할 사진">` : ""}
            <p class="q">${esc(q)}</p>
            <textarea class="wbox ${st.kind === "photo" ? "short" : ""}" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="답 쓰기" placeholder="영어로 쓰세요"></textarea>
            <div class="row between"><span class="hint left" data-role="info"></span>
              <button class="btn primary" data-act="next">${st.kind === "q2" ? "제출하고 점검하기" : "제출"}</button></div>
          </div>
          ${templateHtml(st.kind, stage, peek)}
        </div>`;
      }
      root.innerHTML = `<section class="drill wr">${head}${body}</section>`;
      if (onQ) onQ(st.kind === "photo" ? "photo" + st.idx : st.kind, st.kind === "photo" ? `Write About the Photo ${st.idx + 1}` : st.kind === "prep" ? "Interactive Writing 준비" : KIND[st.kind]);
      const ta = root.querySelector(".wbox");
      if (ta) { bindTextarea(ta); ta.focus(); }
      paint();
    }

    function paint() {
      if (ended || si < 0) return;
      const st = step();
      const left = st.sec * 1000 - (performance.now() - startAt);
      const bar = root.querySelector(".timebar i");
      if (bar) { bar.style.transform = `scaleX(${Math.max(0, left / (st.sec * 1000))})`; bar.parentElement.classList.toggle("low", left < 30000 && st.kind !== "photo" || left < 10000); }
      const c = root.querySelector('[data-role="clock"]');
      if (c) c.textContent = clock(left);
      const ta = root.querySelector(".wbox");
      const info = root.querySelector('[data-role="info"]');
      if (ta && info) {
        const n = words(ta.value).length, target = TARGET[st.kind];
        const late = st.kind === "photo" ? left < 10000 : left < 30000;
        info.textContent = late ? `단어 ${n}개 · 마지막 점검: 철자 · 문장 첫 대문자 · 마침표` : `단어 ${n}개 / 목표 ${target}개 이상`;
        info.classList.toggle("warn", late);
      }
    }

    // 입력칸: 붙여넣기 막기, 한글이 들어오면 자판 위치의 영어로 바꾸기
    function bindTextarea(ta) {
      ta.addEventListener("paste", (e) => { e.preventDefault(); toast("실제 시험처럼 붙여넣기는 막혀 있어요."); });
      ta.addEventListener("drop", (e) => e.preventDefault());
      ta.addEventListener("keydown", (e) => {
        if (!firstKeyAt) firstKeyAt = performance.now();
        if (e.isComposing || e.key === "Process" || /[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(e.key || "")) {
          const ch = ET.typing.keyToChar(e);
          if (ch) { e.preventDefault(); ta.setRangeText(ch, ta.selectionStart, ta.selectionEnd, "end"); paint(); }
        }
      });
      ta.addEventListener("input", () => {
        if (/[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(ta.value)) {
          const pos = ta.selectionStart;
          ta.value = ta.value.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, "");
          ta.selectionStart = ta.selectionEnd = Math.min(pos, ta.value.length);
          toast("한글이 들어와서 지웠어요. 한/영 키로 영어 입력으로 바꿔 주세요.");
        }
        paint();
      });
    }

    function saveCurrent(timeout) {
      const st = step();
      if (!st || st.kind === "prep") return;
      const ta = root.querySelector(".wbox");
      const text = ta ? ta.value.trim() : "";
      const ms = Math.min(st.sec * 1000, performance.now() - startAt);
      const a = { kind: st.kind, text, words: words(text).length, ms: Math.round(ms), timeout: !!timeout,
        wpm: firstKeyAt ? wpmOf(text, performance.now() - firstKeyAt) : null };
      if (st.kind === "photo") { a.file = st.photo.file; a.place = st.photo.place; a.model = st.photo.model; }
      else { a.question = st.kind === "q1" ? essay.q1 : essay.q2; a.model = st.kind === "q1" ? essay.m1 : essay.m2; }
      answers.push(a);
    }

    function next(timeout) {
      if (ended) return;
      if (si >= 0) { stopTimer(); saveCurrent(timeout); }
      si++; peek = false; firstKeyAt = 0;
      if (si >= steps.length) return review();
      startAt = performance.now();
      screen();
      const tick = () => { if (ended || si >= steps.length) return; paint(); raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      timer = setTimeout(() => next(true), step().sec * 1000);
    }

    // ── 점검 화면 ──
    function review() {
      document.removeEventListener("keydown", onKey);
      const set = { id: uid(), date: today(), at: new Date().toISOString(), essayId: essay.id, topic: essay.topic, lv: essay.lv,
        photos: photos.map((p) => p.file), answers, self: null, stage };
      const prev = DET.store.writingOf(pid).filter((h) => h.essayId === essay.id).pop() || null;
      DET.store.addWriting(pid, set); // 먼저 저장(자기평가는 나중에 더함)
      if (mock) { ended = true; return onDone(set); } // 모의고사: 점검은 결과 화면에서
      const block = (a, i) => {
        const checks = check(a.kind, a.text);
        const title = a.kind === "photo" ? `사진 ${i + 1}` : KIND[a.kind];
        return `<article class="panel wreview">
          <div class="phead"><h3>${esc(title)}</h3><span class="meta">${a.words}단어${a.wpm ? ` · ${a.wpm} WPM` : ""}${a.timeout ? " · 시간 끝" : ""}</span></div>
          ${a.kind === "photo" ? `<img class="wphoto small" src="photos/${esc(a.file)}" alt="">` : `<p class="q small">${esc(a.question)}</p>`}
          <p class="mytext">${a.text ? esc(a.text) : "<i>빈칸</i>"}</p>
          <ul class="checks">${checks.map((c) => `<li class="${c.ok ? "ok" : "fix"}">${esc(c.msg)}</li>`).join("")}</ul>
          <details><summary>모범 답안 보기</summary><p class="model">${esc(a.model || "")}</p></details>
        </article>`;
      };
      root.innerHTML = `
        <section class="panel">
          <p class="eyebrow">오늘의 쓰기 점검 · ${esc(essay.topic)} ${fresh.tag(essay.id)}${fresh.button(essay.id)}</p>
          <h1>쓴 글을 함께 살펴봐요</h1>
          <p class="muted">자동 점검 → 모범 답안과 비교 → 아래에서 공식 기준으로 스스로 평가해 보세요. 더 깊은 첨삭은 [Claude 첨삭 문구 복사] 후 claude.ai 새 대화에 붙여 넣으면 받을 수 있어요.</p>
          ${prev ? `<details><summary>같은 주제로 지난번(${esc(prev.date)})에 쓴 글 보기</summary>${prev.answers.filter((a) => a.kind !== "photo").map((a) => `<p class="mytext">${esc(a.text || "(빈칸)")}</p>`).join("")}</details>` : ""}
        </section>
        ${answers.map(block).join("")}
        <section class="panel">
          <h2>자기평가 <small>Interactive Writing 두 답을 함께 (공식 쓰기 채점 기준)</small></h2>
          <div class="selfeval">${CRITERIA.map((c) => `<div class="crit"><div><b>${esc(c.name)}</b><small>${esc(c.desc)}</small></div>
            <div class="scale" data-key="${c.key}">${[1, 2, 3, 4, 5].map((v) => `<button class="btn small sc" data-act="rate" data-key="${c.key}" data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}</div>
          <p class="mini muted">1 = 많이 부족 · 3 = 보통 · 5 = 목표 130 수준</p>
        </section>
        <div class="row end sticky-actions">
          <button class="btn" data-act="copy">📋 Claude 첨삭 문구 복사</button>
          <button class="btn primary big" data-act="finish">저장하고 마치기</button>
        </div>`;
      const self = {};
      root.onclick = async (e) => {
        const b = e.target.closest("[data-act]");
        if (!b) return;
        if (b.dataset.act === "rate") {
          self[b.dataset.key] = +b.dataset.v;
          root.querySelectorAll(`.sc[data-key="${b.dataset.key}"]`).forEach((x) => x.classList.toggle("on", +x.dataset.v === +b.dataset.v));
        } else if (b.dataset.act === "copy") {
          const ok = await copyText(reviewPrompt(set));
          if (ok) toast("복사했어요. claude.ai 새 대화에 붙여 넣으세요(사진은 설명으로 들어가요).");
          else {
            modal({ title: "직접 복사해 주세요", message: "자동 복사가 막혀 있어요. 아래 글이 모두 선택되어 있으니 Ctrl+C로 복사하세요.", fields: [{ label: "첨삭 요청 문구", type: "textarea", value: reviewPrompt(set) }], ok: "닫기", cancel: "" });
            const t = document.querySelector("dialog.modal textarea");
            if (t) { t.focus(); t.select(); }
          }
        } else if (b.dataset.act === "finish") {
          if (Object.keys(self).length) DET.store.updateWriting(pid, set.id, { self });
          ended = true;
          onDone(Object.assign({}, set, { self: Object.keys(self).length ? self : null }));
        }
      };
    }

    function finishQuit() {
      if (ended) return;
      ended = true; stopTimer();
      document.removeEventListener("keydown", onKey);
      onQuit();
    }

    function onKey(e) {
      if (e.key !== "Enter" || e.repeat) return;
      if (si < 0) { e.preventDefault(); next(false); return; }
      if (step() && step().kind === "prep") { e.preventDefault(); next(false); }
      // 쓰는 중의 Enter는 줄바꿈으로 둡니다(제출은 단추로)
    }
    document.addEventListener("keydown", onKey);

    root.addEventListener("click", async (e) => {
      if (si >= steps.length) return;
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act;
      if (act === "start" && si < 0) next(false);
      else if (act === "next") {
        const ta = root.querySelector(".wbox");
        if (ta && !ta.value.trim() && !(await ET.ui.confirmBox("빈칸으로 제출할까요?", "빈칸은 점수가 없어요. 아는 만큼이라도 써 보세요.", "그래도 제출"))) return;
        next(false);
      } else if (act === "peek") {
        peek = true;
        const ta = root.querySelector(".wbox");
        const keep = ta ? { v: ta.value, s: ta.selectionStart } : null;
        screen();
        const t2 = root.querySelector(".wbox");
        if (t2 && keep) { t2.value = keep.v; t2.selectionStart = t2.selectionEnd = keep.s; paint(); }
      } else if (act === "quit") {
        if (await ET.ui.confirmBox("쓰기를 그만둘까요?", "이번 세트에 쓴 글은 저장되지 않아요.", "그만두기")) finishQuit();
      }
    });
    if (mock) next(false);
    return { stop: finishQuit };
  }

  // 「내 글 모음」 한 세트 보기용
  function setHtml(set) {
    const crit = set.self ? CRITERIA.map((c) => `${c.name.split(" (")[0]} ${set.self[c.key] || "-"}`).join(" · ") : "자기평가 없음";
    return `<article class="panel wreview">
      <div class="phead"><h3>${esc(set.date)} · ${esc(set.topic)}</h3><span class="meta">${esc(crit)}</span></div>
      ${set.answers.map((a, i) => `<div class="wa"><p class="eyebrow">${a.kind === "photo" ? `사진 ${i + 1}` : KIND[a.kind]} · ${a.words}단어${a.wpm ? ` · ${a.wpm} WPM` : ""}</p>
        ${a.kind === "photo" ? `<img class="wphoto tiny" src="photos/${esc(a.file)}" alt="">` : `<p class="q small">${esc(a.question)}</p>`}
        <p class="mytext">${a.text ? esc(a.text) : "<i>빈칸</i>"}</p></div>`).join("")}
    </article>`;
  }

  DET.writing = { items, isFresh: fresh.isFresh, checkHtml, statsHtml: () => fresh.statsHtml(items()), run, check, setHtml, pickEssay, templateStage, CRITERIA, TARGET, reviewPrompt, copyText, KIND, words };
})();
