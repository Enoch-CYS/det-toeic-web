// Ascend TOEIC 단어장 1판(2026-12-10) — 책 해설의 「어휘」 칸(줄마다 「낱말 뜻」)을 기기 안에서 모아 익힙니다.
//  카드 결정: 출처 = 책 어휘 전체 + 내 단어(틀린 문제의 어휘·☆로 담은 낱말이 새 단어 중 먼저) · 하루 20개(약 5분) + 「조금 더」 10
//            연습 = 처음 만난 단어는 뜻 고르기(영어 → 뜻 4지선다, 🔊), 복습 때는 그 단어가 나온 책 문장의 빈칸 고르기
//            (책 문장이 없으면 뜻 → 영어 고르기) · 화면 = 홈 카드 + 해설 어휘 줄마다 ☆ + 학습 탭 단어장(내 단어·찾기)
//  원칙: 기록·1·3·7일 복습은 처음 답 기준(core/srs.js), 틀리면 힌트를 보고 한 번 더. 처음 보고 맞힌 단어는 「아는 단어」로 다시 안 냄
//        (내 단어만은 맞혀도 3·7일 뒤 한 번씩 더 확인). 책 글은 꾸러미(IndexedDB)에서만 읽음 — 이 파일에 단어 목록 없음
//  기록 = TOEIC.store words.<pid> = { items: {열쇠: srs 상태}, mine: {열쇠: {at, how: "star"|"auto"}}, days: {날짜: {n, ok}}, recent: [{date, n, ok}] }
(function () {
  const TOEIC = (window.TOEIC = window.TOEIC || {});
  const { esc, today, shuffle, toast, addDays } = ET.ui;
  const DAILY = 20, MORE = 10, DUE_MAX = 12; // 한 판 20개 중 복습은 12개까지(새 단어가 늘 조금은 나오게)
  const L = "1234";
  let curPid = null;
  const setPid = (pid) => { curPid = pid; };

  // ── 어휘 줄 읽기: 「영어 낱말·구 + 한글 뜻」 ──
  //  OCR 찌꺼기(숫자 섞인 낱말, 한글 없는 줄, 7낱말 넘는 문장)는 뺌
  const keyOf = (en) => "v:" + en.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ");
  // 한 줄에 두 항목이 붙은 것(「임원, 이사 a wealth of 풍부한」)은 영어 낱말 앞에서 나눔 → parseLines가 모두 돌려줌
  //  뜻 뒤에 빈칸 + 라틴 글자 2개 넘는 낱말(OCR로 깨진 「9rocery」「"Paraphrasing」 포함)이 오면 거기서 뜻이 끝남
  //  (괄호 속 「(= personalized)」와 홀로 쓴 「A를 B에」는 그대로)
  const NEXT_RE = /\s*[»«]\s*|\s+["”“]?(?=[A-Za-z0-9.'’\-]*[A-Za-z]{2})/g;
  const NEXT = { exec(ko) {
    NEXT_RE.lastIndex = 0;
    for (let m; (m = NEXT_RE.exec(ko));) {
      const head = ko.slice(0, m.index);
      if ((head.match(/[(\[]/g) || []).length <= (head.match(/[)\]]/g) || []).length) return m; // 괄호 안이면 건너뜀
    }
    return null;
  } };
  function parseLines(line) {
    const out = [];
    let rest = (line || "").trim();
    for (let guard = 0; rest && guard < 6; guard++) {
      const m = /^([A-Za-z][A-Za-z .,'’()\/~\-;]*?)\s*((?:[∼~](?=[가-힣]))?[가-힣].*)$/.exec(rest);
      if (!m) break;
      let ko = m[2], next = "";
      // 「move A to B A를 B로…」: 뜻 앞의 홀로 쓴 A·B는 뜻 쪽(A를)
      const lone = /\s([AB])$/.exec(m[1]);
      if (lone && /^[을를이가은는에와과의로도]/.test(ko)) { m[1] = m[1].slice(0, -2); ko = lone[1] + ko; }
      // 「submission (작품) 제출」: 영어 끝의 여는 괄호는 뜻 쪽
      if (/\(\s*$/.test(m[1])) { m[1] = m[1].replace(/\s*\(\s*$/, ""); ko = "(" + ko; }
      const cut = NEXT.exec(ko);
      if (cut) { next = ko.slice(cut.index).trim().replace(/^["”“»«]+/, ""); ko = ko.slice(0, cut.index).replace(/\s+[A-Za-z0-9|]$/, ""); }
      const en = m[1].replace(/[\s,;:~\-]+$/, "").replace(/\s+/g, " ").trim();
      ko = ko.replace(/\s+/g, " ").trim();
      // 해설 쪽의 머리말 「Paraphrasing 지문의 …」 같은 것은 낱말이 아님
      if (en.length >= 2 && en.split(" ").length <= 6 && ko.length <= 60 && !/paraphras/i.test(en)) out.push({ en, ko, key: keyOf(en) });
      rest = next;
    }
    return out;
  }
  const parseLine = (line) => parseLines(line)[0] || null;

  // ── 단어 모으기(꾸러미 문항 → 단어 목록, 은행이 바뀔 때만 다시) ──
  let made = null, madeFor = null;
  function all(bank) {
    if (!bank) return made ? made.list : [];
    if (madeFor === bank && made) return made.list;
    const by = new Map();
    const add = (line, it) => parseLines(line).forEach((p) => {
      let w = by.get(p.key);
      if (!w) by.set(p.key, (w = { key: p.key, forms: new Map(), kos: new Map(), srcs: [], order: by.size }));
      w.forms.set(p.en, (w.forms.get(p.en) || 0) + 1);
      w.kos.set(p.ko, (w.kos.get(p.ko) || 0) + 1);
      if (!w.srcs.includes(it)) w.srcs.push(it);
    });
    const seenSet = new Set();
    bank.forEach((it) => {
      (it.vocab || "").split("\n").forEach((l) => add(l, it));
      // 지문·대본 어휘는 세트에 한 번(그 세트 첫 문항을 출처로)
      if (it.set && !seenSet.has(it.set)) { seenSet.add(it.set); (it.set.vocab || "").split("\n").forEach((l) => add(l, it)); }
    });
    const top = (m) => [...m.entries()].sort((a, b) => b[1] - a[1])[0][0];
    // 깨진 뜻 거르기(2026-12-10): 한글에 붙은 영문·숫자(영흥k을·기간01)), 이상한 기호, 뜻 전체에서 한 번만 나오는 드문 글자가 있으면 「깨짐」
    //  → 같은 낱말의 다른 해설에 깨끗한 뜻이 있으면 그것을 고르고, 모두 깨졌으면 오답 보기·새 단어로 쓰지 않음(목록·내 단어에는 보임)
    const syl = new Map();
    by.forEach((w) => w.kos.forEach((n, k) => { for (const c of k) if (c >= "가" && c <= "힣") syl.set(c, (syl.get(c) || 0) + n); }));
    const cleanKo = (ko) => {
      const k = ko.replace(/(^|[^A-Za-z])[AB](?=[^A-Za-z]|$)/g, "$1");
      return !/[가-힣][A-Za-z0-9]|[A-Za-z0-9][가-힣]|[|\\_=<>{}@#$%^*»]|[^\u0000-\u024F\u2010-\u206F\u223C\u3000-\u303F\uAC00-\uD7A3\uFF00-\uFFEF]/.test(k)
        && [...k].every((c) => c < "가" || c > "힣" || syl.get(c) >= 2)
        && (k.match(/[(\[]/g) || []).length === (k.match(/[)\]]/g) || []).length; // 짝 없는 괄호(접촉]히다)도 깨짐
    };
    const list = [...by.values()].map((w) => {
      // 보여 줄 꼴: 소문자로 시작하는 꼴이 있으면 그것(문장 첫머리라 대문자로 적힌 「Crucial」 등)
      const lower = [...w.forms.entries()].filter(([f]) => /^[a-z]/.test(f)).sort((a, b) => b[1] - a[1]);
      const en = lower.length ? lower[0][0] : top(w.forms);
      const clean = [...w.kos.entries()].filter(([k]) => cleanKo(k)).sort((a, b) => b[1] - a[1]);
      const ko = clean.length ? clean[0][0] : top(w.kos);
      const phrase = en.includes(" ");
      const ko1 = ko.split(/[,;]/)[0].trim();
      const pos = !phrase && /ly$/.test(en) ? "adv" : /다$/.test(ko1) ? "v" : "n";
      return { key: w.key, en, ko, ok: clean.length > 0, phrase, cls: (phrase ? "p" : "w") + pos, srcs: w.srcs, n: w.srcs.length, order: w.order };
    }).sort((a, b) => b.n - a.n || a.order - b.order); // 여러 문항에 나온 낱말(자주 나오는 낱말) 먼저
    // 영어 철자 확인: 해설 스캔의 오타(apprave·deerease)는 문제·대본 스캔(다른 쪽)에 거의 안 나옴
    //  → 낱말마다 책 문제 글에 한 번이라도 나와야 「깨끗」(구는 낱말마다). 아니면 보기·새 단어로 안 씀
    const stem = (x) => x.replace(/(?:ing|ed|es|ly|s|e|d)$/, "");
    const seenEn = new Set();
    bank.forEach((it) => textsOf(it).forEach((t) => (t.toLowerCase().match(/[a-z][a-z'’]*/g) || []).forEach((x) => { seenEn.add(x); seenEn.add(stem(x)); })));
    list.forEach((w) => {
      const toks = w.en.toLowerCase().replace(/\([^)]*\)/g, " ").match(/[a-z][a-z'’]*/g) || [];
      if (w.ok && (/[a-z][A-Z]|[A-Z]{2}[a-z]/.test(w.en) || toks.some((x) => x.length > 2 && !seenEn.has(x) && !seenEn.has(stem(x))))) w.ok = false;
    });
    const map = new Map(list.map((w) => [w.key, w]));
    made = { list, map, byCls: groupBy(list.filter((w) => w.ok)) };
    madeFor = bank;
    return list;
  }
  function groupBy(list) { const g = {}; list.forEach((w) => (g[w.cls] = g[w.cls] || []).push(w)); return g; }
  const find = (key) => (made ? made.map.get(key) : null);

  // ── 책 문장 찾기: 그 낱말이 「그대로」 들어 있는 책 문장(변화형은 보기와 문법이 어긋나므로 쓰지 않음) ──
  const ansText = (it) => (it.opts || [])["ABCD".indexOf(it.ans)] || "";
  function textsOf(it) {
    const out = [];
    if (it.part === 5 && it.q) out.push(it.q.replace("_______", ansText(it)));
    else if (it.q) out.push(it.q);
    if (it.part === 1 || it.part === 2 || it.part === 7) (it.opts || []).forEach((o) => out.push(o));
    if (it.set) {
      if (it.set.passage) out.push(...it.set.passage.split("\n"));
      // 대본 줄: 화자 표시와 OCR로 붙은 번호(「77Our…」)를 뗌
      if (it.set.script) out.push(...it.set.script.split("\n").map((l) => l.replace(/^[WMX]-\w+:\s*/, "").replace(/^\d{1,3}(?=[A-Z][a-z])/, "")));
    }
    return out;
  }
  // 문장 나누기: Ms.·Mr.·Dr.·Inc.·a.m. 같은 줄임말 뒤에서는 나누지 않음
  const ABBR = /(?:^|\s)(?:Mr|Ms|Mrs|Dr|St|Jr|Inc|Co|Corp|Ltd|No|vs|etc|a\.m|p\.m|[A-Z])\.$/;
  function splitSent(t) {
    const out = [];
    t.split(/(?<=[.!?])\s+(?=["“(A-Z0-9])/).forEach((p) => {
      if (out.length && ABBR.test(out[out.length - 1])) out[out.length - 1] += " " + p;
      else out.push(p);
    });
    return out;
  }
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const sentCache = new Map();
  function sentenceFor(w) {
    if (sentCache.has(w.key)) return sentCache.get(w.key);
    let best = null;
    const core = w.en.replace(/\s*[~\-]+\s*$/, "").trim();
    if (!/[~\/()]/.test(core) && core.length >= 2) {
      const re = new RegExp(`(^|[^A-Za-z'])(${core.split(" ").map(reEsc).join("\\s+")})(?![A-Za-z])`, "i");
      for (const it of w.srcs) {
        for (const t of textsOf(it)) {
          for (const s of splitSent(t)) {
            const ss = s.trim(), m = re.exec(ss);
            if (!m || /_{3,}|\[\d{3}\]|---/.test(ss) || !/^["“(A-Z0-9]/.test(ss)) continue; // 작은 글자로 시작 = 잘린 조각
            // 숫자와 글자가 붙은 OCR 찌꺼기(770ur·4Dshould)가 든 문장은 건너뜀(1st·2nd·3D 같은 것은 그대로)
            if (/\b\d+(?!st\b|nd\b|rd\b|th\b|s\b|D\b|am\b|pm\b)[A-Za-z]|[A-Za-z]\d/.test(ss)) continue;
            const words = ss.split(/\s+/).length;
            if (words < 5 || words > 40) continue;
            const at = m.index + m[1].length;
            const score = Math.abs(words - 14);
            if (!best || score < best.score) best = { before: ss.slice(0, at), word: m[2], after: ss.slice(at + m[2].length), it, score };
          }
        }
      }
    }
    sentCache.set(w.key, best);
    return best;
  }
  const where = (it) => (it ? `${it.bookTitle || it.book} ${it.test}회 ${it.no}번` : "");

  // ── 저장 ──
  function load(pid) {
    const w = TOEIC.store.wordsOf(pid);
    return { items: w.items || {}, mine: w.mine || {}, days: w.days || {}, recent: w.recent || [] };
  }
  const save = (pid, d) => TOEIC.store.saveWords(pid, d);
  const isMine = (pid, key) => !!load(pid).mine[key];

  function record(pid, w, ok) {
    const d = load(pid), t = today();
    let s = ET.srs.answer(d.items[w.key], ok, t);
    // 내 단어는 처음에 맞혀도 3·7일 뒤 한 번씩 더(아는 단어로 바로 졸업하지 않게)
    if (ok && d.mine[w.key] && !s.due && !s.mastered) { s.stage = 1; s.due = addDays(t, ET.srs.STEPS[1]); }
    d.items[w.key] = s;
    const day = (d.days[t] = d.days[t] || { n: 0, ok: 0 });
    day.n++; if (ok) day.ok++;
    save(pid, d);
  }
  function closeRound(pid, n, ok) {
    if (!n) return;
    const d = load(pid);
    d.recent.push({ date: today(), n, ok });
    d.recent = d.recent.slice(-60);
    save(pid, d);
  }
  // ☆ 담기·빼기
  function toggle(pid, key) {
    const d = load(pid);
    if (d.mine[key]) delete d.mine[key];
    else d.mine[key] = { at: new Date().toISOString(), how: "star" };
    save(pid, d);
    return !!d.mine[key];
  }
  // 처음 답이 틀린 문제의 어휘 → 내 단어(drill.save에서). 이미 아는 단어로 끝난 것은 내일 다시 확인
  function fromWrong(pid, done) {
    const d = load(pid), t = today();
    let added = 0;
    done.filter((x) => !x.ok).forEach((x) => {
      (x.it.vocab || "").split("\n").flatMap(parseLines).forEach((p) => {
        if (!d.mine[p.key]) { d.mine[p.key] = { at: new Date().toISOString(), how: "auto" }; added++; }
        const s = d.items[p.key];
        if (s && !s.due && !s.mastered) d.items[p.key] = Object.assign({}, s, { stage: 0, due: addDays(t, 1) });
      });
    });
    if (added || done.some((x) => !x.ok)) save(pid, d);
    return added;
  }

  // 받아쓰기에서 못 들은 낱말 중 책 어휘에 있는 것 → 내 단어(2026-12-10). 담은 단어 목록을 돌려줌
  function addMine(pid, bank, ens) {
    all(bank);
    const d = load(pid), out = [];
    (ens || []).forEach((en) => {
      const w = find(keyOf(en));
      if (!w || !w.ok || d.mine[w.key] || out.includes(w)) return;
      d.mine[w.key] = { at: new Date().toISOString(), how: "dict" };
      out.push(w);
    });
    if (out.length) save(pid, d);
    return out;
  }

  function summary(pid) {
    const d = load(pid), t = today();
    let seen = 0, due = 0, known = 0, mastered = 0;
    Object.values(d.items).forEach((s) => {
      seen++;
      if (ET.srs.isDue(s, t)) due++;
      if (s.mastered) mastered++;
      else if (!s.due && s.right) known++;
    });
    const mine = Object.keys(d.mine).length;
    const mineNew = Object.keys(d.mine).filter((k) => !d.items[k]).length;
    const last7 = Object.keys(d.days).filter((k) => k > addDays(t, -7)).reduce((a, k) => { a.n += d.days[k].n; a.ok += d.days[k].ok; return a; }, { n: 0, ok: 0 });
    return { total: made ? made.list.length : null, seen, due, known, mastered, mine, mineNew, doneToday: (d.days[t] || {}).n || 0, last7 };
  }

  // ── 고르기: ① 복습 날(12개까지) → ② 아직 안 푼 내 단어(담은 순서) → ③ 새 책 어휘(자주 나온 것부터) → ④ 오래전에 본 것 ──
  function pick(pid, bank, n) {
    const list = all(bank), d = load(pid), st = d.items, t = today();
    const out = [], used = new Set();
    const push = (w) => { if (w && !used.has(w.key) && out.length < n) { used.add(w.key); out.push(w); } };
    const due = list.filter((w) => ET.srs.isDue(st[w.key], t)).sort((a, b) => st[a.key].due.localeCompare(st[b.key].due));
    due.slice(0, Math.min(n, DUE_MAX)).forEach(push);
    Object.keys(d.mine).filter((k) => !st[k]).sort((a, b) => d.mine[a].at.localeCompare(d.mine[b].at)).forEach((k) => push(find(k)));
    for (const w of list) { if (out.length >= n) break; if (!st[w.key] && w.ok) push(w); }
    due.forEach(push);
    list.filter((w) => st[w.key] && !st[w.key].mastered).sort((a, b) => (st[a.key].last || "").localeCompare(st[b.key].last || "")).forEach(push);
    return shuffle(out).map((w) => makeQ(w, st[w.key]));
  }

  // 한 문제: mean(영어 → 뜻) · blank(책 문장 빈칸 → 영어) · recall(뜻 → 영어)
  function makeQ(w, s) {
    const fresh = !s;
    const sent = fresh ? null : sentenceFor(w);
    const kind = fresh ? "mean" : sent ? "blank" : "recall";
    const pool = (made.byCls[w.cls] && made.byCls[w.cls].length > 30 ? made.byCls[w.cls] : made.list.filter((x) => x.ok));
    const toks = (ko) => ko.split(/[\s,;~()]+/).filter((x) => x.length >= 2);
    const mineT = new Set(toks(w.ko));
    const others = [];
    for (let tries = 0; others.length < 3 && tries < 200; tries++) {
      const o = pool[Math.floor(Math.random() * pool.length)];
      if (o.key === w.key || others.some((x) => x.key === o.key || x.ko === o.ko || x.en.toLowerCase() === o.en.toLowerCase())) continue;
      if (kind === "mean" ? (o.ko === w.ko || toks(o.ko).some((x) => mineT.has(x))) : o.en.toLowerCase() === w.en.toLowerCase()) continue;
      if (kind === "blank" && (o.phrase !== w.phrase || new RegExp(`\\b${reEsc(o.en)}\\b`, "i").test(sent.before + sent.after))) continue;
      others.push(o);
    }
    const right = kind === "mean" ? w.ko : kind === "blank" ? sent.word : w.en;
    const opts = shuffle([right].concat(others.map((o) => (kind === "mean" ? o.ko : kind === "blank" && /^[A-Z]/.test(sent.word) && !sent.before.trim() ? o.en[0].toUpperCase() + o.en.slice(1) : o.en))));
    return { w, kind, sent, opts, ans: opts.indexOf(right), review: !!(s && s.due) };
  }

  // ── ☆ 단추(해설 어휘 줄·결과·단어장) — 누르면 이 사용자의 내 단어에 담기/빼기 ──
  function starBtn(key, pid = curPid) {
    const on = pid ? isMine(pid, key) : false;
    return `<button type="button" class="wstar ${on ? "on" : ""}" data-wstar="${esc(key)}" aria-pressed="${on}" title="${on ? "내 단어에서 빼기" : "내 단어에 담기"}">${on ? "★" : "☆"}</button>`;
  }
  // 해설의 어휘 칸: 줄마다 ☆(읽히지 않는 줄은 글자만)
  function vocabHtml(text) {
    return (text || "").split("\n").filter((l) => l.trim()).map((l) => {
      const ps = parseLines(l);
      // 두 항목이 붙은 줄은 항목마다 한 줄씩(☆도 각각)
      if (ps.length > 1) return ps.map((p) => `<span class="v-line">${curPid ? starBtn(p.key) : ""}<span>${esc(p.en + " " + p.ko)}</span></span>`).join("");
      return `<span class="v-line">${ps[0] && curPid ? starBtn(ps[0].key) : ""}<span>${esc(l)}</span></span>`;
    }).join("");
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-wstar]");
    if (!b || !curPid) return;
    e.preventDefault(); e.stopPropagation();
    const on = toggle(curPid, b.dataset.wstar);
    document.querySelectorAll(`[data-wstar="${CSS.escape(b.dataset.wstar)}"]`).forEach((x) => {
      x.classList.toggle("on", on); x.textContent = on ? "★" : "☆"; x.setAttribute("aria-pressed", on);
      x.title = on ? "내 단어에서 빼기" : "내 단어에 담기";
    });
    toast(on ? "내 단어에 담았어요. 오늘의 단어에 먼저 나와요." : "내 단어에서 뺐어요.");
  }, true);

  // ── 홈 카드 ──
  function cardHtml(pid, has) {
    if (!has) return "";
    const sm = summary(pid), left = Math.max(0, DAILY - sm.doneToday), fin = left === 0;
    return `<section class="panel words-card">
      <p class="eyebrow">오늘의 단어</p>
      <div class="go-grid">
        <button class="btn go-btn ${fin ? "done" : ""}" data-act="words" data-n="${fin ? MORE : left}"><span class="nm">📚 단어</span><span>${fin ? `${MORE}개 더` : `${left}개`}</span>
          <small>${fin ? "✓ 오늘 완료" : sm.due ? `복습 ${Math.min(sm.due, DUE_MAX)} 포함` : sm.mineNew ? `내 단어 ${sm.mineNew} 먼저` : "약 5분"}</small></button>
        <button class="btn go-btn words-book" data-act="wordBook"><span class="nm">★ 단어장</span><span>내 단어 ${sm.mine}</span><small>찾기 · 목록</small></button>
      </div>
      <p class="muted mini center-text" id="wordsLine">책 어휘${sm.total ? ` ${sm.total.toLocaleString()}개` : ""} 중 ${sm.seen.toLocaleString()}개 만남 · 아는 단어 ${(sm.known + sm.mastered).toLocaleString()} · 오늘 복습 ${sm.due}</p>
    </section>`;
  }
  // 홈은 책을 다 읽기 전에 그려지므로, 은행을 읽은 뒤 전체 수만 채움
  function fillCard(pid, bank) {
    all(bank);
    const el = document.getElementById("wordsLine");
    if (!el) return;
    const sm = summary(pid);
    el.textContent = `책 어휘 ${sm.total.toLocaleString()}개 중 ${sm.seen.toLocaleString()}개 만남 · 아는 단어 ${(sm.known + sm.mastered).toLocaleString()} · 오늘 복습 ${sm.due}`;
  }

  // ── 단어장(학습 탭): 요약 + 내 단어 / 다시 볼 단어 / 찾기 ──
  function bookHtml(pid, bank, tab = "mine") {
    const list = all(bank), sm = summary(pid), d = load(pid), t = today();
    const tabBtn = (k, label) => `<button class="btn ${tab === k ? "primary" : "ghost"}" data-act="wtab" data-k="${k}" aria-pressed="${tab === k}">${label}</button>`;
    return `<section class="panel">
        <h2>★ 토익 단어장</h2>
        <p class="muted">넣은 책 해설의 어휘 ${sm.total.toLocaleString()}개(구 ${list.filter((w) => w.phrase).length.toLocaleString()}개)를 자주 나온 것부터 익혀요. 틀린 문제의 어휘와 ☆로 담은 낱말은 <b>내 단어</b>로 먼저 나오고, 틀린 단어는 <b>1·3·7일 뒤</b> 책 문장 빈칸으로 다시 나와요.</p>
        <div class="score-row">
          <div class="score"><b>${sm.seen.toLocaleString()}<small>/${sm.total.toLocaleString()}</small></b><span>만나 본 단어</span></div>
          <div class="score"><b>${(sm.known + sm.mastered).toLocaleString()}</b><span>아는 단어(익힘 ${sm.mastered})</span></div>
          <div class="score"><b>${sm.due}</b><span>오늘 복습</span></div>
          <div class="score"><b>${sm.last7.n ? ET.ui.pct(sm.last7.ok, sm.last7.n) + "%" : "—"}</b><span>최근 7일 정답률</span></div>
        </div>
        <div class="row"><button class="btn primary big" data-act="words" data-n="${Math.max(0, DAILY - sm.doneToday) || MORE}">📚 ${sm.doneToday >= DAILY ? `조금 더 ${MORE}개` : `오늘의 단어 ${DAILY - sm.doneToday}개`}</button></div>
      </section>
      <section class="panel">
        <div class="row tight" role="group" aria-label="단어 목록">${tabBtn("mine", `★ 내 단어 ${sm.mine}`)}${tabBtn("again", "다시 볼 단어")}${tabBtn("find", "🔍 찾기")}</div>
        ${tab === "find" ? `<label class="w-find"><span class="sr-only">찾을 낱말이나 뜻</span><input type="search" id="wFind" placeholder="영어 낱말이나 한글 뜻" autocomplete="off" spellcheck="false"></label>` : ""}
        <ul class="w-list" id="wList">${listRows(pid, tab === "mine" ? mineList(d) : tab === "again" ? againList(d, t) : [])}</ul>
      </section>`;
    function mineList(dd) { return Object.keys(dd.mine).sort((a, b) => dd.mine[b].at.localeCompare(dd.mine[a].at)).map(find).filter(Boolean); }
    function againList(dd, today_) {
      return list.filter((w) => { const s = dd.items[w.key]; return s && s.due && !s.mastered; })
        .sort((a, b) => dd.items[a.key].due.localeCompare(dd.items[b.key].due)).filter((w) => w).slice(0, 200)
        .map((w) => Object.assign({ dueTxt: dd.items[w.key].due <= today_ ? "오늘" : dd.items[w.key].due.slice(5) }, w));
    }
  }
  function listRows(pid, ws, emptyMsg) {
    if (!ws.length) return `<li class="muted">${emptyMsg || "아직 없어요. 해설의 어휘 줄 ☆를 누르거나, 틀린 문제의 어휘가 여기에 모여요."}</li>`;
    const st = load(pid).items;
    return ws.slice(0, 150).map((w) => {
      const s = st[w.key];
      const tag = !s ? "새 단어" : s.mastered ? "익힘" : s.due ? `복습 ${w.dueTxt || s.due.slice(5)}` : "아는 단어";
      return `<li class="w-row">${starBtn(w.key, pid)}${ET.speech.btn(w.en, "🔊", "읽어 주기", "ib")}
        <span class="w-en" lang="en">${esc(w.en)}</span><span class="w-ko">${esc(w.ko)}</span>
        <span class="mini muted w-meta">${tag} · ${esc(where(w.srcs[0]))}${w.n > 1 ? ` 외 ${w.n - 1}` : ""}</span></li>`;
    }).join("") + (ws.length > 150 ? `<li class="muted mini">… 앞의 150개만 보여요. 찾기로 좁혀 보세요.</li>` : "");
  }
  // 찾기 칸: 영어는 앞부분, 한글은 뜻 안 어디든
  function mountFind(pid, bank) {
    const inp = document.getElementById("wFind"), ul = document.getElementById("wList");
    if (!inp || !ul) return;
    const list = all(bank);
    const go = () => {
      const q = inp.value.trim().toLowerCase();
      if (!q) { ul.innerHTML = `<li class="muted">낱말이나 뜻을 적어 보세요.</li>`; return; }
      const ko = /[가-힣]/.test(q);
      const hits = list.filter((w) => (ko ? w.ko.includes(q) : w.en.toLowerCase().startsWith(q) || w.en.toLowerCase().includes(" " + q)));
      ul.innerHTML = listRows(pid, hits, "찾는 낱말이 없어요.");
    };
    inp.addEventListener("input", go);
    go();
    inp.focus();
  }

  // ── 연습 ──
  function run(root, { pid, bank, n, onHome, onBook }) {
    all(bank);
    const list = pick(pid, bank, n || DAILY);
    if (!list.length) { toast("익힐 단어가 없어요. 먼저 책을 넣어 주세요."); return onHome(); }
    const answers = [];
    let idx = -1, phase = "ask", ended = false;
    const q = () => list[idx];

    const sentHtml = (s, fill) => `${esc(s.before)}${fill == null ? `<span class="q-gap"><u>_______</u></span>` : `<span class="q-gap fill">${esc(fill)}</span>`}${esc(s.after)}`;
    const markHtml = (s) => `${esc(s.before)}<b class="w-mark">${esc(s.word)}</b>${esc(s.after)}`;
    function screen() {
      const Q = q(), w = Q.w, a = answers[idx];
      const label = Q.kind === "mean" ? "새 단어 · 알맞은 뜻은?" : Q.kind === "blank" ? "복습 · 책 문장의 빈칸에 알맞은 낱말은?" : "복습 · 이 뜻의 영어는?";
      let main = "";
      if (Q.kind === "mean") main = `<p class="w-big" lang="en">${esc(w.en)} ${ET.speech.btn(w.en, "🔊", "읽어 주기", "ib")}</p>`;
      else if (Q.kind === "blank") main = `<p class="q-sent w-sent" lang="en">${sentHtml(Q.sent, phase === "shown" ? Q.sent.word : null)}</p>`;
      else main = `<p class="w-big ko">${esc(w.ko)}</p>`;
      const opt = (t, i) => {
        let cls = "";
        if (phase === "shown") cls = i === Q.ans ? "is-ok" : a && (i === a.pick || i === a.retry) ? "is-fix" : "";
        else if (a && i === a.pick) cls = "is-fix";
        const off = phase === "shown" || (a && i === a.pick);
        return `<button class="btn q-opt" data-w="opt" data-i="${i}" ${off ? "disabled" : ""} ${Q.kind === "mean" ? "" : 'lang="en"'}><span class="k">${L[i]}</span><span class="t">${esc(t)}</span></button>`;
      };
      let below = "";
      if (phase === "retry") {
        // 힌트: 뜻 고르기 = 책 문장 속 그 낱말 / 빈칸 = 뜻 / 뜻 → 영어 = 첫 글자
        const s = sentenceFor(w);
        const hint = Q.kind === "mean" ? (s ? `책 문장에서: <span lang="en">${markHtml(s)}</span>` : `품사·쓰임을 떠올려 보세요. 🔊로 한 번 더 들어 봐요.`)
          : Q.kind === "blank" ? `뜻: <b>${esc(w.ko)}</b>` : `「${esc(w.en.slice(0, Math.min(2, w.en.length)))}…」로 시작해요.`;
        below = `<div class="q-fb is-fix"><p class="t">아쉬워요. 힌트를 보고 한 번 더 골라 보세요.</p><p>💡 ${hint}</p></div>`;
      } else if (phase === "shown") {
        const s = Q.sent || sentenceFor(w);
        const msg = a.ok ? "정답이에요!" : a.retryOk ? "다시 골라 맞혔어요 · 1·3·7일 뒤에 다시 나와요" : "정답을 확인해요 · 내일 다시 나와요";
        below = `<div class="q-fb ${a.ok ? "is-ok" : "is-fix"}"><p class="t">${msg}</p>
          <p class="w-ans"><span lang="en"><b>${esc(w.en)}</b></span> ${ET.speech.btn(w.en, "🔊", "읽어 주기", "ib")} — ${esc(w.ko)} ${starBtn(w.key, pid)}</p>
          ${s ? `<p class="w-from" lang="en">${markHtml(s)} ${ET.speech.btn(s.before + s.word + s.after, "🔊", "문장 읽기", "ib")}</p><p class="mini muted">📖 ${esc(where(s.it))}</p>` : `<p class="mini muted">📖 ${esc(where(w.srcs[0]))}${w.n > 1 ? ` 외 ${w.n - 1}문항` : ""}의 어휘</p>`}
        </div>
        <div class="row center"><button class="btn primary big" data-w="next">${idx + 1 < list.length ? "다음" : "결과 보기"} <kbd>Enter</kbd></button></div>`;
      }
      const dots = list.map((x, i) => `<i class="${i === idx ? "now" : answers[i] ? (answers[i].ok ? "ok" : "fix") : ""}"></i>`).join("");
      root.innerHTML = `<section class="quick words-run">
        <header class="q-head">
          <button class="btn ghost small" data-w="quit" aria-label="그만하기">✕</button>
          <div class="q-dots" style="grid-template-columns:repeat(${list.length},1fr)" aria-hidden="true">${dots}</div>
          <span class="count">${idx + 1}/${list.length}</span>
        </header>
        <div class="q-card">
          <p class="q-label">${label}${Q.review ? "" : isMine(pid, w.key) ? " · ★ 내 단어" : ""}</p>
          ${main}
          <div class="q-opts ${Q.kind === "mean" || Q.opts.some((o) => o.length > 22) ? "long" : ""}">${Q.opts.map(opt).join("")}</div>
          ${below}
        </div>
      </section>`;
    }
    function next() {
      if (ended) return;
      idx++;
      if (idx >= list.length) return finish(false);
      phase = "ask";
      screen();
      window.scrollTo(0, 0);
      if (q().kind === "mean") ET.speech.say(q().w.en, { rate: 0.9 });
    }
    function choose(i) {
      const Q = q();
      if (i < 0 || i >= Q.opts.length) return;
      if (phase === "ask") {
        const ok = i === Q.ans;
        answers[idx] = { q: Q, pick: i, ok, retryOk: false };
        record(pid, Q.w, ok); // 기록·복습 일정은 처음 답으로
        phase = ok ? "shown" : "retry";
        screen();
        if (ok) ET.speech.say(Q.w.en, { rate: 0.9 });
      } else if (phase === "retry") {
        if (i === answers[idx].pick) return;
        answers[idx].retry = i;
        answers[idx].retryOk = i === Q.ans;
        phase = "shown";
        screen();
        ET.speech.say(Q.w.en, { rate: 0.9 });
      }
    }
    function finish(quit) {
      if (ended) return;
      ended = true;
      ET.speech.stop();
      document.removeEventListener("keydown", onKey);
      const done = answers.filter(Boolean);
      closeRound(pid, done.length, done.filter((a) => a.ok).length);
      if (quit && !done.length) return onHome();
      result(root, { pid, bank, done, onHome, onBook });
    }
    function onKey(e) {
      if (ended || !root.isConnected) { document.removeEventListener("keydown", onKey); return; }
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || (e.target.closest && e.target.closest("input, textarea, dialog"))) return;
      if (e.key === "Enter" && phase === "shown") { e.preventDefault(); next(); return; }
      const m = /^(?:Digit|Numpad)([1-4])$/.exec(e.code);
      if (m && phase !== "shown") { e.preventDefault(); choose(+m[1] - 1); }
    }
    document.addEventListener("keydown", onKey);
    root.onclick = (e) => {
      const b = e.target.closest("[data-w]");
      if (!b || ended) return;
      const act = b.dataset.w;
      if (act === "opt") choose(+b.dataset.i);
      else if (act === "next") next();
      else if (act === "quit") finish(true);
    };
    next();
  }

  // ── 결과: 오늘은 여기까지 + 다시 볼 단어(뜻·책 문장·🔊·☆) ──
  function result(root, { pid, bank, done, onHome, onBook }) {
    const ok = done.filter((a) => a.ok).length, sm = summary(pid);
    const fresh = done.filter((a) => a.q.kind === "mean"), knewNew = fresh.filter((a) => a.ok).length;
    const line = (a) => {
      const w = a.q.w, s = a.q.sent || sentenceFor(w);
      return `<li class="w-row ${a.ok ? "ok" : "fix"}">${starBtn(w.key, pid)}${ET.speech.btn(w.en, "🔊", "읽어 주기", "ib")}
        <span class="w-en" lang="en">${esc(w.en)}</span><span class="w-ko">${esc(w.ko)}</span>
        ${s ? `<span class="w-ex mini" lang="en">${esc(s.before)}<b>${esc(s.word)}</b>${esc(s.after)}</span>` : ""}
        <span class="mini muted w-meta">${a.ok ? "바로 맞힘" : a.retryOk ? "다시 골라 맞힘" : "다시 볼 단어"} · ${esc(where(s ? s.it : w.srcs[0]))}</span></li>`;
    };
    const wrong = done.filter((a) => !a.ok), right = done.filter((a) => a.ok);
    const left = Math.max(0, DAILY - sm.doneToday);
    root.innerHTML = `<section class="quick done">
      <section class="panel center-text">
        <p class="eyebrow">오늘의 단어</p>
        <h1>오늘은 여기까지</h1>
        <div class="q-big"><b>${ok}</b><small>/${done.length}</small></div>
        <p class="muted">${ok === done.length ? "모두 바로 떠올렸어요. 꾸준함이 실력이 됩니다." : "헷갈린 단어를 다시 붙잡은 그 수고가 실력이 됩니다. 1·3·7일 뒤에 다시 만나요."}</p>
        <p class="verse">“무엇을 하든지 마음을 다하여 주께 하듯 하라” — 골로새서 3:23</p>
        <ul class="today-list">
          <li><span>새로 만난 단어</span><span>${fresh.length}개${fresh.length ? ` (이미 알던 것 ${knewNew})` : ""}</span></li>
          <li><span>복습한 단어</span><span>${done.length - fresh.length}개</span></li>
          ${wrong.length ? `<li><span>복습 일정에 넣은 단어</span><span>${wrong.length}개</span></li>` : ""}
          <li><span>지금까지 만난 단어</span><span>${sm.seen.toLocaleString()} / ${sm.total.toLocaleString()}개</span></li>
        </ul>
      </section>
      <section class="panel">
        ${wrong.length ? `<h3>다시 볼 단어 ${wrong.length}개 <small>— 내일 다시 나와요</small></h3><ul class="w-list">${wrong.map(line).join("")}</ul>` : `<h3>모두 바로 맞혔어요 👏</h3>`}
        ${right.length ? `<details ${wrong.length ? "" : "open"}><summary>맞힌 단어 ${right.length}개 보기</summary><ul class="w-list">${right.map(line).join("")}</ul></details>` : ""}
      </section>
      <div class="row center sticky-actions">
        <button class="btn" data-w="book">단어장</button>
        <button class="btn" data-w="more">${left > 0 ? `남은 ${left}개` : `조금 더 ${MORE}개`}</button>
        <button class="btn primary big" data-w="home">처음으로 <kbd>Enter</kbd></button>
      </div>
    </section>`;
    window.scrollTo(0, 0);
    const fin = (e) => {
      if (!root.isConnected || !root.querySelector('[data-w="home"]')) return document.removeEventListener("keydown", fin);
      if (e.key === "Enter" && !(e.target.closest && e.target.closest("dialog"))) { e.preventDefault(); document.removeEventListener("keydown", fin); onHome(); }
    };
    setTimeout(() => document.addEventListener("keydown", fin), 300);
    root.onclick = (e) => {
      const b = e.target.closest("[data-w]");
      if (!b) return;
      document.removeEventListener("keydown", fin);
      if (b.dataset.w === "home") onHome();
      else if (b.dataset.w === "book") onBook();
      else if (b.dataset.w === "more") run(root, { pid, bank, n: left || MORE, onHome, onBook });
    };
  }

  // 기록 탭 칸
  function statsHtml(pid) {
    const sm = summary(pid), d = load(pid);
    if (!sm.seen) return "";
    const rec = d.recent.slice(-7).reverse();
    return `<section class="panel">
      <h2>단어</h2>
      <div class="score-row">
        <div class="score"><b>${sm.seen.toLocaleString()}</b><span>만나 본 단어</span></div>
        <div class="score"><b>${(sm.known + sm.mastered).toLocaleString()}</b><span>아는 단어(익힘 ${sm.mastered})</span></div>
        <div class="score"><b>${sm.mine}</b><span>내 단어</span></div>
        <div class="score"><b>${sm.last7.n ? ET.ui.pct(sm.last7.ok, sm.last7.n) + "%" : "—"}</b><span>최근 7일 정답률(${sm.last7.n}개)</span></div>
      </div>
      ${rec.length ? `<ul class="hist">${rec.map((r) => `<li><span>${r.date.slice(5)} 오늘의 단어</span><span class="muted">${r.ok}/${r.n}</span></li>`).join("")}</ul>` : ""}
    </section>`;
  }

  TOEIC.words = { DAILY, MORE, setPid, all, parseLine, parseLines, sentenceFor, summary, pick, run, cardHtml, fillCard, bookHtml, mountFind, starBtn, vocabHtml, fromWrong, addMine, toggle, statsHtml };
})();
