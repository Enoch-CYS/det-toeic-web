// 세트 문제 공통 부품(2026-11-30) — Interactive Reading·Listening이 함께 씁니다.
//  · 세트 시계: 세트 전체에 시계 하나(문항별 시간 없음, 공식 Question Guide 2026). 0초가 되면 onEnd
//  · 난이도 고르기: 세트는 한 회에 1개라 최근 정답률로 한 난이도를 정합니다
//  · 결과 화면: 문장을 차례로 읽기(두 목소리 가능)·번역 숨기기, 단어 비교(철자 너그럽게)
(function () {
  const { esc } = ET.ui;

  const clock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

  // 세트 시계. root 안의 [data-role="clock"]·.timebar i 를 그때그때 찾아 고칩니다(화면을 다시 그려도 이어짐).
  function timer(root, limitMs, onEnd, { lowMs = 60000 } = {}) {
    const start = performance.now();
    let raf = null, to = null, stopped = false;
    const left = () => Math.max(0, limitMs - (performance.now() - start));
    function paint() {
      const l = left();
      root.querySelectorAll('[data-role="clock"]').forEach((c) => { c.textContent = clock(l); c.classList.toggle("low", l < lowMs); });
      const bar = root.querySelector(".timebar i");
      if (bar) { bar.style.transform = `scaleX(${l / limitMs})`; bar.parentElement.classList.toggle("low", l < lowMs); }
    }
    const tick = () => { if (stopped) return; paint(); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    to = setTimeout(() => { if (!stopped) { stopped = true; cancelAnimationFrame(raf); paint(); onEnd(); } }, limitMs);
    return {
      left, used: () => Math.min(limitMs, performance.now() - start), paint,
      stop() { stopped = true; clearTimeout(to); cancelAnimationFrame(raf); }
    };
  }

  // 한 회에 세트 1개: 최근 정답률(같은 유형 최근 3회)과 목표 점수로 난이도 하나
  //  처음·60% 미만 = 쉬움, 85% 이상 = 어려움, 그 사이 = 보통. 목표 130 이상이면 75%부터 어려움
  function levelFor(pid, type) {
    const acc = ET.picker.recentAcc(DET.store.sessionsOf(pid), type);
    if (acc === null || acc < 60) return 1;
    const hard = DET.score.target(pid) >= 130 ? 75 : 85;
    return acc >= hard ? 3 : 2;
  }
  function pickSet(pid, type, all, KEY) {
    const lv = levelFor(pid, type);
    return ET.picker.pick({
      all, state: DET.store.itemsOf(pid), key: KEY, n: 1, dueMax: 1, today: ET.ui.today(),
      mix: (m) => ({ 1: lv === 1 ? m : 0, 2: lv === 2 ? m : 0, 3: lv === 3 ? m : 0 })
    });
  }

  // 낱말 비교(듣고 빈칸 채우기): 철자는 너그럽게(공식: 철자 무관) — 소문자·문장부호 없이, 낱말마다 편집 거리 1~2까지 같은 낱말
  const norm = (s) => String(s || "").toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  function lev(a, b) {
    const m = a.length, n = b.length;
    const d = Array.from({ length: m + 1 }, (_, i) => [i].concat(new Array(n).fill(0)));
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  const near = (a, b) => a === b || lev(a, b) <= (b.length >= 7 ? 2 : b.length >= 4 ? 1 : 0);
  // 돌려줌: { score 0~1, ok } — 정답 낱말 중 맞은 비율, 남는 낱말이 있으면 조금 깎음
  function matchWords(typed, answers) {
    const t = norm(typed).split(" ").filter(Boolean);
    let best = { score: 0, ok: false };
    answers.forEach((ans) => {
      const a = norm(ans).split(" ").filter(Boolean);
      const used = new Array(t.length).fill(false);
      let hit = 0;
      a.forEach((w) => { const k = t.findIndex((x, i) => !used[i] && near(x, w)); if (k >= 0) { used[k] = true; hit++; } });
      const extra = used.filter((u) => !u).length;
      const score = a.length ? Math.max(0, (hit - 0.5 * extra) / a.length) : 0;
      const ok = hit === a.length && extra === 0;
      if (score > best.score || (ok && !best.ok)) best = { score: Math.min(1, score), ok };
    });
    return best;
  }

  // 결과 화면 도구: [data-rd] 줄을 차례로 읽고(읽는 줄 테두리), 번역 숨기기. 줄: data-rd="번호" data-t="글" data-who="f|m"
  function reviewTools(root, { auto = false, hideKey = "setHideTr" } = {}) { // 자동 읽기 끔(2026-11-30 사용자 피드백): 🔊·「처음부터 읽기」로만
    const box = root.querySelector(".set-review");
    if (!box) return;
    const lines = Array.from(box.querySelectorAll("[data-rd]"));
    const btn = box.querySelector('[data-set-act="read"]');
    let token = 0, reading = false;
    const mark = (el) => lines.forEach((x) => x.classList.toggle("reading", x === el));
    const idle = () => { reading = false; mark(null); if (btn) btn.textContent = "▶ 처음부터 읽기"; };
    function play(from = 0) {
      const my = ++token;
      reading = true; if (btn) btn.textContent = "⏹ 읽기 멈추기";
      const step = (i) => {
        if (my !== token || !box.isConnected) return;
        if (i >= lines.length) return idle();
        const el = lines[i];
        mark(el);
        el.scrollIntoView({ block: "center", behavior: "smooth" }); // 읽는 문장을 화면 가운데로
        ET.speech.say(el.dataset.t, { who: el.dataset.who || undefined, onend: () => setTimeout(() => step(i + 1), 350) });
      };
      step(from);
    }
    box.addEventListener("click", (e) => {
      if (e.target.closest("[data-say]")) { if (reading) { token++; idle(); } return; }
      const b = e.target.closest("[data-set-act]");
      if (!b) return;
      if (b.dataset.setAct === "read") { if (reading) { token++; ET.speech.stop(); idle(); } else play(0); }
      else if (b.dataset.setAct === "tr") {
        const hide = !box.classList.contains("hide-tr");
        box.classList.toggle("hide-tr", hide);
        DET.store.saveSettings({ [hideKey]: hide });
        b.textContent = hide ? "번역 보이기" : "번역 숨기기";
      }
    });
    if (auto && ET.speech.ok && !ET.speech.missingEnglish() && lines.length) setTimeout(() => { if (box.isConnected) play(0); }, 500);
    else idle();
  }
  const toolsHtml = (hideKey = "setHideTr") => `<div class="row rc-tools">
      <button type="button" class="btn" data-set-act="read">▶ 처음부터 읽기</button>
      <button type="button" class="btn ghost" data-set-act="tr">${DET.store.settings()[hideKey] ? "번역 보이기" : "번역 숨기기"}</button></div>`;
  const hideTr = (hideKey = "setHideTr") => !!DET.store.settings()[hideKey];

  // 한 줄(영어 + 🔊 + ⭐ + 번역). who: 목소리, label: 말한 사람
  function lineHtml({ en, html, ko, who = "", label = "", star = "", rd = true, cls = "" }) {
    return `<li class="rc-s ${cls}"${rd ? ` data-rd data-t="${esc(en)}"${who ? ` data-who="${who}"` : ""}` : ""}>
      <div class="rc-en">${ET.speech.btn(en, "🔊", "읽어 주기", "ib", who)}${label ? `<span class="spk">${label}</span>` : ""}<span class="en">${html || esc(en)}</span>${star}</div>
      ${ko ? `<p class="rc-tr">${esc(ko)}</p>` : ""}</li>`;
  }

  // 쓰기·말하기에서 안 해 본 문제를 내는 순서(2026-12-22, 5판): 쉬움 → 보통 → 어려움 번갈아.
  //  수준마다 해 본 수가 가장 적은 수준을 먼저 내므로, 중간부터 써도 균형이 맞춰짐. seen(x) = 해 본 문제인가
  function byTurns(list, seen) {
    const lv = (x) => x.lv || 1, n = {}, left = list.filter((x) => !seen(x)), out = [];
    list.forEach((x) => { n[lv(x)] = (n[lv(x)] || 0) + (seen(x) ? 1 : 0); });
    while (left.length) {
      let at = 0;
      left.forEach((x, i) => { const a = lv(x), b = lv(left[at]); if (n[a] < n[b] || (n[a] === n[b] && a < b)) at = i; });
      n[lv(left[at])]++;
      out.push(left.splice(at, 1)[0]);
    }
    return out;
  }

  // 「새 문항」 표시와 관리자 검수(2026-12-22, 문제 늘리기 2판) — 유형마다 목록(list)·기기 설정 이름(setting)만 다르게 씀.
  //  검수 끝 목록은 기기 설정에 둡니다(사용자·기록과 상관없는 문제은행 표시라서, 1판 rcChecked와 같음).
  function freshKit({ type, list, setting }) {
    const done = () => DET.store.settings()[setting] || [];
    const isFresh = (id) => list().includes(id) && !done().includes(id);
    const isAdmin = () => { const p = DET.store.profile(DET.store.lastProfile()); return !!p && p.role === "admin"; };
    const tag = (id) => (isFresh(id) ? `<span class="tag fresh" data-fresh-tag="${esc(id)}" title="Claude가 새로 지은 문제예요. 검수가 끝나면 표시가 사라져요.">새 문항</span>` : "");
    const button = (id) => (isFresh(id) && isAdmin() ? `<button type="button" class="btn ghost small" data-fresh-ok="${esc(id)}" data-fresh-set="${esc(setting)}">✔ 검수 끝</button>` : "");
    // 기록 화면(관리자만): 남은 수와 검수 목록. 누르면 app.js freshPage가 정답·해설이 펼쳐진 화면을 엶
    function statsHtml(items) {
      const all = list();
      if (!isAdmin() || !all.length) return "";
      const left = items.filter((it) => isFresh(it.id));
      return `<p class="mini"><span class="tag fresh">새 문항</span> 검수: 새 세트 ${all.length}개 중 <b class="accent">${all.length - left.length}개</b> 끝 · 남은 ${left.length}개</p>
        ${left.length ? `<details class="fresh-box"><summary>검수 목록 열기 <small>(누르면 문제·정답·해설이 바로 펼쳐져요)</small></summary>
          <div class="fresh-list">${left.map((it) => `<button type="button" class="btn" data-act="fresh" data-type="${type}" data-id="${esc(it.id)}">${it.title ? `<span class="en">${esc(it.title)}</span>` : `<span>${esc(it.topic)}</span>`}<small>${DET.config.levels[it.lv]} · ${it.where || (it.mock ? "모의고사" : "훈련")}</small></button>`).join("")}</div></details>` : ""}`;
    }
    return { isFresh, isAdmin, tag, button, statsHtml };
  }
  // 「✔ 검수 끝」은 결과·모의고사 해설·검수 화면 어디서나 눌리므로 문서에서 한 번만 잡음
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-fresh-ok]");
    if (!b) return;
    const id = b.dataset.freshOk, set = b.dataset.freshSet;
    const list = DET.store.settings()[set] || [];
    if (!list.includes(id)) DET.store.saveSettings({ [set]: list.concat([id]) });
    document.querySelectorAll("[data-fresh-tag]").forEach((t) => { if (t.dataset.freshTag === id) t.remove(); });
    b.outerHTML = `<span class="meta accent">✔ 검수 끝</span>`;
    ET.ui.toast("검수 끝으로 표시했어요. 이 기기에서는 「새 문항」 표시가 사라져요.");
  });

  DET.sets = { byTurns, freshKit, clock, timer, levelFor, pickSet, norm, matchWords, reviewTools, toolsHtml, hideTr, lineHtml };
})();
