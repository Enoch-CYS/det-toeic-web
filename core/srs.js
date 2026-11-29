// 간격 반복 — 틀린 문제를 1일 → 3일 → 7일 뒤에 다시 냅니다.
//  · 틀리면: 내일(1일 뒤) 다시. 복습 중에 또 틀려도 처음(1일)부터.
//  · 복습 날에 맞히면: 다음 간격(3일 → 7일)으로. 7일 복습까지 맞히면 「익힘」으로 졸업.
//  · 복습 날이 오기 전에 자유 연습에서 맞힌 것은 일정을 바꾸지 않습니다.
(function () {
  const ET = (window.ET = window.ET || {});
  const STEPS = [1, 3, 7];

  function answer(state, ok, today) {
    const s = Object.assign({ seen: 0, right: 0, wrong: 0 }, state || {});
    s.seen++;
    s.last = today;
    if (ok) s.right++; else s.wrong++;

    if (!ok) {
      s.stage = 0;
      s.due = ET.ui.addDays(today, STEPS[0]);
      delete s.mastered;
    } else if (s.due && s.due <= today) {
      s.stage = (s.stage || 0) + 1;
      if (s.stage >= STEPS.length) {
        delete s.stage; delete s.due;
        s.mastered = true;
      } else {
        s.due = ET.ui.addDays(today, STEPS[s.stage]);
      }
    }
    return s;
  }

  const isDue = (s, today) => !!(s && s.due && s.due <= today);
  const inReview = (s) => !!(s && s.due);

  ET.srs = { STEPS, answer, isDue, inReview };
})();
