// 온라인 기록 동기화(2026-12-02) — Supabase의 함수(det_…)만 fetch로 부릅니다(라이브러리 없음, 빌드 없음).
//  · 시험 내용은 모릅니다: 앱이 「열쇠마다 합치는 방법(spec)」과 「요약 만들기(summary)」를 넘겨 줍니다(DET·토익 공통).
//  · 기기 기록은 그대로 localStorage에 있고, 연결된 사용자만 서버와 맞춥니다. 인터넷이 없으면 그냥 기기에서 계속하고, 다음에 맞춥니다.
//  · 합치는 규칙(카드 결정): 푼 횟수·정답 수·시간은 두 기기 것을 「더하고」, 복습 날짜 같은 상태는 「최근 답」을 따름.
//    → 지난번 맞췄을 때의 값(바탕, syncbase.<pid>)을 기억해 두고  서버 + (이 기기 − 바탕)  으로 더합니다(두 번 더해지지 않게).
//  · 저장 열쇠(이 기기에만): cloud.<pid> = 연결 정보(토큰), syncbase.<pid> = 바탕. 백업 파일(exportAll)에는 들어가지 않습니다.
(function () {
  const ET = (window.ET = window.ET || {});

  // ── 합치기 도우미 ──
  const isObj = (x) => x && typeof x === "object" && !Array.isArray(x);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const num = (x) => (typeof x === "number" && isFinite(x) ? x : 0);

  // 숫자 더하기(하루 통계처럼 안쪽 끝이 모두 숫자인 것): 서버 + 이 기기 − 바탕
  function mergeSum(l, r, b) {
    if (!isObj(l) && !isObj(r)) {
      if (typeof l === "number" || typeof r === "number") return Math.max(0, num(r) + num(l) - num(b));
      return l != null ? l : r;
    }
    const out = {};
    const keys = new Set([...Object.keys(l || {}), ...Object.keys(r || {})]);
    keys.forEach((k) => { out[k] = mergeSum((l || {})[k], (r || {})[k], isObj(b) ? b[k] : undefined); });
    return out;
  }
  // 문제별 상태 지도: 셈(seen·right·wrong)은 더하고, 나머지(복습 날짜·단계·익힘)는 최근 답(last)이 이김.
  // 바탕에 있던 항목이 한쪽에서 없어졌으면 지운 것(단어장 지우기)으로 봄.
  function mergeMap(l, r, b, opt) {
    const C = opt.counters || [], newer = opt.newer || "last";
    l = l || {}; const hasR = isObj(r); r = r || {}; b = b || {};
    const out = {};
    new Set([...Object.keys(l), ...Object.keys(r)]).forEach((k) => {
      const L = l[k], R = r[k], B = b[k];
      if (B && hasR && (!L || !R)) return; // 한쪽에서 지움
      if (!L) { out[k] = R; return; }
      if (!R) { out[k] = L; return; }
      const pick = String(R[newer] || "") > String(L[newer] || "") ? R : L; // 같으면 이 기기
      const x = Object.assign({}, pick);
      C.forEach((c, i) => { if (L[c] != null || R[c] != null) x[c] = Math.max(0, num(R[c]) + num(L[c]) - (B ? num(B[i]) : 0)); });
      out[k] = x;
    });
    return out;
  }
  const compactMap = (m, opt) => {
    const out = {};
    Object.keys(m || {}).forEach((k) => { out[k] = (opt.counters || []).map((c) => num(m[k][c])); });
    return out;
  };
  // 목록(회차·쓴 글 등): 번호로 모으고 시간순, 최근 cap개
  function mergeList(l, r, opt) {
    const id = opt.id || ((x) => x.id || x.at || JSON.stringify(x));
    const byId = new Map();
    (r || []).forEach((x) => byId.set(id(x), x));
    (l || []).forEach((x) => { const k = id(x); byId.set(k, byId.has(k) ? Object.assign({}, byId.get(k), x) : x); });
    const when = (x) => String(x.at || x.date || "");
    const list = Array.from(byId.values()).sort((a, b) => (when(a) < when(b) ? -1 : when(a) > when(b) ? 1 : 0));
    return opt.cap ? list.slice(-opt.cap) : list;
  }

  // spec 하나로 합치기·바탕 만들기. kind: sum | map | list | obj(parts) | lww
  function merge(spec, l, r, b) {
    switch (spec.kind) {
      case "sum": return mergeSum(l, r, b);
      case "map": return mergeMap(l, r, b, spec);
      case "list": return mergeList(l, r, spec);
      case "lww": return l != null && !same(l, b) ? l : r != null ? r : l; // 이 기기에서 바꿨으면 이 기기, 아니면 서버
      case "obj": {
        const out = {};
        Object.keys(spec.parts).forEach((p) => { out[p] = merge(spec.parts[p], (l || {})[p], (r || {})[p], (b || {})[p]); });
        return out;
      }
    }
    return l;
  }
  function compact(spec, v) {
    switch (spec.kind) {
      case "sum": case "lww": return v == null ? null : JSON.parse(JSON.stringify(v));
      case "map": return compactMap(v, spec);
      case "list": return null;
      case "obj": {
        const out = {};
        Object.keys(spec.parts).forEach((p) => { out[p] = compact(spec.parts[p], (v || {})[p]); });
        return out;
      }
    }
    return null;
  }

  // ── 동기화 만들기 ──
  //  opt: { app: "det", prefix: "det.", store, config: { url, key }, spec: { 열쇠: spec }, profileSpec, summary(pid) }
  function createSync(opt) {
    const { app, prefix, store } = opt;
    const cfg = opt.config || {};
    const url = String(cfg.url || "").replace(/\/+$/, "");
    const key = String(cfg.key || "");
    const ready = (/^https:\/\/[^/]+$/.test(url) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(url)) && key.length > 20;
    const KEYS = Object.keys(opt.spec);

    const get = (k) => { try { return localStorage.getItem(prefix + k); } catch (e) { return null; } };
    const parse = (s) => { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } };
    const put = (k, v) => { try { localStorage.setItem(prefix + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
    const del = (k) => { try { localStorage.removeItem(prefix + k); } catch (e) { /* 무시 */ } };

    // ── 서버 부르기 ──
    async function rpc(fn, args) {
      if (!ready) throw Object.assign(new Error("not_ready"), { code: "not_ready" });
      if (typeof navigator !== "undefined" && navigator.onLine === false) throw Object.assign(new Error("offline"), { code: "offline" });
      const headers = { "Content-Type": "application/json", apikey: key };
      if (key.startsWith("eyJ")) headers.Authorization = "Bearer " + key; // 예전 anon 키(JWT)
      const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = ctl && setTimeout(() => ctl.abort(), 20000);
      let res;
      try {
        res = await fetch(`${url}/rest/v1/rpc/${fn}`, { method: "POST", headers, body: JSON.stringify(args), cache: "no-store", signal: ctl ? ctl.signal : undefined });
      } catch (e) {
        throw Object.assign(new Error("offline"), { code: "offline" });
      } finally { if (timer) clearTimeout(timer); }
      if (!res.ok) {
        let msg = ""; try { msg = (await res.json()).message || ""; } catch (e) { /* 무시 */ }
        throw Object.assign(new Error(msg || "server " + res.status), { code: "server", status: res.status });
      }
      return res.json();
    }

    // ── 연결 정보 ──
    const link = (pid) => parse(get(`cloud.${pid}`));
    const setLink = (pid, v) => put(`cloud.${pid}`, v);
    function forget(pid) { del(`cloud.${pid}`); del(`syncbase.${pid}`); state[pid] = null; emit(pid); }

    // ── 상태 알림(화면의 ☁ 표시) ──
    const state = {};   // pid → { s: "busy"|"ok"|"offline"|"error"|"relink", at, msg }
    const listeners = [];
    const emit = (pid) => listeners.forEach((f) => { try { f(pid, state[pid]); } catch (e) { /* 무시 */ } });
    const status = (pid) => state[pid] || null;
    function setState(pid, s, msg, changed) { state[pid] = { s, at: new Date().toISOString(), msg: msg || "", changed: !!changed }; emit(pid); }

    // ── 가입·로그인 → 이 기기 사용자(pid)와 연결 ──
    async function join(pid, { code, nickname, pin, avatar }) {
      const r = await rpc("det_join", { p_app: app, p_code: code, p_nick: nickname, p_pin: pin, p_avatar: avatar || null });
      if (r.error) return r;
      attach(pid, r);
      return r;
    }
    async function login(pid, { nickname, pin }) {
      const r = await rpc("det_login", { p_app: app, p_nick: nickname, p_pin: pin });
      if (r.error) return r;
      if (r.role === "teacher") { // 선생님 계정은 기록 맞추기에 연결하지 않음(진도 보기에서만)
        try { await rpc("det_logout", { p_token: r.token }); } catch (e) { /* 무시 */ }
        return { error: "teacher" };
      }
      if (pid) attach(pid, r);
      return r;
    }
    function attach(pid, r) {
      const old = link(pid);
      setLink(pid, { id: r.id, nickname: r.nickname, role: r.role, token: r.token, since: new Date().toISOString() });
      // 다른 계정에 다시 연결하면 바탕을 비움 → 처음 연결처럼 두 쪽 기록을 더함
      const base = parse(get(`syncbase.${pid}`));
      if (!old || !base || base.aid !== r.id) put(`syncbase.${pid}`, { aid: r.id, docs: {} });
    }
    async function unlink(pid) {
      const L = link(pid);
      if (L) { try { await rpc("det_logout", { p_token: L.token }); } catch (e) { /* 인터넷이 없어도 이 기기에서는 끊음 */ } }
      forget(pid);
    }

    // ── 맞추기 ──
    let applying = false;          // 맞춘 결과를 기기에 쓰는 중(이때의 저장은 다시 맞추기를 부르지 않음)
    const running = {};            // pid → Promise
    const again = {};              // 맞추는 중에 또 바뀜 → 끝나면 한 번 더
    function sync(pid) {
      if (!pid || !ready || !link(pid)) return Promise.resolve(null);
      if (running[pid]) { again[pid] = true; return running[pid]; }
      running[pid] = run(pid).finally(() => {
        running[pid] = null;
        if (again[pid]) { again[pid] = false; schedule(pid, 1500); }
      });
      return running[pid];
    }
    async function run(pid) {
      const L = link(pid);
      setState(pid, "busy");
      let changed = false, remote = {};
      try {
        for (let round = 0; round < 4; round++) {
          const res = await rpc("det_pull", { p_token: L.token });
          if (res.error === "auth") { setState(pid, "relink", "다시 연결해 주세요"); return { error: "auth" }; }
          remote = res.docs || {};
          const baseAll = parse(get(`syncbase.${pid}`)) || { aid: L.id, docs: {} };
          const bdocs = baseAll.docs || {};
          const plan = {};
          KEYS.forEach((k) => {
            const raw = get(`${k}.${pid}`);
            const local = parse(raw);
            const R = remote[k];
            const merged = merge(opt.spec[k], local, R ? R.doc : null, bdocs[k]);
            plan[k] = { raw, local, merged, ver: R ? R.ver : 0, push: merged != null && !(R && same(merged, R.doc)) };
          });
          // 프로필(아바타·목표 점수 등): 바꾼 쪽이 이김
          if (opt.profileSpec) {
            const p = store.profile(pid) || {};
            const local = {}; opt.profileSpec.forEach((f) => { if (p[f] != null) local[f] = p[f]; });
            const R = remote.profile;
            const merged = merge({ kind: "lww" }, local, R ? R.doc : null, bdocs.profile);
            plan.profile = { local, merged, ver: R ? R.ver : 0, push: !(R && same(merged, R.doc)), isProfile: true };
          }
          // 바뀐 것만 올림
          const up = {};
          Object.keys(plan).forEach((k) => { if (plan[k].push) up[k] = { doc: plan[k].merged, ver: plan[k].ver }; });
          let results = {};
          if (Object.keys(up).length) {
            const pr = await rpc("det_push", { p_token: L.token, p_docs: up });
            if (pr.error === "auth") { setState(pid, "relink", "다시 연결해 주세요"); return { error: "auth" }; }
            if (pr.error) throw Object.assign(new Error(pr.error), { code: "server" });
            results = pr.docs || {};
          }
          // 올리지 않았거나 올리기에 성공한 열쇠는 기기에 쓰고 바탕을 새로 함. 부딪힌 열쇠는 다음 바퀴에 다시 합침
          let conflict = false;
          applying = true;
          try {
            Object.keys(plan).forEach((k) => {
              const P = plan[k], rr = results[k];
              if (rr && rr.conflict) { conflict = true; return; }
              const spec = P.isProfile ? { kind: "lww" } : opt.spec[k];
              if (P.isProfile) {
                if (!same(P.merged, P.local)) { store.updateProfile(pid, P.merged); changed = true; }
              } else if (P.merged != null && !same(P.merged, P.local)) {
                const now = get(`${k}.${pid}`);
                // 맞추는 사이에 이 기기에서 또 공부했으면: 그 새 기록도 살려서 합침
                const value = now === P.raw ? P.merged : merge(spec, parse(now), P.merged, compact(spec, P.local));
                put(`${k}.${pid}`, value); changed = true;
                if (now !== P.raw) again[pid] = true;
              }
              bdocs[k] = compact(spec, P.merged);
            });
            put(`syncbase.${pid}`, { aid: L.id, docs: bdocs });
          } finally { applying = false; }
          if (!conflict) break;
        }
        // 선생님 화면용 요약(작은 문서) — 기기 기록을 다 맞춘 뒤 만듦
        if (opt.summary) {
          try {
            const sum = opt.summary(pid);
            const b = parse(get(`syncbase.${pid}`)) || { docs: {} };
            if (sum && !same(sum, (b.docs || {}).summary)) {
              const R = remote.summary;
              const pr = await rpc("det_push", { p_token: L.token, p_docs: { summary: { doc: sum, ver: R ? R.ver : 0 } } });
              if (pr.docs && pr.docs.summary && !pr.docs.summary.conflict) { b.docs.summary = sum; put(`syncbase.${pid}`, b); }
            }
          } catch (e) { /* 요약은 다음에 */ }
        }
        const L2 = link(pid);
        if (L2) { L2.last = new Date().toISOString(); setLink(pid, L2); }
        setState(pid, "ok", "", changed);
        return { ok: true, changed };
      } catch (e) {
        setState(pid, e.code === "offline" ? "offline" : "error", e.message);
        return { error: e.code || "error", changed };
      }
    }

    // 기록이 바뀌면 잠시 뒤 맞춤(한 회를 마칠 때 여러 열쇠가 한꺼번에 바뀌므로 모아서 한 번)
    const timers = {};
    function schedule(pid, ms = 4000) {
      if (!pid || !ready || !link(pid)) return;
      clearTimeout(timers[pid]);
      timers[pid] = setTimeout(() => sync(pid), ms);
    }
    let current = null;            // 지금 화면의 사용자
    function setCurrent(pid) { current = pid; }
    if (store.onWrite) {
      const re = new RegExp("^(" + KEYS.join("|") + ")\\.(.+)$");
      store.onWrite((k) => {
        if (applying) return;
        const m = re.exec(k);
        if (m) schedule(m[2]);
        else if (k === "profiles" && current) schedule(current);
      });
    }
    if (typeof window !== "undefined") {
      window.addEventListener("online", () => { if (current) schedule(current, 500); });
      // 다른 기기에서 공부하고 돌아오면(앱을 다시 보면) 2분이 지났을 때 받아 옴
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState !== "visible" || !current) return;
        const L = link(current);
        if (L && (!L.last || Date.now() - Date.parse(L.last) > 120000)) schedule(current, 300);
      });
    }

    // ── 선생님: 토큰은 기기에 저장하지 않고 화면을 연 동안만 씀(학생 기기에서 열어도 권한이 남지 않게) ──
    const teacher = {
      login: (nickname, password) => rpc("det_login", { p_app: app, p_nick: nickname, p_pin: password }),
      logout: (t) => rpc("det_logout", { p_token: t }),
      list: (t) => rpc("det_t_list", { p_token: t }),
      student: (t, id) => rpc("det_t_student", { p_token: t, p_id: id }),
      resetPin: (t, id, pin) => rpc("det_t_reset_pin", { p_token: t, p_id: id, p_pin: pin }),
      setCode: (t, code) => rpc("det_t_set_code", { p_token: t, p_code: code }),
      remove: (t, id) => rpc("det_t_remove", { p_token: t, p_id: id })
    };

    return { ready, link, join, login, attach, unlink, forget, sync, schedule, status, setCurrent, on: (f) => listeners.push(f), teacher, rpc };
  }

  ET.createSync = createSync;
  ET.syncMerge = { merge, compact, mergeSum, mergeMap, mergeList }; // 시험용
})();
