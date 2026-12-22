// Interactive Reading(2026-11-30) — 지문 하나로 6문항을 세트 시계 하나(7·8분) 안에 풉니다. 공식 Question Guide 2026 + 비법서 화면 배치.
//  순서: ① Complete the Sentences(첫 문단 빈칸 단어 고르기) → ② Complete the Passage(둘째 문단 빈 문장 고르기)
//        → ③④ Highlight the Answer(지문에서 답을 끌어 표시, 2번) → ⑤ Identify the Idea → ⑥ Title the Passage
//  화면: 왼쪽 지문 · 오른쪽 문제 · 위 세트 시계 · 오른쪽 아래 제출. 앞 문항으로 돌아갈 수 없고, 0초면 남은 문항은 빈 답으로 제출(엄격).
//  채점: 빈칸 하나·문항 하나가 1점(빈칸 수 + 5점). Highlight는 겹친 정도(부분 점수)로, 80% 이상 덮고 군더더기가 적으면 정답.
//  다 풀면 틀린 문항만 근거 힌트를 보고 한 번 더(기록·복습은 처음 답 기준). 복습은 세트 단위(하나라도 틀리면 1·3·7일).
(function () {
  const { esc, shuffle } = ET.ui;
  const T = () => DET.config.types.ir;
  const KEY = (it) => "ir:" + it.id;
  const Q_NAMES = { cts: "Complete the Sentences", ctp: "Complete the Passage", hl: "Highlight the Answer", idea: "Identify the Idea", title: "Title the Passage" };
  const Q_KO = { cts: "빈칸 단어 고르기", ctp: "빈 문장 고르기", hl: "답을 지문에서 표시", idea: "글에 나온 생각 고르기", title: "제목 고르기" };

  // ── 문제은행 풀기 ──
  const tokNorm = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
  let cache = null;
  function items() {
    if (cache) return cache;
    cache = DET.packs.interactiveReading.items.map((x) => {
      const sents = [];   // { en, ko, para, parts: [글, 빈칸번호, 글…] }
      const gaps = [];    // { word, opts, ko, si }
      [x.p1, x.p2].forEach((para, pi) => para.forEach((s, j) => {
        const si = sents.length;
        const parts = [];
        let last = 0;
        s.replace(/\[\[([^\]]+)\]\]/g, (m, inner, at) => {
          parts.push(s.slice(last, at));
          const opts = inner.split("|");
          gaps.push({ word: opts[0], opts, ko: (x.gl || {})[opts[0]] || "", si });
          parts.push(gaps.length - 1);
          last = at + m.length;
          return m;
        });
        parts.push(s.slice(last));
        const en = parts.map((p) => (typeof p === "number" ? gaps[p].word : p)).join("");
        sents.push({ en, ko: (pi ? x.ko2 : x.ko1)[j] || "", para: pi, parts });
      }));
      const n1 = x.p1.length;
      const ctpAt = n1 + x.ctp.at;
      // 낱말 조각(Highlight용): 문장마다 띄어쓰기로 나눔
      const toks = [];
      sents.forEach((s, si) => s.en.split(/\s+/).filter(Boolean).forEach((w) => toks.push({ w, si })));
      const span = (ans) => {
        const a = ans.split(/\s+/).map(tokNorm).filter(Boolean);
        for (let i = 0; i + a.length <= toks.length; i++) {
          if (a.every((w, k) => tokNorm(toks[i + k].w) === w)) return [i, i + a.length - 1];
        }
        console.warn("IR: Highlight 답을 지문에서 못 찾음", x.key, ans);
        return [0, 0];
      };
      const hl = x.hl.map((h) => { const sp = span(h.a); return Object.assign({}, h, { span: sp, si: toks[sp[0]].si }); });
      return {
        id: x.key, lv: x.lv, mock: !!x.mock, genre: x.genre, min: x.min || 7, title: x.title.a, sents, gaps, toks, n1, ctpAt,
        ctp: x.ctp, hl, idea: x.idea, titleQ: x.title, gl: x.gl || {}
      };
    });
    return cache;
  }
  // 「새 문항」 표시·검수(2026-12-22): data/interactive-reading-3.js의 fresh
  const fresh = DET.sets.freshKit({ type: "ir", list: () => DET.packs.interactiveReading.fresh || [], setting: "irChecked" });
  const pick = (pid) => DET.sets.pickSet(pid, "ir", items().filter((x) => !x.mock), KEY); // mock = 모의고사 전용 지문(2026-12-02)
  const unitsOf = (it) => it.gaps.length + 5;

  // ── 지문 그리기 ──
  // v: { mode: "cts"|"ctp"|"full"|"hl", picks[], gapState[], slot, sel:[s,e], ev:Set, answerSpan, showCtp }
  function passageHtml(it, v) {
    const paraHtml = (pi) => it.sents.map((s, si) => {
      if (s.para !== pi) return "";
      if (si === it.ctpAt && v.mode === "cts") return ""; // 첫 문항에서는 둘째 문단의 빈 문장 자리가 보이지 않음
      if (si === it.ctpAt && v.mode === "ctp") {
        return `<span class="ir-slot ${v.slot ? "filled" : ""}" data-s="${si}">${v.slot ? esc(v.slot) : "&nbsp;"}</span> `;
      }
      const evc = v.ev && v.ev.has(si) ? " ev" : "";
      let inner;
      if (v.mode === "hl") {
        inner = it.toks.map((t, ti) => {
          if (t.si !== si) return "";
          const on = v.sel && ti >= Math.min(v.sel[0], v.sel[1]) && ti <= Math.max(v.sel[0], v.sel[1]);
          const ans = v.answerSpan && ti >= v.answerSpan[0] && ti <= v.answerSpan[1];
          return `<span class="tk${on ? " on" : ""}${ans ? " ans" : ""}" data-t="${ti}">${esc(t.w)}</span>`;
        }).join(" ");
      } else if (v.mode === "cts" && s.para === 0) {
        inner = s.parts.map((p) => {
          if (typeof p !== "number") return esc(p);
          const w = v.picks[p];
          const st = v.gapState ? v.gapState[p] : "";
          return `<span class="ir-gap ${w ? "filled" : ""} ${st || ""}" data-g="${p}"><small>${p + 1}</small>${w ? esc(w) : "&nbsp;"}</span>`;
        }).join("");
      } else inner = esc(s.en);
      return `<span class="ir-s${evc}" data-s="${si}">${inner}</span> `;
    }).join("");
    return `<p class="eyebrow">Passage</p><div class="ir-text"><p>${paraHtml(0)}</p><p>${paraHtml(1)}</p></div>`;
  }

  // 모의고사(2026-12-02): item·min을 받아 안내 없이 바로 시작, 다시 풀기 없이 끝, onQ(문항 번호)로 지금 문항을 알림. 돌려줌 { stop }
  function run(root, { pid, onFinish, onQuit, item, min, mock = false, onQ }) {
    const it = item || pick(pid)[0];
    const LIMIT = (min || it.min) * 60000;
    // 선택지 순서는 세트를 시작할 때 한 번 섞음(정답 = ok)
    const opt = (a, wrong) => shuffle([{ t: a, ok: true }].concat(wrong.map((t) => ({ t, ok: false }))));
    const O = {
      cts: it.gaps.map((g) => shuffle(g.opts.slice())),
      ctp: opt(it.sents[it.ctpAt].en, it.ctp.wrong),
      idea: opt(it.idea.a, it.idea.wrong),
      title: opt(it.titleQ.a, it.titleQ.wrong)
    };
    const QS = [{ kind: "cts" }, { kind: "ctp" }, { kind: "hl", k: 0 }, { kind: "hl", k: 1 }, { kind: "idea" }, { kind: "title" }];
    const res = QS.map(() => null);   // 처음 답 채점 결과
    let qi = 0, phase = "intro", ended = false, clockT = null, retryList = [], ri = 0, shown = false;
    let cur = null; // 지금 문항의 입력: { picks[], choice, sel }
    let this_ms = 0; // 세트에 쓴 시간
    const blankInput = () => ({ picks: it.gaps.map(() => ""), choice: -1, sel: null });

    root.innerHTML = `
      <section class="panel intro">
        <p class="eyebrow">${esc(T().name)} · 세트 문제</p>
        <h1>지문 하나로 6문항을 ${it.min}분 안에</h1>
        <ul class="rules">
          <li><b>문항별 시간이 없어요.</b> 위의 세트 시계(${it.min}:00) 하나가 줄어들어요. 0초가 되면 남은 문항은 빈 답으로 제출돼요.</li>
          <li>순서: 빈칸 단어 고르기 → 빈 문장 고르기 → 답 표시하기 2번 → 글의 생각 고르기 → 제목 고르기</li>
          <li><b>앞 문항으로 돌아갈 수 없어요.</b> 모든 빈칸을 골라야 다음으로 넘어가요.</li>
          <li>답 표시하기는 실제 시험처럼 답이 되는 <b>이어진 구절을 끌어서</b> 표시해요(첫 낱말 → 끝 낱말을 차례로 눌러도 돼요). 한 문장 안에서, 확실하지 않으면 그 문장 전체.</li>
          <li>마지막 제목 문제에 <b>1분은 남기기</b>. 다 풀면 틀린 문항만 근거 힌트를 보고 한 번 더 풀어요(기록은 처음 답으로).</li>
        </ul>
        <div class="keys"><span><kbd>1</kbd>~<kbd>5</kbd> 선택지</span><span><kbd>Enter</kbd> 제출</span></div>
        <div class="row center"><button class="btn primary big" data-act="start">시작하기 <kbd>Enter</kbd></button></div>
      </section>`;

    const q = () => (phase === "retry" ? QS[retryList[ri]] : QS[qi]);
    const qIndex = () => (phase === "retry" ? retryList[ri] : qi);

    // 지금 문항이 제출할 수 있는 상태인지
    function canSubmit() {
      const k = q().kind;
      if (k === "cts") return cur.picks.every((p, i) => p || (phase === "retry" && res[0].gaps[i]));
      if (k === "hl") return !!cur.sel;
      return cur.choice >= 0;
    }

    function viewFor() {
      const k = q().kind;
      const v = { mode: k === "cts" ? "cts" : k === "ctp" ? "ctp" : k === "hl" ? "hl" : "full", picks: cur.picks, sel: cur.sel, ev: new Set() };
      if (k === "ctp" && cur.choice >= 0) v.slot = O.ctp[cur.choice].t;
      if (phase === "retry") {
        if (k === "cts") v.gapState = it.gaps.map((g, i) => (res[0].gaps[i] ? "good" : shown ? (cur.picks[i] === g.word ? "good" : "bad") : "bad"));
        if (k === "ctp") (it.ctp.ev || []).forEach((s) => v.ev.add(s));
        if (k === "idea") (it.idea.ev || []).forEach((s) => v.ev.add(s));
        if (k === "title") (it.titleQ.ev || it.idea.ev || []).forEach((s) => v.ev.add(s));
        if (k === "hl" && shown) v.answerSpan = it.hl[q().k].span;
        if (k === "ctp" && shown) v.slot = it.sents[it.ctpAt].en;
      }
      return v;
    }

    function panelHtml() {
      const k = q().kind;
      const retry = phase === "retry";
      const lock = retry && shown;
      const choices = (list, cls = "") => `<div class="ir-opts ${cls}">${list.map((o, i) => {
        const mark = lock ? (o.ok ? " good" : i === cur.choice ? " bad" : "") : "";
        return `<button type="button" class="opt${cur.choice === i ? " on" : ""}${mark}" data-o="${i}" ${lock ? "disabled" : ""}><kbd>${i + 1}</kbd><span>${esc(o.t)}</span></button>`;
      }).join("")}</div>`;
      let body = "";
      if (k === "cts") {
        body = `<h2 class="en">Select the best option for each missing word</h2><p class="mini muted">빈칸마다 알맞은 단어를 고르세요. 모두 골라야 제출돼요.</p>
          <div class="ir-picks">${it.gaps.map((g, i) => {
            const fixed = retry && res[0].gaps[i];
            const st = retry ? (fixed ? "good" : lock ? (cur.picks[i] === g.word ? "good" : "bad") : "bad") : "";
            return `<label class="ir-pick ${st}"><span class="no">${i + 1}</span>
              <select data-g="${i}" ${fixed || lock ? "disabled" : ""}><option value="">Select a word</option>${O.cts[i].map((w) => `<option ${cur.picks[i] === w ? "selected" : ""}>${esc(w)}</option>`).join("")}</select>
              ${retry && !fixed ? `<small class="hintko">💡 ${esc(g.ko || "앞뒤 낱말로 품사를 따져 보세요")}</small>` : ""}${lock && !fixed && cur.picks[i] !== g.word ? `<small class="good-t">정답 ${esc(g.word)}</small>` : ""}</label>`;
          }).join("")}</div>`;
      } else if (k === "ctp") {
        body = `<h2 class="en">Select the best sentence to complete the passage</h2><p class="mini muted">빈 자리에 들어갈 문장을 고르세요. 고르면 지문에 미리 넣어 보여 줘요.</p>${choices(O.ctp)}`;
      } else if (k === "hl") {
        const h = it.hl[q().k];
        const selText = cur.sel ? it.toks.slice(Math.min(...cur.sel), Math.max(...cur.sel) + 1).map((t) => t.w).join(" ") : "";
        body = `<h2 class="en">Highlight text in the passage to answer the question below</h2>
          <p class="ir-question en">${esc(h.q)}</p>${retry ? `<p class="hintko">💡 ${esc(h.qko || "")} · ${it.sents[h.si].para ? "둘째" : "첫째"} 문단에 있어요</p>` : ""}
          <div class="ir-selbox ${cur.sel ? "has" : ""}">${cur.sel ? esc(selText) : "답이 되는 구절을 끌어서 표시하세요 (Click and drag to highlight text)"}</div>
          <p class="mini muted">${cur.sel && cur.sel[0] === cur.sel[1] ? "👉 이제 구절의 <b>끝 낱말</b>을 누르면 그 사이가 모두 표시돼요." : "끌기 어렵다면 <b>첫 낱말 → 끝 낱말</b>을 차례로 눌러도 돼요. 한 문장 안에서, 질문의 답이 되는 이어진 구절(낱말 하나가 아님)을 표시해요."}</p>
          ${cur.sel && !lock ? `<button type="button" class="btn ghost small" data-act="clearsel">표시 지우기</button>` : ""}
          ${lock ? `<p class="good-t en">정답: ${esc(h.a)}</p>` : ""}`;
      } else if (k === "idea") {
        body = `<h2 class="en">Select the idea that is expressed in the passage</h2><p class="mini muted">지문에 실제로 나온 생각을 고르세요(단어만 같은 함정 주의).</p>${choices(O.idea)}`;
      } else {
        body = `<h2 class="en">Select the best title for the passage</h2><p class="mini muted">글 전체를 가장 잘 담은 짧은 제목을 고르세요.</p>${choices(O.title)}`;
      }
      if (retry && (k === "ctp" || k === "idea" || k === "title") && !lock) body += `<p class="hintko">💡 지문의 <b>테두리 문장</b>이 근거예요.</p>`;
      if (lock) {
        const ok = judge(true).ok;
        body += `<div class="fb-msg ${ok ? "ok" : "fix"}"><p>${ok ? "✓ 다시 풀어 맞혔어요." : "정답을 확인하고 넘어가요. 결과 화면에 근거와 번역이 있어요."}</p></div>`;
      }
      return body;
    }

    function screen() {
      const old = root.querySelector(".set-passage");
      const keep = old ? old.scrollTop : 0;
      const retry = phase === "retry";
      const k = q().kind;
      const btn = retry && shown
        ? `<button class="btn primary" data-act="next" autofocus>${ri + 1 < retryList.length ? "다음 문항" : "결과 보기"} <kbd>Enter</kbd></button>`
        : `<button class="btn primary" data-act="submit" ${canSubmit() ? "" : "disabled"}>${retry ? "다시 제출" : "제출"} <kbd>Enter</kbd></button>`;
      root.innerHTML = `
        <section class="drill setq ir">
          <header class="drill-head">
            <span class="eyebrow">${esc(T().name)}${retry ? " · 다시 풀기" : ""}${it.review ? " · 복습" : ""} ${mock ? "" : fresh.tag(it.id)}</span>
            <span class="count">${retry ? `틀린 문항 ${ri + 1} / ${retryList.length}` : `⏱ <b data-role="clock">${DET.sets.clock(clockT ? clockT.left() : LIMIT)}</b> <small>for 6 questions</small> · ${qi + 1} / 6`}</span>
            <button class="btn ghost small" data-act="quit">그만하기</button>
          </header>
          <div class="timebar ${retry ? "off" : ""}" aria-hidden="true"><i></i></div>
          <p class="qname"><b>${qIndex() + 1}. ${esc(Q_NAMES[k])}</b> <small>${esc(Q_KO[k])}${k === "hl" ? ` (${q().k + 1}/2)` : ""}</small></p>
          <div class="set-grid">
            <article class="set-passage ${k === "hl" && !(retry && shown) ? "hl-on" : ""}">${passageHtml(it, viewFor())}</article>
            <aside class="set-q">${panelHtml()}</aside>
          </div>
          <div class="row end">${btn}</div>
        </section>`;
      const np = root.querySelector(".set-passage");
      if (np) np.scrollTop = keep;
      if (onQ && phase === "q") onQ(qi, Q_NAMES[k]);
      if (clockT) clockT.paint();
      const f = root.querySelector("[autofocus]");
      if (f) f.focus();
    }

    // 채점: 지금 문항의 입력(cur)으로
    function judge(again) {
      const k = q().kind;
      if (k === "cts") {
        const g = it.gaps.map((x, i) => (again && res[0].gaps[i]) || cur.picks[i] === x.word);
        return { gaps: g, nOk: g.filter(Boolean).length, ok: g.every(Boolean), picks: cur.picks.slice() };
      }
      if (k === "hl") {
        const h = it.hl[q().k];
        if (!cur.sel) return { ok: false, part: 0, sel: null };
        const s = Math.min(...cur.sel), e = Math.max(...cur.sel);
        const [a0, a1] = h.span;
        const over = Math.max(0, Math.min(e, a1) - Math.max(s, a0) + 1);
        const rec = over / (a1 - a0 + 1), pre = over / (e - s + 1);
        const part = rec + pre ? (2 * rec * pre) / (rec + pre) : 0;
        return { ok: rec >= 0.8 && pre >= 0.6, part, sel: [s, e] };
      }
      const list = O[k];
      const c = cur.choice;
      return { ok: c >= 0 && list[c].ok, pick: c >= 0 ? list[c].t : "" };
    }
    const blank = (k) => (k === "cts" ? { gaps: it.gaps.map(() => false), nOk: 0, ok: false, picks: it.gaps.map(() => "") } : k === "hl" ? { ok: false, part: 0, sel: null } : { ok: false, pick: "" });

    function start() {
      phase = "q"; qi = 0; cur = blankInput();
      clockT = DET.sets.timer(root, LIMIT, timeUp);
      screen();
    }
    function submit() {
      if (!canSubmit()) return;
      if (phase === "q") {
        res[qi] = judge(false);
        qi++;
        if (qi >= QS.length) return toRetry(false);
        cur = blankInput(); screen();
      } else if (phase === "retry" && !shown) {
        const r = judge(true);
        res[retryList[ri]].retry = r.ok;
        if (q().kind === "cts") res[retryList[ri]].retryPicks = cur.picks.slice();
        shown = true; screen();
      }
    }
    function timeUp() {
      if (ended || phase !== "q") return;
      for (let i = qi; i < QS.length; i++) {
        if (i === qi && QS[i].kind === "cts") { res[i] = judge(false); continue; } // 고른 빈칸까지는 채점
        res[i] = i === qi && canSubmit() ? judge(false) : blank(QS[i].kind);
        res[i].timeout = true;
      }
      ET.ui.toast("시간이 끝났어요. 남은 문항은 빈 답으로 제출했어요.");
      toRetry(true);
    }
    function toRetry(timeout) {
      if (clockT) clockT.stop();
      const used = clockT ? clockT.used() : LIMIT;
      this_ms = timeout ? LIMIT : used;
      retryList = QS.map((x, i) => i).filter((i) => !res[i].ok);
      if (!retryList.length || mock) return finish(false);
      phase = "retry"; ri = 0; shown = false;
      cur = blankInput();
      if (QS[retryList[0]].kind === "cts") cur.picks = it.gaps.map((g, i) => (res[0].gaps[i] ? g.word : ""));
      screen();
    }
    function nextRetry() {
      ri++; shown = false;
      if (ri >= retryList.length) return finish(false);
      cur = blankInput();
      screen();
    }
    function finish(quit) {
      if (ended) return;
      ended = true;
      if (clockT) clockT.stop();
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerup", dragEnd);
      document.removeEventListener("pointercancel", dragEnd);
      if (quit) return onQuit(null); // 세트를 다 풀지 않았으면 기록하지 않음
      const n = unitsOf(it);
      const nOk = res.reduce((a, r, i) => a + (QS[i].kind === "cts" ? r.nOk : r.ok ? 1 : 0), 0);
      const lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
      lv[it.lv] = [n, nOk];
      const timeout = res.some((r) => r.timeout);
      const answer = { item: it, ok: nOk === n, nOk, n, res: res.map((r, i) => Object.assign({ kind: QS[i].kind, k: QS[i].k }, r)), opts: O, ms: this_ms, timeout, min: LIMIT / 60000 };
      onFinish({ type: "ir", n, ok: nOk, msSum: this_ms, ms: this_ms / n, lv, answers: [answer], unit: "점", msLabel: "문항당 걸린 시간" });
    }

    // ── 입력 ──
    function choose(i) {
      const k = q().kind;
      if (!(k === "ctp" || k === "idea" || k === "title") || (phase === "retry" && shown)) return;
      if (i < 0 || i >= O[k].length) return;
      cur.choice = i; screen();
    }
    function onKey(e) {
      if (e.ctrlKey || e.altKey || e.metaKey || ended) return;
      if (phase === "intro") { if (e.key === "Enter") { e.preventDefault(); start(); } return; }
      if (e.key === "Enter") {
        if (e.repeat) return;
        e.preventDefault();
        if (phase === "retry" && shown) nextRetry(); else submit();
        return;
      }
      const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
      if (m && !(e.target && e.target.closest && e.target.closest("select"))) { e.preventDefault(); choose(+m[1] - 1); }
    }
    document.addEventListener("keydown", onKey);

    root.addEventListener("change", (e) => {
      const s = e.target.closest("select[data-g]");
      if (!s) return;
      cur.picks[+s.dataset.g] = s.value;
      screen();
      const nx = root.querySelector(`select[data-g="${+s.dataset.g + 1}"]:not([disabled])`);
      if (nx && !nx.value) nx.focus();
    });
    root.addEventListener("click", (e) => {
      const o = e.target.closest("[data-o]");
      if (o) return choose(+o.dataset.o);
      const g = e.target.closest(".ir-gap[data-g]");
      if (g) { const s = root.querySelector(`select[data-g="${g.dataset.g}"]`); if (s && !s.disabled) s.focus(); return; }
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act;
      if (act === "start" && phase === "intro") start();
      else if (act === "submit") submit();
      else if (act === "next") nextRetry();
      else if (act === "clearsel") { cur.sel = null; anchor = null; screen(); }
      else if (act === "quit") finish(true);
    });

    // Highlight: 낱말을 누른 채 끌어 범위를 정함(마우스·터치). 끄는 동안은 글자색·밑줄만 바꿈
    let drag = null;
    const tkAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest && el.closest(".hl-on .tk"); };
    function paintSel() {
      if (!cur.sel) return;
      const s = Math.min(...cur.sel), e = Math.max(...cur.sel);
      root.querySelectorAll(".hl-on .tk").forEach((t) => { const i = +t.dataset.t; t.classList.toggle("on", i >= s && i <= e); });
    }
    // 실제 시험 = 답이 되는 「이어진 구절」을 끌어서 표시(Click and drag). 이 앱은 태블릿·마우스를 위해
    // 「첫 낱말 누르기 → 끝 낱말 누르기」(두 번 누르기)로도 같은 구절을 표시할 수 있게 함(2026-11-30 사용자 피드백)
    let anchor = null; // 한 낱말만 눌러 둔 상태의 시작 낱말
    root.addEventListener("pointerdown", (e) => {
      const t = e.target.closest && e.target.closest(".hl-on .tk");
      if (!t || q().kind !== "hl") return;
      e.preventDefault();
      const i = +t.dataset.t;
      if (anchor !== null && anchor !== i && it.toks[anchor].si === it.toks[i].si && cur.sel && cur.sel[0] === cur.sel[1]) {
        cur.sel = [anchor, i]; anchor = null;           // 두 번째로 누른 낱말까지 이어서 표시
        drag = { si: it.toks[i].si, from: i };
      } else {
        cur.sel = [i, i]; anchor = i;                   // 새로 시작(끌면 그대로 넓어짐)
        drag = { si: it.toks[i].si, from: i };
      }
      paintSel();
    });
    root.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const t = tkAt(e.clientX, e.clientY);
      if (!t) return;
      let i = +t.dataset.t;
      if (it.toks[i].si !== drag.si) {
        const same = it.toks.map((x, k) => (x.si === drag.si ? k : -1)).filter((k) => k >= 0);
        i = i > cur.sel[0] ? same[same.length - 1] : same[0];
      }
      if (i !== cur.sel[1]) { cur.sel[1] = i; anchor = null; paintSel(); } // 끌었으면 두 번 누르기 상태는 끝
    });
    function dragEnd() { if (!drag) return; drag = null; screen(); }
    document.addEventListener("pointerup", dragEnd);
    document.addEventListener("pointercancel", dragEnd);
    if (mock) start();
    return { stop: () => finish(true) };
  }

  // ── 결과 화면(2026-11-30): 문항별 내 답·정답·근거 문장 + 지문 전체(문장마다 🔊·⭐·번역), 결과가 나오면 지문을 한 번 읽어 줌 ──
  function reviewHtml(result) {
    const a = result.answers[0];
    const it = a.item;
    const WB = DET.wordbook;
    const sentEn = (si) => it.sents[si].en;
    const quote = (sis) => sis.map((si) => `<blockquote class="evq"><span class="en">${esc(sentEn(si))}</span> ${ET.speech.btn(sentEn(si))}<small>${esc(it.sents[si].ko)}</small></blockquote>`).join("");
    const mark = (r) => (r.ok ? `<span class="okm">✓ 정답</span>` : r.retry ? `<span class="fixm">처음엔 틀림 → 다시 풀어 맞힘</span>` : `<span class="fixm">${r.timeout ? "시간 끝(빈 답)" : "틀림"}</span>`);
    const qs = a.res.map((r, i) => {
      let body = "";
      if (r.kind === "cts") {
        body = `<ul class="ir-gaprev">${it.gaps.map((g, gi) => `<li class="${r.gaps[gi] ? "ok" : "fix"}"><span class="no">${gi + 1}</span>
          ${r.gaps[gi] ? `<b class="good">${esc(g.word)}</b>` : `${r.picks[gi] ? `<s>${esc(r.picks[gi])}</s> → ` : "(빈 답) → "}<b class="bad">${esc(g.word)}</b>`}
          <span class="ko">${esc(g.ko)}</span>${WB ? WB.starBtn(WB.entry.irWord(it, g)) : ""}</li>`).join("")}</ul>
          <p class="mini muted">근거 = 빈칸이 있는 문장 자체(품사·앞뒤 낱말). 아래 지문에서 번역과 함께 보세요.</p>`;
      } else if (r.kind === "hl") {
        const h = it.hl[r.k];
        const mine = r.sel ? it.toks.slice(r.sel[0], r.sel[1] + 1).map((t) => t.w).join(" ") : "";
        body = `<p class="en"><b>Q.</b> ${esc(h.q)} <small>${esc(h.qko || "")}</small></p>
          <p class="mine">내 표시: ${mine ? esc(mine) : "(없음)"} ${r.sel ? `<small>· 겹친 정도 ${Math.round((r.part || 0) * 100)}%</small>` : ""}</p>
          <p class="en">정답: <b class="good">${esc(h.a)}</b></p>${quote([h.si])}`;
      } else {
        const src = r.kind === "ctp" ? { a: sentEn(it.ctpAt), ev: it.ctp.ev, why: it.ctp.why } : r.kind === "idea" ? it.idea : it.titleQ;
        body = `${r.ok ? "" : `<p class="mine">내 답: ${r.pick ? `<s>${esc(r.pick)}</s>` : "(빈 답)"}</p>`}
          <p class="en">정답: <b class="good">${esc(src.a)}</b>${r.kind === "ctp" ? ` ${ET.speech.btn(src.a)}` : ""}</p>
          ${src.why ? `<p class="why">💡 ${esc(src.why)}</p>` : ""}
          ${src.ev && src.ev.length ? `<p class="mini muted">근거 문장</p>${quote(src.ev)}` : ""}`;
      }
      return `<li class="${r.ok ? "ok" : "fix"} para"><div class="phead"><b>${i + 1}. ${esc(Q_NAMES[r.kind])} <small>${esc(Q_KO[r.kind])}</small></b>${mark(r)}</div>${body}</li>`;
    }).join("");
    const gapWrong = new Set(it.gaps.map((g, gi) => (a.res[0].gaps[gi] ? -1 : gi)).filter((x) => x >= 0));
    const sentHtml = (s, si) => {
      const html = s.parts.map((p) => (typeof p === "number" ? `<b class="${gapWrong.has(p) ? "bad" : "good"}">${esc(it.gaps[p].word)}</b>` : esc(p))).join("");
      return DET.sets.lineHtml({ en: s.en, html, ko: s.ko, star: WB ? WB.starBtn(WB.entry.irSent(it, si)) : "", cls: si === it.ctpAt ? "ctp-line" : "" });
    };
    return `<div class="set-review ${DET.sets.hideTr() ? "hide-tr" : ""}">
      <h3>${a.ok ? "모든 문항을 맞혔어요 👏" : `다시 볼 문항 ${a.res.filter((r) => !r.ok).length}개 <small>— 이 세트는 내일 다시 나와요</small>`}
        <small>· ${DET.config.levels[it.lv]} · ${it.genre === "story" ? "이야기" : "정보글"} · ${Math.floor(a.ms / 60000)}분 ${Math.round((a.ms % 60000) / 1000)}초 / ${a.min || it.min}분${a.timeout ? " (시간 끝)" : ""}</small> ${fresh.tag(it.id)}${fresh.button(it.id)}</h3>
      <ul class="review">${qs}</ul>
      <h3>지문 전체 <small>· 제목: ${esc(it.title)}</small></h3>
      ${DET.sets.toolsHtml()}
      <div class="ir-paras"><ol class="rc-sents">${it.sents.filter((s) => s.para === 0).map((s) => sentHtml(s, it.sents.indexOf(s))).join("")}</ol>
        <ol class="rc-sents">${it.sents.filter((s) => s.para === 1).map((s) => sentHtml(s, it.sents.indexOf(s))).join("")}</ol></div>
    </div>`;
  }
  function afterReview(root) { DET.sets.reviewTools(root); }

  // 검수 화면(2026-12-22, 관리자): 풀지 않고 지문·보기 전부·정답·근거·번역을 한 번에
  function checkHtml(it) {
    const sentEn = (si) => it.sents[si].en;
    const quote = (sis) => (sis || []).map((si) => `<blockquote class="evq"><span class="en">${esc(sentEn(si))}</span><small>${esc(it.sents[si].ko)}</small></blockquote>`).join("");
    const opts = (a, wrong) => `<ul class="ck-opts en"><li class="ok">✓ ${esc(a)}</li>${wrong.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>`;
    const choice = (kind, no, a, x) => `<li class="para"><div class="phead"><b>${no}. ${Q_NAMES[kind]} <small>${Q_KO[kind]}</small></b></div>${opts(a, x.wrong)}<p class="why">💡 ${esc(x.why)}</p><p class="mini muted">근거 문장</p>${quote(x.ev)}</li>`;
    const para = (pi) => `<ol class="rc-sents">${it.sents.map((s, si) => (s.para !== pi ? "" : DET.sets.lineHtml({ en: s.en, ko: s.ko, cls: si === it.ctpAt ? "ctp-line" : "",
      html: s.parts.map((p) => (typeof p === "number" ? `<b class="good">${esc(it.gaps[p].word)}</b>` : esc(p))).join("") }))).join("")}</ol>`;
    return `<div class="set-review ${DET.sets.hideTr() ? "hide-tr" : ""}">
      <h2 class="en">${esc(it.title)} ${fresh.tag(it.id)}${fresh.button(it.id)}</h2>
      <p class="mini muted">${DET.config.levels[it.lv]} · ${it.genre === "story" ? "이야기" : "정보글"} · ${it.min}분 · ${it.mock ? "모의고사 전용" : "훈련용"}</p>
      ${DET.sets.toolsHtml()}
      <div class="ir-paras">${para(0)}${para(1)}</div>
      <ul class="review">
        <li class="para"><div class="phead"><b>1. ${Q_NAMES.cts} <small>${Q_KO.cts}</small></b></div>
          <ul class="ir-gaprev">${it.gaps.map((g, i) => `<li><span class="no">${i + 1}</span><b class="good">${esc(g.word)}</b><span class="ko">${esc(g.ko)}</span><span class="muted">${g.opts.slice(1).map(esc).join(" · ")}</span></li>`).join("")}</ul></li>
        ${choice("ctp", 2, sentEn(it.ctpAt), it.ctp)}
        ${it.hl.map((h, k) => `<li class="para"><div class="phead"><b>${3 + k}. ${Q_NAMES.hl} <small>${Q_KO.hl}</small></b></div>
          <p class="en"><b>Q.</b> ${esc(h.q)} <small>${esc(h.qko || "")}</small></p><p class="en">정답: <b class="good">${esc(h.a)}</b></p>${quote([h.si])}</li>`).join("")}
        ${choice("idea", 5, it.idea.a, it.idea)}
        ${choice("title", 6, it.titleQ.a, it.titleQ)}
      </ul></div>`;
  }
  const statsHtml = () => fresh.statsHtml(items());

  function noteHtml(it) {
    return `<span class="w">${esc(it.title)}</span><span class="ex"><span class="ko">${DET.config.levels[it.lv]} · ${it.genre === "story" ? "이야기" : "정보글"}</span></span>`;
  }

  DET.interactiveReading = { items, pick, run, reviewHtml, afterReview, checkHtml, statsHtml, isFresh: fresh.isFresh, noteHtml, KEY, Q_NAMES, Q_KO, speedLabel: "문항당 걸린 시간(7일)" };
})();
