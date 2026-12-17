// 온라인 기록(2026-12-02) — DET 쪽 연결: 무엇을 어떻게 합칠지(spec), 선생님 요약, 연결 화면, 선생님 진도 화면
//  · 엔진은 core/sync.js(시험 내용 모름). 주소·공개 키는 data/sync-config.js.
//  · 학생: 설정 → 「온라인 기록 연결」에서 가입(가입 코드 + 닉네임 + PIN 4자리) 또는 이미 있는 계정 연결.
//    새 기기에서는 처음 화면·사용자 고르기의 「온라인 계정 불러오기」.
//  · 선생님: 관리자 사용자로 들어와 설정 → 「학생 진도 보기」(선생님 계정 비밀번호, 이 창을 연 동안만 기억)
(function () {
  const { esc, today, addDays, pct, toast, modal, confirmBox } = ET.ui;
  const S = DET.store;
  const C = DET.config;
  const CNT = ["seen", "right", "wrong"];

  // ── 합치는 방법(카드 결정: 셈은 더하고, 복습 날짜는 최근 답) ──
  const SPEC = {
    items: { kind: "map", counters: CNT, newer: "last" },
    days: { kind: "sum" },
    sessions: { kind: "list", cap: 300, id: (s) => (s.at ? `${s.at}|${s.type}|${s.mode}` : JSON.stringify(s)) },
    writing: { kind: "list", cap: 200 },
    speaking: { kind: "list", cap: 200 },
    sets: { kind: "list", cap: 200 },
    mocks: { kind: "list", cap: 30 },
    official: { kind: "list", cap: 100 }, // 공식 연습 시험 점수(2026-12-17, js/official.js)
    quick: { kind: "list", cap: 200, id: (x) => x.at || JSON.stringify(x) },
    wordbook: { kind: "obj", parts: { items: { kind: "map", counters: CNT, newer: "last" }, days: { kind: "sum" } } },
    examwords: { kind: "obj", parts: { items: { kind: "map", counters: CNT, newer: "last" }, days: { kind: "sum" }, recent: { kind: "list", cap: 30 } } }
  };

  // ── 선생님 화면용 요약(학생 기기에서 만들어 올림, 작게) ──
  function weekOf(days, from) {
    const by = {}; let n = 0, ok = 0, ms = 0; const active = new Set();
    Object.keys(days || {}).forEach((d) => {
      if (d < from) return;
      Object.keys(days[d]).forEach((t) => {
        const r = days[d][t];
        if (!r || !r.n) return;
        const b = (by[t] = by[t] || [0, 0]); b[0] += r.n; b[1] += r.ok;
        n += r.n; ok += r.ok; ms += r.msSum || 0; active.add(d);
      });
    });
    return { n, ok, min: Math.round(ms / 60000), days: active.size, by };
  }
  function summary(pid) {
    const days = S.daysOf(pid);
    const last = [Object.keys(days).sort().pop(), ...S.sessionsOf(pid).map((s) => s.date), ...S.writingOf(pid).map((w) => w.date), ...S.speakingOf(pid).map((w) => w.date)]
      .filter(Boolean).sort().pop() || null;
    let sc = null;
    try { sc = DET.score.summary(pid); } catch (e) { /* 점수는 없어도 됨 */ }
    const ew = S.examWordsOf(pid), wb = S.wordbookOf(pid);
    const ewItems = Object.values(ew.items);
    return {
      at: new Date().toISOString(), last,
      target: DET.score.target(pid),
      overall: sc ? sc.overall : null,
      areas: sc ? Object.fromEntries(Object.entries(sc.areas).map(([k, v]) => [k, v == null ? null : Math.round(v)])) : null,
      week: weekOf(days, addDays(today(), -6)),
      month: weekOf(days, addDays(today(), -29)),
      mocks: S.mocksOf(pid).slice(-3).map((m) => ({ date: m.date, mode: m.mode, overall: m.est ? m.est.overall : null, partial: !!m.partial })),
      writing: S.writingOf(pid).length, speaking: S.speakingOf(pid).length, quick: S.quickOf(pid).length,
      words: { seen: ewItems.length, mastered: ewItems.filter((x) => x.mastered).length, book: Object.keys(wb.items).length }
    };
  }

  // 확인용: localhost에서만, 설정 파일이 비어 있을 때 localStorage det.syncTest = {"url","key"}(가짜 서버 시험)
  function config() {
    const c = DET.syncConfig || {};
    if (c.url) return c;
    try {
      if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return JSON.parse(localStorage.getItem("det.syncTest")) || c;
    } catch (e) { /* 무시 */ }
    return c;
  }
  const sync = ET.createSync({
    app: "det", prefix: "det.", store: S, config: config(),
    spec: SPEC, profileSpec: ["avatar", "target"], summary
  });

  // ── 안내 문구 ──
  const ERR = {
    no_account: "그 닉네임의 온라인 계정이 없어요. 처음이라면 「가입하기」를 눌러 주세요.",
    wrong_pin: "PIN이 맞지 않아요.",
    locked: "PIN을 5번 틀려서 10분 동안 잠겼어요. 잠시 뒤 다시 해 주세요. 잊었다면 선생님께 PIN 초기화를 부탁해요.",
    wrong_code: "가입 코드가 맞지 않아요. 선생님께 다시 확인해 주세요.",
    taken: "이미 쓰는 닉네임이에요. 내 계정이라면 「이미 있는 계정 연결」을, 아니라면 다른 닉네임을 써 주세요.",
    bad_pin: "PIN은 숫자 4자리예요.", bad_nick: "닉네임은 1~12글자예요.",
    no_code: "선생님이 아직 가입 코드를 정하지 않았어요.",
    busy: "가입 시도가 너무 많았어요. 10분 뒤 다시 해 주세요.",
    teacher: "선생님 계정은 설정의 「학생 진도 보기」에서 써 주세요.",
    offline: "인터넷에 연결되어 있지 않아요. 연결한 뒤 다시 해 주세요.",
    auth: "연결이 끊겼어요. 다시 연결해 주세요.",
    not_ready: "온라인 기록이 아직 준비되지 않았어요."
  };
  const errMsg = (r) => ERR[r && (r.error || r.code)] || "서버와 연결하지 못했어요. 잠시 뒤 다시 해 주세요.";
  async function call(fn) { try { return await fn(); } catch (e) { return { error: e.code || "error" }; } }
  const hm = (iso) => { if (!iso) return "-"; const d = new Date(iso); return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };

  // ── ☁ 표시(위 막대) ──
  const LABEL = { busy: ["⟳", "기록을 맞추는 중이에요"], ok: ["☁", "온라인 기록과 맞췄어요"], offline: ["☁", "인터넷이 없어 이 기기에 저장 중이에요. 연결되면 올려요"],
    error: ["☁", "지금은 맞추지 못했어요. 잠시 뒤 다시 해요"], relink: ["☁", "온라인 계정에 다시 연결해 주세요(설정)"], idle: ["☁", "온라인 기록에 연결됨"] };
  function badge(pid) {
    if (!sync.ready || !pid || !sync.link(pid)) return "";
    const st = sync.status(pid), s = st ? st.s : "idle";
    const [icon, tip] = LABEL[s] || LABEL.idle;
    return `<span class="cloud-badge s-${s}" data-cloud="${esc(pid)}" title="${esc(tip)}" aria-label="${esc(tip)}">${icon}</span>`;
  }
  function statusLine(pid) {
    const L = sync.link(pid); if (!L) return "";
    const st = sync.status(pid), s = st ? st.s : "idle";
    return `${(LABEL[s] || LABEL.idle)[1]} · 마지막으로 맞춘 때 ${hm(L.last)}`;
  }
  let onChanged = null;
  sync.on((pid, st) => {
    document.querySelectorAll(`[data-cloud="${CSS.escape(pid)}"]`).forEach((el) => { const h = badge(pid); if (h) el.outerHTML = h; else el.remove(); });
    document.querySelectorAll(`[data-cloud-line="${CSS.escape(pid)}"]`).forEach((el) => { el.textContent = statusLine(pid); });
    if (st && st.s === "ok" && st.changed && onChanged) onChanged(pid);
  });

  // 사용자를 고르면 바로 맞춤
  function enter(pid) { sync.setCurrent(pid); if (sync.link(pid)) sync.sync(pid); }

  // ── 학생: 가입·연결·끊기 ──
  async function joinFlow(pid, done) {
    const p = S.profile(pid);
    const v = await modal({ title: "온라인 계정 가입", message: "선생님께 받은 가입 코드와 내가 정한 PIN(숫자 4자리)으로 가입해요. 실명 대신 닉네임을 써 주세요. PIN은 다른 기기에서 연결할 때 필요하니 꼭 기억해요.", ok: "가입하기", fields: [
      { label: "가입 코드", type: "password", maxlength: 40 },
      { label: "닉네임", value: p ? p.nickname : "", maxlength: 12 },
      { label: "PIN (숫자 4자리)", type: "password", numeric: true, maxlength: 4 },
      { label: "PIN 한 번 더", type: "password", numeric: true, maxlength: 4 }
    ] });
    if (!v) return;
    if (!/^\d{4}$/.test(v[2])) return toast(ERR.bad_pin);
    if (v[2] !== v[3]) return toast("두 PIN이 서로 달라요.");
    const r = await call(() => sync.join(pid, { code: v[0], nickname: v[1], pin: v[2], avatar: p && p.avatar }));
    if (r.error) return toast(errMsg(r));
    toast(`가입했어요! 「${r.nickname}」 계정에 이 기기 기록을 올려요.`);
    await sync.sync(pid);
    if (done) done();
  }
  async function linkFlow(pid, done) {
    const p = S.profile(pid);
    const v = await modal({ title: "이미 있는 계정 연결", message: "다른 기기에서 가입한 닉네임과 PIN을 넣어 주세요. 이 기기의 기록과 온라인 기록을 합쳐요(어느 쪽 공부도 사라지지 않아요).", ok: "연결하기", fields: [
      { label: "닉네임", value: p ? p.nickname : "", maxlength: 12 },
      { label: "PIN (숫자 4자리)", type: "password", numeric: true, maxlength: 4 }
    ] });
    if (!v) return;
    const r = await call(() => sync.login(pid, { nickname: v[0], pin: v[1] }));
    if (r.error) return toast(r.error === "wrong_pin" ? `${ERR.wrong_pin} (${r.left}번 더 틀리면 10분 잠겨요)` : errMsg(r));
    toast(`「${r.nickname}」 계정에 연결했어요. 기록을 합치는 중이에요.`);
    const res = await sync.sync(pid);
    if (res && res.ok) toast("기록을 합쳤어요.");
    if (done) done();
  }
  // 사용자를 새로 만든 직후: 온라인 계정도 만들지 묻기(2026-12-07) — 「사용자」와 「온라인 계정」이 따로라 헷갈리지 않게
  async function offerJoin(pid, done) {
    if (!sync.ready || sync.link(pid)) return done();
    const yes = await confirmBox("온라인 계정도 만들까요?",
      "만들어 두면 컴퓨터·핸드폰의 기록이 저절로 합쳐지고, 다른 기기에서 「☁ 온라인 계정 불러오기」로 이어서 할 수 있어요. 선생님께 받은 가입 코드가 필요해요. 나중에 설정 → 온라인 기록에서 해도 돼요.",
      "지금 가입하기");
    if (yes) await joinFlow(pid);
    done();
  }
  // 새 기기: 온라인 계정을 불러와 이 기기 사용자로 만들기(같은 닉네임이 있으면 그 사용자와 합침)
  async function loadAccount(onDone) {
    const v = await modal({ title: "온라인 계정 불러오기", message: "다른 기기에서 쓰던 닉네임과 PIN을 넣으면 그 기록을 이 기기로 가져와요.", ok: "불러오기", fields: [
      { label: "닉네임", maxlength: 12 },
      { label: "PIN (숫자 4자리)", type: "password", numeric: true, maxlength: 4 }
    ] });
    if (!v) return;
    const r = await call(() => sync.login(null, { nickname: v[0], pin: v[1] }));
    // 계정이 없을 때 = 대개 다른 기기에서 「사용자」만 만들고 온라인 가입은 안 한 경우(2026-12-07 사용자 피드백)
    if (r.error === "no_account") return modal({ title: "온라인 계정이 아직 없어요", cancel: "",
      message: `「${v[0]}」 이름의 온라인 계정이 없어요. 다른 기기에서 사용자만 만들고, 온라인 가입은 아직 안 했을 수 있어요. 처음 공부한 기기에서 그 사용자로 들어가 설정 → 온라인 기록 → 「처음이에요 — 가입하기」를 먼저 해 주세요. 그다음 이 기기에서 다시 불러오면 기록이 함께 와요.` });
    if (r.error) return toast(r.error === "wrong_pin" ? `${ERR.wrong_pin} (${r.left}번 더 틀리면 10분 잠겨요)` : errMsg(r));
    const n = r.nickname.trim().toLowerCase();
    let p = S.profiles().find((x) => x.nickname.trim().toLowerCase() === n && (!sync.link(x.id) || sync.link(x.id).id === r.id));
    if (!p) {
      const used = S.profiles().map((x) => x.avatar);
      p = S.addProfile({ nickname: S.nicknameTaken(r.nickname) ? r.nickname + "☁" : r.nickname, avatar: r.avatar || C.avatars.find((a) => !used.includes(a)) || C.avatars[0] });
    }
    sync.attach(p.id, r);
    toast("기록을 가져오는 중이에요…");
    const res = await sync.sync(p.id);
    toast(res && res.ok ? `「${r.nickname}」 님의 기록을 가져왔어요.` : "계정은 연결했어요. 인터넷이 되면 기록을 가져와요.");
    onDone(p.id);
  }

  // ── 설정 화면 칸 ──
  function panel(pid) {
    const p = S.profile(pid) || {};
    const isAdmin = p.role === "admin";
    if (!sync.ready) {
      return `<section class="panel"><h2>온라인 기록 <small>준비 전</small></h2>
        <p class="muted">선생님이 온라인 기록(Supabase)을 설정하면, 컴퓨터·핸드폰의 기록을 자동으로 합칠 수 있어요. 지금은 이 기기에만 저장돼요.</p></section>`;
    }
    const L = sync.link(pid);
    const teacherRow = isAdmin ? `<div class="row"><button class="btn" data-act="cloudTeacher">👩‍🏫 학생 진도 보기</button></div>
      <p class="mini muted">선생님 계정 닉네임·비밀번호로 열어요. 이 창을 닫으면 다시 물어요.</p>` : "";
    if (!L) {
      return `<section class="panel"><h2>온라인 기록 <small>연결 안 됨</small></h2>
        <p class="muted">온라인 계정(닉네임 + PIN 4자리)에 연결하면 컴퓨터·웹·핸드폰의 기록이 자동으로 합쳐지고, 선생님이 진도를 보실 수 있어요. 녹음 파일은 올리지 않아요.</p>
        <div class="row"><button class="btn primary" data-act="cloudJoin">처음이에요 — 가입하기</button><button class="btn" data-act="cloudLink">이미 있는 계정 연결</button></div>
        ${teacherRow}</section>`;
    }
    return `<section class="panel"><h2>온라인 기록 <small>☁ 「${esc(L.nickname)}」 계정에 연결됨</small></h2>
      <p class="muted" data-cloud-line="${esc(pid)}">${esc(statusLine(pid))}</p>
      <p class="mini muted">공부를 마칠 때·사용자를 고를 때·인터넷이 다시 연결될 때 저절로 맞춰요. 인터넷이 없을 때는 이 기기에 저장해 두었다가 나중에 올려요.</p>
      <div class="row"><button class="btn" data-act="cloudNow">지금 맞추기</button><button class="btn ghost" data-act="cloudOff">연결 끊기</button></div>
      ${teacherRow}</section>`;
  }
  function actions(pid, refresh, teacherPage) {
    return {
      cloudJoin: () => joinFlow(pid, refresh),
      cloudLink: () => linkFlow(pid, refresh),
      cloudNow: async () => {
        const r = await sync.sync(pid);
        toast(r && r.ok ? (r.changed ? "맞췄어요. 다른 기기의 기록을 가져왔어요." : "맞췄어요.") : errMsg(r));
        refresh();
      },
      cloudOff: async () => {
        if (!(await confirmBox("연결을 끊을까요?", "이 기기의 기록은 그대로 남아요. 온라인 기록도 지워지지 않고, 나중에 다시 연결하면 합쳐져요.", "끊기"))) return;
        await sync.unlink(pid); toast("연결을 끊었어요."); refresh();
      },
      cloudTeacher: () => teacherPage()
    };
  }

  // ── 선생님 진도 화면 ──
  let tToken = null; // 이 창을 연 동안만
  try { tToken = sessionStorage.getItem("det.teacherToken"); } catch (e) { /* 무시 */ }
  const keepToken = (t) => { tToken = t; try { t ? sessionStorage.setItem("det.teacherToken", t) : sessionStorage.removeItem("det.teacherToken"); } catch (e) { /* 무시 */ } };
  async function teacherLogin() {
    const v = await modal({ title: "선생님 확인", message: "Supabase에서 만든 선생님 계정의 닉네임과 비밀번호를 넣어 주세요.", ok: "열기", fields: [
      { label: "선생님 닉네임", maxlength: 20 }, { label: "비밀번호", type: "password", maxlength: 60 }
    ] });
    if (!v) return false;
    const r = await call(() => sync.teacher.login(v[0], v[1]));
    if (r.error) { toast(r.error === "wrong_pin" ? "비밀번호가 맞지 않아요." : errMsg(r)); return false; }
    if (r.role !== "teacher") { await call(() => sync.teacher.logout(r.token)); toast("선생님 계정이 아니에요."); return false; }
    keepToken(r.token);
    return true;
  }
  const TN = { rs: "RS", fb: "FB", rc: "RC", lt: "LT", ir: "IR", il: "IL" };
  const accTxt = (n, ok) => (n ? `${pct(ok, n)}%` : "-");

  async function teacherMount(root, ctx) {
    if (!tToken && !(await teacherLogin())) return ctx.back();
    root.innerHTML = `<p class="loading">학생 기록을 불러오는 중…</p>`;
    const r = await call(() => sync.teacher.list(tToken));
    if (r.error === "auth") { keepToken(null); return teacherMount(root, ctx); }
    if (r.error) { root.innerHTML = `<section class="panel"><p>${esc(errMsg(r))}</p><button class="btn" data-t="back">돌아가기</button></section>`; return wire(root, { back: ctx.back }); }
    const list = r.students || [];
    const row = (s) => {
      const m = s.summary || {}, w = m.week || {}, mo = (m.mocks || []).slice(-1)[0];
      const stale = !m.last || m.last < addDays(today(), -3);
      return `<tr>
        <td><b>${esc(s.avatar || "")} ${esc(s.nickname)}</b>${s.locked ? ` <small class="warn">잠김</small>` : ""}</td>
        <td class="${stale ? "warn" : ""}">${esc(m.last || "-")}</td>
        <td>${w.days || 0}일 · ${w.n || 0}문제 · ${accTxt(w.n, w.ok)}</td>
        <td>${m.overall != null ? `<b>${m.overall}</b> / ${m.target}` : "-"}</td>
        <td>${mo ? `${esc(mo.date.slice(5))} ${mo.overall != null ? mo.overall : "-"}${mo.partial ? "(일부)" : ""}` : "-"}</td>
        <td>${m.writing || 0} · ${m.speaking || 0}</td>
        <td><button class="btn small" data-t="detail" data-id="${esc(s.id)}">자세히</button></td></tr>`;
    };
    root.innerHTML = `<section class="panel">
        <div class="row between"><h1>학생 진도 <small>${list.length}명</small></h1>
          <div class="row"><button class="btn ghost" data-t="reload">새로 고침</button><button class="btn ghost" data-t="code">가입 코드 바꾸기</button><button class="btn ghost" data-t="out">선생님 나가기</button></div></div>
        <p class="mini muted">학생 기기가 기록을 맞출 때마다 새로워져요. 예상 점수는 앱 추정치(공식 점수 아님). 마지막 학습이 3일보다 오래되면 주황색.</p>
        ${list.length ? `<div class="tscroll"><table class="ttable">
          <thead><tr><th>학생</th><th>마지막 학습</th><th>최근 7일</th><th>예상 점수/목표</th><th>최근 모의고사</th><th>쓰기·말하기</th><th></th></tr></thead>
          <tbody>${list.map(row).join("")}</tbody></table></div>`
          : `<p class="muted">아직 가입한 학생이 없어요. 학생들에게 가입 코드를 알려 주면, 학생이 설정 → 온라인 기록 → 「가입하기」로 가입해요.</p>`}
      </section>`;
    wire(root, {
      reload: () => teacherMount(root, ctx),
      out: async () => { await call(() => sync.teacher.logout(tToken)); keepToken(null); toast("선생님 화면을 닫았어요."); ctx.back(); },
      code: async () => {
        const v = await modal({ title: "새 가입 코드", message: "학생이 온라인 계정을 만들 때 넣는 코드예요(4글자 이상, 대소문자 구분 없음). 이미 가입한 학생에게는 영향이 없어요.", ok: "바꾸기",
          fields: [{ label: "가입 코드", type: "password" }, { label: "한 번 더", type: "password" }] });
        if (!v) return;
        if (v[0].trim().length < 4) return toast("가입 코드는 4글자 이상이에요.");
        if (v[0].trim().toLowerCase() !== v[1].trim().toLowerCase()) return toast("두 코드가 서로 달라요.");
        const x = await call(() => sync.teacher.setCode(tToken, v[0]));
        toast(x.ok ? "가입 코드를 바꿨어요." : errMsg(x));
      },
      detail: (b) => studentDetail(root, ctx, b.dataset.id)
    });
  }

  async function studentDetail(root, ctx, id) {
    root.innerHTML = `<p class="loading">불러오는 중…</p>`;
    const r = await call(() => sync.teacher.student(tToken, id));
    if (r.error) { toast(errMsg(r)); return teacherMount(root, ctx); }
    const me = r.me, d = r.docs || {}, m = d.summary || {};
    const days = d.days || {};
    // 최근 14일 × 유형 표
    const dates = Array.from({ length: 14 }, (_, i) => addDays(today(), -13 + i));
    const types = Object.keys(TN);
    const cell = (dt, t) => { const x = (days[dt] || {})[t]; return x && x.n ? `${x.n}<small>·${Math.round((x.ok / x.n) * 100)}%</small>` : ""; };
    const sessions = (d.sessions || []).slice(-15).reverse();
    const writing = (d.writing || []).slice(-5).reverse();
    const mocks = (d.mocks || []).slice(-5).reverse();
    const ew = d.examwords || {}, ewItems = Object.values(ew.items || {});
    const areas = m.areas ? Object.entries(m.areas).map(([k, v]) => `<div class="score"><b>${v == null ? "–" : v}</b><span>${k}</span></div>`).join("") : "";
    root.innerHTML = `<section class="panel">
        <div class="row between"><h1>${esc(me.avatar || "")} ${esc(me.nickname)} <small>마지막으로 맞춘 때 ${hm(me.last_sync)}</small></h1>
          <div class="row"><button class="btn ghost" data-t="list">← 목록</button><button class="btn ghost" data-t="pin">PIN 초기화</button><button class="btn ghost" data-t="del">학생 지우기</button></div></div>
        <p class="muted">앱 추정 점수 <b>${m.overall != null ? m.overall : "–"}</b> / 목표 ${m.target || "-"} · 최근 30일 ${(m.month || {}).days || 0}일 공부 · ${(m.month || {}).n || 0}문제 · ${(m.month || {}).min || 0}분</p>
        ${areas ? `<div class="areas">${areas}</div>` : ""}
      </section>
      <section class="panel"><h2>최근 14일 <small>문제 수·정답률</small></h2>
        <div class="tscroll"><table class="ttable days"><thead><tr><th>날짜</th>${types.map((t) => `<th>${TN[t]}</th>`).join("")}</tr></thead>
        <tbody>${dates.map((dt) => `<tr><td>${dt.slice(5)}</td>${types.map((t) => `<td>${cell(dt, t)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
        <p class="mini muted">기출 단어 ${ewItems.length}개 본 · ${ewItems.filter((x) => x.mastered).length}개 익힘 · 단어장 ${Object.keys((d.wordbook || {}).items || {}).length}개 · 5분 빠른 한 판 ${(d.quick || []).length}판</p>
      </section>
      <section class="panel"><h2>최근 회차</h2>
        ${sessions.length ? `<ul class="plist">${sessions.map((s) => `<li><span>${esc(s.date)} · ${esc(TN[s.type] || s.type)} <small>${esc(s.mode)}</small></span><span>${s.ok}/${s.n} (${accTxt(s.n, s.ok)})</span></li>`).join("")}</ul>` : `<p class="muted">아직 없어요.</p>`}
      </section>
      <section class="panel"><h2>모의고사</h2>
        ${mocks.length ? `<ul class="plist">${mocks.map((x) => `<li><span>${esc(x.date)} ${x.partial ? "<small>일부</small>" : ""}</span><span>${x.est && x.est.overall != null ? `<b>${x.est.overall}</b>` : "-"}</span></li>`).join("")}</ul>` : `<p class="muted">아직 없어요.</p>`}
      </section>
      <section class="panel"><h2>쓴 글 <small>최근 ${writing.length}세트</small></h2>
        ${writing.length ? writing.map((w) => `<details class="tw"><summary>${esc(w.date)} · ${esc(w.topic || "")} ${w.self ? `· 자기평가 ${esc(w.self)}` : ""}</summary>
          ${(w.answers || []).map((a) => `<div class="tw-a"><p class="mini muted">${esc(a.kind === "photo" ? "사진 묘사" : a.question || a.kind)} · ${a.words}단어</p><p class="en">${esc(a.text) || "<i>(비어 있음)</i>"}</p></div>`).join("")}
        </details>`).join("") : `<p class="muted">아직 없어요.</p>`}
        <p class="mini muted">말하기 ${(d.speaking || []).length}세트(녹음 파일은 학생 기기에만 있어요)</p>
      </section>`;
    wire(root, {
      list: () => teacherMount(root, ctx),
      pin: async () => {
        const v = await modal({ title: `${me.nickname} PIN 초기화`, message: "학생이 PIN을 잊었을 때 새 PIN(숫자 4자리)을 정해 알려 주세요. 잠김도 풀려요.", ok: "바꾸기",
          fields: [{ label: "새 PIN", type: "password", numeric: true, maxlength: 4 }] });
        if (!v) return;
        if (!/^\d{4}$/.test(v[0])) return toast(ERR.bad_pin);
        const x = await call(() => sync.teacher.resetPin(tToken, id, v[0]));
        toast(x.ok ? "PIN을 바꿨어요." : errMsg(x));
      },
      del: async () => {
        if (!(await confirmBox(`「${me.nickname}」 온라인 계정을 지울까요?`, "온라인 기록이 모두 지워지고 되돌릴 수 없어요. 학생 기기 안의 기록은 남아요.", "지우기"))) return;
        const x = await call(() => sync.teacher.remove(tToken, id));
        toast(x.ok ? "지웠어요." : errMsg(x));
        teacherMount(root, ctx);
      }
    });
  }
  function wire(root, acts) {
    root.onclick = (e) => { const b = e.target.closest("[data-t]"); if (b && acts[b.dataset.t]) acts[b.dataset.t](b, e); };
  }

  DET.cloud = {
    sync, ready: sync.ready, badge, enter, panel, actions, loadAccount, offerJoin,
    forget: (pid) => sync.unlink(pid),
    onChanged: (fn) => { onChanged = fn; },
    teacher: { mount: teacherMount },
    summary
  };
})();
