// 공식 연습 시험 점수(2026-12-17, DET 문제 늘리기 1판) — 기록 화면의 「공식 연습 시험 점수」 칸
//  · 적는 것: 날짜, 예상 점수 범위(예: 105–115), 메모. 저장할 때 그날의 「앱 추정 점수」도 함께 남깁니다(비교용).
//  · 보여 주는 것: 최근 것부터 목록 + 지난번보다 가운데 값이 얼마나 바뀌었는지(▲▼) + 그날 앱 추정 점수.
//  · 저장 = store `official.<pid>`(core/store.js, 사용자마다·백업 포함), 온라인 기록 = cloud.js SPEC `official`(목록 합치기).
//  · 지우기는 del: true 표시만(다른 기기와 합칠 때 되살아나지 않게).
(function () {
  const { esc, today, toast, confirmBox } = ET.ui;
  const S = DET.store;
  const URL = "https://englishtest.duolingo.com/test/practice";
  const MIN = 10, MAX = 160;

  const list = (pid) => S.officialOf(pid).filter((x) => !x.del)
    .sort((a, b) => (a.date + (a.at || "") < b.date + (b.at || "") ? -1 : 1));
  const mid = (x) => (x.lo + x.hi) / 2;
  const range = (x) => (x.lo === x.hi ? `${x.lo}` : `${x.lo}–${x.hi}`);

  function rowHtml(x, prev) {
    let change = `<span class="muted">첫 기록</span>`;
    if (prev) {
      const d = Math.round(mid(x) - mid(prev));
      change = d > 0 ? `<span class="up">▲ ${d}</span>` : d < 0 ? `<span class="down">▼ ${-d}</span>` : `<span class="muted">＝ 같음</span>`;
    }
    return `<li>
      <span class="od">${esc(x.date.slice(2).replace(/-/g, "."))}</span>
      <b class="or">${range(x)}</b>
      <span class="oc">${change}</span>
      <span class="oa">${x.app ? `앱 추정 약 ${x.app}` : `<span class="muted">앱 추정 없음</span>`}</span>
      <span class="om">${esc(x.memo || "")}</span>
      <button type="button" class="btn ghost small" data-off="del" data-id="${esc(x.id)}" aria-label="${esc(x.date)} 기록 지우기">지우기</button>
    </li>`;
  }

  function html(pid) {
    const all = list(pid);
    const last = all[all.length - 1];
    const sum = DET.score.summary(pid), app = sum.overall;
    const gap = last && app ? Math.round(app - mid(last)) : null;
    return `<section class="panel official" data-role="official">
      <div class="row between official-head">
        <h2>공식 연습 시험 점수 <small>Duolingo 무료 연습 시험</small></h2>
        <a class="btn ghost small" href="${URL}" target="_blank" rel="noopener noreferrer">공식 연습 시험 열기 ↗</a>
      </div>
      <p class="muted">연습 시험이 끝나면 나오는 <b>예상 점수 범위</b>(예: 105–115)를 적어 두세요. 그날의 앱 추정 점수도 함께 남아, 앱의 어림이 맞는지 견주어 볼 수 있어요.</p>
      <form class="official-form" data-role="official-form" autocomplete="off">
        <label class="field"><span>날짜</span><input type="date" name="date" value="${today()}" max="${today()}" required></label>
        <label class="field"><span>예상 점수 (낮은 쪽)</span><input type="number" name="lo" inputmode="numeric" min="${MIN}" max="${MAX}" step="5" placeholder="105" required></label>
        <label class="field"><span>(높은 쪽)</span><input type="number" name="hi" inputmode="numeric" min="${MIN}" max="${MAX}" step="5" placeholder="115"></label>
        <label class="field memo"><span>메모 <small>(선택)</small></span><input type="text" name="memo" maxlength="80" placeholder="예: 쓰기 시간이 모자랐음"></label>
        <button class="btn primary" type="submit">기록하기</button>
      </form>
      ${all.length ? `<ul class="official-list">${all.map((x, i) => ({ x, prev: all[i - 1] })).reverse().map(({ x, prev }) => rowHtml(x, prev)).join("")}</ul>
        ${all.length > 1 ? `<p class="mini">처음 기록 ${range(all[0])} → 지난번 ${range(last)}: 가운데 값 <b class="accent">${Math.round(mid(last) - mid(all[0])) >= 0 ? "+" : ""}${Math.round(mid(last) - mid(all[0]))}</b>점</p>` : ""}
        ${gap !== null ? `<p class="mini muted">지금 앱 추정 약 ${app}점 · 지난번 공식 연습 ${range(last)}${sum.partial ? " (아직 기록이 없는 영역은 빼고 어림한 값이라, 네 영역을 모두 해 보면 더 정확히 견줄 수 있어요)" : Math.abs(gap) >= 10 ? ` — 차이가 ${Math.abs(gap)}점이에요. ${gap > 0 ? "앱 어림이 높게 나온 것 같으니 어려움 문제를 더 풀어 보세요." : "실력이 앱 어림보다 높아요. 목표를 한 단계 올려 봐도 좋아요."}` : " — 비슷해요."}</p>` : ""}`
        : `<p class="mini muted">아직 기록이 없어요. 한 달에 한 번쯤 공식 연습 시험을 보고 적어 두면 자란 흐름이 보여요.</p>`}
    </section>`;
  }

  function bind(root, pid, redraw) {
    const box = root.querySelector('[data-role="official"]');
    if (!box) return;
    const form = box.querySelector('[data-role="official-form"]');
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const date = form.date.value || today();
      let lo = Math.round(+form.lo.value), hi = form.hi.value === "" ? lo : Math.round(+form.hi.value);
      if (!lo || lo < MIN || lo > MAX || hi < MIN || hi > MAX) return toast(`점수는 ${MIN}~${MAX} 사이로 적어 주세요.`);
      if (hi < lo) [lo, hi] = [hi, lo];
      if (date > today()) return toast("오늘보다 뒤의 날짜는 적을 수 없어요.");
      const at = new Date().toISOString();
      const app = date === today() ? DET.score.summary(pid).overall : null;
      S.saveOfficial(pid, S.officialOf(pid).concat([{ id: "o" + Date.now().toString(36), date, at, lo, hi, memo: form.memo.value.trim(), app }]));
      toast("공식 연습 시험 점수를 기록했어요. 꾸준히 준비한 수고가 담긴 점수예요.");
      redraw();
    });
    box.addEventListener("click", async (e) => {
      const b = e.target.closest('[data-off="del"]');
      if (!b) return;
      if (!(await confirmBox("이 기록을 지울까요?", "지운 기록은 되돌릴 수 없어요.", "지우기"))) return;
      S.saveOfficial(pid, S.officialOf(pid).map((x) => (x.id === b.dataset.id ? Object.assign({}, x, { del: true, at: new Date().toISOString() }) : x)));
      redraw();
    });
  }

  DET.official = { html, bind, list, URL };
})();
