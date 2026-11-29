// 완료 화면의 칭찬 — 지난번과 비교해 "무엇이 자랐는지"를 숫자로 차분하게 짚어 줍니다.
// 타이핑 튜브 praise.js의 틀(첫 완주·정확도·속도·둘 다·꾸준함·다시 도전)을 고등학생 눈높이로 옮겼습니다.
// cur·prev: { acc(정답률 %), ms(평균 반응 시간) }
(function () {
  const ET = (window.ET = window.ET || {});
  const signed = (n, d = 1) => (n > 0 ? "+" : "") + Number(n).toFixed(d);

  function pick(cur, prev, typeName) {
    let out;
    if (!prev) {
      out = { emoji: "🌱", title: "첫걸음을 내디뎠습니다", message: `「${typeName}」 첫 회를 끝까지 마쳤어요. 매일의 작은 성실함이 실력이 됩니다.` };
    } else {
      const dA = Math.round((cur.acc - prev.acc) * 10) / 10;
      const dS = Math.round((prev.ms - cur.ms) / 100) / 10; // 초 단위, +면 빨라짐
      const upA = dA >= 3;
      const upS = dS >= 0.2;
      if (upA && upS) out = { emoji: "⭐", title: "정확도와 속도가 함께 자랐어요", message: `지난번보다 정답률 ${signed(dA)}%p, 반응 ${dS.toFixed(1)}초 빨라졌어요. 꾸준히 쌓은 열매입니다.` };
      else if (upA) out = { emoji: "🎯", title: `정답률이 ${dA.toFixed(1)}%p 올랐어요`, message: "서두르지 않고 한 단어씩 정확히 판단한 덕분이에요." };
      else if (upS) out = { emoji: "⚡", title: `반응이 ${dS.toFixed(1)}초 빨라졌어요`, message: dA <= -5 ? "판단이 빨라졌어요. 다음엔 정확도도 함께 지켜 봐요." : "단어가 눈에 익기 시작했다는 신호예요." };
      else if (dA > -5) out = { emoji: "💪", title: "지난번만큼 든든하게 해냈어요", message: "실력을 지키는 것도 꾸준함입니다. 아래 단어를 한 번 더 눈여겨보세요." };
      else out = { emoji: "🌈", title: "오늘도 끝까지 해냈어요", message: "어려운 단어가 많은 날도 있어요. 틀린 단어는 내일 다시 만나 익히면 됩니다." };
    }
    out.extra = cur.acc >= 95 ? `💎 정답률 ${cur.acc}% — 거의 완벽해요` : "";
    return out;
  }

  ET.praise = { pick };
})();
