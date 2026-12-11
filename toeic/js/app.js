// Ascend TOEIC 앱 뼈대(2026-12-07) — 사용자 고르기 → 아래 탭(홈·학습·복습·기록) + 설정
//  · 사용자(닉네임·아바타·관리자 PIN)는 DET와 함께 씀: 저장 칸 "det."의 profiles·admin을 읽음(DET 기록은 건드리지 않음)
//  · 토익 기록·설정은 저장 칸 "toeic."(마지막 사용자 last, settings.target[pid] = 목표 점수)
//  · 홈 = 예상 점수·파트 막대·약한 파트 집중 연습(js/diag.js·score.js, 2026-12-09) + 오늘의 학습 Reading·Listening 10문제(풀이는 js/drill.js)
//  · 책 내용은 TOEIC.books(IndexedDB)에만. 화면에 책 문장을 미리 보여 주지 않음(풀이 화면에서만)
(function () {
  const { esc, toast, modal, confirmBox, askPin } = ET.ui;
  const U = (TOEIC.users = ET.createStore("det.", "det-trainer"));   // DET와 함께 쓰는 사용자
  const S = (TOEIC.store = ET.createStore("toeic.", "ascend-toeic")); // 토익 기록
  const B = TOEIC.books, D = TOEIC.drill;
  const app = document.getElementById("app");
  const GOAL = 800, GOALS = [600, 650, 700, 750, 800, 850, 900, 950];
  const PARTS = [
    { part: 5, name: "Part 5", sub: "단문 빈칸 채우기", unit: "문항" },
    { part: 6, name: "Part 6", sub: "장문 빈칸 채우기", unit: "문항" },
    { part: 7, name: "Part 7", sub: "독해(단일·이중·삼중 지문)", unit: "문항" },
    { part: 1, name: "Part 1", sub: "사진 묘사(듣기)", unit: "문항" },
    { part: 2, name: "Part 2", sub: "질의응답(듣기)", unit: "문항" },
    { part: 3, name: "Part 3", sub: "짧은 대화(듣기)", unit: "문항" },
    { part: 4, name: "Part 4", sub: "짧은 담화(듣기)", unit: "문항" }
  ];
  let pid = null, actions = {}, books = [], studyBook = null;

  // ── 공통 ──
  function view(html, acts = {}) {
    app.innerHTML = html;
    actions = acts;
    window.scrollTo(0, 0);
  }
  app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (b && actions[b.dataset.act]) actions[b.dataset.act](b, e);
  });
  const target = () => ((S.settings().target || {})[pid]) || GOAL;
  const fmtMB = (b) => (b / 1048576).toFixed(1) + "MB";
  const nav = { home: () => home(), study: () => study(), review: () => review(), stats: () => stats(), settings: () => settings(), switch: () => profiles() };

  function shell(active, body, acts = {}) {
    const p = U.profile(pid);
    const tab = (k, icon, label) => `<button class="tab ${active === k ? "on" : ""}" data-act="${k}" aria-label="${label}"><span class="ti">${icon}</span>${label}</button>`;
    view(`
      <header class="topbar">
        <span class="brand-row"><a class="home-link" href="../index.html?stay=1" title="Ascend 베이스캠프(DET·TOEIC 고르기)">⌂<span class="pc-only"> 베이스캠프</span></a>
          <button class="brand" data-act="home"><span class="pc-only">Ascend </span>TOEIC <small>목표 ${target()}</small></button></span>
        <span class="top-right">
          <button class="tab gear ${active === "settings" ? "on" : ""}" data-act="settings" aria-label="설정">⚙<span class="pc-only"> 설정</span></button>
          <button class="who" data-act="switch" title="사용자 바꾸기">${esc(p.avatar)} ${esc(p.nickname)}</button>
        </span>
        <nav class="tabs">${tab("home", "⌂", "홈")}${tab("study", "✎", "학습")}${tab("review", "↻", "복습")}${tab("stats", "▤", "기록")}</nav>
      </header>
      <main class="wrap">${body}</main>`, Object.assign({}, nav, acts));
  }

  // ── 사용자 ──
  function start() {
    if (!U.isSetup()) return firstRun();
    profiles();
  }
  function firstRun() {
    view(`
      <section class="panel narrow">
        <p class="eyebrow">Ascend TOEIC</p>
        <h1>처음 오셨네요</h1>
        <p>Ascend TOEIC은 <b>Ascend DET와 같은 사용자</b>(닉네임·관리자 PIN)를 함께 씁니다.</p>
        <p class="muted">이 기기에서 Ascend DET를 열어 처음 설정(관리자 또는 학생)을 마친 뒤 다시 와 주세요.</p>
        <div class="row"><a class="btn primary big" href="../det/index.html">Ascend DET에서 사용자 만들기</a></div>
      </section>`);
  }
  function profiles() {
    const list = U.profiles();
    view(`
      <section class="panel narrow">
        <p class="eyebrow">Ascend TOEIC · 목표 ${GOAL}</p>
        <h1>누가 공부하나요?</h1>
        <div class="people">
          ${list.map((p) => `<button class="person" data-act="pick" data-id="${esc(p.id)}"><span class="av-lg">${esc(p.avatar)}</span>${esc(p.nickname)}${p.role === "admin" ? "<small>관리자</small>" : ""}</button>`).join("")}
        </div>
        <p class="muted mini">사용자 더하기·바꾸기는 Ascend DET의 설정에서 합니다(두 시험이 함께 씀).</p>
        <div class="row"><a class="btn" href="../index.html?stay=1">⌂ 베이스캠프</a></div>
      </section>`, { pick: (b) => unlock(b.dataset.id) });
  }
  async function unlock(id) {
    const p = U.profile(id);
    if (!p) return profiles();
    if (p.role === "admin") {
      const v = await askPin();
      if (v == null) return;
      if (!(await U.checkPin(v))) return toast("관리자 PIN이 맞지 않아요.");
    }
    pid = id;
    S.setLastProfile(id);
    TOEIC.words.setPid(id); // 해설 어휘 줄의 ☆가 이 사용자의 내 단어에 담김
    home();
  }
  // 관리자가 있는 기기에서는 책 넣기·지우기에 관리자 PIN(아이 혼자 쓰는 기기는 관리자가 없을 수 있음)
  async function adminOk(message) {
    if (!U.hasAdmin() || (U.profile(pid) || {}).role === "admin") return true;
    const v = await askPin(message);
    if (v == null) return false;
    if (await U.checkPin(v)) return true;
    toast("관리자 PIN이 맞지 않아요.");
    return false;
  }

  // ── 홈(핸드폰 첫 화면) ──
  // 오늘의 학습 완료: 그 영역 묶음(Reading = "5+6+7", 예전 기록 "5"·"5+6"도)으로 오늘 푼 적이 있는가
  const doneToday = (k) => S.sessionsOf(pid).some((s) => s.date === ET.ui.today() && s.mode === "today" && D.sectionTypes(k).includes(s.type));

  async function home() {
    books = await B.list().catch(() => []);
    const has = books.length > 0;
    const sc = TOEIC.diag.homeHtml(pid, target(), PARTS, has);
    const go = (k, icon) => {
      const sec = D.SECTION[k], fin = doneToday(k);
      return `<button class="btn go-btn ${fin ? "done" : ""}" data-act="today" data-k="${k}"><span class="nm">${icon} ${sec.name}</span><span>10문제</span>
        <small>${fin ? "✓ 오늘 완료" : sec.parts.map((p) => "Part " + p).join("·")}</small></button>`;
    };
    shell("home", `
      ${sc.top}
      <section class="panel today-card">
        <p class="eyebrow">오늘의 학습</p>
        ${has ? `<div class="go-grid">${go("r", "📖")}${go("l", "🎧")}</div>` : `<button class="btn primary big today-go" data-act="study">책 넣으러 가기</button>`}
        <p class="muted mini center-text">${has ? "복습할 문제가 먼저 나오고, 틀린 문제는 1·3·7일 뒤에 다시 나와요." : "먼저 「학습」에서 책 꾸러미를 넣어 주세요."}</p>
      </section>
      ${TOEIC.words.cardHtml(pid, has)}
      ${TOEIC.dict.cardHtml(pid, has)}
      ${TOEIC.mock.cardHtml(pid, has)}
      ${sc.detail}`, {
      today: (b) => startSection(b.dataset.k, "today"),
      words: (b) => startWords(+b.dataset.n),
      wordBook: () => wordBook(),
      dict: (b) => startDict(+b.dataset.n),
      diag: () => startDiag(),
      focus: (b) => startFocus(+b.dataset.p),
      mock: (b) => startMock(b.dataset.k),
      mockResume: () => startMock(null)
    });
    if (has) D.loadBank().then((bank) => { TOEIC.words.fillCard(pid, bank); TOEIC.dict.fillCard(pid, bank); }).catch(() => {});
  }

  // ── 토익 단어장(2026-12-10, js/words.js): 오늘의 단어 20개 · 단어장(내 단어·다시 볼 단어·찾기) ──
  async function startWords(n) {
    const bank = await D.loadBank();
    view(`<main class="wrap quick-wrap"><div id="words"></div></main>`);
    TOEIC.words.run(document.getElementById("words"), { pid, bank, n: n || TOEIC.words.DAILY, onHome: home, onBook: () => wordBook() });
  }
  async function wordBook(tab = "mine") {
    const bank = await D.loadBank();
    if (!bank.length) { toast("먼저 책을 넣어 주세요."); return study(); }
    shell("study", TOEIC.words.bookHtml(pid, bank, tab), {
      words: (b) => startWords(+b.dataset.n),
      wtab: (b) => wordBook(b.dataset.k)
    });
    if (tab === "find") TOEIC.words.mountFind(pid, bank);
  }

  // ── 토익 받아쓰기(2026-12-10, js/dictation.js): 푼 LC 문항의 음원을 문장 하나씩 ──
  async function startDict(n, parts) {
    const bank = await D.loadBank();
    view(`<main class="wrap quick-wrap"><div id="dict"></div></main>`);
    TOEIC.dict.run(document.getElementById("dict"), { pid, bank, n: n || TOEIC.dict.DAILY, parts, onHome: home, onStudy: study });
  }

  // ── 풀이 시작(drill.js) ──
  // 풀이 중에는 위·아래 탭을 숨긴 전체 화면(실수로 탭을 눌러 끊기지 않게)
  function drill(o) {
    view(`<main class="wrap quick-wrap"><div id="drill"></div></main>`);
    // 관리자는 풀이 중 해설 아래에서도 ✎ 고치기(2026-12-08)
    const admin = (U.profile(pid) || {}).role === "admin";
    D.run(document.getElementById("drill"), Object.assign({ pid, onHome: home, admin }, o));
  }
  async function startSection(k, mode) {
    const sec = D.SECTION[k];
    const bank = await D.loadBank();
    const list = D.pickAuto(bank, { pid, parts: sec.parts, n: 10, target: target() });
    if (!list.length) { toast("넣은 책에 이 영역 문제가 없어요."); return study(); }
    drill({ list, type: sec.parts.join("+"), mode, title: `${mode === "today" ? "오늘의 " : ""}${sec.name} 10문제`, onAgain: () => startSection(k, mode) });
  }
  // 진단 테스트(20문항, 끝까지 풀면 진단 기록 + 예상 점수)
  async function startDiag() {
    const bank = await D.loadBank();
    const list = TOEIC.diag.pick(bank, pid);
    if (list.length < 8) return toast("진단할 문제가 모자라요. 먼저 책을 넣어 주세요.");
    const T = target();
    drill({ list, type: "diag", mode: "diag", title: `진단 테스트 ${list.length}문제`,
      afterSave: (entry, answered) => TOEIC.diag.record(pid, T, entry, answered) });
  }
  // 실전 모의고사(2026-12-10, js/mock.js): kind = "half"|"full"(새로), null = 이어 풀기
  //  틀린 문제 「해설 보며 다시 풀기」 = drill.run noSave(기록·복습 일정은 모의고사 때 이미 넣음)
  const mockReview = (back) => (list, title) => drill({ list, type: "review", mode: "mockReview", title, noSave: true, onHome: back });
  async function startMock(kind) {
    const bank = await D.loadBank();
    const run = S.mockRunOf(pid);
    if (kind && run && run.started && !(await confirmBox("새 모의고사", "푸는 중인 모의고사가 있어요. 그것을 버리고 새로 시작할까요?", "새로 시작"))) return;
    view(`<main class="wrap quick-wrap mk-wrap"><div id="mock"></div></main>`);
    TOEIC.mock.start(document.getElementById("mock"), { pid, bank, kind, target: target(), onHome: home, onReview: mockReview(home) });
  }
  async function openMock(id) {
    const bank = await D.loadBank();
    view(`<main class="wrap quick-wrap mk-wrap"><div id="mock"></div></main>`);
    TOEIC.mock.result(document.getElementById("mock"), { pid, id, bank, target: target(), onHome: stats, onReview: mockReview(stats) });
  }
  // 약한 파트 집중 연습(약한 유형 먼저)
  async function startFocus(part) {
    const bank = await D.loadBank();
    const { list, tags } = TOEIC.diag.pickFocus(bank, { pid, part, target: target() });
    if (!list.length) return toast("이 파트 문제가 없어요.");
    if (tags.length) toast(`약한 유형부터: ${tags.slice(0, 2).map((t) => `${t.tag} ${t.acc}%`).join(" · ")}`);
    drill({ list, type: String(part), mode: "focus", title: `집중 연습 · Part ${part} ${list.length}문제`, onAgain: () => startFocus(part) });
  }
  // 유형 묶음 연습(기록 탭 「연습」): 그 묶음 문제만(모자라면 있는 만큼)
  async function startGroup(part, group) {
    const bank = await D.loadBank();
    const list = TOEIC.diag.pickGroups(bank, { pid, part, groups: [group], target: target(), onlyGroup: true });
    if (!list.length) return toast("이 유형 문제가 없어요.");
    drill({ list, type: String(part), mode: "type", title: `Part ${part} · ${group} ${list.length}문제`, onHome: stats, onAgain: () => startGroup(part, group) });
  }
  async function startPart(part) {
    const bank = await D.loadBank();
    const list = D.pickAuto(bank, { pid, parts: [part], n: part === 1 ? D.P1_N : 10, target: target() });
    if (!list.length) return toast("이 파트 문제가 없어요.");
    drill({ list, type: String(part), mode: "auto", title: part === 6 ? `Part 6 지문 ${list.length / 4}개` : part === 7 ? `Part 7 세트 ${new Set(list.map((x) => x.setId)).size}개 · ${list.length}문항` : part === 3 || part === 4 ? `Part ${part} 세트 ${Math.ceil(list.length / 3)}개` : `Part ${part} ${list.length}문제`, onAgain: () => startPart(part) });
  }
  async function startTest(book, test, part) {
    const bank = await D.loadBank();
    const list = D.pickTest(bank, { pid, book, test, part, n: part === 1 ? D.P1_N : 10 });
    if (!list.length) return toast("이 회차 문제가 없어요.");
    drill({ list, type: String(part), mode: "test", title: `${test}회 Part ${part} · ${list[0].no}~${list[list.length - 1].no}번`, onAgain: () => startTest(book, test, part) });
  }
  async function startReview(parts) {
    const bank = await D.loadBank();
    const list = D.pickDue(bank, { pid, parts, n: 10 });
    if (!list.length) { toast("오늘 복습할 문제를 모두 마쳤어요."); return review(); }
    drill({ list, type: "review", mode: "review", title: "복습", onHome: review, onAgain: () => startReview(parts) });
  }

  // ── 학습: 책 넣기·파트 ──
  async function study() {
    books = await B.list().catch(() => []);
    const bookRow = (b) => `
      <li class="book">
        <div><b>${esc(b.title)}</b>
          <span class="muted mini">Part 1 ${b.count.p1 || 0} · Part 5 ${b.count.p5 || 0} · Part 6 ${b.count.p6 || 0} · Part 7 ${b.count.p7 || 0} · Part 2 ${b.count.p2 || 0} · Part 3 ${b.count.p3 || 0} · Part 4 ${b.count.p4 || 0}문항 · 음원 ${b.audioCount}개(${fmtMB(b.audioBytes)})${b.count.held ? ` · 고치는 중 ${b.count.held}문항 제외` : ""}</span>
          <span class="muted mini">꾸러미 ${esc(b.made)} · 넣은 날 ${esc((b.importedAt || "").slice(0, 10))}</span></div>
        <div class="row tight">
          <button class="btn" data-act="listen" data-id="${esc(b.id)}">🔊 음원 확인</button>
          <button class="btn ghost" data-act="del" data-id="${esc(b.id)}">지우기</button>
        </div>
      </li>`;
    const bank = books.length ? await D.loadBank() : [];
    const st = S.itemsOf(pid);
    // 회차 칸(2026-12-10 카드 결정): 책이 여럿이면 위에 책 고르기 단추, 파트마다 고른 책의 회차만(1000제는 1~10회)
    if (!books.some((b) => b.id === studyBook)) studyBook = books.length ? books[0].id : null;
    const bookPick = books.length > 1 ? `<div class="row tight book-pick" role="group" aria-label="회차를 볼 책">
        ${books.map((b) => `<button class="btn ${b.id === studyBook ? "primary" : "ghost"}" data-act="pickBook" data-id="${esc(b.id)}" aria-pressed="${b.id === studyBook}">${esc(b.short || b.title)}</button>`).join("")}</div>
        <p class="mini muted">「자동」은 모든 책에서 고르게, 회차 단추는 고른 책에서 골라요.</p>` : "";
    const tests = (P) => books.filter((bk) => bk.id === studyBook).map((bk) => {
      const by = {};
      bank.filter((it) => it.book === bk.id && it.part === P.part).forEach((it) => { const t = (by[it.test] = by[it.test] || [0, 0]); t[1]++; if (st[it.id]) t[0]++; });
      const ks = Object.keys(by).map(Number).sort((a, b) => a - b);
      if (!ks.length) return `<p class="mini muted">${esc(bk.short || bk.title)}에는 이 파트 문제가 아직 없어요.</p>`;
      return `<p class="mini muted">${esc(bk.short || bk.title)} · 회차 골라 풀기(번호 순, 안 푼 것부터)</p>
        <div class="test-grid">${ks.map((t) => `<button class="btn ${by[t][0] >= by[t][1] ? "full" : ""}" data-act="test" data-book="${esc(bk.id)}" data-t="${t}" data-p="${P.part}">${t}회<small>${by[t][0]}/${by[t][1]}</small></button>`).join("")}</div>`;
    }).join("");
    const partCard = (P) => {
      const n = bank.filter((it) => it.part === P.part).length;
      const seen = bank.filter((it) => it.part === P.part && st[it.id]).length;
      return `<div class="part-card"><b>${P.name}</b><span class="muted">${P.sub}</span>
        <span class="muted mini">${n ? `${n}문항 중 ${seen}문항 풀어 봄` : "책을 넣으면 열려요"}</span>
        ${n ? `<div class="row"><button class="btn primary" data-act="auto" data-p="${P.part}">${P.part === 6 ? `지문 ${D.P6_SETS}개 자동` : P.part === 7 ? `세트 ${D.P7_SETS}개 자동` : P.part === 3 || P.part === 4 ? `세트 ${D.P34_SETS}개 자동` : P.part === 1 ? `${D.P1_N}문제 자동` : "10문제 자동"}</button></div>${tests(P)}` : ""}</div>`;
    };
    shell("study", `
      ${books.length ? `<section class="panel words-entry"><div class="row between"><div><h2>★ 토익 단어장</h2>
          <p class="muted mini">책 해설의 어휘를 자주 나온 것부터 · 내 단어 ${TOEIC.words.summary(pid).mine}개</p></div>
          <button class="btn primary" data-act="wordBook">단어장 열기</button></div></section>` : ""}
      ${books.length ? TOEIC.dict.studyHtml(pid, bank) : ""}
      <section class="panel">
        <h2>파트별 연습</h2>
        ${bookPick}
        <div class="part-grid">${PARTS.map(partCard).join("")}</div>
      </section>
      <section class="panel">
        <h2>내 책</h2>
        ${books.length ? `<ul class="books">${books.map(bookRow).join("")}</ul>` : `<p class="muted">아직 이 기기에 넣은 책이 없어요.</p>`}
        <div class="row">
          <label class="btn primary big file-btn">책 가져오기(.zip)<input type="file" id="packFile" accept=".zip,application/zip" hidden></label>
        </div>
        <p class="muted mini">책 꾸러미는 아빠 컴퓨터의 <code>Books/_pack/</code> 폴더에 있어요(s5.zip = 실전 5세트, k1.zip·k2.zip = 1000제 1·2). 가족 기기에만 넣고, 다른 곳에 올리거나 보내지 말아 주세요.</p>
        <p class="muted mini">온라인(잠긴 저장소)에서 받기는 다음 단계에서 열려요.</p>
        <div id="importMsg" class="import-msg" aria-live="polite"></div>
      </section>
      <section class="panel" id="originBox" hidden></section>`, {
      auto: (b) => startPart(+b.dataset.p),
      wordBook: () => wordBook(),
      dict: (b) => startDict(+b.dataset.n),
      dictPart: (b) => startDict(TOEIC.dict.DAILY, [+b.dataset.p]),
      test: (b) => startTest(b.dataset.book, +b.dataset.t, +b.dataset.p),
      pickBook: (b) => { studyBook = b.dataset.id; study(); },
      listen: (b) => listenSample(b.dataset.id),
      del: (b) => delBook(b.dataset.id),
      finder: () => finder(),
      pushLocal: () => pushLocal(),
      held: async (b) => { if (await adminOk("확인 기다리는 문항은 관리자만 고칠 수 있어요.")) heldPage(b.dataset.book); }
    });
    // 컴퓨터(DET 훈련 시작.bat 서버)에서만: 원본 꾸러미 고치기
    D.origin.check().then((st) => {
      const box = document.getElementById("originBox");
      if (!st || !box || !books.length) return;
      const fx = S.fixesOf(pid), localN = Object.keys(fx).length;
      box.hidden = false;
      box.innerHTML = `<h2>원본 꾸러미 고치기 <small class="muted">— 이 컴퓨터에서만</small></h2>
        <p class="muted">여기서 ✎ 고치기를 저장하면 구글 드라이브의 <code>Books/_pack/&lt;책&gt;.zip</code>도 고친 글로 바뀝니다. 핸드폰에서는 그 zip을 다시 「책 가져오기」 하면 됩니다.</p>
        <p class="mini muted">${st.books.map((b) => `${esc(b.book)}.zip · 원본에 고친 문항 ${b.fixed}개`).join(" / ") || "드라이브에서 책 꾸러미를 찾지 못했어요."}</p>
        <div class="row">
          <button class="btn primary" data-act="finder">✎ 문항 찾아 고치기</button>
          ${localN ? `<button class="btn" data-act="pushLocal">이 기기에서 고친 ${localN}문항을 원본에도 저장</button>` : ""}
        </div>
        ${(st.held || []).some((h) => h.held) ? `<h3>📝 확인 기다리는 문항</h3>
        <p class="mini muted">글자가 깨졌거나 정답이 의심스러워 아직 꾸러미에 넣지 않은 문항이에요. 책 그림을 보며 고치고 「확인」하면 꾸러미에 들어가요.</p>
        <div class="row">${st.held.filter((h) => h.held).map((h) => `<button class="btn" data-act="held" data-book="${esc(h.book)}">${esc(bookName(h.book))} ${h.held}${h.yes ? ` <small>(확인 ${h.yes})</small>` : ""}</button>`).join("")}</div>` : ""}`;
    });
    const inp = document.getElementById("packFile");
    inp.addEventListener("click", async (e) => {
      if (inp.dataset.ok) return;
      e.preventDefault();
      if (await adminOk("책을 넣으려면 관리자 PIN이 필요해요.")) { inp.dataset.ok = "1"; inp.click(); }
    });
    inp.addEventListener("change", () => { if (inp.files[0]) importPack(inp.files[0]); });
  }
  // ── 문항 찾아 고치기(컴퓨터): 책·회차·파트를 골라 번호 순 목록 → ✎ ──
  //  핸드폰에서 풀다 이상한 문제는 「1회 105번」처럼 번호를 기억해 두었다가 여기서 고칩니다.
  async function finder(sel = {}) {
    const bank = await D.loadBank();
    const book = sel.book || (books[0] && books[0].id);
    const inBook = bank.filter((it) => it.book === book);
    const testsOf = [...new Set(inBook.map((it) => it.test))].sort((a, b) => a - b);
    const test = sel.test || testsOf[0], part = sel.part || 5, only = !!sel.only;
    const list = inBook.filter((it) => it.test === test && it.part === part && (!only || it.fixed)).sort((a, b) => a.no - b.no);
    const L = "ABCD";
    const row = (it) => `<li class="q-ex fix-row" data-id="${esc(it.id)}"><span class="mini muted">${it.no}번 · 정답 (${it.ans})${it.fixed ? " · 고친 문항" : ""}</span>
      <span class="en">${it.part === 3 || it.part === 4 ? `${it.no === it.set.nos[0] ? `${esc(it.set.kind || "")} · ` : ""}${esc(it.q)}` : it.part === 7 ? `${it.no === it.set.nos[0] ? `${esc(it.set.kind || "지문")} · ` : ""}${esc(it.q)}` : it.part === 6 ? `${esc(it.set.kind || "지문")} · 빈칸 ${it.no}${it.no === it.set.nos[0] ? ` — ${esc((it.set.passage || "").slice(0, 60))}…` : ""}` : it.part === 1 ? `📷 사진 묘사 · ${esc(it.tag || "")}` : esc(it.q || "(대본 없음)")}</span> <span class="mini">${it.opts.map((o, i) => `(${L[i]}) ${esc(o)}`).join(" ")}</span>
      <button class="btn ghost small" data-act="fix" data-id="${esc(it.id)}">✎ 고치기</button></li>`;
    const pick = (k, v, label, on) => `<button class="btn ${on ? "primary" : ""}" data-act="sel" data-k="${k}" data-v="${v}">${label}</button>`;
    shell("study", `
      <section class="panel">
        <h2>✎ 문항 찾아 고치기</h2>
        ${books.length > 1 ? `<div class="row tight">${books.map((b) => pick("book", b.id, esc(b.short || b.title), b.id === book)).join("")}</div>` : ""}
        <div class="row tight">${testsOf.map((t) => pick("test", t, `${t}회`, t === test)).join("")}</div>
        <div class="row tight">${pick("part", 5, "Part 5", part === 5)}${pick("part", 6, "Part 6", part === 6)}${pick("part", 7, "Part 7", part === 7)}${pick("part", 1, "Part 1", part === 1)}${pick("part", 2, "Part 2", part === 2)}${pick("part", 3, "Part 3", part === 3)}${pick("part", 4, "Part 4", part === 4)}${pick("only", only ? 0 : 1, only ? "모두 보기" : "고친 문항만", false)}</div>
        <ul class="review q-review">${list.map(row).join("") || `<li class="muted">문항이 없어요.</li>`}</ul>
        <div class="row"><button class="btn" data-act="study">학습으로</button></div>
      </section>`, {
      sel: (b) => finder(Object.assign({ book, test, part, only }, { [b.dataset.k]: b.dataset.k === "book" ? b.dataset.v : +b.dataset.v })),
      fix: async (b) => {
        const it = bank.find((x) => x.id === b.dataset.id);
        if (it && (await D.editItem(pid, it))) finder({ book, test, part, only });
      }
    });
  }
  // 이 기기(브라우저)에만 저장돼 있던 고침을 원본 꾸러미에도
  async function pushLocal() {
    const bank = await D.loadBank();
    const ids = Object.keys(S.fixesOf(pid));
    let ok = 0, fail = 0;
    for (const id of ids) {
      const it = bank.find((x) => x.id === id);
      if (!it) { fail++; continue; }
      try { await D.origin.send(it); ok++; } catch (e) { fail++; }
    }
    D.origin.state = null;
    toast(`원본 꾸러미에 ${ok}문항을 저장했어요.${fail ? ` ${fail}문항은 저장하지 못했어요.` : ""}`);
    study();
  }
  // ── 확인 기다리는 문항(2026-12-10, 컴퓨터 관리자만): <책> 고침.txt를 앱에서 고치기 ──
  //  서버(tools/serve.py + toeic_held.py)가 고침 파일을 읽고·고쳐 쓰고, 「꾸러미에 반영」 = toeic-import.py <책> --no-audio.
  //  반영되면 그 문항은 고침 파일에서 빠져 「<책> 고침 완료.txt」로 옮겨지고, 새 zip을 이 컴퓨터 앱에 바로 다시 넣음
  const bookName = (id) => { const b = books.find((x) => x.id === id); return b ? b.short || b.title : id; };
  const heldLabel = (id) => { const m = /:t(\d+):(\d+)(?:-(\d+))?$/.exec(id); return m ? `${m[1]}회 ${m[2]}${m[3] ? `~${m[3]}` : ""}번` : id; };
  const api = async (url, body) => {
    const r = await fetch(url, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" });
    const j = await r.json().catch(() => ({ ok: false, error: "서버 답을 읽지 못했어요. DET 훈련 시작.bat 창을 닫고 다시 열어 주세요." }));
    if (!j.ok) throw new Error(j.error || "서버가 답하지 않았어요.");
    return j;
  };
  async function heldPage(book) {
    let data;
    try { data = await api(`/api/toeic/held?book=${encodeURIComponent(book)}`); }
    catch (e) { return modal({ title: "고침 파일을 열지 못했어요", message: e.message, ok: "확인" }); }
    const yes = data.items.filter((e) => e.confirmed).length;
    const row = (e, i) => `<li class="held-row ${e.confirmed ? "yes" : ""}">
        <button class="btn ghost held-open" data-act="open" data-i="${i}">
          <b>${e.confirmed ? "✔ " : ""}${esc(heldLabel(e.id))}</b>
          <span class="mini muted">${esc([...e.again.map((x) => "다시 확인: " + x), ...e.why].join(" · "))}</span></button></li>`;
    shell("study", `
      <section class="panel">
        <h2>📝 확인 기다리는 문항 · ${esc(bookName(book))}</h2>
        <p class="muted">남은 ${data.items.length}곳 · 확인함 ${yes}곳 · 이미 꾸러미에 들어간 것 ${data.done}곳</p>
        <p class="mini muted">문항을 열어 책 그림과 비교해 고친 뒤 「✔ 확인」을 누르세요. 다 하셨으면 아래 「꾸러미에 반영」을 누르면 확인한 문항이 꾸러미에 들어가고 이 목록에서 빠져요.</p>
        <div class="row"><button class="btn primary" data-act="build" ${yes ? "" : "disabled"}>꾸러미에 반영 (확인 ${yes}곳)</button>
          <button class="btn" data-act="study">학습으로</button></div>
        <div id="buildMsg" class="import-msg" aria-live="polite"></div>
        <ul class="held-list">${data.items.map(row).join("") || `<li class="muted">확인할 문항이 없어요. 수고하셨어요!</li>`}</ul>
      </section>`, {
      open: (b) => heldEdit(book, data.items, +b.dataset.i),
      build: () => heldBuild(book)
    });
  }
  function heldEdit(book, items, i) {
    const e = items[i];
    if (!e) return heldPage(book);
    const rows = (v) => Math.min(14, Math.max(1, Math.ceil(v.length / 60) + (v.match(/\n/g) || []).length));
    const pic = (f) => `<a href="/api/toeic/heldpic?book=${encodeURIComponent(book)}&f=${encodeURIComponent(f)}" target="_blank" rel="noopener" title="크게 보기">
        <img src="/api/toeic/heldpic?book=${encodeURIComponent(book)}&f=${encodeURIComponent(f)}" alt="${esc(f)}" loading="lazy"><span class="mini muted">${esc(f)}</span></a>`;
    shell("study", `
      <section class="panel">
        <h2>📝 ${esc(bookName(book))} · ${esc(heldLabel(e.id))} <small class="muted">${i + 1} / ${items.length}${e.confirmed ? " · ✔ 확인함" : ""}</small></h2>
        <p class="mini muted">${e.again.map((x) => `<b class="warn-text">다시 확인: ${esc(x)}</b> · `).join("")}이유: ${esc(e.why.join(" · ") || "-")} · 쪽: ${esc(e.page || "-")}</p>
        <p class="mini held-auto-msg" id="autoMsg">✨ 오타 자동 고침을 찾는 중…</p>
        <div class="held-wrap">
          <div class="held-pics">${e.pics.map(pic).join("") || `<p class="muted">쪽 그림이 없어요.</p>`}</div>
          <form class="held-form" onsubmit="return false">
            ${e.fields.map(([k, v], j) => `<label><span>${esc(k)}</span><textarea data-j="${j}" rows="${rows(v)}" spellcheck="false">${esc(v)}</textarea></label><div class="held-auto" data-auto="${j}" hidden></div>`).join("")}
            <p class="mini muted">정답은 A~D(Part 2는 A~C) 한 글자, Part 5 빈칸은 _______(밑줄 7개), 줄 바꿈은 그대로 두면 돼요.</p>
          </form>
        </div>
        <div class="row held-btns">
          <button class="btn" data-act="prev" ${i ? "" : "disabled"}>← 이전</button>
          <button class="btn" data-act="save">저장(아직 확인 전)</button>
          <button class="btn primary" data-act="ok">✔ 확인하고 다음</button>
          <button class="btn" data-act="next" ${i < items.length - 1 ? "" : "disabled"}>다음 →</button>
          <button class="btn ghost" data-act="list">목록으로</button>
        </div>
      </section>`, {
      prev: () => heldEdit(book, items, i - 1),
      next: () => heldEdit(book, items, i + 1),
      list: () => heldPage(book),
      save: async () => { if (await send(false)) toast("저장했어요."); },
      ok: async () => { if (await send(true)) { toast(`${heldLabel(e.id)} 확인했어요.`); heldEdit(book, items, i + 1 < items.length ? i + 1 : i); } }
    });
    heldAuto(book, e);
    async function send(confirm) {
      const fields = e.fields.map(([k], j) => [k, document.querySelector(`.held-form textarea[data-j="${j}"]`).value]);
      try {
        await api("/api/toeic/held", { book, id: e.id, fields, confirm });
        e.fields = fields; e.confirmed = confirm;
        D.origin.state = null;
        return true;
      } catch (err) { modal({ title: "저장하지 못했어요", message: err.message, ok: "확인" }); return false; }
    }
  }
  // 자동 오타 고침(2026-12-10): 서버(tools/ocr_suggest.py)가 칸마다 고친 값을 주면, 아직 손대지 않은 칸에 넣고
  // 아래에 「전 → 후」 목록과 「원래대로」 단추. 저장·확인 때 고친 값이 그대로 고침 파일에 들어감
  async function heldAuto(book, e) {
    const msg = document.getElementById("autoMsg");
    let r;
    try { r = await api(`/api/toeic/heldauto?book=${encodeURIComponent(book)}&id=${encodeURIComponent(e.id)}`); }
    catch (err) { if (msg) msg.textContent = "자동 고침을 쓰지 못했어요: " + err.message; return; }
    if (!document.body.contains(msg)) return; // 그새 다른 문항으로 넘어감
    let n = 0;
    r.auto.forEach(([k, fixed, ch]) => {
      const j = e.fields.findIndex(([kk]) => kk === k);
      const ta = document.querySelector(`.held-form textarea[data-j="${j}"]`);
      const box = document.querySelector(`.held-auto[data-auto="${j}"]`);
      if (!ta || !box || ta.value !== e.fields[j][1]) return; // 이미 손댄 칸은 그대로
      const orig = ta.value;
      ta.value = fixed; ta.classList.add("auto-fixed"); n += ch.length;
      box.hidden = false;
      box.innerHTML = `<span>✨ 자동 고침 ${ch.length}곳: ${ch.map(([a, b]) => `<s>${esc(a)}</s> → <b>${esc(b)}</b>`).join(" · ")}</span>
        <button type="button" class="btn ghost mini-btn">원래대로</button>`;
      const btn = box.querySelector("button");
      btn.onclick = () => {
        const back = ta.value === fixed;
        ta.value = back ? orig : fixed;
        ta.classList.toggle("auto-fixed", !back);
        btn.textContent = back ? "다시 고치기" : "원래대로";
      };
    });
    msg.textContent = r.error ? "자동 고침을 쓰지 못했어요(책 글 통계): " + r.error
      : n ? `✨ 오타 ${n}곳을 자동으로 고쳤어요. 주황 테두리 칸 아래 「전 → 후」를 보고, 틀린 고침은 「원래대로」를 눌러 주세요.`
      : "✨ 자동으로 고칠 오타는 찾지 못했어요.";
  }
  async function heldBuild(book) {
    const msg = document.getElementById("buildMsg");
    const say = (t) => { if (msg) msg.textContent = t; };
    try { await api("/api/toeic/build", { book }); }
    catch (e) { return modal({ title: "반영을 시작하지 못했어요", message: e.message, ok: "확인" }); }
    document.querySelectorAll("[data-act=build],[data-act=open]").forEach((b) => (b.disabled = true));
    let st, sec = 0;
    do {
      await new Promise((r) => setTimeout(r, 2000)); sec += 2;
      say(`꾸러미를 다시 만드는 중… ${sec}초 (책에 따라 몇 분 걸려요. 이 화면을 그대로 두세요)`);
      try { st = await api("/api/toeic/build"); } catch (e) { st = null; }
    } while (!st || st.running);
    if (!st.success) {
      return modal({ title: "반영하지 못했어요", message: "가져오기 도구가 멈췄어요. 고친 글은 고침 파일에 그대로 있어요.\n\n" + (st.tail || ""), ok: "확인" }).then(() => heldPage(book));
    }
    say("새 꾸러미를 이 컴퓨터 앱에 넣는 중…");
    try {
      const r = await fetch(`/api/toeic/zip?book=${encodeURIComponent(book)}`, { cache: "no-store" });
      if (!r.ok) throw new Error("새 zip을 받지 못했어요.");
      await B.importZip(new File([await r.blob()], book + ".zip"), (a, n) => say(`음원 넣는 중… ${a} / ${n}`));
      D.resetBank();
      D.origin.state = null;
      toast(`반영했어요. 남은 확인 ${st.held ? st.held.held : "?"}곳. 핸드폰은 새 ${book}.zip을 다시 「책 가져오기」 해 주세요.`);
    } catch (e) {
      modal({ title: "꾸러미는 만들었지만 이 앱에 넣지 못했어요", message: e.message + `\n학습 탭에서 Books/_pack/${book}.zip을 「책 가져오기」 해 주세요.`, ok: "확인" });
    }
    heldPage(book);
  }
  async function importPack(file) {
    const msg = document.getElementById("importMsg");
    const say = (t) => { if (msg) msg.textContent = t; };
    say("책 꾸러미를 여는 중…");
    try {
      const meta = await B.importZip(file, (i, n) => say(`음원 넣는 중… ${i} / ${n}`));
      D.resetBank();
      toast(`「${meta.title}」을 넣었어요.`);
      study();
    } catch (err) {
      say("");
      modal({ title: "책을 넣지 못했어요", message: err.message || String(err), ok: "확인" });
    }
  }
  let player = null;
  async function listenSample(id) {
    const pack = await B.get(id);
    const it = pack && pack.items.find((i) => i.part === 2 && i.audio);
    if (!it) return toast("이 책에는 음원이 없어요.");
    const url = await B.audioUrl(id, it.audio);
    if (!url) return toast("음원을 찾지 못했어요. 책을 다시 넣어 주세요.");
    if (player) { player.pause(); URL.revokeObjectURL(player.src); }
    player = new Audio(url);
    player.addEventListener("ended", () => URL.revokeObjectURL(url));
    player.play().then(() => toast(`🔊 ${it.test}회 ${it.no}번 음원을 재생해요.`), () => toast("소리를 켤 수 없어요. 무음 모드를 확인해 주세요."));
  }
  async function delBook(id) {
    const b = books.find((x) => x.id === id);
    if (!(await adminOk("책을 지우려면 관리자 PIN이 필요해요."))) return;
    if (!(await confirmBox("책 지우기", `「${b ? b.title : id}」을 이 기기에서 지울까요? 풀이 기록은 남고, 같은 꾸러미를 다시 넣으면 이어서 쓸 수 있어요.`, "지우기"))) return;
    await B.remove(id);
    D.resetBank();
    toast("지웠어요.");
    study();
  }

  // ── 복습: 오늘 복습할 문제(처음 답이 틀렸던 문제가 1·3·7일 뒤에) ──
  async function review() {
    const bank = await D.loadBank().catch(() => []);
    const st = S.itemsOf(pid), today = ET.ui.today();
    const due = (part) => bank.filter((it) => it.part === part && ET.srs.isDue(st[it.id], today)).length;
    const later = bank.filter((it) => st[it.id] && st[it.id].due && st[it.id].due > today && !st[it.id].mastered).length;
    const total = PARTS.reduce((a, P) => a + due(P.part), 0);
    const wsm = TOEIC.words.summary(pid), dsm = TOEIC.dict.summary(pid);
    shell("review", `
      <section class="panel">
        <h2>오늘의 복습</h2>
        <p class="big-num">${total}<small> 문제</small></p>
        <div class="score-row">${PARTS.map((P) => `<div class="score"><b>${due(P.part)}</b><span>${P.name} · ${P.sub}</span></div>`).join("")}</div>
        ${total ? `<div class="row"><button class="btn primary big" data-act="rev">복습 시작(최대 10문제)</button></div>` : `<p class="muted">오늘 복습할 문제가 없어요. 잘하고 있어요!</p>`}
        <p class="muted mini">처음 답이 틀린 문제는 <b>1·3·7일 뒤</b>에 여기에 다시 나와요. 앞으로 나올 복습 ${later}문제.</p>
      </section>
      ${bank.length ? `<section class="panel"><h2>단어 복습</h2>
        <p class="big-num">${wsm.due}<small> 개</small></p>
        <div class="row">${wsm.due ? `<button class="btn primary" data-act="words" data-n="${TOEIC.words.DAILY}">📚 오늘의 단어(복습 먼저)</button>` : ""}<button class="btn" data-act="wordBook">★ 단어장</button></div>
        <p class="muted mini">틀린 단어는 1·3·7일 뒤 책 문장의 빈칸으로 다시 나와요.</p></section>` : ""}
      ${bank.length && dsm.seen ? `<section class="panel"><h2>받아쓰기 복습</h2>
        <p class="big-num">${dsm.due}<small> 문장</small></p>
        <div class="row">${dsm.due ? `<button class="btn primary" data-act="dict" data-n="${TOEIC.dict.DAILY}">✍ 오늘의 받아쓰기(복습 먼저)</button>` : `<p class="muted">오늘 복습할 문장이 없어요.</p>`}</div>
        <p class="muted mini">90점이 안 된 문장은 1·3·7일 뒤, 빈칸을 다 맞힌 문장은 3일 뒤 문장 전체로 다시 나와요.</p></section>` : ""}`,
      { rev: () => startReview(PARTS.map((P) => P.part)), words: (b) => startWords(+b.dataset.n), wordBook: () => wordBook(), dict: (b) => startDict(+b.dataset.n) });
  }

  // ── 기록: 날마다 파트별 정답률 + 최근 풀이 ──
  async function stats() {
    books = await B.list().catch(() => []);
    const bank = books.length ? await D.loadBank().catch(() => []) : [];
    const days = S.daysOf(pid), sess = S.sessionsOf(pid);
    const dates = Object.keys(days).sort().reverse().slice(0, 14);
    const tot = (part) => Object.values(days).reduce((a, d) => { const r = d["p" + part]; if (r) { a.n += r.n; a.ok += r.ok; a.ms += r.msSum; } return a; }, { n: 0, ok: 0, ms: 0 });
    const cell = (r) => (r ? `${r.ok}/${r.n}` : "—");
    shell("stats", `
      ${TOEIC.diag.statsHtml(pid, target(), books.length > 0)}
      ${TOEIC.mock.statsHtml(pid)}
      <section class="panel">
        <h2>모두 합쳐</h2>
        <div class="score-row">${PARTS.map((P) => { const t = tot(P.part); return `<div class="score"><b>${t.n ? ET.ui.pct(t.ok, t.n) + "%" : "—"}</b><span>${P.name} · ${t.n}문항${t.n ? ` · 평균 ${(t.ms / t.n / 1000).toFixed(1)}초` : ""}</span></div>`; }).join("")}</div>
      </section>
      <section class="panel">
        <h2>날마다</h2>
        ${dates.length ? `<ul class="hist">${dates.map((d) => `<li><span>${d}</span><span class="muted">${PARTS.map((P) => `${P.name} ${cell(days[d]["p" + P.part])}`).join(" · ")}</span></li>`).join("")}</ul>`
          : `<p class="muted">아직 기록이 없어요. 오늘의 학습을 하면 날마다 푼 문제·정답률이 여기에 쌓여요.</p>`}
      </section>
      ${TOEIC.diag.typesHtml(pid, bank, PARTS)}
      ${TOEIC.words.statsHtml(pid)}
      ${TOEIC.dict.statsHtml(pid)}
      ${sess.length ? `<section class="panel"><h2>최근 풀이</h2><ul class="hist">${sess.slice(-10).reverse().map((s) => `<li><span>${s.date.slice(5)} ${esc(s.title || "")}</span><span class="muted">${s.ok}/${s.n} · 평균 ${(s.ms / 1000).toFixed(1)}초</span></li>`).join("")}</ul></section>` : ""}`,
      { diag: () => startDiag(), grp: (b) => startGroup(+b.dataset.p, b.dataset.g), mockOpen: (b) => openMock(b.dataset.id) });
  }

  // ── 설정 ──
  async function settings() {
    const u = await B.usage().catch(() => null);
    shell("settings", `
      <section class="panel">
        <h2>목표 점수</h2>
        <div class="goal-grid">${GOALS.map((g) => `<button class="btn ${g === target() ? "primary" : ""}" data-act="goal" data-g="${g}">${g}</button>`).join("")}</div>
        <p class="muted mini">목표에 맞춰 문제 난이도 비율을 정해요(사용자마다 따로).</p>
      </section>
      <section class="panel">
        <h2>이 기기</h2>
        <p class="muted">책 보관 공간: ${u ? `${fmtMB(u.used)} 사용` : "알 수 없음"} · 책은 「학습」에서 넣고 지워요.</p>
        <div class="row">
          <button class="btn" data-act="switch">사용자 바꾸기</button>
          <a class="btn" href="../index.html?stay=1">⌂ 베이스캠프</a>
        </div>
      </section>
      <section class="panel">
        <h2>토익 기록 백업</h2>
        <p class="muted">이 기기의 토익 기록(풀이·복습 일정·진단·고친 문항·목표)을 파일로 내보내고, 다른 기기나 웹 주소에서 가져와요. 책 꾸러미는 들어가지 않아요.</p>
        <div class="row">
          <button class="btn" data-act="exp">기록 내보내기</button>
          <label class="btn file-btn">기록 가져오기<input type="file" id="bkFile" accept=".json,application/json" hidden></label>
        </div>
      </section>`, {
      exp: () => {
        const blob = new Blob([JSON.stringify(S.exportAll(U.profiles()), null, 1)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `ascend-toeic-기록-${ET.ui.today()}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      },
      goal: (b) => {
        const t = Object.assign({}, S.settings().target || {});
        t[pid] = Number(b.dataset.g);
        S.saveSettings({ target: t });
        toast(`목표를 ${b.dataset.g}점으로 정했어요.`);
        settings();
      }
    });
    // 가져오기: 같은 사용자(id)가 이 기기에 있어야 이어서 보임 — 관리자 PIN 확인 뒤 기록만 덮어씀(사용자·PIN은 그대로)
    const inp = document.getElementById("bkFile");
    inp.addEventListener("change", async () => {
      const f = inp.files[0];
      inp.value = "";
      if (!f) return;
      let obj = null;
      try { obj = JSON.parse(await f.text()); } catch (e) { /* 아래에서 안내 */ }
      if (!S.isBackup(obj)) return modal({ title: "가져오지 못했어요", message: "Ascend TOEIC 기록 파일이 아니에요.", ok: "확인" });
      if (!(await adminOk("기록을 가져오려면 관리자 PIN이 필요해요."))) return;
      if (!(await confirmBox("기록 가져오기", `${esc(obj.exportedAt.slice(0, 10))}에 내보낸 기록으로 이 기기의 토익 기록을 바꿀까요? 지금 기록은 지워져요.`, "가져오기"))) return;
      S.importAll(obj, { dataOnly: true });
      const known = new Set(U.profiles().map((p) => p.id));
      const miss = obj.profiles.filter((p) => !known.has(p.id)).length;
      toast(`기록을 가져왔어요.${miss ? ` 이 기기에 없는 사용자 ${miss}명의 기록은 같은 사용자를 DET 백업으로 옮기면 보여요.` : ""}`);
      settings();
    });
  }

  start();
})();
