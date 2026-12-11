// Ascend TOEIC 받아쓰기 1판(2026-12-10) — LC 음원을 문장 하나씩 듣고 받아 씁니다.
//  카드 결정: 문제 = 이미 푼 LC 문항만(처음 답이 틀린 것 먼저, 안 푼 문제는 모의고사·진단용으로 남김)
//            방식 = 처음 만난 문장은 핵심어 빈칸 → 90점 이상이면 다음엔 문장 전체
//            구간 = 앱이 음원의 쉼을 찾아 대본 조각에 맞춰 자름(꾸러미 형식 그대로, Part 1은 가져오기 도구의 cuts 먼저)
//            분량 = 하루 10문장(홈 카드 + 학습 탭 파트별), 채점 = 낱말 비교(대소문자·문장부호 감점 없음)
//            처음 답 90점 미만 = 1·3·7일 복습, 못 들은 낱말 중 책 어휘는 내 단어(TOEIC.words.addMine)
//  단위: Part 1 보기 한 문장 · Part 2 질문과 보기 · Part 3·4 대본 문장(짧은 문장은 이웃과 붙임)
//  기록 = TOEIC.store dict.<pid> = { items: {열쇠: srs 상태 + mode("blank"|"full")·best}, days: {날짜: {n, ok}}, recent: [{date, n, ok, avg}], pads: {열쇠: [앞, 뒤 초]} }
//  열쇠 = 문장 자체로: d:<문항 id>:q|a0~a3, d:<세트 id>:<문장 앞 낱말들>
//  책 글·음원은 꾸러미(IndexedDB)에서만 읽음 — 이 파일에 책 문장 없음
(function () {
  const TOEIC = (window.TOEIC = window.TOEIC || {});
  const { esc, today, addDays, toast } = ET.ui;
  const DAILY = 10, MORE = 10, DUE_MAX = 5, OK_AT = 90;
  const PARTS = [1, 2, 3, 4];
  const L = "ABCD";
  const HANGUL = /[ㄱ-ㅎㅏ-ㅣ가-힣]/;

  // ── 문장 나누기 ──
  const ABBR = /(?:\b(?:Mr|Mrs|Ms|Dr|St|Jr|Inc|Co|Ltd|vs|etc|No|Ave|Blvd|Dept|approx)|\b[A-Z]|\b[ap]\.m|\bU\.S)\.$/i;
  function sentences(text) {
    const parts = String(text || "").replace(/\s+/g, " ").trim().split(/(?<=[.?!]["”’)]?)\s+(?=["“‘(]?[A-Z0-9$])/);
    const out = [];
    parts.forEach((p) => {
      if (out.length && ABBR.test(out[out.length - 1])) out[out.length - 1] += " " + p;
      else if (p) out.push(p);
    });
    return out;
  }
  const words = (t) => (String(t || "").match(/[A-Za-z0-9]+(?:['’][A-Za-z]+)*/g) || []);
  // 음절 수 어림(말하는 시간 비율): 모음 덩어리, 숫자는 자릿수만큼 넉넉히
  function syl(text) {
    return words(text).reduce((a, w) => {
      if (/^\d/.test(w)) return a + Math.max(2, w.replace(/\D/g, "").length * 1.5);
      const v = (w.toLowerCase().replace(/e$/, "").match(/[aeiouy]+/g) || []).length;
      return a + Math.max(1, v);
    }, 0);
  }
  // 받아쓰기에 낼 만한 깨끗한 문장(OCR 찌꺼기·숫자 붙은 낱말·너무 짧은 것 빼기)
  function clean(t) {
    if (!/^[A-Za-z0-9 ,.'’?!;:"“”\-–$%&()\/]+$/.test(t)) return false;
    if (words(t).some((w) => /\d[a-z]|[a-z]\d/i.test(w) && !/^\d+(?:st|nd|rd|th|s|am|pm)$/i.test(w))) return false;
    return words(t).length >= 3;
  }

  // ── 음원 조각(쉼 찾기) ──
  //  Web Audio로 mp3를 풀어 20ms마다 소리 크기 → 조용한 곳으로 나눈 소리 덩어리
  //  → 대본 조각(번호 안내·질문·보기·문장) 순서대로 덩어리를 묶음(동적 계획법: 음절 비율 길이 + 긴 쉼에서 끊기)
  //  Part 3·4(점검 2026-12-10): 화자가 바뀌는 곳은 거의 무음(−80dB)으로 이어 붙인 녹음, 한 사람 안의 문장 사이 쉼은 −50~−65dB
  //   → 세트는 낮은 문턱으로 잘게 나누고, 대본 줄이 바뀌는 조각은 「깊은 쉼」에서 끊기를 좋아함
  //   (깊은 쉼은 한 사람 안의 문장 사이에도 있어 강한 규칙은 아님 — 맞는 시간표가 없어 어긋나면 ◀ ▶로 고치고, 고친 값은 문장마다 기억)
  const anCache = new Map(), timeCache = new Map();
  let decodeCtx = null;
  async function analyze(url) {
    if (anCache.has(url)) return anCache.get(url);
    const p = (async () => {
      const buf = await (await fetch(url)).arrayBuffer();
      const AC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      decodeCtx = decodeCtx || new AC(1, 16000, 16000);
      const ab = await new Promise((ok, no) => { const r = decodeCtx.decodeAudioData(buf, ok, no); if (r && r.then) r.then(ok, no); });
      const x = ab.getChannelData(0), sr = ab.sampleRate, hop = Math.round(sr * 0.02);
      const db = [];
      for (let i = 0; i + hop <= x.length; i += hop) {
        let s = 0;
        for (let k = i; k < i + hop; k++) s += x[k] * x[k];
        db.push(10 * Math.log10(s / hop + 1e-10));
      }
      const sorted = db.slice().sort((a, b) => a - b);
      const q = (f) => sorted[Math.floor((sorted.length - 1) * f)];
      return { db, dur: x.length / sr, floor: q(0.1), loud: q(0.9) };
    })();
    anCache.set(url, p);
    if (anCache.size > 8) anCache.delete(anCache.keys().next().value); // 핸드폰 메모리: 최근 음원 8개만
    p.catch(() => anCache.delete(url));
    return p;
  }
  // 소리 덩어리 [{s, e, gap(앞 쉼 초), deep(앞 쉼 속 거의 무음 길이)}] — fine = 세트용(낮은 문턱·짧은 쉼도)
  function chunk(an, fine) {
    const { db, floor, loud } = an;
    const thr = floor + (fine ? 0.45 : 0.3) * (loud - floor), deepThr = floor + 12, MINQ = fine ? 5 : 9;
    const chunks = [];
    let on = -1, quiet = 0;
    for (let i = 0; i <= db.length; i++) {
      const sp = i < db.length && db[i] > thr;
      if (sp) { if (on < 0) on = i; quiet = 0; }
      else if (on >= 0) {
        quiet++;
        if (quiet >= MINQ || i === db.length) { const end = i - quiet + 1; if (end - on >= 4) chunks.push({ s: on * 0.02, e: end * 0.02 }); on = -1; quiet = 0; }
      }
    }
    chunks.forEach((c, i) => {
      if (!i) { c.gap = 0; c.deep = 0; return; }
      const a = Math.round(chunks[i - 1].e / 0.02), z = Math.round(c.s / 0.02);
      let run = 0, best = 0;
      for (let f = a; f < z; f++) { run = db[f] < deepThr ? run + 1 : 0; best = Math.max(best, run); }
      c.gap = c.s - chunks[i - 1].e; c.deep = best * 0.02;
    });
    return chunks;
  }
  async function chunksOf(url, fine) {
    const an = await analyze(url);
    return { chunks: chunk(an, fine), dur: an.dur };
  }
  // pieces: [{w(음절), opt(없어도 되는 조각), turn(대본 줄의 첫 조각)}] → [[시작, 끝] | null]
  function align(chunks, pieces, upTo) {
    const C = upTo ? chunks.filter((c) => c.s < upTo - 0.1) : chunks;
    const n = C.length, K = pieces.length;
    const need = pieces.filter((p) => !p.opt).length;
    if (n < need) return null;
    const pre = [0];
    C.forEach((c, i) => pre.push(pre[i] + (c.e - c.s)));
    const T = pre[n], W = pieces.reduce((a, p) => a + p.w, 0) || 1;
    const gaps = C.slice(1).map((c) => c.gap);
    const gmed = gaps.slice().sort((a, b) => a - b)[Math.floor(gaps.length / 2)] || 0.3;
    const turns = pieces.filter((p) => p.turn).length >= 2;
    const strong = C.map((c, i) => (i > 0 && c.deep >= 0.2 ? 1 : 0));
    const sp = [0];
    for (let t = 1; t < n; t++) sp[t] = sp[t - 1] + strong[t];
    // 덩어리 k 앞에서 조각 i를 시작할 때: 긴 쉼일수록 좋고, 화자 전환은 깊은 쉼에서만
    const cut = (i, k) => {
      let v = -0.35 * Math.max(-1, Math.min(2, Math.log(C[k].gap / gmed)));
      if (turns && pieces[i].turn) v += strong[k] ? -0.8 : 0.8;
      return v;
    };
    const INF = 1e18;
    const dp = Array.from({ length: K + 1 }, () => new Array(n + 1).fill(INF));
    const bt = Array.from({ length: K + 1 }, () => new Array(n + 1).fill(-1));
    dp[0][0] = 0;
    for (let i = 1; i <= K; i++) {
      const P = pieces[i - 1], E = (P.w / W) * T;
      for (let j = 0; j <= n; j++) {
        // 없어도 되는 조각(번호 안내)을 비우는 데도 벌점 — 공짜면 다른 조각이 한 칸씩 밀림(Part 2 점검)
        if (P.opt && dp[i - 1][j] + 1 < dp[i][j]) { dp[i][j] = dp[i - 1][j] + 1; bt[i][j] = j; }
        for (let k = 0; k < j; k++) {
          if (dp[i - 1][k] >= INF) continue;
          const D = pre[j] - pre[k], r = (D - E) / (E + 0.4);
          const inner = !P.opt ? 0.3 * (sp[j - 1] - sp[k]) : 0; // 한 문장 안의 깊은 쉼은 조금 덜 좋음
          const v = dp[i - 1][k] + r * r + inner + (k > 0 ? cut(i - 1, k) : 0);
          if (v < dp[i][j]) { dp[i][j] = v; bt[i][j] = k; }
        }
      }
    }
    if (dp[K][n] >= INF) return null;
    const out = new Array(K).fill(null);
    for (let i = K, j = n; i > 0; i--) {
      const k = bt[i][j];
      if (k < j) out[i - 1] = [C[k].s, C[j - 1].e];
      j = k;
    }
    return out;
  }
  // 쉼을 못 찾으면 음절 비율로 시간을 나눔
  function evenSplit(pieces, from, to) {
    const W = pieces.reduce((a, p) => a + p.w, 0) || 1;
    let t = from;
    return pieces.map((p) => { const d = ((to - from) * p.w) / W; const r = [t, t + d]; t += d; return r; });
  }
  // 세트: ① 문장마다 → 안 되면 ② 대본 줄(화자)마다 자른 뒤 줄 안은 음절 비율 → ③ 모두 비율
  function alignSet(chunks, pieces, upTo, dur) {
    const segs = align(chunks, pieces, upTo);
    if (segs) return segs;
    const lines = [];
    pieces.forEach((p, i) => { const L = p.line == null ? -1 : p.line; if (!lines.length || lines[lines.length - 1].line !== L) lines.push({ line: L, w: 0, opt: p.opt, turn: p.turn, idx: [] }); const g = lines[lines.length - 1]; g.w += p.w; g.idx.push(i); });
    const ls = align(chunks, lines, upTo);
    const out = new Array(pieces.length).fill(null);
    if (!ls) return evenSplit(pieces, 0.5, upTo || dur);
    lines.forEach((g, k) => { if (ls[k]) evenSplit(g.idx.map((i) => pieces[i]), ls[k][0], ls[k][1]).forEach((r, m) => { out[g.idx[m]] = r; }); });
    return out;
  }

  // ── 받아쓰기 단위 만들기 ──
  //  src = 문항(Part 1·2) 또는 세트(Part 3·4). 조각 = 음원에 나오는 순서 그대로
  const INTRO12 = { w: 4, opt: true }; // 「Number 7.」
  const slug = (t) => words(t).slice(0, 8).join(" ").toLowerCase();
  function unitsOfItem(it) {
    const pieces = [], units = [];
    if (it.part === 1) pieces.push({ w: 16, opt: true }); // 「Number 1. Look at the picture marked number 1 in your test book.」
    else pieces.push(INTRO12);
    if (it.part === 2) {
      pieces.push({ w: syl(it.q) });
      if (clean(it.q)) units.push({ key: `d:${it.id}:q`, text: it.q, ko: it.qKo || "", label: "질문", pi: [1, 1], who: (it.spk || [])[0] });
    }
    (it.opts || []).forEach((o, k) => {
      pieces.push({ w: 1 }); // 「(A)」
      pieces.push({ w: syl(o) });
      if (clean(o)) units.push({ key: `d:${it.id}:a${k}`, text: o, ko: (it.optsKo || [])[k] || "", label: `(${L[k]})${k === L.indexOf(it.ans) ? " 정답" : ""}`, pi: [pieces.length - 1, pieces.length - 1], who: (it.spk || [])[1], cut: (it.cuts || [])[k], ans: k === L.indexOf(it.ans) });
    });
    // 순서: Part 2 질문 → 정답 → 나머지 / Part 1 정답 → 나머지
    units.sort((a, b) => (a.label === "질문" ? -1 : b.label === "질문" ? 1 : (b.ans ? 1 : 0) - (a.ans ? 1 : 0)));
    return { pieces, units };
  }
  function unitsOfSet(set) {
    const pieces = [{ w: 20, opt: true }], units = []; // 「Questions 32 through 34 refer to the following conversation.」
    (set.script || "").split("\n").forEach((line, li) => {
      const m = /^\s*([WMX]-\w+)\s*:\s*(.*)$/.exec(line);
      const spk = m ? m[1] : "", body = m ? m[2] : line;
      const ss = sentences(body);
      let i = 0;
      while (i < ss.length) {
        // 4낱말 아래 짧은 문장(Sure. Thanks.)은 같은 화자의 다음 문장과 한 단위로
        let j = i;
        while (j + 1 < ss.length && words(ss.slice(i, j + 1).join(" ")).length < 4) j++;
        const from = pieces.length;
        for (let k = i; k <= j; k++) pieces.push({ w: syl(ss[k]), line: li, turn: k === 0 });
        const text = ss.slice(i, j + 1).join(" ");
        if (clean(text)) units.push({ key: `d:${set.id}:${slug(text)}`, text, ko: "", label: "", pi: [from, pieces.length - 1], who: spk });
        i = j + 1;
      }
    });
    return { pieces, units };
  }
  const srcCache = new WeakMap();
  function build(src) {
    if (srcCache.has(src)) return srcCache.get(src);
    const isSet = !!src.script;
    const b = isSet ? unitsOfSet(src) : unitsOfItem(src);
    b.src = src; b.isSet = isSet; b.part = src.part; b.book = src.book; b.audio = src.audio;
    b.units.forEach((u, i) => { u.b = b; u.order = i; });
    srcCache.set(src, b);
    return b;
  }
  // 단위의 재생 구간 [시작, 끝](초). Part 1은 가져오기 도구의 cuts가 있으면 그것
  async function timesOf(u, url) {
    if (u.cut) return u.cut;
    const b = u.b, ck = b.book + "/" + b.audio + "|" + (b.isSet ? b.src.id : "");
    let t = timeCache.get(ck);
    if (!t) {
      let segs = null, dur = 0;
      try {
        const r = await chunksOf(url, b.isSet);
        dur = r.dur;
        segs = b.isSet ? alignSet(r.chunks, b.pieces, b.src.qAt, dur) : align(r.chunks, b.pieces, 0);
      } catch (e) { /* 풀지 못한 음원 → 비율로 */ }
      t = segs || evenSplit(b.pieces, 0.5, (b.isSet && b.src.qAt) || dur || 10);
      timeCache.set(ck, t);
    }
    const [a, z] = u.pi;
    const s = (t.slice(a, z + 1).find(Boolean) || [0])[0];
    const e = (t.slice(a, z + 1).reverse().find(Boolean) || [0, s + 3])[1];
    return [s, e];
  }

  // ── 소리 내기 ──
  const player = {
    a: null, urls: new Map(), timer: 0,
    async url(book, rel) {
      const k = book + "/" + rel;
      if (!this.urls.has(k)) this.urls.set(k, await TOEIC.books.audioUrl(book, rel));
      return this.urls.get(k);
    },
    async play(u, { slow = false, pad = [0, 0], onEnd } = {}) {
      this.stop();
      const url = await this.url(u.b.book, u.b.audio);
      if (!url) { toast("음원을 찾지 못했어요. 책을 다시 넣어 주세요."); return false; }
      const [s0, e0] = await timesOf(u, url);
      const s = Math.max(0, s0 - 0.12 - pad[0]), e = Math.max(s + 0.5, e0 + 0.25 + pad[1]);
      const a = (this.a = new Audio(url));
      a.preservesPitch = true;
      a.playbackRate = slow ? 0.8 : 1;
      const tick = () => {
        if (this.a !== a) return;
        if (a.currentTime >= e || a.ended) { a.pause(); this.a = null; if (onEnd) onEnd(); return; }
        this.timer = requestAnimationFrame(tick);
      };
      a.addEventListener("loadedmetadata", () => { a.currentTime = s; a.play().then(tick).catch(() => { this.a = null; if (onEnd) onEnd(); }); }, { once: true });
      return true;
    },
    stop() { cancelAnimationFrame(this.timer); if (this.a) { this.a.pause(); this.a = null; } },
    clear() { this.stop(); this.urls.forEach((u) => u && URL.revokeObjectURL(u)); this.urls.clear(); }
  };

  // ── 채점 ──
  //  대소문자·문장부호는 보지 않음(카드 결정), 줄임말은 풀어서 비교(I'm = I am), 숫자는 숫자 그대로
  const CONTR = [[/\b(can)['’]t\b/gi, "$1 not"], [/\bwon['’]t\b/gi, "will not"], [/\b(\w+)n['’]t\b/gi, "$1 not"], [/\b(\w+)['’]m\b/gi, "$1 am"],
    [/\b(\w+)['’]re\b/gi, "$1 are"], [/\b(\w+)['’]ve\b/gi, "$1 have"], [/\b(\w+)['’]ll\b/gi, "$1 will"]];
  function norm(t) {
    let s = String(t || "").replace(/[‘’`´]/g, "'");
    CONTR.forEach(([re, to]) => { s = s.replace(re, to); });
    return s.toLowerCase().replace(/(\d),(\d)/g, "$1$2").replace(/[^a-z0-9'\s]+/g, " ").replace(/(^|\s)'|'(\s|$)/g, " ").replace(/\s+/g, " ").trim();
  }
  function gradeFull(text, typed) {
    const c = ET.typing.compare(norm(text), norm(typed));
    const missed = c.ops.filter((o) => o.t === "miss" || o.t === "wrong" || o.t === "spell").map((o) => o.want);
    return { score: c.score, cmp: c, missed };
  }
  // 빈칸 고르기: 기능어·고유명사(문장 중간 대문자)·숫자 빼고 긴 낱말부터, 4낱말마다 하나(1~4개)
  const STOP = new Set("the a an and or but of to in on at for with from by as is are was were be been being am do does did have has had will would can could should shall may might must this that these those there here it its they them their we our you your he she his her him i me my not no yes so if then than about into over after before up out off just also very what when where who why how which while".split(" "));
  function blanksOf(text) {
    const toks = [];
    const re = /[A-Za-z0-9]+(?:['’][A-Za-z]+)*/g;
    for (let m; (m = re.exec(text));) toks.push({ w: m[0], at: m.index, i: toks.length });
    const cand = toks.filter((t) => t.w.length >= 3 && !STOP.has(t.w.toLowerCase()) && !/\d/.test(t.w) && !/['’]/.test(t.w) && !(t.i > 0 && /^[A-Z]/.test(t.w)));
    const n = Math.max(1, Math.min(4, Math.round(toks.length / 4), cand.length));
    return cand.slice().sort((a, b) => b.w.length - a.w.length || a.i - b.i).slice(0, n).sort((a, b) => a.i - b.i);
  }
  function gradeBlanks(bl, vals) {
    let pts = 0;
    const res = bl.map((b, k) => {
      const want = b.w.toLowerCase(), got = norm(vals[k] || "").replace(/\s+/g, "");
      if (got === want) { pts += 1; return "ok"; }
      if (got && want.length >= 4 && ET.typing.lev(got, want) <= 1) { pts += 0.5; return "spell"; }
      return got ? "wrong" : "miss";
    });
    return { score: Math.round((pts / bl.length) * 100), res, missed: bl.filter((b, k) => res[k] !== "ok").map((b) => b.w) };
  }

  // ── 기록 ──
  function load(pid) {
    const d = TOEIC.store.dictOf(pid);
    return { items: d.items || {}, days: d.days || {}, recent: d.recent || [], pads: d.pads || {} };
  }
  const save = (pid, d) => TOEIC.store.saveDict(pid, d);
  const modeOf = (s) => (s && s.mode) || "blank";
  // 구간 고치기(✂): 문장마다 앞·뒤를 늘리거나 줄인 초를 기억 → 다음에도 그 구간으로
  function savePad(pid, key, pad) {
    const d = load(pid);
    if (!pad[0] && !pad[1]) delete d.pads[key]; else d.pads[key] = pad.slice();
    save(pid, d);
  }
  function record(pid, u, mode, score) {
    const d = load(pid), t = today(), prev = d.items[u.key], ok = score >= OK_AT;
    const s = ET.srs.answer(prev, ok, t);
    s.mode = mode;
    s.best = Math.max(score, (prev && prev.best) || 0);
    // 빈칸을 다 맞히면 3일 뒤 문장 전체로 한 번 더(그다음 7일 → 익힘), 전체에서 절반도 못 쓰면 다시 빈칸으로
    if (mode === "blank" && ok) { s.mode = "full"; s.stage = 1; s.due = addDays(t, 3); delete s.mastered; }
    if (mode === "full" && score < 50) s.mode = "blank";
    d.items[u.key] = s;
    const day = (d.days[t] = d.days[t] || { n: 0, ok: 0 });
    day.n++; if (ok) day.ok++;
    save(pid, d);
  }
  function closeRound(pid, done) {
    if (!done.length) return;
    const d = load(pid);
    d.recent.push({ date: today(), n: done.length, ok: done.filter((a) => a.score >= OK_AT).length, avg: Math.round(done.reduce((a, x) => a + x.score, 0) / done.length) });
    d.recent = d.recent.slice(-60);
    save(pid, d);
  }

  // ── 고를 수 있는 문장: 이미 푼 LC 문항(세트는 한 문항이라도 푼 것) ──
  function sources(bank, pid, parts) {
    const st = TOEIC.store.itemsOf(pid);
    const out = [];
    bank.filter((it) => (it.part === 1 || it.part === 2) && parts.includes(it.part) && st[it.id] && it.audio)
      .forEach((it) => out.push({ src: it, s: [st[it.id]] }));
    const sets = TOEIC.drill.setGroups(bank.filter((it) => (it.part === 3 || it.part === 4) && parts.includes(it.part)));
    Object.values(sets).forEach((l) => {
      const ss = l.map((it) => st[it.id]).filter(Boolean);
      if (ss.length && l[0].set && l[0].set.audio) out.push({ src: l[0].set, s: ss });
    });
    out.forEach((o) => {
      o.wrong = o.s.some((x) => x.wrong > 0);
      o.last = o.s.reduce((m, x) => (x.last > m ? x.last : m), "");
    });
    // 처음 답이 틀린 문제 먼저, 같은 묶음 안에서는 최근에 푼 것부터
    return out.sort((a, b) => (b.wrong ? 1 : 0) - (a.wrong ? 1 : 0) || b.last.localeCompare(a.last));
  }
  function available(bank, pid, parts = PARTS) {
    return sources(bank, pid, parts).reduce((a, o) => a + build(o.src).units.length, 0);
  }
  // ① 복습 날(5개까지) → ② 새 문장(틀린 문제부터 문항·세트마다 하나씩 돌아가며) → ③ 아직 익히지 않은 것(오래된 것부터)
  function pick(pid, bank, n, parts = PARTS) {
    const d = load(pid), st = d.items, t = today();
    const srcs = sources(bank, pid, parts).map((o) => build(o.src));
    const all = srcs.flatMap((b) => b.units);
    const out = [], used = new Set();
    const push = (u) => { if (u && !used.has(u.key) && out.length < n) { used.add(u.key); out.push(u); } };
    all.filter((u) => ET.srs.isDue(st[u.key], t)).sort((a, b) => st[a.key].due.localeCompare(st[b.key].due)).slice(0, DUE_MAX).forEach(push);
    const queues = srcs.map((b) => b.units.filter((u) => !st[u.key]));
    for (let round = 0; out.length < n && queues.some((q) => q.length); round++) queues.forEach((q) => push(q.shift()));
    all.filter((u) => ET.srs.isDue(st[u.key], t)).forEach(push);
    all.filter((u) => st[u.key] && !st[u.key].mastered).sort((a, b) => (st[a.key].last || "").localeCompare(st[b.key].last || "")).forEach(push);
    // 같은 음원끼리 이어서, 음원 안에서는 나오는 순서대로
    const pos = new Map(srcs.map((b, i) => [b, i]));
    return out.sort((a, b) => pos.get(a.b) - pos.get(b.b) || a.pi[0] - b.pi[0])
      .map((u) => ({ u, mode: modeOf(st[u.key]), review: !!st[u.key] }));
  }
  function summary(pid) {
    const d = load(pid), t = today();
    let seen = 0, due = 0, full = 0, mastered = 0;
    Object.values(d.items).forEach((s) => { seen++; if (ET.srs.isDue(s, t)) due++; if (s.mastered) mastered++; if (s.mode === "full") full++; });
    const last7 = Object.keys(d.days).filter((k) => k > addDays(t, -7)).reduce((a, k) => { a.n += d.days[k].n; a.ok += d.days[k].ok; return a; }, { n: 0, ok: 0 });
    return { seen, due, full, mastered, doneToday: (d.days[t] || {}).n || 0, last7 };
  }

  // ── 영어만 받는 입력칸: 한글 자판이 켜져 있어도 자판 위치(e.code)로 영어 글자를 넣음 ──
  function enOnly(el) {
    el.addEventListener("keydown", (e) => {
      if (e.isComposing || e.key === "Process" || HANGUL.test(e.key || "")) {
        const ch = ET.typing.keyToChar(e);
        if (ch) { e.preventDefault(); el.setRangeText(ch, el.selectionStart, el.selectionEnd, "end"); }
      }
    });
    el.addEventListener("input", () => {
      if (!HANGUL.test(el.value)) return;
      const v = el.value, p = el.selectionStart, nv = v.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, "");
      el.value = nv;
      try { el.setSelectionRange(p - (v.length - nv.length), p - (v.length - nv.length)); } catch (e) { /* 무시 */ }
    });
    el.addEventListener("paste", (e) => e.preventDefault());
  }

  // ── 화면 ──
  const who = (s) => { const m = /^([WMX])-(\w+)$/.exec(s || ""); return m ? (m[1] === "W" ? "여자" : m[1] === "M" ? "남자" : "") : ""; };
  const where = (u) => { const s = u.b.src; return `${s.bookTitle || s.book} ${s.test}회 ${s.nos ? s.nos[0] + "-" + s.nos[s.nos.length - 1] : s.no}번`; };
  const partName = (u) => `Part ${u.b.part}${u.b.part === 3 ? " · 대화" : u.b.part === 4 ? " · 담화" : u.b.part === 2 ? " · 질의응답" : " · 사진 묘사"}`;
  function diffHtml(cmp) {
    return cmp.ops.map((o) => {
      if (o.t === "ok") return `<span class="tk ok">${esc(o.want)}</span>`;
      if (o.t === "miss") return `<span class="tk miss" title="빠뜨림">${esc(o.want)}</span>`;
      if (o.t === "extra") return `<span class="tk extra" title="덧붙임">${esc(o.got)}</span>`;
      return `<span class="tk fix" title="${o.t === "spell" ? "철자" : "다른 낱말"}">${esc(o.want)}<sub>${esc(o.got)}</sub></span>`;
    }).join(" ");
  }
  const mask = (w) => w[0] + "_".repeat(Math.max(1, w.length - 1));

  function run(root, { pid, bank, n, parts = PARTS, onHome, onStudy }) {
    const list = pick(pid, bank, n || DAILY, parts);
    if (!list.length) { toast("받아쓸 문장이 없어요. 먼저 Listening 문제를 풀어 주세요."); return onHome(); }
    const answers = [];
    let idx = -1, phase = "ask", ended = false, plays = 0, slow = false, pad = [0, 0], trim = false, startAt = 0, playing = false;
    const Q = () => list[idx];

    function sentHtml(q, a) {
      const t = q.u.text;
      if (q.mode === "full") return "";
      let h = "", at = 0;
      q.bl.forEach((b, k) => {
        h += esc(t.slice(at, b.at));
        const r = a && a.res ? a.res[k] : "";
        if (phase === "shown") h += `<span class="d-gap-ans ${r === "ok" ? "ok" : "fix"}">${esc(b.w)}${r !== "ok" && a.vals[k] ? `<sub>${esc(a.vals[k])}</sub>` : ""}</span>`;
        else h += `<input class="d-gap ${r && r !== "ok" ? "is-fix" : ""}" data-k="${k}" size="${Math.max(3, b.w.length + 1)}" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" lang="en" aria-label="빈칸 ${k + 1}" ${phase === "retry" && r === "ok" ? "readonly" : ""}
          placeholder="${phase === "retry" && r !== "ok" ? esc(mask(b.w)) : ""}">`;
        at = b.at + b.w.length;
      });
      return h + esc(t.slice(at));
    }
    function screen() {
      const q = Q(), u = q.u, a = answers[idx];
      const tag = q.mode === "full" ? "문장 전체 받아쓰기" : "빈칸 받아쓰기";
      let main = "";
      if (q.mode === "blank") main = `<p class="d-sent" lang="en">${sentHtml(q, a)}</p>`;
      else if (phase !== "shown") {
        main = `${phase === "retry" ? `<p class="d-skel" lang="en">${a.cmp.ops.filter((o) => o.t !== "extra").map((o) => (o.t === "ok" ? esc(o.want) : `<b class="d-mask">${esc(mask(o.want))}</b>`)).join(" ")}</p>` : ""}
          <textarea class="lt-input d-input" rows="3" maxlength="400" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" lang="en" aria-label="받아쓰기 칸" placeholder="들리는 대로 영어로 쓰세요 (대소문자·문장부호는 채점하지 않아요)">${a ? esc(a.typed) : ""}</textarea>`;
      }
      let below = "";
      if (phase === "retry") {
        below = `<div class="q-fb is-fix"><p class="t">${a.score}점 — 다시 들어 보고 고쳐 써 보세요.</p>
          <p class="mini">💡 ${q.mode === "full" ? "위에 맞게 쓴 낱말은 그대로, 놓친 낱말은 첫 글자만 보여요." : "빈칸에 첫 글자를 보여 드렸어요."} 「🐢 천천히」로 들어도 좋아요.</p></div>`;
      } else if (phase === "shown") {
        const msg = a.score >= OK_AT ? (a.score === 100 ? "완벽해요!" : "잘 들었어요!") : a.retryScore >= OK_AT ? "다시 들어 맞혔어요 · 1·3·7일 뒤에 다시 나와요" : "대본을 확인해요 · 내일 다시 나와요";
        below = `<div class="q-fb ${a.score >= OK_AT ? "is-ok" : "is-fix"}"><p class="t">${a.score}점${a.retryScore != null ? ` → 다시 ${a.retryScore}점` : ""} · ${msg}</p>
          ${q.mode === "full" ? `<p class="diff small" lang="en">${diffHtml(a.lastCmp || a.cmp)}</p>` : ""}
          <p class="d-script" lang="en">${esc(u.text)} <button class="btn ghost small" data-d="play">🔊</button></p>
          ${u.ko ? `<p class="ko">📖 ${esc(u.ko)}</p>` : ""}
          ${a.words && a.words.length ? `<p class="mini">★ 내 단어에 담았어요: <span lang="en">${a.words.map((w) => esc(w.en)).join(", ")}</span></p>` : ""}
          ${q.mode === "blank" && a.score >= OK_AT ? `<p class="mini muted">다음에는 이 문장을 통째로 받아써요.</p>` : ""}
        </div>
        <div class="row center"><button class="btn primary big" data-d="next">${idx + 1 < list.length ? "다음 문장" : "결과 보기"} <kbd>Enter</kbd></button></div>`;
      }
      const submitRow = phase === "shown" ? "" : `<div class="row end"><button class="btn ghost" data-d="giveup">모르겠어요</button><button class="btn primary" data-d="submit">${phase === "retry" ? "다시 제출" : "제출"} <kbd>Enter</kbd></button></div>`;
      const dots = list.map((x, i) => `<i class="${i === idx ? "now" : answers[i] ? (answers[i].score >= OK_AT ? "ok" : "fix") : ""}"></i>`).join("");
      root.innerHTML = `<section class="quick dict-run">
        <header class="q-head">
          <button class="btn ghost small" data-d="quit" aria-label="그만하기">✕</button>
          <div class="q-dots" style="grid-template-columns:repeat(${list.length},1fr)" aria-hidden="true">${dots}</div>
          <span class="count">${idx + 1}/${list.length}</span>
        </header>
        <div class="q-card">
          <p class="q-label">${partName(u)} · ${tag}${u.label ? ` · ${esc(u.label)}` : ""}${who(u.who) ? ` · ${who(u.who)}` : ""}${q.review ? " · 복습" : ""}</p>
          <div class="d-play row tight">
            <button class="btn primary d-listen" data-d="play">${playing ? "🔊 듣는 중…" : `🔊 듣기${plays ? ` <small>(${plays})</small>` : ""}`}</button>
            <button class="btn ${slow ? "primary" : "ghost"}" data-d="slow" aria-pressed="${slow}">🐢 천천히</button>
            <button class="btn ${trim ? "primary" : "ghost"} small" data-d="trim" aria-pressed="${trim}" title="소리가 잘리거나 다른 문장이 섞이면">✂ 구간</button>
          </div>
          ${trim ? `<div class="d-trim row tight" role="group" aria-label="구간 고치기">
            <span class="d-side"><span class="mini muted">앞</span><button class="btn ghost small" data-d="pad" data-s="0" data-v="0.4">◀ 더</button><button class="btn ghost small" data-d="pad" data-s="0" data-v="-0.4">덜 ▶</button></span>
            <span class="d-side"><span class="mini muted">뒤</span><button class="btn ghost small" data-d="pad" data-s="1" data-v="-0.4">◀ 덜</button><button class="btn ghost small" data-d="pad" data-s="1" data-v="0.4">더 ▶</button></span>
            <button class="btn ghost small" data-d="pad0">원래대로</button>
            <span class="mini muted d-padnote">${pad[0] || pad[1] ? `앞 ${pad[0] > 0 ? "+" : ""}${pad[0].toFixed(1)}초 · 뒤 ${pad[1] > 0 ? "+" : ""}${pad[1].toFixed(1)}초 · 다음에도 기억해요` : "고친 구간은 다음에도 기억해요"}</span>
          </div>` : ""}
          ${main}
          ${submitRow}
          ${below}
          ${phase === "shown" ? "" : `<p class="mini muted pc-only d-keys"><kbd>Enter</kbd> 제출 · <kbd>Shift</kbd>+<kbd>Enter</kbd> 다시 듣기${q.mode === "blank" ? " · <kbd>Space</kbd> 다음 빈칸" : ""} · 한글 자판이어도 영어로 들어가요</p>`}
          <p class="mini muted">📖 ${esc(where(u))}</p>
        </div>
      </section>`;
      root.querySelectorAll(".d-gap, .d-input").forEach((el) => {
        enOnly(el);
        if (el.classList.contains("d-gap")) {
          const k = +el.dataset.k;
          // 다시 쓰기: 맞힌 빈칸만 남기고 틀린 칸은 비워 첫 글자 힌트가 보이게
          if (a && a.vals && a.vals[k] != null && a.res[k] === "ok") el.value = a.vals[k];
          el.addEventListener("keydown", (e) => {
            if (e.code === "Space") {
              e.preventDefault();
              const all = [...root.querySelectorAll(".d-gap:not([readonly])")], i = all.indexOf(el);
              if (all[i + 1]) all[i + 1].focus();
            }
          });
        }
        el.addEventListener("keydown", (e) => {
          if (e.key !== "Enter") return;
          e.preventDefault(); e.stopPropagation();
          if (e.repeat) return;
          if (e.shiftKey) play(); else submit(false);
        });
      });
      const first = root.querySelector(".d-gap:not([readonly]), .d-input");
      if (first && !document.documentElement.classList.contains("dev-phone")) first.focus({ preventScroll: true });
    }
    // 다시 그려도 쓰던 글은 그대로(✂ 구간 단추)
    function keepTyping(fn) {
      const ta = root.querySelector(".d-input"), gv = [...root.querySelectorAll(".d-gap")].map((el) => el.value);
      fn();
      const ta2 = root.querySelector(".d-input");
      if (ta && ta2) ta2.value = ta.value;
      root.querySelectorAll(".d-gap").forEach((el, k) => { if (gv[k] != null && !el.readOnly) el.value = gv[k]; });
    }
    function play() {
      if (ended) return;
      plays++; playing = true;
      const lbl = root.querySelector(".d-listen");
      if (lbl) lbl.innerHTML = "🔊 듣는 중…";
      player.play(Q().u, { slow, pad, onEnd: () => { playing = false; const b = root.querySelector(".d-listen"); if (b) b.innerHTML = `🔊 듣기 <small>(${plays})</small>`; } });
    }
    function next() {
      if (ended) return;
      idx++;
      if (idx >= list.length) return finish(false);
      const q = Q();
      if (q.mode === "blank" && !q.bl) { q.bl = blanksOf(q.u.text); if (!q.bl.length) q.mode = "full"; }
      phase = "ask"; plays = 0; pad = (load(pid).pads[q.u.key] || [0, 0]).slice(); trim = false; startAt = performance.now();
      screen();
      window.scrollTo(0, 0);
      play();
    }
    function vals() { return [...root.querySelectorAll(".d-gap")].map((el) => el.value); }
    function submit(giveup) {
      if (phase === "shown" || ended) return;
      const q = Q(), u = q.u;
      let g;
      if (q.mode === "blank") {
        const v = giveup ? q.bl.map(() => "") : vals();
        if (!giveup && v.every((x) => !x.trim())) { toast("들린 낱말을 빈칸에 써 주세요. 모르면 「모르겠어요」를 눌러요."); return; }
        g = gradeBlanks(q.bl, v); g.vals = v;
      } else {
        const ta = root.querySelector(".d-input"), typed = giveup ? "" : (ta ? ta.value : "");
        if (!giveup && !typed.trim()) { toast("들린 만큼이라도 써 주세요. 모르면 「모르겠어요」를 눌러요."); return; }
        g = gradeFull(u.text, typed); g.typed = typed;
      }
      if (phase === "ask") {
        // 기록·복습 일정은 처음 답으로
        const a = (answers[idx] = Object.assign({ q, ms: performance.now() - startAt, plays }, g));
        record(pid, u, q.mode, a.score);
        a.words = TOEIC.words && TOEIC.words.addMine ? TOEIC.words.addMine(pid, bank, g.missed) : [];
        phase = a.score >= OK_AT || giveup ? "shown" : "retry";
      } else {
        const a = answers[idx];
        a.retryScore = g.score; a.lastCmp = g.cmp;
        if (g.vals) { a.vals = g.vals; a.res = g.res; }
        if (g.typed != null) a.typed = g.typed;
        phase = "shown";
      }
      player.stop(); playing = false;
      screen();
      if (phase === "shown") setTimeout(() => { if (!ended && phase === "shown") play(); }, 200);
    }
    function finish(quit) {
      if (ended) return;
      ended = true;
      player.clear();
      document.removeEventListener("keydown", onKey);
      const done = answers.filter(Boolean);
      closeRound(pid, done);
      if (quit && !done.length) return onHome();
      result(root, { pid, bank, done, parts, onHome, onStudy });
    }
    function onKey(e) {
      if (ended || !root.isConnected) { document.removeEventListener("keydown", onKey); player.clear(); return; }
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || (e.target.closest && e.target.closest("input, textarea, dialog"))) return;
      if (e.key === "Enter" && phase === "shown") { e.preventDefault(); next(); }
      else if (e.key === "Enter" && e.shiftKey) { e.preventDefault(); play(); }
    }
    document.addEventListener("keydown", onKey);
    root.onclick = (e) => {
      const b = e.target.closest("[data-d]");
      if (!b || ended) return;
      const act = b.dataset.d;
      if (act === "play") play();
      else if (act === "slow") { slow = !slow; b.classList.toggle("primary", slow); b.classList.toggle("ghost", !slow); b.setAttribute("aria-pressed", slow); play(); }
      else if (act === "trim") { trim = !trim; keepTyping(screen); }
      else if (act === "pad" || act === "pad0") {
        if (act === "pad0") pad = [0, 0];
        else { const k = +b.dataset.s; pad[k] = Math.round(Math.max(-3, Math.min(6, pad[k] + +b.dataset.v)) * 10) / 10; }
        savePad(pid, Q().u.key, pad);
        keepTyping(screen); play();
      }
      else if (act === "submit") submit(false);
      else if (act === "giveup") submit(true);
      else if (act === "next") next();
      else if (act === "quit") finish(true);
    };
    next();
  }

  // ── 결과: 오늘은 여기까지 + 문장마다 점수·대본·🔊 ──
  function result(root, { pid, bank, done, parts, onHome, onStudy }) {
    const ok = done.filter((a) => a.score >= OK_AT).length;
    const avg = Math.round(done.reduce((a, x) => a + x.score, 0) / done.length);
    const sm = summary(pid), left = Math.max(0, DAILY - sm.doneToday);
    const words = done.flatMap((a) => a.words || []);
    const line = (a, i) => `<li class="d-row ${a.score >= OK_AT ? "ok" : "fix"}">
        <button class="btn ghost small" data-r="play" data-i="${i}" aria-label="다시 듣기">🔊</button>
        <span class="d-sc">${a.score}</span>
        <span class="d-tx" lang="en">${esc(a.q.u.text)}</span>
        <span class="mini muted d-meta">${esc(partName(a.q.u))} · ${a.q.mode === "full" ? "전체" : "빈칸"} · ${esc(where(a.q.u))}${a.score >= OK_AT ? "" : " · 다시 볼 문장"}</span></li>`;
    root.innerHTML = `<section class="quick done">
      <section class="panel center-text">
        <p class="eyebrow">오늘의 받아쓰기</p>
        <h1>오늘은 여기까지</h1>
        <div class="q-big"><b>${avg}</b><small>점 평균</small></div>
        <p class="muted">${ok === done.length ? "모든 문장을 또렷이 들었어요. 귀가 자라고 있어요." : "한 번 더 귀 기울인 그 수고가 듣기 실력이 됩니다. 놓친 문장은 1·3·7일 뒤에 다시 만나요."}</p>
        <p class="verse">“귀 있는 자는 들을지어다” — 마태복음 11:15</p>
        <ul class="today-list">
          <li><span>90점 넘은 문장</span><span>${ok}/${done.length}</span></li>
          <li><span>문장 전체로 올라간 문장</span><span>${done.filter((a) => a.q.mode === "blank" && a.score >= OK_AT).length}개</span></li>
          ${words.length ? `<li><span>내 단어에 담은 낱말</span><span>${words.length}개</span></li>` : ""}
          <li><span>지금까지 받아쓴 문장</span><span>${sm.seen}개</span></li>
        </ul>
      </section>
      <section class="panel"><h3>오늘 받아쓴 문장</h3><ul class="d-list">${done.map(line).join("")}</ul></section>
      <div class="row center sticky-actions">
        <button class="btn" data-r="study">학습 탭</button>
        <button class="btn" data-r="more">${left > 0 ? `남은 ${left}문장` : `${MORE}문장 더`}</button>
        <button class="btn primary big" data-r="home">처음으로 <kbd>Enter</kbd></button>
      </div>
    </section>`;
    window.scrollTo(0, 0);
    const fin = (e) => {
      if (!root.isConnected || !root.querySelector('[data-r="home"]')) { player.clear(); return document.removeEventListener("keydown", fin); }
      if (e.key === "Enter" && !(e.target.closest && e.target.closest("dialog"))) { e.preventDefault(); document.removeEventListener("keydown", fin); player.clear(); onHome(); }
    };
    setTimeout(() => document.addEventListener("keydown", fin), 300);
    root.onclick = (e) => {
      const b = e.target.closest("[data-r]");
      if (!b) return;
      if (b.dataset.r === "play") { player.play(done[+b.dataset.i].q.u); return; }
      document.removeEventListener("keydown", fin);
      player.clear();
      if (b.dataset.r === "home") onHome();
      else if (b.dataset.r === "study") onStudy();
      else if (b.dataset.r === "more") run(root, { pid, bank, n: left || MORE, parts, onHome, onStudy });
    };
  }

  // ── 홈 카드 · 학습 탭 칸 · 복습 · 기록 ──
  function cardHtml(pid, has) {
    if (!has) return "";
    const sm = summary(pid), left = Math.max(0, DAILY - sm.doneToday), fin = left === 0;
    return `<section class="panel dict-card">
      <p class="eyebrow">오늘의 받아쓰기</p>
      <div class="go-grid one">
        <button class="btn go-btn ${fin ? "done" : ""}" data-act="dict" data-n="${fin ? MORE : left}"><span class="nm">✍ 받아쓰기</span><span>${fin ? `${MORE}문장 더` : `${left}문장`}</span>
          <small>${fin ? "✓ 오늘 완료" : sm.due ? `복습 ${Math.min(sm.due, DUE_MAX)} 포함` : "약 10분 · 푼 Listening 문제에서"}</small></button>
      </div>
      <p class="muted mini center-text" id="dictLine">처음엔 핵심어 빈칸, 잘 들으면 문장 전체로 · 받아쓴 문장 ${sm.seen}개 · 오늘 복습 ${sm.due}</p>
    </section>`;
  }
  function fillCard(pid, bank) {
    const el = document.getElementById("dictLine");
    if (!el) return;
    const n = available(bank, pid), sm = summary(pid);
    if (!n) { el.textContent = "Listening 문제를 먼저 풀면 그 음원으로 받아쓰기가 열려요."; return; }
    el.textContent = `푼 문제에서 고를 수 있는 문장 ${n.toLocaleString()}개 · 받아쓴 문장 ${sm.seen}개 · 오늘 복습 ${sm.due}`;
  }
  function studyHtml(pid, bank) {
    const by = PARTS.map((p) => ({ p, n: available(bank, pid, [p]) }));
    if (!by.some((x) => x.n)) return `<section class="panel dict-entry"><h2>✍ 받아쓰기</h2><p class="muted mini">Listening 문제를 풀면 그 음원으로 받아쓰기가 열려요(안 푼 문제는 모의고사용으로 남겨 둬요).</p></section>`;
    return `<section class="panel dict-entry"><h2>✍ 받아쓰기 <small class="muted">— 푼 문제의 음원으로</small></h2>
      <div class="row">
        <button class="btn primary" data-act="dict" data-n="${DAILY}">${DAILY}문장 자동</button>
        ${by.map((x) => `<button class="btn" data-act="dictPart" data-p="${x.p}" ${x.n ? "" : "disabled"}>Part ${x.p}<small> ${x.n}</small></button>`).join("")}
      </div>
      <p class="muted mini">처음 답이 틀린 문제의 문장이 먼저 나와요. 숫자 = 고를 수 있는 문장 수.</p></section>`;
  }
  function statsHtml(pid) {
    const sm = summary(pid), d = load(pid);
    if (!sm.seen) return "";
    const rec = d.recent.slice(-7).reverse();
    return `<section class="panel">
      <h2>받아쓰기</h2>
      <div class="score-row">
        <div class="score"><b>${sm.seen}</b><span>받아쓴 문장</span></div>
        <div class="score"><b>${sm.full}</b><span>문장 전체 단계</span></div>
        <div class="score"><b>${sm.mastered}</b><span>익힌 문장</span></div>
        <div class="score"><b>${sm.last7.n ? ET.ui.pct(sm.last7.ok, sm.last7.n) + "%" : "—"}</b><span>최근 7일 90점↑(${sm.last7.n}문장)</span></div>
      </div>
      ${rec.length ? `<ul class="hist">${rec.map((r) => `<li><span>${r.date.slice(5)} 받아쓰기</span><span class="muted">평균 ${r.avg}점 · 90점↑ ${r.ok}/${r.n}</span></li>`).join("")}</ul>` : ""}
    </section>`;
  }

  TOEIC.dict = { DAILY, MORE, OK_AT, sentences, blanksOf, gradeFull, gradeBlanks, norm, align, alignSet, chunksOf, build, timesOf, pick, summary, available, run, cardHtml, fillCard, studyHtml, statsHtml };
})();
