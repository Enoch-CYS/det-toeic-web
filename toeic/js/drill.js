// Ascend TOEIC 풀이 화면(2026-12-07) — Part 5(빈칸 4지선다) · Part 2(듣고 3지선다), 한 문제씩 즉시 해설
//  카드 결정: 오늘의 학습 = Reading 10 / Listening 10 골라 풀기 · Part 2 음원은 실전처럼 한 번(틀리면·해설에서 다시 듣기)
//            오답 힌트 = Part 5 유형 이름표 / Part 2 질문 대본 + 다시 듣기 · 시간은 재기만(결과에 평균) · 파트별 연습 = 자동 10 + 회차 순서
//  원칙(DET와 같음): 기록·복습 일정은 「처음 답」 기준, 틀리면 힌트를 보고 한 번 더. 꾸중 대신 힌트, 결과는 성장 칭찬.
//  책 문장은 꾸러미(IndexedDB)에서만 읽어 화면에 그림 — 코드에는 없음
(function () {
  const TOEIC = (window.TOEIC = window.TOEIC || {});
  const { esc } = ET.ui;
  const L = "ABCD";
  const NAME = { 1: "Part 1", 5: "Part 5", 6: "Part 6", 7: "Part 7", 2: "Part 2", 3: "Part 3", 4: "Part 4" };
  // Reading 10 = Part 5 6문항 + Part 6 지문 1개(빈칸 4) — 2026-12-09 카드 결정. 예전 기록의 type "5"도 오늘 완료로 봄
  // Listening 10 = Part 2 4문항 + Part 3 세트 1 + Part 4 세트 1 — 2026-12-09 카드 결정. 예전 type "2"도 오늘 완료로 봄
  // Reading 10 = Part 5 4문항 + Part 6 지문 1 + Part 7 단일 지문 세트 1(2~4문항) — 2026-12-09 Part 7 카드 결정. 예전 "5"·"5+6"도 오늘 완료
  const SECTION = { r: { name: "Reading", parts: [5, 6, 7], legacy: ["5", "5+6"] }, l: { name: "Listening", parts: [1, 2, 3, 4], legacy: ["2", "2+3+4"] } };
  // Listening 10 = Part 1 1문항 + Part 2 3문항 + Part 3 세트 1 + Part 4 세트 1 — 2026-12-09 Part 1 카드 결정. 예전 "2"·"2+3+4"도 오늘 완료
  const sectionTypes = (k) => [SECTION[k].parts.join("+")].concat(SECTION[k].legacy);
  // 실전 목표: Part 5 한 문항 약 20초, Part 6 빈칸 하나 약 30초(지문 읽기 포함), Part 2 보기를 다 들은 뒤 약 5초 안에 마킹,
  //  Part 3·4는 대화가 끝난 뒤 질문을 읽어 주는 동안 한 문항 약 8초
  //  Part 7은 54문항을 약 55분에 → 한 문항 약 60초(지문 읽기 포함)
  const PACE = { 1: 5000, 5: 20000, 6: 30000, 7: 60000, 2: 5000, 3: 8000, 4: 8000 };
  const P6_SETS = 2; // Part 6만 풀 때 지문 수(빈칸 8)
  const P7_SETS = 2; // Part 7만 풀 때 세트 수(이중·삼중 지문도 나옴)
  const P34_SETS = 3; // Part 3·4만 풀 때 세트 수(9문항)
  const SET_PARTS = [3, 4, 6, 7]; // 지문·세트로 묶여 나오는 파트
  const P1_N = 6; // Part 1만 풀 때 문항 수(실전 한 회 분량, 카드 결정)
  const P1_LOOK = 5; // Part 1 사진 먼저 보기 초(카드 결정: 5초 뒤 자동 재생 + 바로 듣기)
  const PREVIEW = 15; // Part 3·4 질문 미리 읽기 초(카드 결정: 15초 뒤 자동 재생 + 바로 듣기)
  const ACC = { Am: "미국", Cn: "캐나다", Br: "영국", Au: "호주" };
  // X = 책 글자가 깨져 성별을 모르는 화자(1000제 2) → 발음만
  const who = (s) => { const m = /^([WMX])-(\w+)$/.exec(s || ""); return m ? `${m[1] === "X" ? "" : m[1] === "W" ? "여자·" : "남자·"}${ACC[m[2]] || m[2]}` : ""; };

  // 난이도: 실전 순서대로 뒤로 갈수록 어려움(Part 5 101~110 / 111~120 / 121~130, Part 2 7~14 / 15~23 / 24~31)
  //  Part 6는 지문 순서로(131~134 쉬움 / 135~142 보통 / 143~146 어려움)
  //  Part 3 32~46 / 47~61 / 62~70(시각자료), Part 4 71~82 / 83~91 / 92~100
  //  Part 7 147~160 단일(짧은 것) / 161~175 단일(긴 것) / 176~200 이중·삼중
  const level = (it) => (it.part === 1 ? (it.no <= 2 ? 1 : it.no <= 4 ? 2 : 3) : it.part === 5 ? (it.no <= 110 ? 1 : it.no <= 120 ? 2 : 3)
    : it.part === 7 ? (it.no <= 160 ? 1 : it.no <= 175 ? 2 : 3)
    : it.part === 6 ? (it.no <= 134 ? 1 : it.no <= 142 ? 2 : 3)
    : it.part === 3 ? (it.no <= 46 ? 1 : it.no <= 61 ? 2 : 3)
    : it.part === 4 ? (it.no <= 82 ? 1 : it.no <= 91 ? 2 : 3) : it.no <= 14 ? 1 : it.no <= 23 ? 2 : 3);
  const MIX = { start: [3, 5, 2], low: [5, 4, 1], mid: [3, 5, 2], high: [2, 4, 4], lowBelow: 60, highFrom: 85 };

  // ── 고친 문항(2026-12-07): 이 기기 모든 사용자가 고친 것을 합쳐(같은 문항은 나중 것) 책 글 위에 덮음 ──
  //  Part 6 지문(sets, 열쇠 s5:t1:131-134)도 같은 방식: passage·kind·trans·vocab
  //  Part 3·4 세트(s5:t1:32-34)는 script·trans·vocab·kind, 문항은 hint(근거 대사)도
  const FIELDS = ["q", "opts", "ans", "tag", "trans", "expl", "vocab", "qKo", "optsKo", "head", "passage", "kind", "script", "hint"];
  function allFixes() {
    const S = TOEIC.store, out = {};
    const ids = TOEIC.users ? TOEIC.users.profiles().map((p) => p.id) : [];
    ids.forEach((pid) => {
      const f = S.fixesOf(pid);
      Object.keys(f).forEach((id) => { if (!out[id] || out[id].at < f[id].at) out[id] = f[id]; });
    });
    return out;
  }
  function applyFix(it, fx) {
    if (!it.orig) it.orig = {};
    FIELDS.forEach((k) => { if (fx.f[k] !== undefined) { if (!(k in it.orig)) it.orig[k] = it[k]; it[k] = fx.f[k]; } });
    it.fixed = fx.at;
  }

  // ── 문제 모으기(넣은 책 전부) ──
  let bank = null;
  async function loadBank() {
    if (bank) return bank;
    const metas = await TOEIC.books.list();
    const fixes = allFixes();
    const all = [];
    for (const m of metas) {
      const p = await TOEIC.books.get(m.id);
      // Part 6 지문: 빈칸 문항마다 같은 지문 객체를 가리킴(지문을 한 번 고치면 빈칸 4개에 모두 반영)
      const sets = {};
      ((p && p.sets) || []).forEach((s) => {
        const x = Object.assign({ book: m.id, bookTitle: m.short || m.title }, s);
        if (fixes[x.id]) applyFix(x, fixes[x.id]);
        sets[x.id] = x;
      });
      (p ? p.items : []).forEach((it) => {
        const x = Object.assign({ book: m.id, bookTitle: m.short || m.title, lv: level(it) }, it);
        // 책 쪽 바닥글 찌꺼기(해설·번역·어휘 끝의 「TEST 3 45」) 숨기기 — 2026-12-09 점검
        ["expl", "trans", "vocab"].forEach((k) => { if (typeof x[k] === "string") x[k] = x[k].replace(/\s*TEST\s*\d{1,2}\s+\d{1,3}\s*$/, ""); });
        if (SET_PARTS.includes(x.part)) { // Part 6 지문·Part 3·4 세트
          x.setId = it.set;
          x.set = sets[it.set];
          if (!x.set) return; // 지문이 없는 빈칸은 풀 수 없음
        }
        if (fixes[x.id]) applyFix(x, fixes[x.id]);
        all.push(x);
      });
    }
    bank = all;
    return bank;
  }

  // ── 원본 꾸러미에 저장(2026-12-08): 컴퓨터(localhost, DET 훈련 시작.bat의 서버)에서만 ──
  //  서버(tools/serve.py)가 Books/_pack/<책> 앱고침.json + <책>.zip을 다시 만듦 → 핸드폰은 새 zip을 다시 「책 가져오기」
  const origin = {
    state: null, // null = 아직 모름, {ok, books} = 됨, false = 안 됨
    async check() {
      if (this.state !== null) return this.state;
      if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return (this.state = false);
      try {
        const r = await fetch("/api/toeic/status", { cache: "no-store" });
        this.state = r.ok ? await r.json() : false;
      } catch (e) { this.state = false; }
      return this.state;
    },
    async send(it) {
      const fields = {};
      FIELDS.forEach((k) => { if (it[k] !== undefined) fields[k] = it[k]; });
      const r = await fetch("/api/toeic/fix", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ book: it.book, id: it.id, fields }) });
      const j = await r.json().catch(() => ({ ok: false, error: "서버 답을 읽지 못했어요." }));
      if (!j.ok) throw new Error(j.error || "저장하지 못했어요.");
      return j;
    }
  };

  // ── 문항 고치기 창: 누구나(카드 결정), 화면에 보이는 글 모두 ──
  //  저장 = store fixes.<pid>(그 문항의 고친 칸 전체). 다음 풀이·복습부터 고친 글이 나옴. 책 꾸러미 자체는 그대로
  //  Part 6(2026-12-09): 그 빈칸 칸 + 지문(지문 번역·어휘)을 한 창에서. 빈칸은 s5:t1:131, 지문은 s5:t1:131-134 열쇠로 따로 저장
  const SET_FIELDS = ["passage", "trans", "vocab", "kind", "script"];
  function commitFix(pid, obj, next, targets) {
    const base = obj.orig ? Object.assign({}, obj, obj.orig) : obj;
    const changed = {};
    FIELDS.forEach((k) => { if (next[k] !== undefined && JSON.stringify(next[k]) !== JSON.stringify(base[k])) changed[k] = next[k]; });
    const S = TOEIC.store;
    if (!Object.keys(changed).length) S.clearFix(pid, obj.id);
    else S.saveFix(pid, obj.id, changed);
    targets.forEach((x) => { if (x.orig) Object.assign(x, x.orig); delete x.orig; delete x.fixed; if (Object.keys(changed).length) applyFix(x, { f: changed, at: new Date().toISOString() }); });
  }
  async function editItem(pid, it) {
    const p1 = it.part === 1, p5 = it.part === 5, p6 = it.part === 6, p7 = it.part === 7, p34 = it.part === 3 || it.part === 4, n = it.part === 2 ? 3 : 4, keys = L.slice(0, n).split("");
    const fields = [];
    const add = (k, label, value, extra) => fields.push(Object.assign({ k, label, value: value == null ? "" : String(value) }, extra || {}));
    const ins = p6 && (it.optsKo || []).length > 0; // 문장 넣기 문항만 보기 해석이 있음
    if (p7) {
      add("q", `${it.no}번 질문(문장 넣기는 넣을 문장까지)`, it.q, { type: "textarea", edit: true, rows: 2 });
      add("qKo", "질문 해석", it.qKo, { type: "textarea", edit: true, rows: 2 });
      keys.forEach((c, i) => add("opts." + i, `보기 (${c})`, it.opts[i]));
      if ((it.optsKo || []).length) keys.forEach((c, i) => add("optsKo." + i, `보기 (${c}) 해석`, it.optsKo[i]));
    } else if (p34) {
      add("q", `${it.no}번 질문`, it.q, { type: "textarea", edit: true, rows: 2 });
      add("qKo", "질문 해석", it.qKo, { type: "textarea", edit: true, rows: 2 });
      keys.forEach((c, i) => add("opts." + i, `보기 (${c})`, it.opts[i]));
      keys.forEach((c, i) => add("optsKo." + i, `보기 (${c}) 해석`, (it.optsKo || [])[i]));
    } else if (p6) {
      add("set.passage", `지문 — 빈칸 자리는 [${it.set.nos.join("] [")}]처럼 번호로, 문단은 줄 바꿈`, it.set.passage, { type: "textarea", edit: true, rows: 9 });
      keys.forEach((c, i) => add("opts." + i, `${it.no}번 보기 (${c})`, it.opts[i]));
      if (ins) keys.forEach((c, i) => add("optsKo." + i, `${it.no}번 보기 (${c}) 해석`, it.optsKo[i]));
    } else if (p5) {
      add("q", "문제 문장(빈칸 자리는 _______ 밑줄 7개)", it.q, { type: "textarea", edit: true, rows: 3 });
      keys.forEach((c, i) => add("opts." + i, `보기 (${c})`, it.opts[i]));
    } else if (p1) {
      keys.forEach((c, i) => add("opts." + i, `보기 (${c}) 대본`, it.opts[i]));
      keys.forEach((c, i) => add("optsKo." + i, `보기 (${c}) 해석`, (it.optsKo || [])[i]));
    } else {
      add("q", "질문(또는 말) 대본", it.q, { type: "textarea", edit: true, rows: 2 });
      add("qKo", "질문 해석", it.qKo, { type: "textarea", edit: true, rows: 2 });
      keys.forEach((c, i) => add("opts." + i, `보기 (${c})`, it.opts[i]));
      keys.forEach((c, i) => add("optsKo." + i, `보기 (${c}) 해석`, (it.optsKo || [])[i]));
    }
    add("ans", "정답", it.ans, { type: "choice", options: keys });
    add("tag", "유형 이름표", it.tag);
    if (p5) {
      add("trans", "문장 해석", it.trans, { type: "textarea", edit: true, rows: 3 });
      add("expl", "해설", it.expl, { type: "textarea", edit: true, rows: 4 });
    } else if (p34) {
      add("expl", `${it.no}번 해설`, it.expl, { type: "textarea", edit: true, rows: 4 });
      add("hint", "힌트(틀렸을 때 보여 줄 근거 대사, 영어)", it.hint, { type: "textarea", edit: true, rows: 2 });
      add("vocab", `${it.no}번 어휘`, it.vocab, { type: "textarea", edit: true, rows: 2 });
      add("set.script", "대본 — 한 줄에 한 사람, 「W-Br: …」처럼 화자로 시작", it.set.script, { type: "textarea", edit: true, rows: 9 });
      add("set.trans", "대본 해석(대본과 줄 수가 같으면 한 줄씩 짝지어 보여요)", it.set.trans, { type: "textarea", edit: true, rows: 6 });
      add("set.vocab", "대본 어휘", it.set.vocab, { type: "textarea", edit: true, rows: 4 });
    } else if (p7) {
      add("expl", `${it.no}번 해설`, it.expl, { type: "textarea", edit: true, rows: 5 });
      add("hint", "힌트(틀렸을 때 지문에 노란 테두리로 보일 근거 문장, 지문 글 그대로 — 여럿이면 「 … 」로 이음)", it.hint, { type: "textarea", edit: true, rows: 2 });
      add("vocab", `${it.no}번 어휘`, it.vocab, { type: "textarea", edit: true, rows: 2 });
      add("set.passage", "지문 — 문단은 줄 바꿈, 지문과 지문 사이는 --- 한 줄, 문장 넣기 자리는 [1]~[4]", it.set.passage, { type: "textarea", edit: true, rows: 12 });
      add("set.trans", "지문 해석(지문 사이는 --- 한 줄)", it.set.trans, { type: "textarea", edit: true, rows: 6 });
      add("set.vocab", "지문 어휘", it.set.vocab, { type: "textarea", edit: true, rows: 4 });
    } else if (p6) {
      add("expl", `${it.no}번 해설`, it.expl, { type: "textarea", edit: true, rows: 4 });
      add("set.trans", "지문 해석(빈칸 번호는 [131]처럼)", it.set.trans, { type: "textarea", edit: true, rows: 5 });
      add("set.vocab", "지문 어휘", it.set.vocab, { type: "textarea", edit: true, rows: 4 });
    } else {
      if (!p1) add("head", "해설(요약)", it.head, { type: "textarea", edit: true, rows: 2 });
      keys.forEach((c, i) => add("expl." + i, `보기 (${c}) 해설${p1 && !i ? " — 「정답. …」 또는 「동사 오답. …」처럼 시작" : ""}`, (it.expl || [])[i], { type: "textarea", edit: true, rows: 2 }));
    }
    if (!p6 && !p7 && !p34) add("vocab", "어휘", it.vocab, { type: "textarea", edit: true, rows: 4 });

    const v = await ET.ui.modal({ title: `✎ 고치기 · ${it.test}회 ${it.no}번`, message: "책 사진과 다르게 읽힌 글자를 바로잡아 주세요. 고친 글은 다음 풀이부터 나와요.", fields, ok: "저장", cancel: "취소" });
    if (!v) return false;
    const next = { opts: it.opts.slice(), expl: Array.isArray(it.expl) ? it.expl.slice() : it.expl };
    if (!p5) next.optsKo = (it.optsKo || []).slice();
    const nextSet = p6 || p7 || p34 ? {} : null;
    fields.forEach((f, i) => {
      const [k, sub] = f.k.split(".");
      if (k === "set") nextSet[sub] = v[i].replace(/\r/g, "").trim();
      else if (sub != null) next[k][+sub] = v[i]; else next[k] = v[i];
    });
    if (p5 && (next.q.match(/_{3,}/g) || []).length !== 1) { ET.ui.toast("문제 문장에 빈칸 _______ 을 하나만 넣어 주세요."); return false; }
    if (p5) next.q = next.q.replace(/_{3,}/, "_______");
    if (p6) {
      const bad = it.set.nos.filter((n) => nextSet.passage.split(`[${n}]`).length !== 2);
      if (bad.length) { ET.ui.toast(`지문에 빈칸 [${bad.join("], [")}]을 하나씩 넣어 주세요.`); return false; }
    }
    if (p34 && !nextSet.script) { ET.ui.toast("대본이 비어 있어요."); return false; }
    if (p7 && !nextSet.passage) { ET.ui.toast("지문이 비어 있어요."); return false; }
    if (p7 && !next.q.trim()) { ET.ui.toast("질문을 적어 주세요."); return false; }
    if (p34 && !next.q.trim()) { ET.ui.toast("질문을 적어 주세요."); return false; }
    if (next.opts.some((o) => !o)) { ET.ui.toast("빈 보기가 있어요. 보기를 모두 채워 주세요."); return false; }
    if (!keys.includes(next.ans)) { ET.ui.toast("정답을 골라 주세요."); return false; }
    const ansChanged = next.ans !== it.ans;
    // 바뀐 칸만 고른 뒤, 원래 책 글 기준으로 다른 칸만 저장. 화면·문제 모음에도 바로 반영(같은 문항 객체가 여럿일 수 있어 bank에서도)
    commitFix(pid, it, next, [it].concat(bank ? bank.filter((x) => x.id === it.id && x !== it) : []));
    const setTouched = (p6 || p7 || p34) && SET_FIELDS.some((k) => nextSet[k] !== undefined && nextSet[k] !== it.set[k]);
    if (setTouched) commitFix(pid, it.set, Object.assign({}, it.set, nextSet), [it.set]);
    let tail = "";
    if (await origin.check()) {
      try {
        let r = await origin.send(it);
        if (setTouched) r = await origin.send(it.set);
        tail = ` 원본 꾸러미(${it.book}.zip)에도 저장했어요 — 원본 고침 ${r.fixed}개.`;
      } catch (e) { tail = ` 원본 꾸러미에는 저장하지 못했어요(${e.message}).`; }
    }
    ET.ui.toast((ansChanged ? "고쳤어요. 정답이 바뀌어 다음 풀이부터 새 정답으로 채점해요." : "고쳤어요. 다음 풀이부터 고친 글이 나와요.") + tail);
    return true;
  }
  const resetBank = () => { bank = null; };

  // 자동 10문제: 복습(최대 절반) → 안 푼 것 → 오래된 것, 최근 정답률·목표 점수로 난이도 비율
  //  Part 6가 들어가면 지문째(빈칸 4개)로: Reading = Part 5 (n−4) + 지문 1개, Part 6만이면 지문 2개
  //  Listening = Part 2 (n−6) + Part 3 세트 1 + Part 4 세트 1, Part 3·4만이면 세트 3개
  //  Reading(2026-12-09 Part 7) = Part 5 4 + Part 6 지문 1 + Part 7 단일 지문 세트 1(2~4문항), Part 7만이면 세트 2개(이중·삼중도)
  function pickAuto(all, { pid, parts, n = 10, target = 800 }) {
    const grouped = [];
    parts.filter((p) => SET_PARTS.includes(p)).forEach((p) => {
      const k = parts.length === 1 ? (p === 6 ? P6_SETS : p === 7 ? P7_SETS : P34_SETS) : 1;
      grouped.push(...pickSets(all, { pid, part: p, n: k, target, single: p === 7 && parts.length > 1 }));
    });
    const rest = parts.filter((p) => !SET_PARTS.includes(p));
    if (!rest.length) return grouped;
    // Part 1이 Part 2와 함께면 Part 1은 1문항만(실전 비율), 순서는 실전처럼 Part 1 → Part 2 → 세트
    if (rest.includes(1) && rest.length > 1) {
      const p1 = pickSingles(all, { pid, parts: [1], n: 1, type: "1", target });
      const others = rest.filter((p) => p !== 1);
      const head = pickSingles(all, { pid, parts: others, n: Math.max(3, n - grouped.length - p1.length), type: parts.join("+"), target });
      return p1.concat(head, grouped);
    }
    const head = pickSingles(all, { pid, parts: rest, n: Math.max(4, n - grouped.length), type: parts.join("+"), target });
    return head.concat(grouped);
  }
  function pickSingles(all, { pid, parts, n, type, target }) {
    const S = TOEIC.store, today = ET.ui.today();
    const pool = all.filter((it) => parts.includes(it.part));
    const acc = ET.picker.recentAcc(S.sessionsOf(pid), type);
    const adjust = (x, struggling) => {
      if (target >= 850 && !struggling) { x[0] = Math.max(1, x[0] - 1); x[2] += 1; }
      if (target <= 650) { x[2] = Math.max(0, x[2] - 1); x[0] += 1; }
      return x;
    };
    return ET.picker.pick({ all: pool, state: S.itemsOf(pid), key: (it) => it.id, n: Math.min(n, pool.length), dueMax: Math.ceil(n / 2),
      mix: (k) => ET.picker.levelMix(acc, k, MIX, adjust), today });
  }
  // 지문·세트 묶음 {열쇠: [문항, 번호 순]} — part를 주면 그 파트만(Part 6 지문 / Part 3·4 세트)
  function setGroups(list, part) {
    const g = {};
    list.filter((it) => it.setId && (part ? it.part === part : SET_PARTS.includes(it.part))).forEach((it) => { (g[it.setId] = g[it.setId] || []).push(it); });
    Object.values(g).forEach((l) => l.sort((a, b) => a.no - b.no));
    return g;
  }
  // 지문·세트 고르기: 복습할 문항이 있는 것 → 안 푼 것(최근 정답률·목표로 쉬운 쪽/어려운 쪽) → 오래전에 푼 것
  function pickSets(all, { pid, n, part = 6, target = 800, single = false }) {
    const S = TOEIC.store, st = S.itemsOf(pid), today = ET.ui.today();
    // single: 오늘의 Reading에는 Part 7 단일 지문(2~4문항)만
    const groups = Object.values(setGroups(all, part)).filter((l) => !single || ((l[0].set.docs || 1) === 1 && l.length <= 4));
    const last = (l) => l.reduce((m, it) => (st[it.id] && st[it.id].last > m ? st[it.id].last : m), "");
    const due = groups.filter((l) => l.some((it) => ET.srs.isDue(st[it.id], today)));
    const acc = ET.picker.recentAcc(S.sessionsOf(pid), String(part));
    const wantLv = acc !== null && acc < 60 ? 1 : (acc !== null && acc >= 85) || target >= 850 ? 3 : 2;
    const fresh = groups.filter((l) => !l.some((it) => st[it.id]) && !due.includes(l))
      .sort((a, b) => Math.abs(a[0].lv - wantLv) - Math.abs(b[0].lv - wantLv) || Math.random() - 0.5);
    const old = groups.filter((l) => !due.includes(l) && !fresh.includes(l)).sort((a, b) => last(a).localeCompare(last(b)));
    return due.concat(fresh, old).slice(0, n).flat();
  }
  // 회차 순서: 그 회의 그 파트에서 아직 안 푼 문제부터 번호 순으로 10개(다 풀었으면 처음부터). Part 6는 지문째 2개
  function pickTest(all, { pid, book, test, part, n = 10 }) {
    const st = TOEIC.store.itemsOf(pid);
    const list = all.filter((it) => it.book === book && it.test === test && it.part === part).sort((a, b) => a.no - b.no);
    if (SET_PARTS.includes(part)) {
      const sets = Object.values(setGroups(list, part)).sort((a, b) => a[0].no - b[0].no);
      const left = sets.filter((l) => l.some((it) => !st[it.id]));
      return (left.length ? left : sets).slice(0, part === 6 ? P6_SETS : part === 7 ? P7_SETS : P34_SETS).flat();
    }
    const left = list.filter((it) => !st[it.id]);
    return (left.length ? left : list).slice(0, n);
  }
  // 복습: 오늘 복습할 문제(오래 기다린 것부터). Part 6 빈칸은 같은 지문끼리 이어서(나머지 빈칸은 정답이 채워진 채로 보임)
  function pickDue(all, { pid, parts, n = 10 }) {
    const st = TOEIC.store.itemsOf(pid), today = ET.ui.today();
    const due = all.filter((it) => parts.includes(it.part) && ET.srs.isDue(st[it.id], today))
      .sort((a, b) => st[a.id].due.localeCompare(st[b.id].due)).slice(0, n);
    const out = [], seen = new Set();
    due.forEach((it) => {
      if (seen.has(it)) return;
      // Part 3·4는 같은 세트의 복습할 문항만 한 화면에(음원은 세트째 다시 들음)
      const same = SET_PARTS.includes(it.part) ? due.filter((x) => x.setId === it.setId).sort((a, b) => a.no - b.no) : [it];
      same.forEach((x) => { seen.add(x); out.push(Object.assign({ review: true }, x)); });
    });
    return out;
  }

  // ── 기록 ──
  // 회차 요약(기록에 넣지 않고 결과 화면만 그릴 때도: 모의고사 「해설 보며 다시 풀기」 noSave)
  function entryOf(done, meta) {
    const parts = {};
    done.forEach((d) => {
      const p = (parts["p" + d.it.part] = parts["p" + d.it.part] || [0, 0, 0]);
      p[0]++; p[1] += d.ok ? 1 : 0; p[2] += d.ms;
    });
    const n = done.length, ok = done.filter((d) => d.ok).length, msSum = done.reduce((a, d) => a + d.ms, 0);
    return { date: ET.ui.today(), at: new Date().toISOString(), mode: meta.mode, type: meta.type, title: meta.title, n, ok, msSum, ms: n ? msSum / n : 0, parts,
      ans: done.map((d) => [d.it.id, d.ok ? 1 : 0, Math.round(d.ms), d.retryOk ? 1 : 0, d.it.tag || ""]) };
  }
  function save(pid, done, meta) {
    const S = TOEIC.store, today = ET.ui.today();
    const st = S.itemsOf(pid);
    done.forEach((d) => { st[d.it.id] = ET.srs.answer(st[d.it.id], d.ok, today); });
    S.saveItems(pid, st);
    const entry = Object.assign(entryOf(done, meta), meta.at ? { at: meta.at } : {});
    Object.keys(entry.parts).forEach((k) => S.addDay(pid, today, k, { n: entry.parts[k][0], ok: entry.parts[k][1], msSum: entry.parts[k][2] }));
    const prev = S.sessionsOf(pid).filter((s) => s.type === meta.type).slice(-1)[0] || null;
    S.addSession(pid, entry);
    // 토익 단어장(2026-12-10): 처음 답이 틀린 문제의 어휘 → 내 단어(모의고사 기록도 이 길로)
    const words = TOEIC.words ? TOEIC.words.fromWrong(pid, done) : 0;
    return { entry, prev, words };
  }

  // ── 풀이 진행 ──
  // opts: { pid, list, title, type(기록 묶음, 예 "5" · "2" · "5+2"), mode("today"·"auto"·"test"·"review"), onHome, onAgain }
  function run(root, opts) {
    const { pid, list, title } = opts;
    const done = [];
    const ex = TOEIC.elim.create(root); // 보기 지우기(Part 3~7, 이 판 안에서만 기억)
    let idx = -1, phase = "ask", startAt = 0, ended = false, audio = null, audioUrl = null, played = false, heardAt = 0;
    let look = null, p1Url = null; // Part 1: 사진 먼저 보기 타이머 · 사진 주소
    const stopLook = () => { if (look) { clearInterval(look); look = null; } };
    const cur = () => list[idx];

    function stopAudio() {
      if (audio) { audio.pause(); audio.onended = null; audio = null; }
      if (audioUrl) { URL.revokeObjectURL(audioUrl); audioUrl = null; }
    }
    function close() { ended = true; stopAudio(); stopLook(); if (p1Url) { URL.revokeObjectURL(p1Url); p1Url = null; } if (g) clearInterval(g.timer); p7Reset(null); ex.off(); document.removeEventListener("keydown", onKey); }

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

    // ── Part 6: 지문 그리기(2026-12-09) — PC 왼쪽·핸드폰 위 ──
    //  [131] 자리: 지금 빈칸(금색 테두리) / 이번에 뒤에 풀 빈칸(번호만) / 이미 푼 빈칸·이번에 안 푸는 빈칸(정답을 채워 보임)
    const ansText = (it) => it.opts[L.indexOf(it.ans)] || "";
    const sameSet = (set, n) => list.find((x) => x.part === 6 && x.setId === set.id && x.no === n)
      || (bank || []).find((x) => x.part === 6 && x.setId === set.id && x.no === n);
    // 문장 넣기 정답(마침표로 끝남)이 채워질 빈칸 바로 뒤의 마침표는 빼서 「..」이 되지 않게
    function dedot(set, s) {
      return s.replace(/\[(\d{3})\]\s?([.!?])/g, (m, n, p) => {
        const x = sameSet(set, +n);
        return x && /[.!?]["”’]?$/.test(ansText(x).trim()) ? `[${n}]` : m;
      });
    }
    function passageHtml(it) {
      const set = it.set;
      const gap = (n) => {
        const x = sameSet(set, n), k = list.indexOf(x);
        if (!x) return `<span class="p6-gap"><b>${n}</b> <u>______</u></span>`;
        if (x === it) {
          return phase === "shown" ? `<span class="p6-gap now fill" id="p6now"><b>${n}</b> ${esc(ansText(x))}</span>`
            : `<span class="p6-gap now" id="p6now"><b>${n}</b> <u>__________</u></span>`;
        }
        if (k > idx) return `<span class="p6-gap"><b>${n}</b> <u>______</u></span>`;
        return `<span class="p6-gap fill"><b>${n}</b> ${esc(ansText(x))}</span>`;
      };
      const paras = (set.passage || "").split("\n").map((p) => `<p>${dedot(set, esc(p)).replace(/\[(\d{3})\]/g, (m, n) => gap(+n))}</p>`).join("");
      return `<p class="p6-kind">${esc(set.kind || "지문")}${set.kindEn ? ` <span lang="en">· ${esc(set.kindEn)}</span>` : ""} · ${set.nos[0]}~${set.nos[set.nos.length - 1]}번</p>${paras}`;
    }
    // 지문 칸 안에서 지금 빈칸이 보이도록(핸드폰은 지문 칸 높이가 정해져 있음)
    function focusGap() {
      const box = root.querySelector(".p6-pass"), g = root.querySelector("#p6now");
      if (box && g) box.scrollTop = Math.max(0, g.offsetTop - box.clientHeight / 3);
    }
    // 빈칸이 든 한 문장(정답을 채움) — 해설·결과 화면용
    function sentenceOf(it) {
      const p = (it.set.passage || "").split("\n").find((x) => x.includes(`[${it.no}]`)) || "";
      const m = p.match(new RegExp(`[^.!?]*\\[${it.no}\\][^.!?]*[.!?]?`));
      return dedot(it.set, esc((m ? m[0] : p).trim())).replace(/\[(\d{3})\]/g, (x, n) => (+n === it.no ? `<span class="q-gap fill">${esc(ansText(it))}</span>` : "_______"));
    }
    const lastOfSet = (it) => { const nx = list[idx + 1]; return !nx || nx.part !== it.part || nx.setId !== it.setId; };
    function setWrap(set) {
      return `<details class="p6-trans" open><summary>📄 지문 해석·어휘</summary>
        ${set.trans ? `<p class="ko">${esc(set.trans).replace(/\[(\d{3})\]/g, '<b class="p6-no">$1</b>')}</p>` : ""}
        ${set.vocab ? `<div class="q-vocab"><b>어휘</b>${TOEIC.words.vocabHtml(set.vocab)}</div>` : ""}</details>`;
    }
    // 첫 오답 힌트(카드 결정): 유형 이름표 + 어디를 볼지
    function p6Clue(tag) {
      if (/문장/.test(tag)) return "빈칸 바로 앞뒤 문장의 흐름을 보세요. this·these·also 같은 말이 무엇을 가리키는지가 단서예요.";
      if (/시제/.test(tag)) return "다른 문장의 날짜·때 표현(yesterday, next week, will…)을 찾아 언제 일인지 맞춰 보세요.";
      if (/접속|부사어휘/.test(tag)) return "빈칸 앞 문장과 뒤 문장이 어떤 관계(덧붙임·반대·결과)인지 보세요.";
      if (/어휘/.test(tag)) return "빈칸 낱말이 가리키는 내용을 앞뒤 문장과 지문 첫머리의 주제에서 찾아보세요.";
      return "빈칸 앞뒤 낱말의 품사와 문장 뼈대를 먼저 보세요.";
    }

    // ── Part 7 지문(2026-12-09 카드 결정) ──
    //  글자가 기본 + 「📷 책 그림」 단추(OCR이 표·양식을 흐트러뜨렸을 때 책 쪽 그림으로), 이중·삼중 지문은 위아래로 이어 붙이고 ①②③ 단추로 이동
    //  첫 오답 → 근거 문장(hint, 「 … 」로 여럿)에 노란 테두리, 해설 때도 그대로 둠
    const CIRC = "①②③④⑤";
    let p7v = { set: null, img: false, urls: [] }; // 지금 세트: 보기 방식·책 그림 주소
    const p7Docs = (set) => (set.passage || "").split(/\n-{3,}\n/);
    const p7Ev = (it) => (phase === "ask" ? [] : (it.hint || "").split(/\s*…\s*/).map((x) => x.trim()).filter((x) => x.length > 8));
    function p7Mark(h, ev) {
      ev.forEach((s) => {
        let e = esc(s);
        if (!h.includes(e)) e = esc(s.slice(0, 50)); // 끝이 조금 다르게 읽혔으면 앞부분만
        if (e.length > 8 && h.includes(e)) h = h.replace(e, `<mark class="p7-ev">${e}</mark>`);
      });
      return h;
    }
    function p7PassHtml(it) {
      const set = it.set, docs = p7Docs(set), kinds = (set.kind || "").split(/\s*\+\s*/), ev = p7Ev(it);
      const top = `<p class="p6-kind">${esc(set.kind || "지문")}${set.kindEn ? ` <span lang="en">· ${esc(set.kindEn)}</span>` : ""} · ${set.nos[0]}~${set.nos[set.nos.length - 1]}번</p>`;
      const tabs = docs.length > 1 && !p7v.img ? docs.map((_, k) => `<button class="btn ghost small" data-q="p7doc" data-k="${k}">${CIRC[k]} ${esc(kinds[k] || "지문")}</button>`).join("") : "";
      const imgBtn = (set.imgs || []).length ? `<button class="btn ghost small" data-q="p7img">${p7v.img ? "🔤 글자로 보기" : "📷 책 그림"}</button>` : "";
      const tools = tabs || imgBtn ? `<div class="p7-tools">${tabs}${imgBtn}</div>` : "";
      if (p7v.img) return `${top}${tools}<div class="p7-imgs">${set.imgs.map((_, k) => `<img data-k="${k}" alt="책 쪽 그림 ${k + 1}">`).join("")}</div>`;
      const html = docs.map((d, k) => `<section class="p7-doc" id="p7d${k}">${docs.length > 1 ? `<h4>${CIRC[k]} ${esc(kinds[k] || "")}</h4>` : ""}${d.split("\n").filter((x) => x.trim())
        .map((x) => `<p>${p7Mark(esc(x), ev).replace(/\[([1-4])\]/g, '<b class="p7-slot">[$1]</b>')}</p>`).join("")}</section>`).join("");
      return `${top}${tools}${html}`;
    }
    async function p7Paint(it, keep) {
      const box = root.querySelector(".p6-pass");
      if (!box) return;
      const y = box.scrollTop;
      box.innerHTML = p7PassHtml(it);
      if (keep) box.scrollTop = y;
      const ev = box.querySelector(".p7-ev");
      if (ev && !keep) box.scrollTop = Math.max(0, ev.offsetTop - box.clientHeight / 4);
      if (p7v.img) {
        const set = it.set;
        for (let k = 0; k < set.imgs.length; k++) {
          if (!p7v.urls[k]) p7v.urls[k] = await TOEIC.books.audioUrl(it.book, set.imgs[k]);
          const im = root.querySelector(`.p7-imgs img[data-k="${k}"]`);
          if (im && p7v.urls[k]) im.src = p7v.urls[k];
        }
      }
    }
    function p7Reset(set) {
      if (p7v.set === set) return;
      p7v.urls.forEach((u) => u && URL.revokeObjectURL(u));
      p7v = { set, img: false, urls: [] };
    }
    function p7Doc(k) {
      const box = root.querySelector(".p6-pass"), d = root.querySelector("#p7d" + k);
      const bar = root.querySelector(".p7-tools"); // 위에 붙어 있는 단추 줄만큼 덜 내림
      if (box && d) box.scrollTop = Math.max(0, d.offsetTop - (bar ? bar.offsetHeight : 0) - 8);
    }
    function p7Clue(tag) {
      if (/주제|목적/.test(tag)) return "글을 쓴 이유는 대개 첫 문단, 특히 첫 한두 문장에 있어요.";
      if (/동의어/.test(tag)) return "그 낱말이 든 문장을 읽고, 그 자리에 넣어도 뜻이 통하는 보기를 고르세요.";
      if (/삽입/.test(tag)) return "넣을 문장의 this·also·however 같은 말이 무엇을 이어 받는지, [1]~[4] 앞 문장과 맞춰 보세요.";
      if (/사실/.test(tag)) return "보기를 하나씩 지문과 맞춰 보며 지워 가세요(NOT 문제는 지문에 없는 것이 정답).";
      if (/연계/.test(tag)) return "두 지문에 함께 나오는 이름·날짜·값을 이어 보세요.";
      if (/추론|암시/.test(tag)) return "직접 쓰여 있지 않아도 근거 문장에서 알 수 있는 것을 고르세요.";
      if (/의도/.test(tag)) return "따옴표 속 말 바로 앞뒤 대화를 보세요.";
      return "질문의 핵심어(이름·날짜·숫자)를 지문에서 찾아 그 문장을 읽어 보세요.";
    }
    function p7Wrap(set) {
      const tr = (set.trans || "").split(/\n-{3,}\n/), docs = p7Docs(set), kinds = (set.kind || "").split(/\s*\+\s*/);
      const body = tr.map((t, k) => `${tr.length > 1 ? `<h4>${CIRC[k]} ${esc(kinds[k] || "")}</h4>` : ""}<p class="ko">${esc(t).replace(/\[(\d{3})\]/g, '<b class="p6-no">$1</b>')}</p>`).join("");
      return `<details class="p6-trans" open><summary>📄 지문 해석·어휘${docs.length > 1 ? ` (지문 ${docs.length}개)` : ""}</summary>${body}
        ${set.vocab ? `<div class="q-vocab"><b>어휘</b>${TOEIC.words.vocabHtml(set.vocab)}</div>` : ""}</details>`;
    }

    function body(it) {
      const tagLine = `<p class="q-label">${esc(it.bookTitle)} · ${it.test}회 ${it.no}번${it.review ? ` <span class="q-tag">복습</span>` : ""}</p>`;
      if (it.part === 7) {
        const k = it.set.nos.indexOf(it.no) + 1;
        return `${tagLine}
          <p class="q-ask p7-ask"><b>${it.no}.</b> <span class="en">${esc(it.q)}</span> <span class="muted mini">문항 ${k}/${it.set.nos.length}</span></p>
          <div class="q-opts ${it.opts.some((o) => o.length > 18) ? "long" : ""}">${it.opts.map((o, i) => ex.wrap(it, i, optBtn(esc(o), i))).join("")}</div>`;
      }
      if (it.part === 6) {
        const k = it.set.nos.indexOf(it.no) + 1;
        return `${tagLine}
          <p class="p6-ask">지문의 <b>${it.no}번</b> 빈칸에 알맞은 것을 고르세요. <span class="muted mini">빈칸 ${k}/${it.set.nos.length}</span></p>
          <div class="q-opts ${it.opts.some((o) => o.length > 18) ? "long" : ""}">${it.opts.map((o, i) => ex.wrap(it, i, optBtn(esc(o), i))).join("")}</div>`;
      }
      if (it.part === 5) {
        return `${tagLine}
          <p class="q-sent">${sentence(it.q)}</p>
          <div class="q-opts ${it.opts.some((o) => o.length > 18) ? "long" : ""}">${it.opts.map((o, i) => ex.wrap(it, i, optBtn(esc(o), i))).join("")}</div>`;
      }
      if (it.part === 1) {
        return `${tagLine}
        <div class="listen-box">
          <p class="mini muted" id="p1st">사진을 먼저 살펴보세요 — <b id="p1left">${P1_LOOK}</b>초 뒤 (A)~(D) 네 문장을 실전처럼 <b>한 번</b> 들려줘요.</p>
          <button class="btn primary big play" data-q="play">▶ 바로 듣기</button>
          <div class="playbar" aria-hidden="true"><i></i></div>
        </div>
        <div class="q-opts abc four">${[0, 1, 2, 3].map((i) => `<button class="btn q-opt" data-q="opt" data-i="${i}"><span class="k">${L[i]}</span></button>`).join("")}</div>`;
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
      if ((it.part !== 2 && it.part !== 1) || (played && !force)) return;
      stopLook();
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
        if (!force) {
          played = true;
          if (btn) { btn.disabled = true; btn.textContent = "🔊 듣는 중…"; }
          const st = root.querySelector("#p1st");
          if (st) st.innerHTML = "(A)~(D)를 듣고 사진을 가장 잘 묘사한 문장을 고르세요.";
        }
      } catch (e) {
        if (btn) { btn.disabled = false; btn.textContent = "▶ 듣기"; } // 자동 재생이 막힘 → 눌러서 듣기(이것도 한 번)
      }
    }

    // ── Part 3·4 세트 화면(2026-12-09 카드 결정) ──
    //  질문 미리 읽기 15초(바로 듣기 단추) → 음원 한 번(실전처럼 질문 읽기·8초 간격까지, 3문항을 다 고르면 멈춤)
    //  → 한꺼번에 채점 → 틀린 문항만 힌트(근거 대사 + 다시 듣기) 뒤 한 번 더 → 문항별 해설 + 대본·해석·어휘
    let g = null; // { items, start, picks[], pickAt[], phase, timer, left, talkEnd }
    const spkName = (s) => { const m = /^([WM])(\d?)-(\w+)$/.exec(s || ""); return m ? `${m[1] === "W" ? "여자" : "남자"}${m[2] || ""}` : s; };
    function scriptRows(set, hl) {
      const en = (set.script || "").split("\n").filter((x) => x.trim());
      const ko = (set.trans || "").split("\n").filter((x) => x.trim());
      const paired = ko.length === en.length;
      const mark = (t) => { let h = esc(t); (hl || []).forEach((s) => { if (s && h.includes(esc(s))) h = h.replace(esc(s), `<mark>${esc(s)}</mark>`); }); return h; };
      const rows = en.map((line, i) => {
        const m = /^([^:]{2,8}):\s*(.*)$/.exec(line);
        const spk = m ? m[1] : "", txt = m ? m[2] : line;
        const k = paired ? ko[i].replace(/^[^:]{1,4}:\s*/, "") : "";
        return `<li><small>${esc(spkName(spk))}</small><span class="en">${mark(txt)}</span>${k ? `<span class="ko">${esc(k)}</span>` : ""}</li>`;
      }).join("");
      return `<ol class="p34-script">${rows}</ol>${!paired && ko.length ? `<p class="ko p34-ko">${ko.map(esc).join("<br>")}</p>` : ""}`;
    }
    function setHtml() {
      const it0 = g.items[0], set = it0.set, nos = g.items.map((x) => x.no);
      const st = g.phase;
      const status = st === "pre" ? `질문을 먼저 읽어 두세요 — <b id="p34left">${g.left}</b>초 뒤 재생`
        : st === "listen" ? (g.ended ? "다 들었어요 — 남은 문항을 골라 주세요" : "🔊 듣는 중… 고른 답은 3문항을 다 고르면 한꺼번에 채점해요")
        : st === "retry" ? "틀린 문항은 힌트를 보고 한 번 더 골라 보세요" : "채점을 마쳤어요";
      const qs = g.items.map((it, k) => {
        const d = done[g.start + k], pick = g.picks[k];
        const btns = it.opts.map((o, i) => {
          let cls = "";
          if (st === "pre" || st === "listen") cls = pick === L[i] ? "is-pick" : "";
          else {
            if (L[i] === it.ans && (d.ok || d.retryOk !== undefined || st === "shown")) cls = "is-ok";
            else if (L[i] === d.pick || (d.retryPick && L[i] === d.retryPick)) cls = "is-fix";
          }
          const dis = st === "shown" || (st === "retry" && (d.ok || d.retryOk !== undefined || L[i] === d.pick));
          return ex.wrap(it, i, `<button class="btn q-opt ${cls}" data-q="p34opt" data-g="${k}" data-i="${i}" ${dis ? "disabled" : ""}><span class="k">${L[i]}</span><span class="t">${esc(o)}</span></button>`);
        }).join("");
        let after = "";
        if (st === "retry" && !d.ok && d.retryOk === undefined) {
          after = `<p class="q-hint">💡 ${it.hint ? `이 부분을 다시 들어 보세요: <span class="en">“${esc(it.hint)}”</span>` : "질문의 핵심어를 떠올리며 다시 들어 보세요."}
            <button class="btn ghost small" data-q="replay">🔊 다시 듣기</button></p>`;
        } else if (st === "shown") after = p34Explain(it, d, k);
        return `<div class="p34-q" data-g="${k}"><p class="q-ask"><b>${it.no}.</b> <span class="en">${esc(it.q)}</span>${st === "shown" && it.qKo ? `<span class="ko">${esc(it.qKo)}</span>` : ""}</p>
          <div class="q-opts long">${btns}</div>${after}</div>`;
      }).join("");
      const img = set.img ? `<figure class="p34-img"><img id="p34img" alt="시각자료(표·그림)"></figure>` : "";
      const tail = st === "shown" ? `<div class="q-fb p34-tail"><h3>📄 대본·해석</h3>${scriptRows(set, g.items.map((x) => x.hint))}
          ${set.vocab ? `<div class="q-vocab"><b>어휘</b>${TOEIC.words.vocabHtml(set.vocab)}</div>` : ""}
          <div class="row"><button class="btn ghost" data-q="replay">🔊 다시 듣기</button></div>
          <button class="btn primary big q-next" data-q="next">${g.start + g.items.length >= list.length ? "결과 보기" : "다음"} <kbd>Enter</kbd></button></div>` : "";
      return `<section class="quick p34">${head()}<div class="q-card" data-part="${it0.part}">
          <p class="q-label">${esc(it0.bookTitle)} · ${it0.test}회 ${nos[0]}~${nos[nos.length - 1]}번 · ${esc(set.kind || NAME[it0.part])}${it0.review ? ` <span class="q-tag">복습</span>` : ""}</p>
          <div class="listen-box"><p class="mini">${status}</p>
            ${st === "pre" ? `<button class="btn primary big play" data-q="p34play">▶ 바로 듣기</button>` : ""}
            <div class="playbar" aria-hidden="true"><i></i></div></div>
          ${img}<div class="p34-qs">${qs}</div></div>${tail}</section>`;
    }
    async function paintSet() {
      const y = window.scrollY;
      root.innerHTML = setHtml();
      window.scrollTo(0, y);
      const im = root.querySelector("#p34img");
      if (im) {
        if (!g.imgUrl) g.imgUrl = await TOEIC.books.audioUrl(g.items[0].book, g.items[0].set.img);
        if (g.imgUrl && root.querySelector("#p34img")) root.querySelector("#p34img").src = g.imgUrl;
      }
    }
    function showSet() {
      const it0 = cur(), items = [];
      for (let k = idx; k < list.length && list[k].setId === it0.setId && (list[k].part === 3 || list[k].part === 4); k++) items.push(list[k]);
      if (g && g.imgUrl) URL.revokeObjectURL(g.imgUrl);
      g = { items, start: idx, picks: items.map(() => null), pickAt: items.map(() => 0), phase: "pre", left: PREVIEW, ended: false, talkEnd: 0, imgUrl: null };
      phase = "set";
      paintSet();
      window.scrollTo(0, 0);
      g.timer = setInterval(() => {
        if (!g || g.phase !== "pre") return;
        g.left--;
        const el = root.querySelector("#p34left");
        if (el) el.textContent = g.left;
        if (g.left <= 0) setPlay();
      }, 1000);
    }
    async function setPlay(again) {
      const gg = g;
      if (!gg) return;
      if (!again) { clearInterval(gg.timer); if (gg.phase !== "pre") return; gg.phase = "listen"; paintSet(); }
      const set = gg.items[0].set;
      stopAudio();
      audioUrl = await TOEIC.books.audioUrl(gg.items[0].book, set.audio);
      if (ended || g !== gg) return;
      if (!audioUrl) { ET.ui.toast("음원을 찾지 못했어요. 책을 다시 넣어 주세요."); gg.ended = true; return; }
      audio = new Audio(audioUrl);
      const t0 = performance.now();
      audio.ontimeupdate = () => { const bar = root.querySelector(".playbar i"); if (bar && audio && audio.duration) bar.style.transform = `scaleX(${audio.currentTime / audio.duration})`; };
      audio.onended = () => { if (!again && g === gg) { gg.ended = true; if (gg.phase === "listen") paintSet(); } };
      try {
        await audio.play();
        // 답 시간은 대화가 끝나고 질문을 읽어 주기 시작한 때(qAt)부터 잼
        if (!again) gg.talkEnd = t0 + (set.qAt || 0) * 1000;
      } catch (e) {
        if (!again) { gg.ended = true; gg.talkEnd = performance.now(); paintSet(); ET.ui.toast("소리를 켤 수 없어요. 무음 모드를 확인해 주세요."); }
      }
    }
    function setPick(k, i) {
      if (!g) return;
      const it = g.items[k];
      ex.unstrike(it, i);
      if (g.phase === "pre" || g.phase === "listen") {
        g.picks[k] = L[i];
        g.pickAt[k] = performance.now();
        if (g.picks.every(Boolean)) return setGrade();
        return paintSet();
      }
      if (g.phase !== "retry") return;
      const d = done[g.start + k];
      if (d.ok || d.retryOk !== undefined || L[i] === d.pick) return;
      d.retryOk = L[i] === it.ans;
      d.retryPick = L[i];
      if (done.slice(g.start, g.start + g.items.length).every((x) => x.ok || x.retryOk !== undefined)) { stopAudio(); g.phase = "shown"; phase = "shown"; }
      paintSet();
    }
    function setGrade() {
      clearInterval(g.timer);
      stopAudio(); // 3문항을 다 고르면 음원을 멈춤(카드 결정)
      const from = g.talkEnd || performance.now();
      g.items.forEach((it, k) => {
        done[g.start + k] = { it, ok: g.picks[k] === it.ans, ms: Math.max(0, g.pickAt[k] - from), pick: g.picks[k] };
      });
      const wrong = g.items.some((_, k) => !done[g.start + k].ok);
      g.phase = wrong ? "retry" : "shown";
      phase = wrong ? "retry" : "shown";
      paintSet();
    }
    function p34Explain(it, d, k) {
      const t = d.ok ? "✓ 처음에 맞혔어요" : d.retryOk ? "✓ 두 번째에 맞혔어요 — 복습에 넣었어요" : `정답은 (${it.ans}) — 복습에 넣었어요`;
      const ko = (it.optsKo || []).length ? `<ul class="abc-list">${it.opts.map((o, i) => `<li class="${L[i] === it.ans ? "good" : ""}"><span class="en"><b>(${L[i]})</b> ${esc(o)}</span>${it.optsKo[i] ? `<span class="ko">${esc(it.optsKo[i])}</span>` : ""}</li>`).join("")}</ul>` : "";
      return `<div class="q-fb ${d.ok ? "is-ok" : "is-fix"}"><p class="t">${t}</p><div class="ex">${ko}
        <p class="q-why">${it.tag ? `<span class="q-tag">${esc(TOEIC.tags.label(it))}</span>` : ""}${esc(it.expl || "")}</p>
        ${it.vocab ? `<div class="q-vocab"><b>어휘</b>${TOEIC.words.vocabHtml(it.vocab)}</div>` : ""}</div>
        ${opts.admin ? `<div class="row end"><button class="btn ghost small fix-now" data-q="fixSet" data-g="${k}">✎ ${it.no}번 고치기</button></div>` : ""}</div>`;
    }
    // 관리자: 세트 해설에서 ✎ — 정답을 바꾸면 그 문항의 처음 답을 새 정답으로 다시 채점
    async function fixSet(k) {
      const it = g && g.items[k], d = it && done[g.start + k];
      if (!it || g.phase !== "shown") return;
      if (!(await editItem(pid, it))) return;
      d.ok = d.pick === it.ans;
      if (d.ok) delete d.retryOk;
      else if (d.retryOk === undefined) d.retryOk = false;
      paintSet();
    }

    function show() {
      stopAudio();
      if (g) { idx = g.start + g.items.length - 1; clearInterval(g.timer); if (g.imgUrl) URL.revokeObjectURL(g.imgUrl); g = null; }
      idx++;
      if (idx >= list.length) return finish(false);
      phase = "ask"; played = false; heardAt = 0;
      stopLook();
      if (p1Url) { URL.revokeObjectURL(p1Url); p1Url = null; }
      const it = cur();
      if (it.part === 1) return showP1(it);
      if (it.part === 3 || it.part === 4) return showSet();
      // Part 7: 같은 세트의 다음 문항이면 지문 스크롤 자리·보기 방식(글자/책 그림)을 이어 감
      const prevBox = root.querySelector(".p6-pass"), sameP7 = it.part === 7 && p7v.set === it.set, y7 = prevBox ? prevBox.scrollTop : 0;
      if (it.part === 7) p7Reset(it.set);
      root.innerHTML = it.part === 6 || it.part === 7
        ? `<section class="quick p6 ${it.part === 7 ? "p7" : ""}">${head()}<div class="p6-wrap"><article class="p6-pass" lang="en" tabindex="0" aria-label="지문">${it.part === 6 ? passageHtml(it) : ""}</article>
            <div class="p6-side"><div class="q-card" data-part="${it.part}">${body(it)}</div><div class="q-after"></div></div></div></section>`
        : `<section class="quick">${head()}<div class="q-card" data-part="${it.part}">${body(it)}</div><div class="q-after"></div></section>`;
      window.scrollTo(0, 0);
      if (it.part === 6) focusGap();
      if (it.part === 7) { p7Paint(it, true); if (sameP7) root.querySelector(".p6-pass").scrollTop = y7; }
      startAt = performance.now();
      if (it.part === 2) play(false);
    }

    // ── Part 1 사진 묘사(2026-12-09 카드 결정) ──
    //  사진 5초 먼저 보기 → (A)~(D) 음원 한 번(「바로 듣기」로 앞당김) → A~D 고르기
    //  첫 오답 = 유형 이름표 + 내가 고른 문장 대본 + 다시 듣기, 해설 = 사진 옆에 A~D 대본·해석·이유(🔊 그 문장만)
    function showP1(it) {
      root.innerHTML = `<section class="quick p1">${head()}<div class="p1-wrap">
          <figure class="p1-photo"><img id="p1img" alt="${it.test}회 ${it.no}번 사진"></figure>
          <div class="p1-side"><div class="q-card" data-part="1">${body(it)}</div><div class="q-after"></div></div></div></section>`;
      window.scrollTo(0, 0);
      startAt = performance.now();
      TOEIC.books.audioUrl(it.book, it.img).then((u) => {
        if (cur() !== it || ended) { if (u) URL.revokeObjectURL(u); return; }
        p1Url = u;
        const im = root.querySelector("#p1img");
        if (im && u) im.src = u; else if (im) im.alt = "사진을 찾지 못했어요. 책을 다시 넣어 주세요.";
      });
      let left = P1_LOOK;
      look = setInterval(() => {
        if (cur() !== it || ended) return stopLook();
        left--;
        const el = root.querySelector("#p1left");
        if (el) el.textContent = left;
        if (left <= 0) { stopLook(); play(false); }
      }, 1000);
    }
    const whyOf = (x) => (x.startsWith("정답") ? "정답" : ((/^(.{1,20}?오답)/.exec(x) || [])[1] || "").trim());
    function p1Clue(tag) {
      if (/동작/.test(tag)) return "사람이 지금 무엇을 하는 중인지(동사)를 사진과 맞춰 보세요. 이미 입은 상태(wearing)와 입는 중(putting on)은 다른 말이에요.";
      if (/사람의 상태/.test(tag)) return "사람의 자세·차림(앉아 있다, 입고 있다, 들고 있다)을 사진과 하나씩 맞춰 보세요.";
      if (/또는|중심/.test(tag)) return "주어가 사람인 문장과 사물인 문장이 섞여 나와요. 사진에 없는 물건이 들어간 문장부터 지워 보세요.";
      if (/사물/.test(tag)) return "사진에 실제로 보이는 물건인지, 그리고 being + p.p.(누가 하는 중)처럼 사람이 없으면 틀리는 꼴인지 확인하세요.";
      return "문장의 주어와 동사가 사진 속 모습과 맞는지 하나씩 확인하세요.";
    }
    // 해설에서 보기 한 문장만 다시 듣기(가져오기 도구가 쉼으로 찾은 cuts, 없으면 네 문장 모두)
    async function playCut(k) {
      const it = cur();
      if (!it || it.part !== 1) return;
      const c = (it.cuts || [])[k];
      if (!c) return play(true);
      stopAudio();
      audioUrl = await TOEIC.books.audioUrl(it.book, it.audio);
      if (ended || cur() !== it || !audioUrl) return;
      const a = (audio = new Audio(audioUrl));
      a.addEventListener("loadedmetadata", () => { a.currentTime = c[0]; a.play().catch(() => {}); }, { once: true });
      a.ontimeupdate = () => { if (a.currentTime >= c[1]) a.pause(); };
    }

    function hint(it) {
      if (it.part === 5) return `💡 유형: <b>${esc(TOEIC.tags.label(it) || "문장 구조")}</b> — 빈칸 앞뒤 낱말의 품사와 문장 뼈대를 먼저 보세요.`;
      if (it.part === 6) return `💡 유형: <b>${esc(TOEIC.tags.label(it) || "문맥")}</b> — ${p6Clue(it.tag || "")}`;
      if (it.part === 7) return `💡 유형: <b>${esc(TOEIC.tags.label(it) || "세부 사항")}</b> — ${p7Clue(it.tag || "")}${p7Ev(it).length ? `<br><span class="mini">지문에 <span class="p7-ev-key">노란 테두리</span>로 표시한 곳이 근거예요.</span>` : ""}`;
      if (it.part === 1) {
        const k = L.indexOf(done[idx].pick);
        return `💡 유형: <b>${esc(TOEIC.tags.label(it) || "사진 묘사")}</b> — ${p1Clue(it.tag || "")}<br>내가 고른 <b>(${L[k]})</b> <span class="en">${esc(it.opts[k] || "")}</span>
          — 사진과 어디가 다른지 보고 다시 들어 보세요. <button class="btn ghost small" data-q="replay">🔊 다시 듣기</button>`;
      }
      return `💡 질문 대본: <span class="en">${esc(it.q || "(대본 없음)")}</span> <button class="btn ghost small" data-q="replay">🔊 다시 듣기</button>`;
    }

    function answer(i) {
      if (phase !== "ask" && phase !== "retry") return;
      const it = cur();
      const btns = root.querySelectorAll('[data-q="opt"]');
      if (!btns[i] || btns[i].disabled) return;
      ex.unstrike(it, i);
      const ok = L[i] === it.ans;
      if (phase === "ask") {
        const from = it.part === 2 || it.part === 1 ? (heardAt || performance.now()) : startAt;
        const ms = Math.max(0, performance.now() - from);
        done[idx] = { it, ok, ms, pick: L[i] };
        if (!ok) {
          btns[i].classList.add("is-fix"); btns[i].disabled = true;
          phase = "retry";
          root.querySelector(".q-after").innerHTML = `<p class="q-hint">${hint(it)}</p><p class="mini muted">괜찮아요. 힌트를 보고 한 번 더 골라 보세요.</p>`;
          if (it.part === 7) { p7v.img = false; p7Paint(it, false); } // 근거 문장은 글자 화면에 표시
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
      if (it.part === 7) {
        const rows = `<ul class="abc-list">${it.opts.map((o, k) => `<li class="${L[k] === it.ans ? "good" : ""}"><span class="en"><b>(${L[k]})</b> ${esc(o)}</span>
            ${(it.optsKo || [])[k] ? `<span class="ko">${esc(it.optsKo[k])}</span>` : ""}</li>`).join("")}</ul>`;
        return `${it.qKo ? `<p class="q-line"><span class="ko">${it.no}. ${esc(it.qKo)}</span></p>` : ""}${rows}
          <p class="q-why">${it.tag ? `<span class="q-tag">${esc(TOEIC.tags.label(it))}</span>` : ""}${esc(it.expl || "")}</p>
          ${it.vocab ? `<div class="q-vocab"><b>어휘</b>${TOEIC.words.vocabHtml(it.vocab)}</div>` : ""}
          ${lastOfSet(it) ? p7Wrap(it.set) : ""}`;
      }
      if (it.part === 6) {
        const ins = (it.optsKo || []).length > 0; // 문장 넣기: 보기 4개 + 해석
        const rows = ins ? `<ul class="abc-list">${it.opts.map((o, k) => `<li class="${L[k] === it.ans ? "good" : ""}"><span class="en"><b>(${L[k]})</b> ${esc(o)}</span>
            ${it.optsKo[k] ? `<span class="ko">${esc(it.optsKo[k])}</span>` : ""}</li>`).join("")}</ul>` : `<p class="q-line"><span class="en">${sentenceOf(it)}</span></p>`;
        return `${rows}
          <p class="q-why">${it.tag ? `<span class="q-tag">${esc(TOEIC.tags.label(it))}</span>` : ""}${esc(it.expl)}</p>
          ${lastOfSet(it) ? setWrap(it.set) : ""}`;
      }
      if (it.part === 5) {
        const a = it.opts[L.indexOf(it.ans)];
        return `<p class="q-line"><span class="en">${sentence(it.q, a)}</span>${it.trans ? `<span class="ko">${esc(it.trans)}</span>` : ""}</p>
          <p class="q-why">${it.tag ? `<span class="q-tag">${esc(TOEIC.tags.label(it))}</span>` : ""}${esc(it.expl)}</p>
          ${it.vocab ? `<div class="q-vocab"><b>어휘</b>${TOEIC.words.vocabHtml(it.vocab)}</div>` : ""}`;
      }
      if (it.part === 1) {
        const rows1 = it.opts.map((o, k) => {
          const good = L[k] === it.ans, x = (it.expl || [])[k] || "", lab = whyOf(x);
          let why = x.replace(/^정답[.,]?\s*/, "");
          if (lab && lab !== "정답" && why.startsWith(lab)) why = why.slice(lab.length).replace(/^[\s,.:·-]+/, "");
          return `<li class="${good ? "good" : ""}"><span class="en"><b>(${L[k]})</b> ${esc(o)} <button class="btn ghost small cut" data-q="cut" data-k="${k}" aria-label="(${L[k]}) 다시 듣기">🔊</button></span>
            ${(it.optsKo || [])[k] ? `<span class="ko">${esc(it.optsKo[k])}</span>` : ""}
            ${x ? `<span class="why">${good ? "✓ 정답" : esc(lab || "오답")}${why ? ` — ${esc(why)}` : ""}</span>` : ""}</li>`;
        }).join("");
        return `<p class="mini muted">${esc(who(it.spk[0]))} 목소리 · 🔊을 누르면 그 문장만 다시 들려줘요</p>
          <ul class="abc-list">${rows1}</ul>
          <p class="q-why"><span class="q-tag">${esc(TOEIC.tags.label(it) || "사진 묘사")}</span>${esc(p1Clue(it.tag || ""))}</p>
          ${it.vocab ? `<div class="q-vocab"><b>어휘</b>${TOEIC.words.vocabHtml(it.vocab)}</div>` : ""}
          <button class="btn ghost" data-q="replay">🔊 네 문장 모두 다시 듣기</button>`;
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
        ${it.head ? `<p class="q-why"><span class="q-tag">${esc(TOEIC.tags.label(it))}</span>${esc(it.head)}</p>` : ""}
        ${it.vocab ? `<div class="q-vocab"><b>어휘</b>${TOEIC.words.vocabHtml(it.vocab)}</div>` : ""}
        <button class="btn ghost" data-q="replay">🔊 다시 듣기</button>`;
    }

    function reveal() {
      phase = "shown";
      paintHead();
      const it = cur(), d = done[idx];
      if (it.part === 6) { const box = root.querySelector(".p6-pass"); if (box) { box.innerHTML = passageHtml(it); focusGap(); } }
      if (it.part === 7) p7Paint(it, !done[idx] || done[idx].ok);
      const good = ["좋아요!", "정확해요!", "바로 그거예요!", "잘했어요!"][Math.floor(Math.random() * 4)];
      const t = d.ok ? `✓ ${good}` : d.retryOk ? "✓ 두 번째에 맞혔어요 — 복습에 넣었어요" : `정답은 (${it.ans}) — 복습에 넣었어요`;
      root.querySelector(".q-after").innerHTML = `<div class="q-fb ${d.ok ? "is-ok" : "is-fix"}" aria-live="polite"><p class="t">${t}</p>
        <div class="ex">${explain(it)}</div>
        ${opts.admin ? `<div class="row end"><button class="btn ghost small fix-now" data-q="fixNow">✎ 이 문제 고치기</button></div>` : ""}
        <button class="btn primary big q-next" data-q="next">${idx + 1 >= list.length ? "결과 보기" : "다음"} <kbd>Enter</kbd></button></div>`;
      if (!d.ok) { const n = root.querySelector(".q-next"); if (n) n.focus({ preventScroll: true }); }
    }

    // 관리자: 풀이 중 해설 아래 「✎ 이 문제 고치기」(2026-12-08) — 고친 뒤 문제·보기·해설을 다시 그림.
    //  책 정답이 잘못 읽혀 정답을 바꾸면, 이 문제의 처음 답도 새 정답으로 다시 채점(기록은 결과 때 저장)
    async function fixNow() {
      const it = cur(), d = done[idx];
      if (!it || phase !== "shown") return;
      if (!(await editItem(pid, it))) return;
      if (cur() !== it) return;
      d.ok = d.pick === it.ans;
      if (d.ok) d.retryOk = false;
      const card = root.querySelector(".q-card");
      if (card && (it.part === 5 || it.part === 6 || it.part === 7)) {
        const s = card.querySelector(".q-sent"); if (s) s.innerHTML = sentence(it.q);
        const q7 = card.querySelector(".p7-ask .en"); if (q7) q7.textContent = it.q;
        card.querySelectorAll('[data-q="opt"] .t').forEach((t, k) => { t.textContent = it.opts[k] || ""; });
      }
      root.querySelectorAll('[data-q="opt"]').forEach((b, k) => {
        b.classList.toggle("is-ok", L[k] === it.ans);
        b.classList.toggle("is-fix", L[k] !== it.ans && L[k] === d.pick);
      });
      reveal();
    }

    function finish(quit) {
      if (ended) return;
      close();
      const answered = done.filter(Boolean);
      if (!answered.length) return opts.onHome();
      // noSave(2026-12-10): 모의고사 틀린 문제를 해설 보며 다시 풀 때 — 기록·복습 일정은 모의고사 때 이미 넣었음
      const meta = { mode: opts.mode, type: opts.type, title };
      const { entry, prev, words } = opts.noSave ? { entry: entryOf(answered, meta), prev: null, words: 0 } : save(pid, answered, meta);
      if (quit && opts.noSave) return opts.onHome();
      if (quit) { ET.ui.toast(`푼 ${answered.length}문제는 기록했어요.`); return opts.onHome(); }
      // 진단 테스트(2026-12-09): 끝까지 풀었을 때만 진단 기록 + 결과 화면 맨 위에 예상 점수 칸
      const top = opts.afterSave ? opts.afterSave(entry, answered) : "";
      result(entry, prev, answered, top, words);
    }

    // 결과 화면 한 줄: 정답 문장(또는 대본 → 정답) + ✎ 고치기
    function reviewRow(d) {
      const it = d.it, a = it.opts[L.indexOf(it.ans)] || "";
      const line = it.part === 5
        ? `<span class="en">${sentence(it.q, a)}</span> <small>${esc(TOEIC.tags.label(it))}</small>`
        : it.part === 6 ? `<span class="en">${sentenceOf(it)}</span> <small>${esc(TOEIC.tags.label(it))}</small>`
        : it.part === 7 ? `<span class="en">${esc(it.q)}</span> → <b>(${it.ans})</b> ${esc(a)} <small>${esc(TOEIC.tags.label(it) || "")}</small>`
        : it.part === 1 ? `📷 <b>(${it.ans})</b> <span class="en">${esc(a)}</span> <small>${esc(TOEIC.tags.label(it) || "")}</small>`
        : `<span class="en">${esc(it.q)}</span> → <b>(${it.ans})</b> ${esc(a)}`;
      return `<li class="q-ex fix-row" data-id="${esc(it.id)}"><span class="mini muted">${it.test}회 ${it.no}번 ${d.ok ? "✓" : "✗"}${it.fixed ? " · 고친 문항" : ""}</span>
        ${line} <button class="btn ghost small" data-q="fix" data-id="${esc(it.id)}">✎ 고치기</button></li>`;
    }
    let shown = []; // 결과 화면에 그린 문항(고치기에서 찾음)

    function result(entry, prev, answered, top = "", words = 0) {
      shown = answered;
      const acc = ET.ui.pct(entry.ok, entry.n);
      const pr = ET.praise.pick({ acc, ms: entry.ms }, prev && { acc: ET.ui.pct(prev.ok, prev.n), ms: prev.ms }, title);
      const S = TOEIC.store, today = ET.ui.today();
      const todays = S.sessionsOf(pid).filter((s) => s.date === today && s.mode === "today");
      const bothDone = ["r", "l"].every((k) => todays.some((s) => sectionTypes(k).includes(s.type)));
      const paceRow = Object.keys(entry.parts).map((k) => {
        const [n, ok, msSum] = entry.parts[k], part = +k.slice(1), avg = msSum / n / 1000, goal = PACE[part] / 1000;
        return `<div class="score"><b>${ok}<small>/${n}</small></b><span>${NAME[part]}</span>
          <span class="mini ${avg <= goal ? "ok-text" : "muted"}">평균 ${avg.toFixed(1)}초 · 실전 목표 ${goal}초${part <= 2 ? "(다 듣고 난 뒤)" : part === 7 ? "(지문 읽기 포함, 한 문항)" : part === 3 ? "(대화가 끝난 뒤, 한 문항)" : part === 4 ? "(담화가 끝난 뒤, 한 문항)" : ""}</span></div>`;
      }).join("");
      const wrong = answered.filter((d) => !d.ok);
      root.innerHTML = `<section class="quick done">${top}
        <section class="panel center-text">
          <p class="eyebrow">${esc(title)}</p>
          <div class="q-big"><b>${entry.ok}</b><small>/${entry.n}</small></div>
          <div class="praise left"><span class="em">${pr.emoji}</span><div><h2>${esc(pr.title)}</h2><p>${esc(pr.message)}</p></div></div>
          <div class="score-row">${paceRow}</div>
          ${bothDone ? `<p class="accent">오늘의 Reading·Listening을 모두 마쳤어요. 오늘은 여기까지 — 쉬어 가는 것도 실력입니다.</p>` : ""}
        </section>
        ${wrong.length ? `<section class="panel"><h3>다시 볼 것 ${wrong.length}개 <small>— 1·3·7일 뒤 다시 나와요</small></h3>
          ${words ? `<p class="mini accent">★ 틀린 문제의 어휘 ${words}개를 내 단어에 담았어요. 오늘의 단어에 먼저 나와요.</p>` : ""}
          <ul class="review q-review">${wrong.map((d) => reviewRow(d)).join("")}</ul></section>`
          : `<section class="panel center-text"><h3>모두 처음에 맞혔어요 👏</h3></section>`}
        <section class="panel">
          <details class="fix-all"><summary><b>푼 문제 모두 보기 · ✎ 고치기</b> <small class="muted">— 책 글자가 잘못 읽힌 문제를 바로잡아요</small></summary>
            <ul class="review q-review">${answered.map((d) => reviewRow(d)).join("")}</ul>
          </details>
        </section>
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
      if (m && !g && (phase === "ask" || phase === "retry")) { e.preventDefault(); answer(/\d/.test(m[1]) ? +m[1] - 1 : L.indexOf(m[1])); }
    }
    document.addEventListener("keydown", onKey);
    root.addEventListener("click", function onClick(e) {
      if (ended && !e.target.closest('[data-q="home"],[data-q="again"],[data-q="fix"]')) return;
      const b = e.target.closest("[data-q]");
      if (!b) return;
      const a = b.dataset.q;
      if (a === "fix") {
        const d = shown.find((x) => x.it.id === b.dataset.id);
        if (d) editItem(pid, d.it).then((okd) => {
          if (!okd) return;
          root.querySelectorAll(`.fix-row[data-id="${CSS.escape(d.it.id)}"]`).forEach((li) => { li.outerHTML = reviewRow(d); });
        });
        return;
      }
      if (a === "opt") answer(+b.dataset.i);
      else if (a === "p34opt") setPick(+b.dataset.g, +b.dataset.i);
      else if (a === "p34play") setPlay(false);
      else if (a === "fixSet") fixSet(+b.dataset.g);
      else if (a === "p7doc") p7Doc(+b.dataset.k);
      else if (a === "p7img") { p7v.img = !p7v.img; p7Paint(cur(), false); }
      else if (a === "play") play(false);
      else if (a === "cut") playCut(+b.dataset.k);
      else if (a === "replay") { if (g) setPlay(true); else play(true); }
      else if (a === "next") show();
      else if (a === "fixNow") fixNow();
      else if (a === "quit") finish(true);
      else if (a === "home") { root.removeEventListener("click", onClick); ex.off(); opts.onHome(); }
      else if (a === "again") { root.removeEventListener("click", onClick); ex.off(); opts.onAgain(); }
    });

    if (!list.length) { close(); ET.ui.toast("풀 문제가 없어요."); return opts.onHome(); }
    show();
  }

  TOEIC.drill = { SECTION, sectionTypes, P1_N, P6_SETS, P7_SETS, P34_SETS, PACE, NAME, SET_PARTS, loadBank, resetBank, pickAuto, pickTest, pickDue, setGroups, save, run, level, editItem, origin };
})();
