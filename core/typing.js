// 타자·받아쓰기 공통 부품 — DET·토익이 함께 씁니다.
//  1) keyToChar: 누른 자판 위치(e.code)로 영어 글자를 알아냄 → 한글 자판이 켜져 있어도 영어로 입력
//  2) Engine: 한 글자씩 받아 채점하는 타자 엔진(타이핑 튜브 js/typing.js에서 옮김). 틀린 칸에서 기다림.
//  3) compare: 받아쓰기 채점 — 단어 단위로 맞춰 보고(편집 거리), 빠뜨린 단어를 오타보다 크게 감점
(function () {
  const ET = (window.ET = window.ET || {});

  // ── 1) 자판 위치 → 글자 (미국식 자판) ──
  const SHIFTED = { Digit1: "!", Digit2: "@", Digit3: "#", Digit4: "$", Digit5: "%", Digit6: "^", Digit7: "&", Digit8: "*", Digit9: "(", Digit0: ")",
    Minus: "_", Equal: "+", Comma: "<", Period: ">", Slash: "?", Semicolon: ":", Quote: '"', BracketLeft: "{", BracketRight: "}", Backslash: "|", Backquote: "~" };
  const PLAIN = { Minus: "-", Equal: "=", Comma: ",", Period: ".", Slash: "/", Semicolon: ";", Quote: "'", BracketLeft: "[", BracketRight: "]", Backslash: "\\", Backquote: "`", Space: " " };
  function keyToChar(e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return null;
    const c = e.code || "";
    let m = /^Key([A-Z])$/.exec(c);
    if (m) {
      const upper = e.shiftKey !== (e.getModifierState && e.getModifierState("CapsLock"));
      return upper ? m[1] : m[1].toLowerCase();
    }
    m = /^Digit(\d)$/.exec(c);
    if (m) return e.shiftKey ? SHIFTED[c] : m[1];
    if (e.shiftKey && SHIFTED[c]) return SHIFTED[c];
    if (PLAIN[c] !== undefined) return PLAIN[c];
    // 그 밖의 자판(숫자판 등): 영어 글자가 그대로 오면 받음
    if (e.key && e.key.length === 1 && e.key.charCodeAt(0) < 127) return e.key;
    return null;
  }

  // ── 2) 타자 엔진 (타이핑 튜브에서 옮김) ──
  function normalizeText(s) {
    return String(s || "").normalize("NFKC")
      .replace(/[‘’‛′`´]/g, "'").replace(/[“”‟″]/g, '"').replace(/[‐-―−]/g, "-")
      .replace(/\s+/g, " ").trim();
  }
  const fold = (ch) => ch.normalize("NFD").replace(/[̀-ͯ]/g, "");
  const isAlnum = (ch) => /[\p{L}\p{N}]/u.test(ch);
  const isPunct = (ch) => !isAlnum(ch) && ch !== " ";
  const typeable = (ch) => /^[\x20-\x7E]$/.test(fold(ch));

  class Engine {
    constructor(text, strict) {
      this.text = normalizeText(Array.from(normalizeText(text)).filter(typeable).join(""));
      this.strict = !!strict;
      this.pos = 0;
      this.state = new Array(this.text.length).fill("todo"); // todo | ok | fixed | skip
      this.errAt = new Set();
      this.correct = 0; this.typed = 0; this.streak = 0;
      this.startTime = 0; this.endTime = 0;
      this._autoSkip();
    }
    get done() { return this.pos >= this.text.length; }
    eq(a, b) { a = fold(a); b = fold(b); return this.strict ? a === b : a.toLowerCase() === b.toLowerCase(); }
    _autoSkip() {
      const t = this.text;
      while (this.pos < t.length && !typeable(t[this.pos])) { this.state[this.pos] = "skip"; this.pos++; }
      if (!this.strict && this.pos < t.length && !/[\p{L}\p{N}]/u.test(t.slice(this.pos))) {
        for (let k = this.pos; k < t.length; k++) this.state[k] = "skip";
        this.pos = t.length;
      }
      if (this.done && !this.endTime) this.endTime = performance.now();
    }
    _accept(j) {
      for (let k = this.pos; k < j; k++) this.state[k] = "skip";
      this.state[j] = this.errAt.has(j) ? "fixed" : "ok";
      this.pos = j + 1; this.correct++; this.typed++; this.streak = 0;
      this._autoSkip();
    }
    // 한 글자를 받아 결과를 돌려줍니다: ok | wrong | ignored
    input(ch) {
      if (this.done) return { kind: "ignored" };
      if (!this.startTime) this.startTime = performance.now();
      const t = this.text, i = this.pos;
      if (this.eq(ch, t[i])) { this._accept(i); return { kind: "ok" }; }
      if (!this.strict) {
        if (isPunct(t[i])) {
          let j = i;
          while (j < t.length && isPunct(t[j])) j++;
          if (j < t.length && this.eq(ch, t[j])) { this._accept(j); return { kind: "ok" }; }
        }
        if (isPunct(ch)) return { kind: "ignored" };
      }
      this.typed++; this.errAt.add(i); this.streak++;
      return { kind: "wrong", expected: t[i], streak: this.streak };
    }
    elapsedMs() { return this.startTime ? (this.endTime || performance.now()) - this.startTime : 0; }
    accuracy() { return this.typed ? Math.round((this.correct / this.typed) * 1000) / 10 : 100; }
    // WPM = (바르게 친 글자 ÷ 5) ÷ 분
    wpm() { const m = this.elapsedMs() / 60000; return m > 0 ? Math.round(this.correct / 5 / m) : 0; }
  }

  // ── 3) 받아쓰기 채점 ──
  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++)
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  const tokens = (s) => normalizeText(s).match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?|[^\sA-Za-z0-9]/g) || [];
  const isWord = (t) => /^[A-Za-z0-9]/.test(t);
  // 감점 무게: 빠뜨린 단어 > 다른 단어 > 덧붙인 단어 > 철자 > 문장부호 = 대소문자
  // (비법서: 대소문자·마침표 같은 기본 오류도 큰 감점 → 대소문자를 문장부호와 같은 무게로)
  const W = { missWord: 1.5, missPunct: 0.5, extraWord: 1.0, extraPunct: 0.3, wrongWord: 1.2, spell: 0.6, punct: 0.5, case: 0.5 };

  function subCost(a, b) { // a: 정답 토큰, b: 쓴 토큰
    if (a === b) return { cost: 0, t: "ok" };
    const wa = isWord(a), wb = isWord(b);
    if (wa !== wb) return { cost: Infinity };
    if (!wa) return { cost: W.punct, t: "punct" };
    if (a.toLowerCase() === b.toLowerCase()) return { cost: W.case, t: "case" };
    const d = lev(a.toLowerCase(), b.toLowerCase());
    if (d <= Math.max(1, Math.floor(a.length / 3))) return { cost: W.spell, t: "spell" };
    return { cost: W.wrongWord, t: "wrong" };
  }

  // 결과: { score(0~100), words, okWords, ops:[{t, want, got}], counts }
  function compare(target, typed) {
    const A = tokens(target), B = tokens(typed);
    const n = A.length, m = B.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(Infinity));
    const bt = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(null));
    dp[0][0] = 0;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
      const c = dp[i][j];
      if (c === Infinity) continue;
      if (i < n) { const v = c + (isWord(A[i]) ? W.missWord : W.missPunct); if (v < dp[i + 1][j]) { dp[i + 1][j] = v; bt[i + 1][j] = { op: "miss" }; } }
      if (j < m) { const v = c + (isWord(B[j]) ? W.extraWord : W.extraPunct); if (v < dp[i][j + 1]) { dp[i][j + 1] = v; bt[i][j + 1] = { op: "extra" }; } }
      if (i < n && j < m) { const s = subCost(A[i], B[j]); const v = c + s.cost; if (v < dp[i + 1][j + 1]) { dp[i + 1][j + 1] = v; bt[i + 1][j + 1] = { op: "sub", t: s.t }; } }
    }
    const ops = [];
    for (let i = n, j = m; i > 0 || j > 0;) {
      const b = bt[i][j];
      if (b.op === "miss") { ops.push({ t: "miss", want: A[i - 1] }); i--; }
      else if (b.op === "extra") { ops.push({ t: "extra", got: B[j - 1] }); j--; }
      else { ops.push({ t: b.t, want: A[i - 1], got: B[j - 1] }); i--; j--; }
    }
    ops.reverse();
    const full = A.reduce((a, t) => a + (isWord(t) ? W.missWord : W.missPunct), 0) || 1;
    const score = Math.max(0, Math.round((1 - dp[n][m] / full) * 100));
    const counts = { miss: 0, extra: 0, spell: 0, wrong: 0, case: 0, punct: 0 };
    ops.forEach((o) => {
      if (o.t === "miss" && !isWord(o.want)) counts.punct++;
      else if (o.t === "extra" && !isWord(o.got)) counts.punct++;
      else if (counts[o.t] !== undefined) counts[o.t]++;
    });
    return { score, words: A.filter(isWord).length, okWords: ops.filter((o) => o.t === "ok" && isWord(o.want)).length, ops, counts };
  }

  // ── 4) 화면 자판(핸드폰·태블릿)용 숨은 입력칸(2026-12-02) ──
  //  핸드폰 화면 자판은 keydown에 글자 위치(e.code)를 주지 않으므로(안드로이드는 "Unidentified"), 숨은 칸의 input 사건으로 글자를 받습니다.
  //  · 비밀번호 칸 → 브라우저가 한글 입력기를 끔(영어 글자로 들어옴)
  //  · 칸에 늘 「표시 글자 두 개」를 넣어 둠 → 빈칸에서 지우기를 눌러도 글자가 줄어든 것을 보고 「지우기」로 알아냄
  //  · busy(): 실제 키보드가 방금 처리한 글자면 겹쳐 받지 않음
  //  · 터치 기기에서는 오른쪽 아래에 「⌨ 자판」 단추를 띄워, 누르면 자판이 열림
  const SENT = "··";
  function softInput({ onChar, onBack, busy }) {
    const el = document.createElement("input");
    el.type = "password"; el.className = "catcher";
    el.setAttribute("autocomplete", "off"); el.setAttribute("autocapitalize", "off"); el.setAttribute("spellcheck", "false");
    el.setAttribute("aria-label", "답 입력");
    const reset = () => { el.value = SENT; try { el.setSelectionRange(SENT.length, SENT.length); } catch (e) { /* 무시 */ } };
    reset();
    document.body.appendChild(el);
    el.addEventListener("input", () => {
      const v = el.value;
      if (!(busy && busy())) {
        if (v.length < SENT.length && !v.replace(/·/g, "")) { for (let i = v.length; i < SENT.length; i++) onBack(); }
        else Array.from(v.split("·").join("")).filter((c) => /[a-z]/i.test(c)).forEach(onChar);
      }
      reset();
    });
    el.addEventListener("focus", reset);
    let kb = null;
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) {
      kb = document.createElement("button");
      kb.type = "button"; kb.className = "kb-btn"; kb.textContent = "⌨ 자판";
      kb.setAttribute("aria-label", "자판 열기");
      kb.addEventListener("click", (e) => { e.stopPropagation(); el.focus({ preventScroll: true }); });
      document.body.appendChild(kb);
    }
    return {
      el,
      focus: () => el.focus({ preventScroll: true }),
      remove: () => { el.remove(); if (kb) kb.remove(); }
    };
  }

  ET.typing = { keyToChar, Engine, normalizeText, compare, tokens, isWord, lev, softInput };
})();
