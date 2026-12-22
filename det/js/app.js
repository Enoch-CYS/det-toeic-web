// Ascend DET 앱 — 화면 흐름: (처음 설정) → 사용자 고르기 → 첫 화면 → 오늘의 훈련 / 유형별 연습 → 결과 → 오늘은 여기까지
(function () {
  const { esc, today, addDays, pct, sec, toast, modal, confirmBox, askPin } = ET.ui;
  const S = DET.store;
  const C = DET.config;
  const app = document.getElementById("app");
  const runners = { rs: DET.readSelect, fb: DET.fillBlanks, rc: DET.readComplete, lt: DET.listenType, ir: DET.interactiveReading, il: DET.interactiveListening };
  let pid = null;
  let actions = {};   // 지금 화면의 단추 동작(data-act)
  let keys = {};      // 지금 화면의 단축키
  let screen = "";    // 지금 화면 이름(첫 화면 다시 그리기용)
  const dev = () => (DET.device ? DET.device() : "pc"); // phone · fold(펼친 폴더블·태블릿) · pc — js/pwa.js

  // ── 공통 ──
  function view(html, acts = {}, ks = {}, name = "") {
    if (ET.speech) ET.speech.stop(); // 화면을 바꾸면 읽던 것을 멈춤
    screen = name;
    app.innerHTML = html;
    actions = acts; keys = ks;
    window.scrollTo(0, 0);
    const f = app.querySelector("[autofocus]");
    if (f) f.focus();
  }
  app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (b && actions[b.dataset.act]) actions[b.dataset.act](b, e);
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (e.repeat || (t && t.closest && t.closest("input, textarea, dialog"))) return;
    const fn = keys[e.key];
    if (fn) { e.preventDefault(); fn(); }
  });
  // 큰 문제은행은 필요할 때 읽음(js/lazy.js) — 이미 읽혔으면 바로, 아니면 「불러오는 중」을 잠깐 보여 주고
  function gate(keys, fn) {
    if (!DET.lazy || DET.lazy.ready(...keys)) return fn();
    view(`<main class="wrap"><p class="loading">불러오는 중…</p></main>`, {}, {}, "loading");
    DET.lazy.need(...keys).then(fn, () => { toast("문제 파일을 읽지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요."); home(); });
  }
  const nav = { home: () => home(), stats: () => gate(["all"], stats), settings: () => gate(["all"], settings), switch: () => profiles(), writings: () => gate(["writing", "speaking"], writings), words: () => gate(["all"], words), mock: () => gate(["all"], mockPage), quick: () => runQuick(), teacher: () => teacherPage() };
  function topbar(active = "") {
    const p = S.profile(pid);
    const tab = (k, label) => `<button class="tab ${active === k ? "on" : ""}" data-act="${k}">${label}</button>`;
    return `<header class="topbar">
      <span class="brand-row"><a class="home-link" href="../index.html?stay=1" title="Ascend 베이스캠프(DET·TOEIC 고르기)">⌂ <span class="pc-only">베이스캠프</span></a><button class="brand" data-act="home">Ascend DET <small>목표 ${DET.score.target(pid)}</small></button></span>
      <nav>${tab("home", "오늘")}${tab("words", "단어장")}${tab("stats", "기록")}${tab("writings", "내 글·말")}${tab("settings", "설정")}
        ${DET.cloud ? DET.cloud.badge(pid) : ""}<button class="who" data-act="switch" title="사용자 바꾸기">${esc(p.avatar)} ${esc(p.nickname)}</button></nav>
    </header>`;
  }

  // ── 기록 계산 ──
  const sessions = () => S.sessionsOf(pid);
  const doneToday = (type) => sessions().some((s) => s.date === today() && s.mode === "today" && s.type === type);
  const readyTypes = () => C.order.filter((t) => C.types[t].ready);
  // 오늘의 세트(2026-11-30): 오늘의 훈련과 따로 ✓ — mode "set"으로 마친 세트
  const setDoneToday = (type) => sessions().some((s) => s.date === today() && s.mode === "set" && s.type === type);
  const nextSet = () => C.setOrder.find((t) => C.types[t].ready && runners[t] && !setDoneToday(t));
  const allTypes = () => C.order.concat(C.setOrder);
  function streak() {
    const days = S.daysOf(pid);
    let d = days[today()] ? today() : addDays(today(), -1);
    let n = 0;
    while (days[d]) { n++; d = addDays(d, -1); }
    return n;
  }
  function typeStats(type, nDays = 7) {
    const days = S.daysOf(pid);
    let n = 0, ok = 0, msSum = 0;
    for (let i = 0; i < nDays; i++) {
      const r = days[addDays(today(), -i)];
      if (r && r[type]) { n += r[type].n; ok += r[type].ok; msSum += r[type].msSum; }
    }
    return { n, ok, acc: pct(ok, n), ms: n ? msSum / n : 0 };
  }
  function reviewCounts(type) {
    const st = S.itemsOf(pid);
    const t = today();
    let due = 0, waiting = 0, mastered = 0, seen = 0;
    Object.keys(st).forEach((k) => {
      if (!k.startsWith(type + ":")) return;
      seen++;
      if (ET.srs.isDue(st[k], t)) due++;
      else if (ET.srs.inReview(st[k])) waiting++;
      if (st[k].mastered) mastered++;
    });
    return { due, waiting, mastered, seen };
  }

  // ── 처음 설정 ──
  function setup() {
    view(`
      <section class="panel narrow">
        <p class="eyebrow">처음 설정</p>
        <h1>Ascend DET를 시작합니다</h1>
        <p class="muted">이름 대신 <b>닉네임</b>을 써 주세요. 기록은 이 기기에만 저장됩니다.</p>
        <form id="setup" class="stack">
          <fieldset class="field"><legend>누가 쓰나요?</legend><div class="row role-pick">
            <label class="toggle"><input type="radio" name="role" value="learner" checked><span><b>학생으로 시작</b><br><small>내 닉네임만 정하면 돼요</small></span></label>
            <label class="toggle"><input type="radio" name="role" value="admin"><span><b>선생님·부모님(관리자)으로 시작</b><br><small>관리자 PIN으로 사용자 관리·학급코드 설정</small></span></label>
          </div></fieldset>
          <label class="field"><span>닉네임</span><input name="nick" maxlength="12" required autofocus autocomplete="off"></label>
          <fieldset class="field"><legend>아바타</legend><div class="avatars">
            ${C.avatars.map((a, i) => `<label class="av"><input type="radio" name="av" value="${a}" ${i === 0 ? "checked" : ""}><span>${a}</span></label>`).join("")}
          </div></fieldset>
          <div class="admin-only" hidden>
            <label class="field"><span>관리자 PIN (숫자 4자리)</span><input name="pin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4"></label>
            <label class="field"><span>PIN 한 번 더</span><input name="pin2" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4"></label>
          </div>
          <div class="row end"><button class="btn primary big" type="submit">시작하기</button></div>
        </form>
        ${cloudLoadBtn("다른 기기에서 쓰던 온라인 계정이 있나요?")}
      </section>`, { cloudLoad: () => DET.cloud.loadAccount(choose) });
    const form = app.querySelector("#setup");
    form.addEventListener("change", () => { form.querySelector(".admin-only").hidden = form.role.value !== "admin"; });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target;
      const nickname = f.nick.value.trim();
      if (!nickname) return toast("닉네임을 넣어 주세요.");
      if (f.role.value === "learner") return choose(S.addProfile({ nickname, avatar: f.av.value, role: "learner" }).id);
      if (!/^\d{4}$/.test(f.pin.value)) return toast("PIN은 숫자 4자리예요.");
      if (f.pin.value !== f.pin2.value) return toast("두 PIN이 서로 달라요.");
      const p = await S.setupAdmin({ nickname, avatar: f.av.value, pin: f.pin.value });
      choose(p.id);
    });
  }

  // ── 학급코드 입구(기기마다 처음 한 번, 코드가 바뀌면 다시) ──
  function classGateScreen() {
    view(`
      <section class="panel narrow">
        <p class="eyebrow">Ascend DET</p>
        <h1>학급코드를 넣어 주세요</h1>
        <p class="muted">선생님께 받은 학급코드를 넣으면 이 기기에서 공부를 시작할 수 있어요. 한 번만 넣으면 기억해요.</p>
        <form id="gate" class="stack">
          <label class="field"><span>학급코드</span><input name="code" type="password" autocomplete="off" autofocus></label>
          <div class="row end"><button class="btn primary big" type="submit">확인</button></div>
        </form>
        <div class="row camp-row"><a class="btn" href="../index.html?stay=1">⌂ 베이스캠프</a></div>
      </section>`);
    app.querySelector("#gate").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!(await DET.classGate.check(e.target.code.value))) { toast("학급코드가 맞지 않아요. 선생님께 다시 확인해 주세요."); e.target.code.select(); return; }
      S.setClassOk(DET.classCode.v);
      toast("확인했어요. 환영해요!");
      begin();
    });
  }

  // 관리 작업 확인: 관리자 PIN(관리자가 있는 기기) 또는 학급코드
  //  allowClass: 학급코드로도 되는 일(학생 추가). 관리자가 없는 기기에서는 학급코드로 확인
  async function verify(message, { allowClass = false } = {}) {
    const admin = S.hasAdmin(), gate = DET.classGate.needed();
    if (!admin && !gate) return true; // 관리자도 학급코드도 없는 기기: 확인할 것이 없음
    const label = admin ? (allowClass && gate ? "관리자 PIN 또는 학급코드" : "관리자 PIN") : "학급코드";
    const v = await modal({ title: "확인", message, fields: [{ label, type: "password" }] });
    if (!v) return false;
    if (admin && (await S.checkPin(v[0]))) return true;
    if ((allowClass || !admin) && gate && (await DET.classGate.check(v[0]))) return true;
    toast(`${label}가 맞지 않아요.`);
    return false;
  }

  // ── 사용자 고르기 ──
  function profiles() {
    const list = S.profiles();
    view(`
      <section class="panel narrow">
        <p class="eyebrow">Ascend DET · 목표 ${C.goal}</p>
        <h1>누가 훈련하나요?</h1>
        <div class="people">
          ${list.map((p) => `<button class="person" data-act="pick" data-id="${p.id}"><span class="av-lg">${esc(p.avatar)}</span>${esc(p.nickname)}${p.role === "admin" ? "<small>관리자</small>" : ""}</button>`).join("")}
          <button class="person add" data-act="add"><span class="av-lg">＋</span>사용자 추가</button>
        </div>
        ${cloudLoadBtn("다른 기기에서 쓰던 기록이 있나요?")}
        <div class="row camp-row"><a class="btn" href="../index.html?stay=1">⌂ 베이스캠프</a></div>
      </section>`, {
      pick: (b) => unlock(b.dataset.id),
      add: () => addProfile(profiles),
      cloudLoad: () => DET.cloud.loadAccount(choose)
    });
  }
  // 사용자 고를 때마다 확인: 관리자 = PIN, 학생 = 학급코드(정해져 있을 때만, 관리자 PIN으로도 됨)
  async function unlock(id) {
    const p = S.profile(id);
    if (!p) return profiles();
    const admin = p.role === "admin";
    const gate = DET.classGate.needed();
    if (!admin && !gate) return choose(id);
    const label = admin ? "관리자 PIN" : "학급코드";
    const v = await modal({
      title: `${p.avatar} ${p.nickname}`,
      message: admin ? "관리자 PIN(숫자 4자리)을 넣어 주세요." : "선생님께 받은 학급코드를 넣어 주세요.",
      fields: [{ label, type: "password", numeric: admin, maxlength: admin ? 4 : 40 }],
      ok: "들어가기"
    });
    if (!v) return;
    const ok = admin
      ? await S.checkPin(v[0])
      : (await DET.classGate.check(v[0])) || (S.hasAdmin() && (await S.checkPin(v[0])));
    if (!ok) return toast(`${label}가 맞지 않아요.`);
    if (!admin) S.setClassOk(DET.classCode.v);
    choose(id);
  }
  function choose(id) { pid = id; S.setLastProfile(id); DET.wordbook.setPid(id); if (DET.cloud) DET.cloud.enter(id); home(); }
  // 온라인 기록(2026-12-02, js/cloud.js): 새 기기에서 계정 불러오기 단추
  const cloudLoadBtn = (q) => (DET.cloud && DET.cloud.ready
    ? `<p class="muted cloud-load">${q} <button class="btn ghost" data-act="cloudLoad">☁ 온라인 계정 불러오기</button></p>` : "");
  // 다른 기기의 기록을 받아 왔으면 첫 화면을 다시 그림
  if (DET.cloud) DET.cloud.onChanged((p) => { if (p === pid && screen === "home") home(); });
  async function addProfile(back) {
    if (!(await verify("사용자를 더하려면 관리자 PIN 또는 학급코드가 필요해요.", { allowClass: true }))) return;
    const used = S.profiles().map((p) => p.avatar);
    const first = C.avatars.find((a) => !used.includes(a)) || C.avatars[0];
    const v = await modal({ title: "사용자 추가", message: "실명 대신 닉네임을 써 주세요.", ok: "추가", fields: [
      { label: "닉네임", maxlength: 12 },
      { label: "아바타", type: "choice", options: C.avatars, value: first }
    ] });
    if (!v || !v[0]) return;
    if (S.nicknameTaken(v[0])) return toast("이미 있는 닉네임이에요.");
    const np = S.addProfile({ nickname: v[0], avatar: v[1] || first });
    toast(`「${v[0]}」 님을 더했어요.`);
    if (DET.cloud && DET.cloud.ready && np && np.id) return DET.cloud.offerJoin(np.id, back);
    back();
  }

  // ── 첫 화면 ──
  function home() {
    const p = S.profile(pid);
    if (!p) return profiles();
    const ready = readyTypes();
    const nextType = ready.find((t) => !doneToday(t));
    const allDone = !nextType;
    const due = ready.reduce((a, t) => a + reviewCounts(t).due, 0);
    const minutes = C.order.reduce((a, t) => a + C.types[t].minutes, 0);
    const st = streak();

    const step = (t, i) => {
      const T = C.types[t];
      let mark, cls;
      if (!T.ready) { mark = "곧 열려요"; cls = "soon"; }
      else if (doneToday(t)) { mark = "✓ 마침"; cls = "done"; }
      else if (t === nextType) { mark = "▶ 다음"; cls = "next"; }
      else { mark = "대기"; cls = "wait"; }
      return `<li class="step ${cls}"><span class="no">${i + 1}</span><span class="nm">${esc(T.name)}<small>${esc(T.ko)} · ${T.sec >= 60 ? T.sec / 60 + "분" : T.sec + "초"}</small></span><span class="mk">${mark}</span></li>`;
    };
    const card = (t) => {
      const T = C.types[t];
      const s = typeStats(t);
      return `<article class="tcard ${T.ready ? "" : "soon"}">
        <h3>${esc(T.name)}</h3><p class="muted">${esc(T.ko)} · ${T.secLabel || (T.sec >= 60 ? T.sec / 60 + "분" : T.sec + "초")} · 시험 ${T.range}${T.set ? "" : "문항"}</p>
        <p class="tip">${esc(T.tip)}</p>
        ${T.ready ? `<p class="mini">${s.n ? `최근 7일 정답률 <b>${s.acc}%</b> · 평균 ${sec(s.ms)}초` : "아직 기록이 없어요"}</p>
          <button class="btn" data-act="free" data-type="${t}">연습하기</button>` : `<p class="mini">다음 단계에서 열려요</p>`}
      </article>`;
    };

    const greet = `${esc(p.avatar)} <b>${esc(p.nickname)}</b> 님, 오늘도 한 걸음${st ? ` · <span class="accent">${st}일째 이어 가는 중</span>` : ""}${(() => { const sm = DET.score.summary(pid); return sm.overall !== null ? ` · 앱 추정 DET <b class="accent">약 ${sm.overall}</b> / 목표 ${sm.T} <button class="btn ghost small" data-act="stats">자세히</button>` : ` · 목표 DET ${sm.T}`; })()}`;
    const d = dev();
    const todayPanel = `
        <section class="panel today">
          <div class="today-head">
            <div><p class="eyebrow">오늘의 훈련 · 약 ${minutes}분</p>
              <h1>${allDone ? "오늘의 훈련을 마쳤어요" : "복습부터 차례로, 실제 제한시간 그대로"}</h1>
              <p class="muted">${due ? `오늘 복습할 문제 <b class="accent">${due}개</b>가 함께 나와요.` : "오늘 복습할 문제는 없어요."} 빈칸으로 두나 틀리나 점수는 같아요 — <b>비우지 말고 답하기</b>.</p></div>
            ${allDone
              ? `<button class="btn big" data-act="done">오늘 결과 보기</button>`
              : `<button class="btn primary big" data-act="today" autofocus>▶ 오늘의 훈련 시작 <kbd>Enter</kbd></button>`}
          </div>
          <ol class="steps">${C.order.map(step).join("")}</ol>
        </section>`;
    // 핸드폰: 빠른 한 판이 맨 위 · 펼친 폴더블: 빠른 한 판 + 오늘의 훈련 두 칸 · 컴퓨터: 지금 화면 + 빠른 한 판 카드(2026-12-02 결정)
    const top = d === "phone" ? `${DET.quick.cardHtml(pid, { hero: true })}${todayPanel}`
      : d === "fold" ? `<div class="fold-two">${DET.quick.cardHtml(pid, { hero: true })}${todayPanel}</div>`
      : `${todayPanel}${DET.quick.cardHtml(pid)}`;
    const pcOnly = d === "pc" ? `${DET.mock.cardHtml(pid)}<div class="ws-grid">${writingCard()}${speakingCard()}</div>`
      : `<div class="ws-grid">${speakingCard()}${pcNote()}</div>`;
    view(`${topbar("home")}
      <main class="wrap">
        <p class="greet">${greet}</p>
        ${top}
        ${setCard()}
        ${pcOnly}
        <h2 class="section-title">유형별 연습</h2>
        <div class="tgrid">${allTypes().map(card).join("")}</div>
      </main>`, {
      ...nav,
      today: () => runType(nextType, "today"),
      done: () => todayDone(),
      free: (b) => runType(b.dataset.type, "free"),
      write: () => runWriting(),
      speak: () => runSpeaking(),
      sets: () => { const t = nextSet(); if (t) runType(t, "set"); else runType(C.setOrder[0], "set"); }
    }, allDone ? {} : { Enter: () => (d === "pc" ? runType(nextType, "today") : runQuick()) }, "home");
  }

  // 핸드폰·펼친 폴더블: 쓰기·모의고사는 「컴퓨터 권장」으로 안내만(막지는 않음)
  function pcNote() {
    return `<section class="panel wcard pc-note">
      <p class="eyebrow">컴퓨터 권장</p>
      <h2>오늘의 쓰기 · 실전 모의고사</h2>
      <p class="muted">긴 글을 치고 1시간 시험 화면을 보는 일이라 컴퓨터(키보드)에서 하면 훨씬 편해요. 여기서도 열 수는 있어요.</p>
      <div class="row"><button class="btn" data-act="write">✍ 쓰기 열기</button><button class="btn" data-act="mock">📝 모의고사 열기</button></div>
    </section>`;
  }

  // ── 5분 빠른 한 판(2026-12-02): 화면·흐름은 quick.js, 기록은 훈련과 같은 save(mode "quick") ──
  function runQuick() {
    gate(["quick"], () => {
      view(`<main class="wrap drill-wrap quick-wrap"><div id="stage"></div></main>`, {}, {}, "quick");
      DET.quick.run(app.querySelector("#stage"), { pid, save: (r) => save(r, "quick"), onHome: home, onAgain: runQuick });
    });
  }

  // ── 오늘의 세트(2026-11-30): 하루 IR 1 + IL 1, 오늘의 훈련과 따로 ✓ ──
  function setCard() {
    const next = nextSet();
    const done = !next;
    const n = sessions().filter((s) => s.mode === "set").length;
    const li = (t, i) => {
      const T = C.types[t];
      const ok = setDoneToday(t);
      const cls = ok ? "done" : t === next ? "next" : "wait";
      return `<li class="step ${cls}"><span class="no">${i + 1}</span><span class="nm">${esc(T.name)}<small>${esc(T.ko)} · ${esc(T.secLabel)}</small></span><span class="mk">${ok ? "✓ 마침" : t === next ? "▶ 다음" : "대기"}</span></li>`;
    };
    return `<section class="panel wcard setcard ${done ? "done" : ""}">
      <div class="today-head">
        <div><p class="eyebrow">오늘의 세트 · 약 15분 · 지금까지 ${n}세트</p>
          <h2>${done ? "✓ 오늘의 세트를 마쳤어요" : "Interactive Reading + Interactive Listening"}</h2>
          <p class="muted">실제 시험처럼 세트 시계 하나로 풀고, 끝나면 틀린 문항만 근거를 보고 한 번 더. 결과에서 번역·🔊·모범 요약을 확인해요.</p></div>
        <div class="row"><button class="btn ${done ? "" : "primary"} big" data-act="sets">📚 ${done ? "한 세트 더" : `오늘의 세트 시작${next === "il" ? " (IL)" : ""}`}</button></div>
      </div>
      <ol class="steps two">${C.setOrder.map(li).join("")}</ol>
    </section>`;
  }
  function setsDone() {
    const d = S.daysOf(pid)[today()] || {};
    const rows = C.setOrder.filter((t) => d[t]).map((t) => `<li><span>${esc(C.types[t].name)}</span><span>${d[t].ok}/${d[t].n}점 · ${pct(d[t].ok, d[t].n)}%</span></li>`).join("");
    view(`${topbar()}
      <main class="wrap"><section class="panel center-text finish">
        <p class="eyebrow">오늘의 세트</p><h1>오늘의 세트를 마쳤어요</h1>
        <p class="muted">긴 지문과 대화를 끝까지 붙든 집중력이 실력입니다. 틀린 세트는 내일 다시 만나요.</p>
        <ul class="today-list">${rows}</ul>
        <div class="row center"><button class="btn" data-act="words">📒 단어장</button><button class="btn" data-act="stats">기록 보기</button><button class="btn primary" data-act="home" autofocus>처음으로</button></div>
      </section></main>`, nav, { Enter: home });
  }

  // ── 오늘의 쓰기 ──
  function writingCard() {
    const list = S.writingOf(pid);
    const doneToday = list.some((w) => w.date === today());
    const essay = DET.packs.writing ? DET.writing.pickEssay(pid) : null; // 쓰기 문제은행을 아직 읽기 전이면 주제 없이
    const stageName = { full: "문장 틀 전체", names: "구조 이름만", hidden: "틀 없이" }[DET.writing.templateStage(pid)];
    return `<section class="panel wcard ${doneToday ? "done" : ""}">
      <div class="today-head">
        <div><p class="eyebrow">오늘의 쓰기 · 약 15분 · ${list.length}세트 완료</p>
          <h2>${doneToday ? "✓ 오늘의 쓰기를 마쳤어요" : `사진 묘사 + Interactive Writing${essay ? ` <small>· 다음 주제: ${esc(essay.topic)}</small>` : ""}`}</h2>
          <p class="muted">사진 1분 × ${DET.packs.writing ? Math.min(3, DET.packs.writing.photos.length) : 3}장 → 준비 30초 · 5분 · 3분 → 점검·자기평가 · 지금 단계: ${stageName}</p></div>
        <div class="row"><button class="btn" data-act="writings">내 글 모음</button>
          <button class="btn ${doneToday ? "" : "primary"} big" data-act="write">✍ ${doneToday ? "한 세트 더" : "오늘의 쓰기 시작"}</button></div>
      </div>
    </section>`;
  }
  // ── 오늘의 말하기 ──
  function speakingCard() {
    const list = S.speakingOf(pid);
    const doneToday = list.some((s) => s.date === today());
    return `<section class="panel wcard ${doneToday ? "done" : ""}">
      <p class="eyebrow">오늘의 말하기 · 약 12분 · ${list.length}세트 완료</p>
      <h2>${doneToday ? "✓ 오늘의 말하기를 마쳤어요" : "사진 · Read, Then Speak · Interactive Speaking"}</h2>
      <p class="muted">준비 20초 → 90초 × 2 → 질문 듣고 35초 × 6 → 다시 듣기·침묵 분석·따라 말하기. 조용한 곳에서 해 주세요.</p>
      <div class="row"><button class="btn ${doneToday ? "" : "primary"} big" data-act="speak">🎙 ${doneToday ? "한 세트 더" : "오늘의 말하기 시작"}</button></div>
    </section>`;
  }
  function runSpeaking() { gate(["speaking"], runSpeaking0); }
  function runSpeaking0() {
    view(`<main class="wrap drill-wrap wide"><div id="stage"></div></main>`);
    DET.speaking.run(app.querySelector("#stage"), { pid, transcribe: !!S.settings().transcribe, onDone: (set) => speakingDone(set), onQuit: () => home() });
  }
  function speakingDone(set) {
    const all = S.speakingOf(pid);
    const recs = set.items.filter((a) => a.rec);
    const spoke = recs.reduce((a, x) => a + x.rec.speakingMs, 0);
    const limit = recs.reduce((a, x) => a + x.limit, 0);
    const longest = recs.reduce((a, x) => Math.max(a, x.rec.longestPauseMs), 0);
    const prev = all.filter((s) => s.id !== set.id).pop() || null;
    const ratio = (s) => { const r = s.items.filter((a) => a.rec); const l = r.reduce((a, x) => a + x.limit, 0); return l ? r.reduce((a, x) => a + x.rec.speakingMs, 0) / l : 0; };
    let msg = "첫 말하기 세트를 마쳤어요. 내 목소리로 영어를 말해 본 것 자체가 큰 걸음입니다.";
    if (prev && recs.length) { const d = Math.round((ratio(set) - ratio(prev)) * 100); msg = d > 0 ? `지난번보다 말한 시간이 ${d}%p 늘었어요. 침묵이 줄고 있어요.` : "오늘도 끝까지 말했어요. 응급 문장으로 멈춤을 조금씩 줄여 봐요."; }
    view(`${topbar("writings")}
      <main class="wrap"><section class="panel center-text finish">
        <p class="eyebrow">오늘의 말하기</p><h1>잘 말했어요</h1><p class="muted">${esc(msg)}</p>
        <div class="score-row">
          <div class="score"><b>${limit ? Math.round((spoke / limit) * 100) : "-"}<small>%</small></b><span>말한 시간 비율</span></div>
          <div class="score"><b>${recs.length ? (longest / 1000).toFixed(1) : "-"}<small>초</small></b><span>가장 긴 침묵</span></div>
          <div class="score"><b>${all.length}<small>세트</small></b><span>지금까지</span></div>
        </div>
        <div class="row center"><button class="btn" data-act="writings">내 글·말 모음</button><button class="btn primary" data-act="home" autofocus>처음으로</button></div>
      </section></main>`, nav, { Enter: home });
  }
  function runWriting() { gate(["writing"], runWriting0); }
  function runWriting0() {
    view(`<main class="wrap drill-wrap wide"><div id="stage"></div></main>`);
    DET.writing.run(app.querySelector("#stage"), { pid, onDone: (set) => writingDone(set), onQuit: () => home() });
  }
  function writingDone(set) {
    const all = S.writingOf(pid);
    const prev = all.filter((w) => w.id !== set.id).pop() || null;
    const q1 = (s) => (s.answers.find((a) => a.kind === "q1") || { words: 0 }).words;
    const wpm = (s) => { const w = s.answers.map((a) => a.wpm).filter(Boolean); return w.length ? Math.round(w.reduce((a, b) => a + b, 0) / w.length) : null; };
    const cur = { words: q1(set), wpm: wpm(set) };
    let msg = "첫 쓰기 세트를 마쳤어요. 꾸준히 쓰는 습관이 가장 큰 실력입니다.";
    if (prev) {
      const dW = cur.words - q1(prev);
      msg = dW > 0 ? `5분 답이 지난번보다 ${dW}단어 늘었어요. 생각을 더 펼칠 수 있게 되었어요.` : "지난번만큼 성실하게 썼어요. 점검에서 나온 한 가지만 다음에 고쳐 봐요.";
    }
    view(`${topbar("writings")}
      <main class="wrap">
        <section class="panel center-text finish">
          <p class="eyebrow">오늘의 쓰기</p>
          <h1>잘 썼어요</h1>
          <p class="muted">${esc(msg)}</p>
          <div class="score-row">
            <div class="score"><b>${cur.words}<small>단어</small></b><span>5분 답 (목표 ${DET.writing.TARGET.q1}+)</span></div>
            <div class="score"><b>${cur.wpm || "-"}<small> WPM</small></b><span>쓰기 속도 (목표 ${C.targetWpm})</span></div>
            <div class="score"><b>${all.length}<small>세트</small></b><span>지금까지</span></div>
          </div>
          <div class="row center"><button class="btn" data-act="writings">내 글 모음</button><button class="btn primary" data-act="home" autofocus>처음으로</button></div>
        </section>
      </main>`, nav, { Enter: home });
  }
  function writings() {
    const list = S.writingOf(pid).slice().reverse();
    const sp = S.speakingOf(pid).slice().reverse();
    view(`${topbar("writings")}
      <main class="wrap">
        <h1>내 글·말 모음 <small>쓰기 ${list.length}세트 · 말하기 ${sp.length}세트</small></h1>
        <p class="muted">지난 기록과 비교하며 자란 점을 찾아보세요. 같은 주제·문제를 다시 하면 점검 화면에 지난번 글·녹음이 함께 나와요.</p>
        <h2 class="section-title">쓰기</h2>
        ${list.length ? list.map(DET.writing.setHtml).join("") : `<section class="panel"><p class="muted">아직 쓴 글이 없어요. 첫 화면의 「오늘의 쓰기」로 시작해 보세요.</p></section>`}
        <h2 class="section-title">말하기 <small>녹음은 점검 화면에서 다시 들을 수 있어요(이 기기에 최근 ${ET.audioStore.MAX}개 보관)</small></h2>
        ${sp.length ? sp.map(DET.speaking.setHtml).join("") : `<section class="panel"><p class="muted">아직 말하기 기록이 없어요.</p></section>`}
      </main>`, Object.assign({}, nav, { write: () => runWriting(), speak: () => runSpeaking() }));
  }

  // ── 한 회 진행 ──
  function runType(type, mode) {
    const runner = runners[type];
    if (!runner) return toast("이 유형은 곧 열려요.");
    if (DET.lazy && !DET.lazy.ready(type)) return gate([type], () => runType(type, mode));
    view(`<main class="wrap drill-wrap"><div id="stage"></div></main>`);
    runner.run(app.querySelector("#stage"), {
      pid,
      onFinish: (r) => { const prev = save(r, mode); result(r, mode, prev); },
      onQuit: (r) => { if (r) { save(r, "quit"); toast(`푼 ${r.n}문제는 기록했어요.`); } home(); }
    });
  }

  // 답 기록: 문제별 간격 반복 상태 + 하루 통계 + 회차 기록. 지난 회차(비교용)를 돌려줍니다.
  function save(r, mode) {
    const t = today();
    const runner = runners[r.type];
    const items = S.itemsOf(pid);
    r.answers.forEach((a) => { const k = runner.KEY(a.item); items[k] = ET.srs.answer(items[k], a.ok, t); });
    S.saveItems(pid, items);
    DET.wordbook.collect(pid, r); // 틀리거나 힌트 쓴 단어·문장을 단어장에 모음(2026-11-30)
    S.addDay(pid, t, r.type, { n: r.n, ok: r.ok, msSum: r.msSum });
    const prev = sessions().filter((s) => s.type === r.type && s.mode !== "quit").pop() || null;
    S.addSession(pid, Object.assign({ date: t, at: new Date().toISOString(), type: r.type, mode, n: r.n, ok: r.ok, ms: Math.round(r.ms), lv: r.lv }, r.wpm ? { wpm: r.wpm } : {}));
    return prev;
  }

  // ── 결과 ──
  function result(r, mode, prev) {
    const T = C.types[r.type];
    const acc = pct(r.ok, r.n);
    const pr = ET.praise.pick({ acc, ms: r.ms }, prev && { acc: pct(prev.ok, prev.n), ms: prev.ms }, T.name);
    const nextType = mode === "today" ? readyTypes().find((t) => !doneToday(t)) : mode === "set" ? nextSet() : null;
    const lvRow = [1, 2, 3].filter((l) => r.lv[l][0]).map((l) => `${C.levels[l]} ${r.lv[l][1]}/${r.lv[l][0]}`).join(" · ");
    const goOn = mode === "today"
      ? (nextType ? () => runType(nextType, "today") : () => todayDone())
      : mode === "set" ? (nextType ? () => runType(nextType, "set") : () => setsDone())
      : () => runType(r.type, "free");

    view(`${topbar()}
      <main class="wrap">
        <section class="panel">
          <p class="eyebrow">${esc(T.name)} 결과</p>
          <div class="score-row">
            <div class="score"><b>${r.ok}<small>/${r.n}${r.unit ? r.unit : ""}</small></b><span>정답 (${acc}%)</span></div>
            <div class="score"><b>${sec(r.ms)}<small>초</small></b><span>${r.msLabel || "평균 반응 시간"}</span></div>
            ${r.wpm ? `<div class="score"><b>${r.wpm}<small> WPM</small></b><span>타자 속도 (목표 ${C.targetWpm})</span></div>` : ""}
            <div class="score"><b class="lv">${lvRow || "-"}</b><span>난이도별</span></div>
          </div>
          <div class="praise"><span class="em">${pr.emoji}</span><div><h2>${esc(pr.title)}</h2><p>${esc(pr.message)}</p>${pr.extra ? `<p class="accent">${esc(pr.extra)}</p>` : ""}</div></div>
        </section>
        <section class="panel">${runners[r.type].reviewHtml(r)}</section>
        <div class="row end sticky-actions">
          <button class="btn ghost" data-act="home">처음으로</button>
          <button class="btn primary big" data-act="go" autofocus>${mode === "today" || mode === "set" ? (nextType ? `다음: ${esc(C.types[nextType].name)}` : mode === "set" ? "오늘의 세트 마치기" : "오늘의 훈련 마치기") : "한 번 더"} <kbd>Enter</kbd></button>
        </div>
      </main>`, { ...nav, go: goOn }, { Enter: goOn });
    if (runners[r.type].afterReview) runners[r.type].afterReview(app, r);
  }

  // ── 실전 모의고사(2026-12-02): 화면·흐름은 mock.js, 기록 저장은 훈련과 같은 save(mode "mock") ──
  // ── 선생님 진도 보기(2026-12-02): 화면은 js/cloud.js ──
  function teacherPage() {
    view(`${topbar("settings")}<main class="wrap"><div id="stage"></div></main>`, nav);
    DET.cloud.teacher.mount(app.querySelector("#stage"), { back: () => gate(["all"], settings) });
  }
  function mockPage() {
    view(`${topbar()}<main class="wrap"><div id="stage"></div></main>`, nav);
    DET.mock.mount(app.querySelector("#stage"), { pid, save: (r) => save(r, "mock"), onHome: home });
  }

  // ── 단어장(2026-11-30) ──
  function words() {
    view(`${topbar("words")}<main class="wrap"><div id="stage"></div></main>`, nav);
    DET.wordbook.mount(app.querySelector("#stage"), { pid, onHome: home });
  }

  // ── 오늘은 여기까지 ──
  function todayDone() {
    const d = S.daysOf(pid)[today()] || {};
    const tomorrow = addDays(today(), 1);
    const st = S.itemsOf(pid);
    const dueTomorrow = Object.values(st).filter((s) => s.due && s.due <= tomorrow).length;
    const soon = C.order.filter((t) => !C.types[t].ready).map((t) => C.types[t].name);
    const rows = Object.keys(d).map((t) => `<li><span>${esc(C.types[t].name)}</span><span>${d[t].ok}/${d[t].n} · ${pct(d[t].ok, d[t].n)}% · 평균 ${sec(d[t].msSum / d[t].n)}초</span></li>`).join("");
    view(`${topbar()}
      <main class="wrap">
        <section class="panel center-text finish">
          <p class="eyebrow">오늘의 훈련</p>
          <h1>오늘은 여기까지</h1>
          <p class="muted">수고하셨습니다. 오늘 심은 작은 성실함이 내일의 실력이 됩니다.</p>
          <p class="verse">“지극히 작은 것에 충성된 자는 큰 것에도 충성되고” — 누가복음 16:10</p>
          <ul class="today-list">${rows}</ul>
          <p class="muted">내일 복습할 문제 <b class="accent">${dueTomorrow}개</b>${soon.length ? ` · ${soon.join(", ")}은(는) 곧 열려요` : ""}</p>
          ${(() => { const w = DET.wordbook.summary(pid); return w.live ? `<p class="muted">단어장에 연습할 단어·문장 <b class="accent">${w.live}개</b>가 모였어요. 짧게 한 번 익혀 볼까요?</p>` : ""; })()}
          <div class="row center"><button class="btn" data-act="words">📒 단어장</button><button class="btn" data-act="stats">기록 보기</button><button class="btn primary" data-act="home" autofocus>처음으로</button></div>
        </section>
      </main>`, nav, { Enter: home });
  }

  // ── 기록 ──
  function chart(type) {
    const days = S.daysOf(pid);
    const W = 640, H = 200, P = 28, n = 14, bw = (W - P * 2) / n;
    const y = (acc) => H - P - (acc / 100) * (H - P * 2);
    let bars = "";
    for (let i = n - 1; i >= 0; i--) {
      const d = addDays(today(), -i);
      const r = days[d] && days[d][type];
      const x = P + (n - 1 - i) * bw;
      if (r && r.n) {
        const a = pct(r.ok, r.n);
        bars += `<rect x="${x + 6}" y="${y(a)}" width="${bw - 12}" height="${H - P - y(a)}" class="bar"><title>${d} ${a}% (${r.ok}/${r.n})</title></rect>`;
      }
      if (i % 2 === 0) bars += `<text x="${x + bw / 2}" y="${H - 8}" class="ax" text-anchor="middle">${d.slice(5).replace("-", "/")}</text>`;
    }
    const tAcc = DET.score.accFor(DET.score.target(pid));
    const ty = y(tAcc);
    return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="최근 14일 정답률">
      <line x1="${P}" y1="${H - P}" x2="${W - P}" y2="${H - P}" class="base"/>
      <line x1="${P}" y1="${ty}" x2="${W - P}" y2="${ty}" class="target"/>
      <text x="${W - P}" y="${ty - 6}" class="tl" text-anchor="end">목표 ${DET.score.target(pid)} 기준 ${tAcc}%</text>
      ${bars}</svg>`;
  }
  function stats() {
    const st = streak();
    const totalDays = Object.keys(S.daysOf(pid)).length;
    const items = S.itemsOf(pid);
    const t = today();

    const block = (type) => {
      const T = C.types[type];
      if (!T.ready || !runners[type]) return `<section class="panel soon"><h2>${esc(T.name)} <small>${esc(T.ko)}</small></h2><p class="muted">다음 단계에서 열려요.</p></section>`;
      const R = runners[type];
      const all = R.items();
      const s7 = typeStats(type, 7), s30 = typeStats(type, 30), rc = reviewCounts(type);
      const lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
      sessions().filter((s) => s.type === type).slice(-30).forEach((s) => [1, 2, 3].forEach((l) => { lv[l][0] += s.lv[l][0]; lv[l][1] += s.lv[l][1]; }));
      const notes = all.filter((it) => ET.srs.inReview(items[R.KEY(it)]))
        .sort((a, b) => items[R.KEY(a)].due.localeCompare(items[R.KEY(b)].due));
      return `<section class="panel">
        <h2>${esc(T.name)} <small>${esc(T.ko)}</small></h2>
        <div class="score-row">
          <div class="score"><b>${s7.n ? s7.acc + "%" : "-"}</b><span>최근 7일 정답률</span></div>
          <div class="score"><b>${s30.n ? s30.acc + "%" : "-"}</b><span>최근 30일</span></div>
          <div class="score"><b>${s7.n ? sec(s7.ms) + "초" : "-"}</b><span>${R.speedLabel || "평균 반응(7일)"}</span></div>
          <div class="score"><b>${rc.seen}<small>/${all.length}</small></b><span>만나 본 문제</span></div>
          ${R.hasWpm ? (() => {
            const w = sessions().filter((s) => s.type === type && s.wpm && s.date >= addDays(today(), -6)).map((s) => s.wpm);
            const avg = w.length ? Math.round(w.reduce((a, b) => a + b, 0) / w.length) : null;
            return `<div class="score"><b>${avg !== null ? avg : "-"}<small> WPM</small></b><span>타자 속도(7일) · 목표 ${C.targetWpm}</span></div>`;
          })() : ""}
        </div>
        ${R.statsHtml ? R.statsHtml(pid) : ""}
        <p class="mini">난이도별(최근 30회): ${[1, 2, 3].map((l) => `${C.levels[l]} ${lv[l][0] ? pct(lv[l][1], lv[l][0]) + "%" : "-"}`).join(" · ")}
          &nbsp;|&nbsp; 복습: 오늘 <b class="accent">${rc.due}</b> · 기다리는 중 ${rc.waiting} · 익힘 ${rc.mastered}</p>
        ${chart(type)}
        <p class="mini muted">목표선 = 목표 ${DET.score.target(pid)}점에 필요한 전체 정답률 어림(60 + 90×정답률). 어려운 문제일수록 점수에 크게 반영돼요.</p>
        <details ${notes.length ? "open" : ""}><summary>오답 노트 ${notes.length}개 <small>(1·3·7일 뒤 다시 나와요)</small></summary>
          ${notes.length ? `<ul class="review">${notes.map((it) => {
            const s = items[R.KEY(it)];
            return `<li class="fix ${type === "rs" ? "" : "sent"}">${R.noteHtml(it)}
              <span class="meta">${s.due <= t ? "오늘 복습" : s.due.slice(5).replace("-", "/") + " 복습"} · 틀림 ${s.wrong}회</span></li>`;
          }).join("")}</ul>` : `<p class="muted">지금 복습할 단어가 없어요.</p>`}
        </details>
      </section>`;
    };

    view(`${topbar("stats")}
      <main class="wrap">
        ${DET.score.panelHtml(pid)}
        ${DET.official.html(pid)}
        ${DET.mock.statsHtml(pid)}
        <div class="score-row top">
          <div class="score"><b>${st}<small>일</small></b><span>연속 훈련</span></div>
          <div class="score"><b>${totalDays}<small>일</small></b><span>훈련한 날</span></div>
          <div class="score"><b>${C.goal}</b><span>목표 점수</span></div>
        </div>
        ${allTypes().map(block).join("")}
        ${writingStats()}
        ${speakingStats()}
      </main>`, Object.assign({}, nav, { fresh: (b) => freshPage(b.dataset.type, b.dataset.id) }));
    DET.official.bind(app, pid, stats);
    const sel = app.querySelector('[data-role="target"]');
    if (sel) sel.addEventListener("change", () => {
      S.updateProfile(pid, { target: +sel.value });
      toast(`목표를 ${sel.value}점으로 바꿨어요. 문제 난이도와 목표선이 이에 맞춰져요.`);
      stats();
    });
  }
  // 새 문항 검수(2026-12-22, 관리자): 기록 화면의 검수 목록에서 열어 차례로 봄
  function freshPage(type, id) {
    const R = runners[type] || { sp: DET.speaking, wr: DET.writing }[type], all = R.items(); // 말하기·쓰기는 점수 유형이 아니라 runners에 없음
    const it = all.find((x) => x.id === id);
    const next = () => { // 이 세트 뒤에서부터 돌아가며 아직 검수하지 않은 세트
      const i = all.indexOf(it);
      return all.slice(i + 1).concat(all.slice(0, i)).find((x) => R.isFresh(x.id));
    };
    view(`${topbar("stats")}
      <main class="wrap">
        <div class="row"><button class="btn ghost" data-act="stats">← 기록으로</button></div>
        <section class="panel">${R.checkHtml(it)}</section>
        <div class="row end"><button class="btn ghost" data-act="stats">기록으로</button><button class="btn primary" data-act="next">다음 검수할 세트 →</button></div>
      </main>`, Object.assign({}, nav, { next: () => { const n = next(); if (n) freshPage(type, n.id); else { toast("남은 새 세트가 없어요. 검수를 모두 마쳤어요. 👏"); stats(); } } }));
    if (R.afterReview) R.afterReview(app);
  }
  function speakingStats() {
    const list = S.speakingOf(pid);
    if (!list.length) return `<section class="panel soon"><h2>말하기 <small>사진 · Read, Then Speak · Interactive Speaking</small></h2><p class="muted">아직 말하기 기록이 없어요.</p>${DET.speaking.statsHtml()}</section>`;
    const recent = list.slice(-5);
    const recs = [].concat(...recent.map((s) => s.items.filter((a) => a.rec)));
    const ratio = (arr) => { const l = arr.reduce((a, x) => a + x.limit, 0); return l ? Math.round((arr.reduce((a, x) => a + x.rec.speakingMs, 0) / l) * 100) : null; };
    const pauseAvg = recs.length ? (recs.reduce((a, x) => a + x.rec.longestPauseMs, 0) / recs.length / 1000).toFixed(1) : null;
    const selfs = recent.map((s) => s.self).filter(Boolean);
    const selfAvg = DET.speaking.CRITERIA.map((c) => { const v = selfs.map((s) => s[c.key]).filter(Boolean); return `${c.name.split(" (")[0]} ${v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : "-"}`; }).join(" · ");
    return `<section class="panel">
      <h2>말하기 <small>최근 5세트</small></h2>
      <div class="score-row">
        <div class="score"><b>${list.length}<small>세트</small></b><span>모두 한 세트</span></div>
        <div class="score"><b>${ratio(recs.filter((a) => a.limit >= 60000)) ?? "-"}<small>%</small></b><span>90초 과제 말한 시간</span></div>
        <div class="score"><b>${ratio(recs.filter((a) => a.limit < 60000)) ?? "-"}<small>%</small></b><span>35초 과제 말한 시간</span></div>
        <div class="score"><b>${pauseAvg ?? "-"}<small>초</small></b><span>가장 긴 침묵 평균 (3초 아래로)</span></div>
      </div>
      <p class="mini">자기평가 평균(1~5): ${esc(selfAvg)}</p>
      ${DET.speaking.statsHtml()}
    </section>`;
  }
  function writingStats() {
    const list = S.writingOf(pid);
    if (!list.length) return `<section class="panel soon"><h2>쓰기 <small>사진 묘사 · Interactive Writing</small></h2><p class="muted">아직 쓴 글이 없어요.</p>${DET.writing.statsHtml()}</section>`;
    const recent = list.slice(-5);
    const avg = (arr) => (arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : null);
    const q1w = avg(recent.map((s) => (s.answers.find((a) => a.kind === "q1") || {}).words).filter((x) => x !== undefined));
    const ph = avg([].concat(...recent.map((s) => s.answers.filter((a) => a.kind === "photo").map((a) => a.words))));
    const wpm = avg([].concat(...recent.map((s) => s.answers.map((a) => a.wpm).filter(Boolean))));
    const selfs = recent.map((s) => s.self).filter(Boolean);
    const selfAvg = DET.writing.CRITERIA.map((c) => { const v = selfs.map((s) => s[c.key]).filter(Boolean); return `${c.name.split(" (")[0]} ${v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : "-"}`; }).join(" · ");
    return `<section class="panel">
      <h2>쓰기 <small>최근 5세트</small></h2>
      <div class="score-row">
        <div class="score"><b>${list.length}<small>세트</small></b><span>모두 쓴 세트</span></div>
        <div class="score"><b>${q1w ?? "-"}<small>단어</small></b><span>5분 답 평균 (목표 ${DET.writing.TARGET.q1}+)</span></div>
        <div class="score"><b>${ph ?? "-"}<small>단어</small></b><span>사진 묘사 평균 (목표 ${DET.writing.TARGET.photo}+)</span></div>
        <div class="score"><b>${wpm ?? "-"}<small> WPM</small></b><span>쓰기 속도 · 목표 ${C.targetWpm}</span></div>
      </div>
      <p class="mini">자기평가 평균(1~5): ${esc(selfAvg)}</p>
      <div class="row"><button class="btn" data-act="writings">내 글 모음 보기</button></div>
      ${DET.writing.statsHtml()}
    </section>`;
  }

  // ── 설정 ──
  function settings() {
    const list = S.profiles();
    const pack = DET.packs.readSelect;
    view(`${topbar("settings")}
      <main class="wrap">
        <section class="panel">
          <h2>사용자</h2>
          <ul class="plist">${list.map((p) => `<li><span>${esc(p.avatar)} ${esc(p.nickname)} ${p.role === "admin" ? "<small>관리자</small>" : ""}</span>
            ${p.role === "admin" ? "" : `<button class="btn ghost small" data-act="del" data-id="${p.id}">삭제</button>`}</li>`).join("")}</ul>
          <div class="row"><button class="btn" data-act="add">＋ 사용자 추가</button>${S.hasAdmin() ? `<button class="btn ghost" data-act="pin">관리자 PIN 바꾸기</button>` : ""}</div>
        </section>
        <section class="panel">
          <h2>학급코드 <small>${DET.classGate.needed() ? `켜짐 · ${esc(DET.classCode.setAt || "")} 설정` : "꺼짐 — 누구나 시작"}</small></h2>
          <p class="muted">학급코드를 정하면 학생은 기기마다 처음 한 번 코드를 넣어야 공부를 시작할 수 있어요. 같이 쓰는 기기에서 학생을 더할 때도 학급코드로 돼요.</p>
          ${S.hasAdmin()
            ? `<div class="row"><button class="btn" data-act="setclass">학급코드 정하기·바꾸기</button>${DET.classGate.needed() ? `<button class="btn ghost" data-act="offclass">학급코드 끄기</button>` : ""}</div>
               <p class="mini muted">정하면 <b>classcode.js</b> 파일이 다운로드 폴더에 저장돼요 → <b>배포하기.bat</b>을 더블클릭하면 자동으로 적용되고 웹에 올라가요(1~2분 뒤 학생 기기에 적용).</p>`
            : `<p class="mini muted">학급코드는 관리자(선생님·부모님)로 시작한 기기에서 정할 수 있어요.</p>`}
        </section>
        <section class="panel">
          <h2>말하기 설정</h2>
          <label class="toggle"><input type="checkbox" data-role="transcribe" ${S.settings().transcribe ? "checked" : ""} ${ET.recorder.canTranscribe ? "" : "disabled"}>
            <span><b>받아쓰기 켜기</b> — 말한 내용을 글로 바꿔 단어 수·반복 단어·첨삭 문구 복사까지 해요.
            <br><small>${ET.recorder.canTranscribe ? "⚠ 켜면 목소리가 크롬(구글)·엣지(마이크로소프트)의 음성 인식 서버로 보내져요. 끄면 녹음과 침묵 분석은 이 기기 안에서만 해요." : "이 브라우저는 받아쓰기를 지원하지 않아요(크롬·엣지에서 가능)."}</small></span></label>
          <p class="mini muted">녹음 파일은 이 기기 브라우저에 사용자마다 최근 ${ET.audioStore.MAX}개만 보관하고, 기록 백업 파일에는 들어가지 않아요.</p>
        </section>
        ${DET.cloud ? DET.cloud.panel(pid) : ""}
        <section class="panel">
          <h2>기록 백업</h2>
          <p class="muted">기록은 이 기기의 브라우저에만 있어요. 가끔 파일로 내보내 두면, 다른 기기로 옮기거나 되살릴 수 있어요.</p>
          <div class="row"><button class="btn" data-act="export">기록 파일로 내보내기</button>
            <label class="btn ghost">파일에서 가져오기<input type="file" accept="application/json,.json" hidden data-role="import"></label></div>
        </section>
        <section class="panel">
          <h2>앱 정보</h2>
          <p class="muted">문제 기준: 공식 Question Guide 2026<br>
            Read and Select ${pack.version}판 (진짜 ${pack.real.length} · 가짜 ${pack.fake.length}) · Fill in the Blanks ${DET.packs.fillBlanks.version}판 (${DET.packs.fillBlanks.items.length}문장)
            · Read and Complete ${DET.packs.readComplete.version}판 (${DET.packs.readComplete.items.length}문단)
            · Listen and Type ${DET.packs.listenType.version}판 (${DET.packs.listenType.items.length}문장)<br>
            Interactive Reading ${DET.packs.interactiveReading.version}판 (${DET.packs.interactiveReading.items.length}세트) · Interactive Listening ${DET.packs.interactiveListening ? `${DET.packs.interactiveListening.version}판 (${DET.packs.interactiveListening.items.length}세트)` : "-"}<br>
            🗣 대화 두 목소리: ${esc(ET.speech.pairName())}<br>
            🔊 듣기 목소리: ${esc(ET.speech.voiceName())}<br>
            문제는 교재를 옮기지 않고 형식만 참고해 새로 지었습니다.</p>
        </section>
      </main>`, {
      ...nav,
      ...(DET.cloud ? DET.cloud.actions(pid, settings, teacherPage) : {}),
      add: () => addProfile(settings),
      del: async (b) => {
        const p = S.profile(b.dataset.id);
        if (!(await verify(`「${p.nickname}」 님과 그 기록을 모두 지웁니다.`))) return;
        if (!(await confirmBox("정말 지울까요?", `「${p.nickname}」 님의 기록은 되돌릴 수 없어요. 먼저 내보내기를 해 두면 안전해요.`, "지우기"))) return;
        if (DET.cloud) DET.cloud.forget(p.id);
        S.removeProfile(p.id);
        try { await ET.audioStore.removeOwner("det", p.id); } catch (err) { /* 녹음 보관함이 없으면 무시 */ }
        if (pid === p.id) pid = S.profiles()[0].id;
        toast("지웠어요."); settings();
      },
      pin: async () => {
        const old = await askPin("지금 PIN을 넣어 주세요.");
        if (old === null) return;
        if (!(await S.checkPin(old))) return toast("PIN이 맞지 않아요.");
        const v = await modal({ title: "새 PIN", fields: [{ label: "새 PIN (숫자 4자리)", type: "password", numeric: true, maxlength: 4 }], ok: "바꾸기" });
        if (!v) return;
        if (!/^\d{4}$/.test(v[0])) return toast("PIN은 숫자 4자리예요.");
        await S.changePin(v[0]); toast("PIN을 바꿨어요.");
      },
      setclass: async () => {
        if (!(await verify("학급코드를 정하려면 관리자 PIN이 필요해요."))) return;
        const v = await modal({ title: "새 학급코드", message: "학생들에게 알려 줄 코드예요(4글자 이상, 대소문자는 구분하지 않아요). 이전 코드는 쓸 수 없게 돼요.",
          fields: [{ label: "학급코드", type: "password" }, { label: "한 번 더", type: "password" }], ok: "만들기" });
        if (!v) return;
        if (DET.classGate.norm(v[0]).length < 4) return toast("학급코드는 4글자 이상으로 정해 주세요.");
        if (DET.classGate.norm(v[0]) !== DET.classGate.norm(v[1])) return toast("두 코드가 서로 달라요.");
        await DET.classGate.makeFile(v[0]);
        modal({ title: "학급코드 파일을 만들었어요", message: "다운로드 폴더에 classcode.js가 저장됐어요. 이제 DET TOEIC 폴더의 「배포하기.bat」을 더블클릭하면 자동으로 적용되고 웹에 올라가요. 학생들에게는 코드만 알려 주세요(코드 원문은 어디에도 저장되지 않아요).", ok: "알겠어요", cancel: "" });
      },
      offclass: async () => {
        if (!(await verify("학급코드를 끄려면 관리자 PIN이 필요해요."))) return;
        if (!(await confirmBox("학급코드를 끌까요?", "끄면 웹 주소를 아는 누구나 공부를 시작할 수 있어요. 파일을 받은 뒤 배포하기.bat을 실행하면 적용돼요.", "끄기"))) return;
        DET.classGate.offFile();
        toast("classcode.js를 내려받았어요. 배포하기.bat을 실행해 주세요.");
      },
      export: () => {
        const blob = new Blob([JSON.stringify(S.exportAll(), null, 1)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `DET훈련-기록-${today()}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      }
    });
    const tr = app.querySelector('[data-role="transcribe"]');
    if (tr) tr.addEventListener("change", () => { S.saveSettings({ transcribe: tr.checked }); toast(tr.checked ? "받아쓰기를 켰어요." : "받아쓰기를 껐어요."); });
    app.querySelector('[data-role="import"]').addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      let obj;
      try { obj = JSON.parse(await file.text()); } catch (err) { return toast("읽을 수 없는 파일이에요."); }
      if (!S.isBackup(obj)) return toast("Ascend DET 기록 파일이 아니에요.");
      const okToImport = await verify("가져오면 이 기기의 기록이 파일 내용으로 바뀌어요.");
      if (!okToImport) return;
      S.importAll(obj);
      pid = S.profiles()[0] ? S.profiles()[0].id : null;
      toast("기록을 가져왔어요."); profiles();
    });
  }

  // ── 시작: (처음 설정 전) 학급코드 → 처음 설정 → 사용자 고르기(열 때마다, 고를 때 학급코드·PIN 확인) ──
  // 첫 화면을 그린 뒤 쉬는 틈에 큰 문제은행을 미리 읽어 둠. 쓰기 문제은행이 오면 첫 화면의 주제 줄을 채움
  let prefetched = false;
  function startPrefetch() {
    if (prefetched || !DET.lazy) return;
    prefetched = true;
    DET.lazy.prefetch((n) => { if (n === "writing" && screen === "home" && dev() === "pc") home(); });
  }
  // 폴더블을 접었다 펴거나 화면을 돌리면 첫 화면 배치를 바꿈
  if (DET.onDevice) DET.onDevice(() => { if (screen === "home") home(); });
  function begin() {
    setTimeout(startPrefetch, 0);
    if (!S.isSetup()) {
      if (DET.classGate.needed() && !S.classOk(DET.classCode.v)) return classGateScreen();
      return setup();
    }
    profiles();
  }
  begin();
})();
