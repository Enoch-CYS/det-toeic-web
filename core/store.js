// 브라우저 저장(localStorage) — 프로필, 관리자 PIN, 문제별 상태, 하루 통계, 회차 기록
// 이 기기에 남고, 백업은 파일 내보내기로 합니다. 온라인 계정에 연결한 사용자만 core/sync.js가 서버와 맞춥니다(2026-12-02).
// 타이핑 튜브 storage.js를 바탕으로, 앱마다 저장 이름표(prefix)를 따로 쓰도록 바꿨습니다.
(function () {
  const ET = (window.ET = window.ET || {});
  const VERSION = 1;

  function uid() {
    return Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  }
  // PIN은 그대로 저장하지 않고, 소금(salt)을 섞은 SHA-256 해시로만 저장합니다.
  async function hash(text) {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    let h = 2166136261; // 보조 방식(파일로 열어 crypto.subtle이 없을 때)
    for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    return "w" + (h >>> 0).toString(16);
  }

  // prefix: "det." / "toeic." 처럼 앱마다 다르게. appName: 백업 파일 확인용
  function createStore(prefix, appName) {
    const read = (k, fallback) => {
      try { const v = localStorage.getItem(prefix + k); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    };
    const hooks = []; // 저장할 때 알림(2026-12-02, core/sync.js가 「바뀌었으니 맞추자」에 씀)
    const write = (k, val) => {
      try { localStorage.setItem(prefix + k, JSON.stringify(val)); }
      catch (e) { ET.ui && ET.ui.toast("저장하지 못했어요. 저장 공간이 부족하거나 막혀 있어요."); return false; }
      hooks.forEach((f) => { try { f(k); } catch (e) { /* 알림 실패는 저장에 영향 없음 */ } });
      return true;
    };
    const remove = (k) => { try { localStorage.removeItem(prefix + k); } catch (e) { /* 무시 */ } };
    const PER_PROFILE = ["items", "days", "sessions", "writing", "speaking", "wordbook", "sets", "examwords", "mocks", "quick", "fixes", "diag", "mockrun", "words", "dict", "official"];

    return {
      onWrite(fn) { hooks.push(fn); },
      // ── 관리자 ──
      // 사용자가 한 명이라도 있으면 설정을 마친 것(학생 혼자 쓰는 기기는 관리자가 없을 수 있음, 2026-11-29)
      isSetup() { return this.profiles().length > 0; },
      hasAdmin() { return !!read("admin", null) && this.profiles().some((p) => p.role === "admin"); },
      // 학급코드: 이 기기가 지금 학급코드(판 번호 v)를 통과했는지
      classOk(v) { return read("classOk", null) === v; },
      setClassOk(v) { write("classOk", v); },
      async setupAdmin({ nickname, avatar, pin }) {
        const salt = uid();
        write("admin", { salt, hash: await hash(salt + ":" + pin) });
        write("version", VERSION);
        return this.addProfile({ nickname, avatar, role: "admin" });
      },
      async checkPin(pin) {
        const a = read("admin", null);
        return !!a && (await hash(a.salt + ":" + pin)) === a.hash;
      },
      async changePin(pin) {
        const salt = uid();
        return write("admin", { salt, hash: await hash(salt + ":" + pin) });
      },

      // ── 프로필(사용자) ──
      profiles() { return read("profiles", []); },
      profile(id) { return this.profiles().find((p) => p.id === id) || null; },
      nicknameTaken(nickname) {
        const n = nickname.trim().toLowerCase();
        return this.profiles().some((p) => p.nickname.trim().toLowerCase() === n);
      },
      addProfile({ nickname, avatar, role = "learner" }) {
        const list = this.profiles();
        const p = { id: uid(), nickname: nickname.trim(), avatar, role, createdAt: ET.ui.today() };
        list.push(p);
        write("profiles", list);
        return p;
      },
      updateProfile(id, patch) {
        const list = this.profiles().map((p) => (p.id === id ? Object.assign({}, p, patch) : p));
        write("profiles", list);
        return list.find((p) => p.id === id) || null;
      },
      removeProfile(id) {
        write("profiles", this.profiles().filter((p) => p.id !== id));
        PER_PROFILE.forEach((k) => remove(`${k}.${id}`));
        if (this.lastProfile() === id) write("last", null);
      },
      lastProfile() { return read("last", null); },
      setLastProfile(id) { write("last", id); },

      // ── 설정 ──
      settings() { return Object.assign({}, read("settings", {})); },
      saveSettings(patch) { write("settings", Object.assign(this.settings(), patch)); },

      // ── 문제별 상태: { "rs:w:harvest": {seen, right, wrong, last, stage, due, mastered} } ──
      itemsOf(pid) { return read(`items.${pid}`, {}); },
      saveItems(pid, map) { return write(`items.${pid}`, map); },

      // ── 하루 통계: { "2026-11-28": { rs: {n, ok, msSum, rounds} } } ──
      daysOf(pid) { return read(`days.${pid}`, {}); },
      addDay(pid, date, type, { n, ok, msSum }) {
        const all = this.daysOf(pid);
        const day = (all[date] = all[date] || {});
        const r = (day[type] = day[type] || { n: 0, ok: 0, msSum: 0, rounds: 0 });
        r.n += n; r.ok += ok; r.msSum += msSum; r.rounds += 1;
        return write(`days.${pid}`, all);
      },

      // ── 회차 기록(최근 300회): 완료 화면의 "지난번과 비교", 난이도별 정답률에 씁니다 ──
      sessionsOf(pid) { return read(`sessions.${pid}`, []); },
      addSession(pid, s) {
        const list = this.sessionsOf(pid);
        list.push(s);
        return write(`sessions.${pid}`, list.slice(-300));
      },

      // ── 쓴 글 모음(쓰기 훈련): 세트마다 { id, date, at, essayId, photos[], answers[], self } (최근 200세트) ──
      writingOf(pid) { return read(`writing.${pid}`, []); },
      addWriting(pid, entry) {
        const list = this.writingOf(pid);
        list.push(entry);
        return write(`writing.${pid}`, list.slice(-200));
      },
      updateWriting(pid, id, patch) {
        const list = this.writingOf(pid).map((w) => (w.id === id ? Object.assign({}, w, patch) : w));
        return write(`writing.${pid}`, list);
      },

      // ── 말하기 세트 기록(녹음 파일은 audiostore.js의 IndexedDB에, 여기는 숫자·글만) (최근 200세트) ──
      speakingOf(pid) { return read(`speaking.${pid}`, []); },
      addSpeaking(pid, entry) {
        const list = this.speakingOf(pid);
        list.push(entry);
        return write(`speaking.${pid}`, list.slice(-200));
      },
      updateSpeaking(pid, id, patch) {
        const list = this.speakingOf(pid).map((w) => (w.id === id ? Object.assign({}, w, patch) : w));
        return write(`speaking.${pid}`, list);
      },

      // ── 세트 문제 기록(2026-11-30): IL 요약 글·점검·자기평가 { id, date, type, setId, summary, … } (최근 200개) ──
      setsOf(pid) { return read(`sets.${pid}`, []); },
      addSet(pid, entry) {
        const list = this.setsOf(pid);
        list.push(entry);
        return write(`sets.${pid}`, list.slice(-200));
      },
      updateSet(pid, id, patch) {
        const list = this.setsOf(pid).map((w) => (w.id === id ? Object.assign({}, w, patch) : w));
        return write(`sets.${pid}`, list);
      },

      // ── 단어장(2026-11-30): { items: { "w:harvest": {en, ko, kind, src, …, streak, due, mastered} }, days: { 날짜: 연습한 개수 } } ──
      wordbookOf(pid) { const w = read(`wordbook.${pid}`, null) || {}; return { items: w.items || {}, days: w.days || {} }; },
      saveWordbook(pid, wb) { return write(`wordbook.${pid}`, wb); },

      // ── 기출 단어(2026-12-01): { items: { "w:tenant": {seen, right, wrong, last, stage, due, mastered} }, days: { 날짜: {n, ok} }, recent: [{date, n, ok}] } ──
      examWordsOf(pid) { const w = read(`examwords.${pid}`, null) || {}; return { items: w.items || {}, days: w.days || {}, recent: w.recent || [] }; },
      saveExamWords(pid, ew) { return write(`examwords.${pid}`, ew); },

      // ── 공식 연습 시험 점수(2026-12-17, DET): [{ id, date, at, lo, hi, memo, app(그날 앱 추정 점수), del? }] (최근 100개)
      //    지우기는 del: true로 표시만 합니다 — 온라인 기록을 합칠 때 다른 기기의 같은 칸이 되살아나지 않게.
      officialOf(pid) { return read(`official.${pid}`, []); },
      saveOfficial(pid, list) { return write(`official.${pid}`, list.slice(-100)); },

      // ── 실전 모의고사(2026-12-02): 회차마다 { id, date, at, mode, secs, est, flags, results(문항은 id로), … } (최근 30회) ──
      mocksOf(pid) { return read(`mocks.${pid}`, []); },
      addMock(pid, entry) {
        const list = this.mocksOf(pid);
        list.push(entry);
        return write(`mocks.${pid}`, list.slice(-30));
      },
      updateMock(pid, id, patch) {
        const list = this.mocksOf(pid).map((m) => (m.id === id ? Object.assign({}, m, patch) : m));
        return write(`mocks.${pid}`, list);
      },

      // ── 토익 모의고사 진행 중(2026-12-10): 이어 풀기용 한 개 { id, kind, ids, picks, ms, sec, lcPos, rcLeft, rcPage, … } ──
      mockRunOf(pid) { return read(`mockrun.${pid}`, null); },
      saveMockRun(pid, run) { return write(`mockrun.${pid}`, run); },
      clearMockRun(pid) { remove(`mockrun.${pid}`); },

      // ── 5분 빠른 한 판(2026-12-02, 핸드폰): 판마다 { date, at, n, ok, ms, parts: { rs: [n, ok], … } } (최근 200판) ──
      quickOf(pid) { return read(`quick.${pid}`, []); },
      addQuick(pid, entry) {
        const list = this.quickOf(pid);
        list.push(entry);
        return write(`quick.${pid}`, list.slice(-200));
      },

      // ── 문항 고치기(2026-12-07, 토익: OCR로 깨진 책 문항을 결과 화면에서 고침) ──
      //  fixes.<pid> = { 문항 id: { f: {고친 칸: 값}, at: ISO 시각 } } — 같은 문항은 나중에 고친 것이 이김(온라인 맞추기에서도)
      fixesOf(pid) { return read(`fixes.${pid}`, null) || {}; },
      saveFix(pid, id, fields) {
        const all = this.fixesOf(pid);
        all[id] = { f: fields, at: new Date().toISOString() };
        return write(`fixes.${pid}`, all);
      },
      clearFix(pid, id) { const all = this.fixesOf(pid); delete all[id]; return write(`fixes.${pid}`, all); },

      // ── 진단 테스트(2026-12-09, 토익): 회마다 { id, date, at, n, ok, parts, ans: [[문항 id, 처음 답 맞음 1/0, 난이도]], est } (최근 20회) ──
      diagOf(pid) { return read(`diag.${pid}`, []); },
      addDiag(pid, entry) {
        const list = this.diagOf(pid);
        list.push(entry);
        return write(`diag.${pid}`, list.slice(-20));
      },

      // ── 토익 단어장(2026-12-10): { items: {열쇠: srs 상태}, mine: {열쇠: {at, how}}, days: {날짜: {n, ok}}, recent: [{date, n, ok}] } ──
      wordsOf(pid) { return read(`words.${pid}`, null) || {}; },
      saveWords(pid, w) { return write(`words.${pid}`, w); },

      // ── 토익 받아쓰기(2026-12-10): { items: {열쇠: srs 상태 + mode·best}, days: {날짜: {n, ok}}, recent: [{date, n, ok, avg}] } ──
      dictOf(pid) { return read(`dict.${pid}`, null) || {}; },
      saveDict(pid, d) { return write(`dict.${pid}`, d); },

      // ── 백업 ──
      // list: 사용자 목록(토익은 사용자를 DET 저장 칸에서 빌려 쓰므로 그 목록을 넘김, 2026-12-09)
      exportAll(list) {
        const data = {}, own = !list;
        (list || this.profiles()).forEach((p) => {
          data[p.id] = {};
          PER_PROFILE.forEach((k) => { data[p.id][k] = read(`${k}.${p.id}`, null); });
        });
        return {
          app: appName, kind: "backup", version: VERSION, exportedAt: new Date().toISOString(),
          admin: own ? read("admin", null) : null, profiles: list || this.profiles(), settings: this.settings(), data
        };
      },
      isBackup(obj) { return !!obj && obj.app === appName && obj.kind === "backup" && Array.isArray(obj.profiles); },
      // dataOnly: 기록·설정만(사용자·관리자 PIN은 건드리지 않음 — 토익)
      importAll(obj, { dataOnly = false } = {}) {
        if (!this.isBackup(obj)) return false;
        (dataOnly ? obj.profiles : this.profiles()).forEach((p) => PER_PROFILE.forEach((k) => remove(`${k}.${p.id}`)));
        if (obj.admin && !dataOnly) write("admin", obj.admin);
        if (!dataOnly) write("profiles", obj.profiles);
        write("settings", obj.settings || {});
        Object.keys(obj.data || {}).forEach((pid) =>
          PER_PROFILE.forEach((k) => { if (obj.data[pid][k] != null) write(`${k}.${pid}`, obj.data[pid][k]); })
        );
        write("version", VERSION);
        return true;
      }
    };
  }

  ET.createStore = createStore;
  ET.hash = hash; // 학급코드 확인에도 같은 해시를 씁니다

  // ── 글자 크기(2026-12-16, 시력 보호): 기기마다 하나 — 베이스캠프에서 고르고 DET·TOEIC에 함께 적용 ──
  //  저장 칸 ascend.fontSize = "m"(보통 17px) | "l"(크게 19px) | "xl"(아주 크게 21px). 백업·온라인 동기화에는 넣지 않음(기기 설정)
  //  <html data-fs="l|xl"> → 각 CSS의 html { font-size } 가 바뀌고, rem으로 된 글자·여백이 함께 커짐
  const SIZES = { m: { px: 17, name: "보통" }, l: { px: 19, name: "크게" }, xl: { px: 21, name: "아주 크게" } };
  ET.view = {
    SIZES,
    fontSize() {
      let v = null;
      try { v = JSON.parse(localStorage.getItem("ascend.fontSize")); } catch (e) { /* 없음·깨짐 → 보통 */ }
      return SIZES[v] ? v : "m";
    },
    setFontSize(k) {
      if (!SIZES[k]) return;
      try { localStorage.setItem("ascend.fontSize", JSON.stringify(k)); } catch (e) { /* 저장 막힘: 이번 화면에만 */ }
      this.apply();
    },
    apply() {
      const k = this.fontSize(), h = document.documentElement;
      if (k === "m") delete h.dataset.fs; else h.dataset.fs = k;
    }
  };
  ET.view.apply(); // 스크립트를 읽자마자(화면을 그리기 전에) 적용
})();
