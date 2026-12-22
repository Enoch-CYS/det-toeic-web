// 말하기 훈련 — 「오늘의 말하기」 한 세트:
//   Speak About the Photo(준비 20초 → 90초) → Read, Then Speak(준비 20초 → 90초) → Interactive Speaking(질문 한 번 듣고 [녹음 시작] → 35초 × 6)
//   → 점검(다시 듣기 · 지난 녹음과 비교 · 침묵 분석 · (받아쓰기 켰으면) 단어 수 · 모범 답안 듣고 따라 말하기 · 공식 6기준 자기평가 · 첨삭 문구 복사)
// 결정(2026-11-28): 녹음은 이 기기(IndexedDB)에 보관, 침묵 분석은 이 기기에서, 받아쓰기는 설정에서 켤 때만(서버로 소리가 감),
//                  응급 문장 카드, 쉐도잉, 따로 「오늘의 말하기」.
(function () {
  const { esc, today, toast, modal, confirmBox } = ET.ui;
  const P = () => DET.packs.speaking;
  const APP = "det";
  const CRITERIA = [
    { key: "content", name: "Content (내용)", desc: "질문·사진에 맞게, 충분히 자세히 말했는가" },
    { key: "coherence", name: "Discourse coherence (구성)", desc: "순서가 자연스럽고 연결어를 썼는가" },
    { key: "fluency", name: "Fluency (유창성)", desc: "오래 멈추지 않고 끝까지 이어 말했는가" },
    { key: "grammar", name: "Grammar (문법)", desc: "시제·수 일치·관사가 정확한가" },
    { key: "lexis", name: "Lexis (어휘)", desc: "같은 말을 되풀이하지 않고 다양한 단어를 썼는가" },
    { key: "pronunciation", name: "Pronunciation (발음)", desc: "또렷하게, 강세·억양이 자연스러운가" }
  ];
  const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  const sec1 = (ms) => (ms / 1000).toFixed(1);
  const words = (t) => (t || "").match(/[A-Za-z0-9]+(?:['-][A-Za-z]+)*/g) || [];

  // 「새 문항」 표시·검수(2026-12-22, 4판): data/speaking-2.js의 fresh. 검수 목록·화면은 app.js freshPage가 씀
  const fresh = DET.sets.freshKit({ type: "sp", list: () => P().fresh || [], setting: "spChecked" });
  const items = () => P().rts.map((x) => Object.assign({ where: "Read, Then Speak" }, x)).concat(P().interactive.map((x) => Object.assign({ where: "Interactive Speaking" }, x)));
  function checkHtml(it) {
    const model = (t) => `<p class="model">${esc(t)} ${ET.speech.btn(t, "🔊", "모범 답안 읽기", "ib")}</p><p class="mini muted">${words(t).length}단어</p>`;
    return `<div class="set-review"><h2>${esc(it.topic)} ${fresh.tag(it.id)}${fresh.button(it.id)}</h2>
      <p class="mini muted">${DET.config.levels[it.lv]} · ${it.where} · ${it.models ? "질문마다 35초" : "준비 20초 → 90초"}</p>
      ${it.models ? `<ul class="review">${it.questions.map((q, i) => `<li class="para"><div class="phead"><b class="en">${i + 1}. ${esc(q)}</b>${ET.speech.btn(q, "🔊", "질문 읽기", "ib")}</div>${model(it.models[i])}</li>`).join("")}</ul>`
        : `<div class="question-box"><p class="q">${esc(it.prompt)}</p><ul class="bullets">${it.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div><h3>모범 답안</h3>${model(it.model)}`}</div>`;
  }

  // ── 문제 고르기: 안 해 본 것 먼저(쉬운 것부터), 다 하면 가장 오래전 것 ──
  function lastUsed(pid, key) {
    const last = {};
    DET.store.speakingOf(pid).forEach((s) => (s.items || []).forEach((it) => { if (it[key]) last[it[key]] = s.at; }));
    return last;
  }
  function pickFrom(list, idOf, last) {
    const unseen = list.filter((x) => !last[idOf(x)]).sort((a, b) => (a.lv || 1) - (b.lv || 1));
    if (unseen.length) return unseen;
    return list.slice().sort((a, b) => last[idOf(a)].localeCompare(last[idOf(b)]));
  }
  // 사진: 말하기 전용 사진 + 쓰기 사진(앞 3문장은 쓰기 모범, 뒤 4문장은 확장). 오늘 쓰기에서 본 사진은 피함
  function photoPool() {
    const w = (DET.packs.writing && DET.packs.writing.photos) || [];
    const ext = P().photoExt || {};
    const fromWriting = w.filter((p) => ext[p.file]).map((p) => ({ file: p.file, lv: p.lv, place: p.place, model: p.model + " " + ext[p.file], src: "writing" }));
    return (P().speakPhotos || []).map((p) => Object.assign({ src: "speaking" }, p)).concat(fromWriting);
  }
  function pickPhoto(pid) {
    const todayWriting = new Set([].concat(...DET.store.writingOf(pid).filter((w) => w.date === today()).map((w) => w.photos || [])));
    const pool = photoPool().filter((p) => !todayWriting.has(p.file));
    const ordered = pickFrom(pool, (p) => p.file, lastUsed(pid, "file"));
    // 말하기 전용 사진이 있으면 먼저(안 써 본 것 중에서)
    const fresh = ordered.filter((p) => p.src === "speaking" && !lastUsed(pid, "file")[p.file]);
    return fresh[0] || ordered[0];
  }
  const pickRts = (pid) => pickFrom(P().rts, (x) => x.id, lastUsed(pid, "rts"))[0];
  function pickTopics(pid) {
    const ordered = pickFrom(P().interactive, (x) => x.id, lastUsed(pid, "topic"));
    return ordered.slice(0, 2);
  }

  // ── 녹음 한 개 점검 문구 ──
  function metrics(a) {
    const out = [];
    if (!a.rec) return [{ ok: false, msg: "녹음이 없어요(마이크 없이 연습)." }];
    const limit = a.limit;
    const spoke = a.rec.speakingMs;
    const need = limit >= 60000 ? 0.65 : 0.55; // 90초는 약 60초, 35초는 약 20초 이상 말하기
    out.push(spoke >= limit * need
      ? { ok: true, msg: `말한 시간 ${sec1(spoke)}초 / ${limit / 1000}초 — 시간을 충분히 썼어요 ✓` }
      : { ok: false, msg: `말한 시간 ${sec1(spoke)}초 / ${limit / 1000}초 — 교재: ${limit >= 60000 ? "90초를 끝까지 쓰세요(절반만 쓰면 감점)" : "35초 동안 3문장 이상"}.` });
    out.push(a.rec.longestPauseMs >= 3000
      ? { ok: false, msg: `가장 긴 침묵 ${sec1(a.rec.longestPauseMs)}초 · 1.5초 넘는 멈춤 ${a.rec.pauses}번 — 막히면 응급 문장으로 이어 가세요.` }
      : { ok: true, msg: `가장 긴 침묵 ${sec1(a.rec.longestPauseMs)}초 — 끊기지 않고 이어 말했어요 ✓` });
    if (a.rec.transcript) {
      const ws = words(a.rec.transcript);
      const wpm = a.rec.speakingMs > 3000 ? Math.round(ws.length / (a.rec.speakingMs / 60000)) : 0;
      out.push({ ok: ws.length >= (limit >= 60000 ? 100 : 40), msg: `받아쓴 단어 ${ws.length}개 · 말하기 속도 약 ${wpm}단어/분 ${limit >= 60000 ? "(90초에 100단어 이상이면 충분)" : "(35초에 40단어 이상이면 충분)"}` });
      const STOP = new Set("a an the and or but so to of in on at for with is are was were be i you he she it we they my your this that these those there not do have has had will would can could very really like".split(" "));
      const c = {};
      ws.forEach((w) => { const k = w.toLowerCase(); if (!STOP.has(k) && k.length > 2) c[k] = (c[k] || 0) + 1; });
      const rep = Object.keys(c).filter((k) => c[k] >= 3);
      if (rep.length) out.push({ ok: false, msg: `3번 이상 되풀이한 단어: ${rep.map((k) => `${k}(${c[k]})`).join(", ")} — 다른 말로 바꿔 보세요.` });
    }
    return out;
  }

  // ── 첨삭 요청 문구(받아쓰기가 있을 때) ──
  function reviewPrompt(set) {
    const lines = [
      "다음은 DET(Duolingo English Test) 말하기 연습 답변을 음성 인식으로 받아쓴 글입니다(인식 오류가 조금 있을 수 있어요). 목표는 DET 130, 말한 사람은 고등학생입니다.",
      "1) 공식 말하기 기준(Content, Discourse coherence, Fluency, Grammar, Lexis)으로 각각 1~5점과 이유를 한국어로 알려 주세요(발음은 글로 판단할 수 없으니 빼 주세요).",
      "2) 문법·표현 오류를 「원문 → 수정 → 이유」 표로 고쳐 주세요.",
      "3) 말할 때 바로 쓸 수 있는 더 자연스러운 표현 3개와, 제 답을 살려 고친 답변을 보여 주세요.",
      "4) 거의 말하지 못했거나 아주 짧은 답은, 같은 질문에 대해 고등학생이 제한 시간 안에 말할 수 있는 짧은 모범 답변을 보여 주세요.",
      ""
    ];
    set.items.forEach((a) => {
      lines.push(`[${a.label}] ${a.question}`, `말한 시간: ${a.rec ? sec1(a.rec.speakingMs) : 0}초, 가장 긴 침묵: ${a.rec ? sec1(a.rec.longestPauseMs) : "-"}초`, `받아쓴 답: ${(a.rec && a.rec.transcript) || (a.rec && a.rec.speakingMs < 1000 ? "(거의 말하지 못함)" : "(받아쓰기 없음)")}`, "");
    });
    return lines.join("\n");
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
  }

  function tplHtml(kind, peek) {
    const list = P().templates[kind];
    return `<aside class="tpl">
      <p class="eyebrow">답변 구조</p>
      <ol>${list.map((t) => `<li><b>${esc(t.part)}</b><small>${esc(t.tip)}</small>${peek ? `<ul>${t.starters.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ol>
      ${peek ? "" : `<button class="btn ghost small" data-act="peek">시작 표현 보기</button>`}
      <div class="rescue"><p class="eyebrow">막히면 · 응급 문장</p><ul>${P().rescue.slice(0, 4).map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>
    </aside>`;
  }

  // ── 한 세트 진행 ──
  // 모의고사(2026-12-02): mock이면 안내 없이 바로 시작(마이크 확인은 모의고사 준비에서), 점검 화면 없이 저장 후 onDone(set). 돌려줌 { stop }
  function run(root, { pid, transcribe, onDone, onQuit, mock = false, onQ }) {
    const photo = pickPhoto(pid);
    const rts = pickRts(pid);
    const topics = pickTopics(pid);
    const steps = [];
    if (photo) steps.push({ kind: "photo", label: "Speak About the Photo", prep: 20000, limit: 90000, photo, question: "Speak about the image below.", model: photo.model, key: "photo:" + photo.file, meta: { file: photo.file } });
    steps.push({ kind: "rts", label: "Read, Then Speak", prep: 20000, limit: 90000, rts, question: `${rts.prompt} (${rts.bullets.join(" / ")})`, model: rts.model, key: "rts:" + rts.id, meta: { rts: rts.id } });
    topics.forEach((t, ti) => t.questions.forEach((q, qi) => steps.push({ kind: "is", label: `Interactive Speaking · ${ti * 3 + qi + 1}/6`, prep: 0, limit: 35000, question: q, model: t.models[qi], key: `is:${t.id}:${qi}`, topicName: t.topic, topicId: t.id, meta: qi === 0 ? { topic: t.id } : {} })));
    const items = [];
    let si = -1, phase = "intro", timer = null, raf = null, phaseAt = 0, session = null, ended = false, peek = false, noMic = false, nudgeTimer = null;

    const voiceWarn = ET.speech.missingEnglish() ? `<p class="fb-msg fix">⚠ ${esc(ET.speech.NO_EN)} (Interactive Speaking 질문을 읽어 줄 목소리예요. 없으면 질문이 글로 나와요.)</p>` : "";
    root.innerHTML = `
      <section class="panel intro">
        <p class="eyebrow">오늘의 말하기 · 약 12분</p>
        <h1>사진 말하기 · Read, Then Speak · Interactive Speaking</h1>
        <ul class="rules">
          ${photo ? `<li><b>Speak About the Photo</b>: 20초 준비(앞 10초 핵심 찾기, 뒤 10초 날씨·시간 추측) → <b>90초</b> 녹음.</li>` : ""}
          <li><b>Read, Then Speak</b>: 질문과 항목을 20초 읽고 → <b>90초</b>. 항목을 빠짐없이, 시간을 끝까지 쓰세요.</li>
          <li><b>Interactive Speaking</b>: 질문은 <b>한 번만</b> 들려요. 다 들으면 <b>[녹음 시작]을 직접</b> 눌러 35초 동안 3문장 이상. 오늘 주제: ${topics.map((t) => esc(t.topic)).join(", ")}.</li>
          <li><b>침묵이 가장 큰 감점</b>이에요. 막히면 화면 오른쪽의 응급 문장으로 이어 가세요.</li>
          <li>녹음은 이 기기에만 보관돼요.${transcribe ? " <b>받아쓰기가 켜져 있어</b> 목소리가 음성 인식 서버로 보내져요." : " 받아쓰기는 꺼져 있어요(설정에서 켤 수 있음)."}</li>
        </ul>
        ${voiceWarn}
        <div class="row center">
          <button class="btn" data-act="mictest">🎙 마이크 확인</button>
          <button class="btn primary big" data-act="start">시작하기 <kbd>Enter</kbd></button>
        </div>
        <p class="hint" data-role="mic"></p>
      </section>`;

    const step = () => steps[si];
    const stop = () => { clearTimeout(timer); cancelAnimationFrame(raf); clearTimeout(nudgeTimer); };
    const clock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

    async function micTest() {
      const el = root.querySelector('[data-role="mic"]');
      try { await ET.recorder.getMic(); noMic = false; if (el) el.textContent = "✓ 마이크가 연결됐어요."; return true; }
      catch (e) { noMic = true; if (el) el.textContent = "마이크를 쓸 수 없어요. 녹음 없이 소리 내어 연습하고 자기평가만 할 수 있어요."; return false; }
    }

    function screen() {
      const st = step();
      let main;
      if (st.kind === "photo") main = `<img class="wphoto" src="photos/${esc(st.photo.file)}" alt="말할 사진"><p class="q">${esc(st.question)}</p>`;
      else if (st.kind === "rts") main = `<div class="question-box"><p class="q">${esc(st.rts.prompt)}</p><ul class="bullets">${st.rts.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`;
      else main = `<div class="question-box is-box"><p class="eyebrow">주제: ${esc(st.topicName)}</p>
        <p class="q" data-role="isq">${phase === "listen" ? "🔊 질문을 듣는 중…" : ET.speech.hasEnglish() ? "질문은 한 번만 들려요." : esc(st.question)}</p></div>`;
      let ctrl = "";
      if (phase === "prep") ctrl = `<div class="row between"><p class="hint left" data-role="tip">${st.kind === "photo" ? "앞 10초: 가장 눈에 띄는 것 찾기" : "항목(bullet)마다 할 말을 한 단어씩 떠올리기"}</p><button class="btn primary" data-act="recnow">지금 녹음 시작</button></div>`;
      if (phase === "listen") ctrl = `<div class="row between"><p class="hint left">질문을 끝까지 들으세요.</p><button class="btn" disabled>녹음 시작</button></div>`;
      if (phase === "await") ctrl = `<div class="row between"><p class="hint left warn" data-role="tip">질문이 끝났어요. [녹음 시작]을 눌러야 답이 기록돼요!</p><button class="btn primary big pulse-btn" data-act="recnow">🎙 녹음 시작</button></div>`;
      if (phase === "rec") ctrl = `<div class="meter"><i data-role="meter"></i></div>
        <div class="row between"><p class="hint left" data-role="tip">🔴 녹음 중 — 끝까지 이어 말하세요</p><button class="btn" data-act="recstop">다 말했어요</button></div>`;
      if (onQ) onQ("s" + si, st.label);
      root.innerHTML = `<section class="drill sp">
        <header class="drill-head"><span class="eyebrow">${esc(st.label)} ${mock ? "" : fresh.tag(st.rts ? st.rts.id : st.topicId)}</span><span class="count" data-role="clock"></span><button class="btn ghost small" data-act="quit">그만하기</button></header>
        <div class="timebar ${phase === "prep" || phase === "rec" ? "" : "off"}" aria-hidden="true"><i></i></div>
        <div class="write-grid"><div class="write-main">${main}${ctrl}</div>${tplHtml(st.kind === "is" ? "interactive" : st.kind, peek)}</div>
      </section>`;
      paint();
    }

    function paint() {
      if (ended || si < 0) return;
      const st = step();
      const total = phase === "prep" ? st.prep : phase === "rec" ? st.limit : 0;
      const left = total - (performance.now() - phaseAt);
      const bar = root.querySelector(".timebar i");
      if (bar && total) { bar.style.transform = `scaleX(${Math.max(0, left / total)})`; bar.parentElement.classList.toggle("low", phase === "rec" && left < 10000); }
      const c = root.querySelector('[data-role="clock"]');
      if (c) c.textContent = phase === "prep" ? `준비 ${clock(left)}` : phase === "rec" ? `녹음 ${clock(left)}` : "";
      if (phase === "prep" && st.kind === "photo") {
        const tip = root.querySelector('[data-role="tip"]');
        if (tip && left < 10000) tip.textContent = "뒤 10초: 날씨·시간·분위기를 추측해 보기";
      }
      if (phase === "rec") {
        const m = root.querySelector('[data-role="meter"]');
        if (m && session) m.style.transform = `scaleX(${Math.max(0.03, session.level())})`;
        const tip = root.querySelector('[data-role="tip"]');
        if (tip && st.limit >= 60000 && performance.now() - phaseAt > 45000 && left > 10000) tip.textContent = "🔴 아직 시간이 남았어요 — 예시·느낌·내 경험을 더해 보세요";
      }
    }
    function loop() { if (ended) return; paint(); raf = requestAnimationFrame(loop); }

    function nextStep() {
      if (ended) return;
      stop();
      si++; peek = false;
      if (si >= steps.length) return review();
      const st = step();
      if (st.kind === "is") {
        if (ET.speech.hasEnglish()) {
          phase = "listen"; phaseAt = performance.now(); screen();
          ET.speech.say(st.question, { rate: 0.95, onend: () => { if (step() === st && phase === "listen") awaitRec(); } });
        } else awaitRec();
      } else {
        phase = "prep"; phaseAt = performance.now(); screen(); loop();
        timer = setTimeout(startRec, st.prep);
      }
    }
    function awaitRec() {
      phase = "await"; phaseAt = performance.now(); screen();
      nudgeTimer = setTimeout(() => { const t = root.querySelector('[data-role="tip"]'); if (t) t.textContent = "⚠ 아직 녹음 전이에요! 실제 시험에서는 누르지 않으면 무응답 처리돼요."; }, 6000);
    }

    async function startRec() {
      if (ended || phase === "rec") return;
      stop();
      const st = step();
      session = null;
      if (!noMic) {
        try { session = await ET.recorder.start({ transcribe }); }
        catch (e) { noMic = true; toast("마이크를 쓸 수 없어 녹음 없이 진행해요."); }
      }
      phase = "rec"; phaseAt = performance.now(); screen(); loop();
      timer = setTimeout(() => finishRec(true), st.limit);
    }

    async function finishRec(timeout) {
      if (phase !== "rec") return;
      stop();
      phase = "saving";
      const st = step();
      const ms = performance.now() - phaseAt;
      let rec = null, clipId = null;
      if (session) {
        const r = await session.stop();
        session = null;
        rec = { ms: r.ms, speakingMs: r.speakingMs, longestPauseMs: r.longestPauseMs, pauses: r.pauses, transcript: r.transcript };
        try { clipId = await ET.audioStore.save(APP, pid, { item: st.key, kind: st.kind, blob: r.blob, mime: r.mime }); }
        catch (e) { toast("녹음을 보관하지 못했어요(점검 화면에서는 이번 녹음만 들을 수 있어요)."); rec.blob = r.blob; }
        if (!clipId) rec.blob = r.blob;
      }
      items.push(Object.assign({ kind: st.kind, label: st.label, question: st.question, model: st.model, key: st.key, limit: st.limit, ms: Math.round(ms), timeout: !!timeout, rec, clipId }, st.meta));
      nextStep();
    }

    // ── 점검 ──
    async function review() {
      phase = "review";
      document.removeEventListener("keydown", onKey);
      ET.speech.stop();
      ET.recorder.release();
      const set = { id: uid(), date: today(), at: new Date().toISOString(), transcribe: !!transcribe,
        items: items.map((a) => { const c = Object.assign({}, a); if (c.rec) { c.rec = Object.assign({}, c.rec); delete c.rec.blob; } return c; }), self: null };
      DET.store.addSpeaking(pid, set);
      if (mock) { ended = true; return onDone(set); } // 모의고사: 점검은 결과 화면에서
      const blobs = {}; // 점검 화면에서 쓸 녹음 주소
      for (const a of items) {
        let blob = a.rec && a.rec.blob;
        if (!blob && a.clipId) { try { const c = await ET.audioStore.get(a.clipId); blob = c && c.blob; } catch (e) { /* 무시 */ } }
        if (blob) blobs[a.key] = URL.createObjectURL(blob);
        try {
          const prev = await ET.audioStore.previous(APP, pid, a.key, a.clipId);
          if (prev && prev.blob) blobs["prev:" + a.key] = { url: URL.createObjectURL(prev.blob), at: prev.at.slice(0, 10) };
        } catch (e) { /* 무시 */ }
      }
      const block = (a, i) => `<article class="panel wreview" data-i="${i}">
          <div class="phead"><h3>${esc(a.label)} ${fresh.tag(a.rts || a.topic)}${fresh.button(a.rts || a.topic)}</h3><span class="meta">${a.rec ? `녹음 ${sec1(a.rec.ms)}초` : "녹음 없음"}</span></div>
          ${a.kind === "photo" ? `<img class="wphoto small" src="photos/${esc(a.file)}" alt="">` : `<p class="q small">${esc(a.question)}</p>`}
          ${blobs[a.key] ? `<p class="audio-row"><span>이번 녹음</span><audio controls src="${blobs[a.key]}"></audio></p>` : ""}
          ${blobs["prev:" + a.key] ? `<p class="audio-row"><span>지난번(${esc(blobs["prev:" + a.key].at)})</span><audio controls src="${blobs["prev:" + a.key].url}"></audio></p>` : ""}
          ${a.rec && a.rec.transcript ? `<p class="mytext">${esc(a.rec.transcript)}</p>` : ""}
          <ul class="checks">${metrics(a).map((c) => `<li class="${c.ok ? "ok" : "fix"}">${esc(c.msg)}</li>`).join("")}</ul>
          <details><summary>모범 답안 · 듣고 따라 말하기(쉐도잉)</summary>
            <p class="model">${esc(a.model)}</p>
            <div class="row"><button class="btn small" data-act="hear" data-i="${i}">🔊 모범 답안 듣기</button>
              <button class="btn small" data-act="shadow" data-i="${i}">🎙 따라 말하기 녹음</button><span class="hint left" data-role="sh${i}"></span></div>
          </details>
        </article>`;
      const hasText = items.some((a) => a.rec && a.rec.transcript);
      root.innerHTML = `
        <section class="panel"><p class="eyebrow">오늘의 말하기 점검</p><h1>내 목소리를 들어 봐요</h1>
          <p class="muted">다시 듣기 → 침묵·말한 시간 확인 → 모범 답안을 듣고 따라 말하기 → 아래에서 공식 기준으로 자기평가.${hasText ? " 받아쓴 글로 [Claude 첨삭 문구 복사]도 할 수 있어요." : ""}</p></section>
        ${items.map(block).join("")}
        <section class="panel"><h2>자기평가 <small>세트 전체 · 공식 말하기 채점 기준</small></h2>
          <div class="selfeval">${CRITERIA.map((c) => `<div class="crit"><div><b>${esc(c.name)}</b><small>${esc(c.desc)}</small></div>
            <div class="scale">${[1, 2, 3, 4, 5].map((v) => `<button class="btn small sc" data-act="rate" data-key="${c.key}" data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}</div>
          <p class="mini muted">1 = 많이 부족 · 3 = 보통 · 5 = 목표 130 수준</p></section>
        <div class="row end sticky-actions">
          ${hasText ? `<button class="btn" data-act="copy">📋 Claude 첨삭 문구 복사</button>` : ""}
          <button class="btn primary big" data-act="finish">저장하고 마치기</button></div>`;
      const self = {};
      let shadowSession = null, shadowIdx = -1;
      root.onclick = async (e) => {
        const b = e.target.closest("[data-act]");
        if (!b) return;
        const act = b.dataset.act;
        if (act === "rate") {
          self[b.dataset.key] = +b.dataset.v;
          root.querySelectorAll(`.sc[data-key="${b.dataset.key}"]`).forEach((x) => x.classList.toggle("on", +x.dataset.v === +b.dataset.v));
        } else if (act === "hear") {
          ET.speech.say(items[+b.dataset.i].model, { rate: 0.9 });
        } else if (act === "shadow") {
          const i = +b.dataset.i, info = root.querySelector(`[data-role="sh${i}"]`);
          if (shadowSession && shadowIdx === i) {
            const r = await shadowSession.stop(); shadowSession = null; ET.recorder.release();
            b.textContent = "🎙 따라 말하기 녹음";
            try { await ET.audioStore.save(APP, pid, { item: items[i].key, kind: "shadow", blob: r.blob, mime: r.mime }); } catch (err) { /* 무시 */ }
            info.innerHTML = `<audio controls src="${URL.createObjectURL(r.blob)}"></audio>`;
          } else if (!shadowSession) {
            try { shadowSession = await ET.recorder.start({}); shadowIdx = i; b.textContent = "⏹ 그만 녹음"; info.textContent = "🔴 따라 말하는 중… 모범 답안을 보며 소리 내어 읽어 보세요."; }
            catch (err) { info.textContent = "마이크를 쓸 수 없어요."; }
          }
        } else if (act === "copy") {
          const text = reviewPrompt(set);
          if (await copyText(text)) toast("복사했어요. claude.ai 새 대화에 붙여 넣으세요.");
          else { modal({ title: "직접 복사해 주세요", message: "자동 복사가 막혀 있어요. Ctrl+C로 복사하세요.", fields: [{ label: "첨삭 요청 문구", type: "textarea", value: text }], ok: "닫기", cancel: "" }); const t = document.querySelector("dialog.modal textarea"); if (t) { t.focus(); t.select(); } }
        } else if (act === "finish") {
          if (shadowSession) { try { await shadowSession.stop(); } catch (err) { /* 무시 */ } ET.recorder.release(); }
          ET.speech.stop();
          if (Object.keys(self).length) DET.store.updateSpeaking(pid, set.id, { self });
          ended = true;
          onDone(Object.assign({}, set, { self: Object.keys(self).length ? self : null }));
        }
      };
    }

    async function quit(force) {
      if (force !== true && !(await confirmBox("말하기를 그만둘까요?", "이번 세트의 점검 기록은 저장되지 않아요(이미 녹음한 파일은 보관함에 남아요).", "그만두기"))) return;
      ended = true; stop(); ET.speech.stop();
      if (session) { try { await session.stop(); } catch (e) { /* 무시 */ } }
      ET.recorder.release();
      document.removeEventListener("keydown", onKey);
      onQuit();
    }

    function onKey(e) {
      if (e.key !== "Enter" || e.repeat) return;
      if (phase === "intro") { e.preventDefault(); begin(); }
      else if (phase === "await") { e.preventDefault(); startRec(); }
    }
    document.addEventListener("keydown", onKey);
    async function begin() {
      if (phase !== "intro") return;
      phase = "starting";
      if (!noMic) await micTest();
      nextStep();
    }

    root.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-act]");
      if (!b || phase === "review") return;
      const act = b.dataset.act;
      if (act === "mictest") micTest();
      else if (act === "start") begin();
      else if (act === "recnow" && (phase === "prep" || phase === "await")) startRec();
      else if (act === "recstop" && phase === "rec") {
        const st = step();
        const spoke = performance.now() - phaseAt;
        if (st.limit >= 60000 && spoke < 60000 && !(await confirmBox("벌써 끝낼까요?", "교재 조언: 90초를 끝까지 쓰는 것이 좋아요. 그래도 끝낼까요?", "끝내기"))) return;
        finishRec(false);
      } else if (act === "peek") { peek = true; const keep = phase; screen(); phase = keep; }
      else if (act === "quit") quit();
    });
    if (mock) begin();
    return { stop: () => quit(true) };
  }

  function setHtml(set) {
    const crit = set.self ? CRITERIA.map((c) => `${c.name.split(" (")[0]} ${set.self[c.key] || "-"}`).join(" · ") : "자기평가 없음";
    const spoke = set.items.filter((a) => a.rec).map((a) => `${a.label.replace("Interactive Speaking", "IS")} ${sec1(a.rec.speakingMs)}초`).join(" · ");
    return `<article class="panel wreview"><div class="phead"><h3>${esc(set.date)} · 말하기</h3><span class="meta">${esc(crit)}</span></div>
      <p class="mini">말한 시간: ${esc(spoke || "녹음 없음")}</p></article>`;
  }

  DET.speaking = { items, isFresh: fresh.isFresh, checkHtml, statsHtml: () => fresh.statsHtml(items()), run, setHtml, CRITERIA, photoPool, metrics, reviewPrompt, copyText };
})();
