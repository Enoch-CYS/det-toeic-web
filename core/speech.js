// 기기 음성(브라우저 TTS) — 타이핑 튜브 drill.js의 읽기 방식을 옮겨 왔습니다. DET·토익이 함께 씁니다.
// 영어 목소리는 미국 영어 → 영국 영어 → 아무 영어 순으로 고르고, 자연스러운 목소리(Natural·Google)를 먼저 씁니다.
(function () {
  const ET = (window.ET = window.ET || {});
  const ok = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let voices = [];
  let loaded = false; // 기기의 목소리 목록을 한 번이라도 받았는지

  function load() {
    if (!ok) return;
    const all = speechSynthesis.getVoices();
    if (all.length) loaded = true;
    const score = (v) =>
      (/^en-US/i.test(v.lang) ? 30 : /^en-GB/i.test(v.lang) ? 20 : /^en/i.test(v.lang) ? 10 : -100) +
      (/natural|neural|online/i.test(v.name) ? 8 : 0) + (/google/i.test(v.name) ? 5 : 0);
    voices = all.filter((v) => /^en/i.test(v.lang)).sort((a, b) => score(b) - score(a));
  }
  if (ok) {
    load();
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", load);
  }

  // 두 목소리(세트 문제 IL 대화, 2026-11-30): 이름으로 여자·남자 목소리를 가립니다.
  //  둘 다 있으면 서로 다른 목소리, 하나뿐이면 같은 목소리를 높낮이·빠르기로 구분합니다.
  const FEMALE = /female|woman|\b(aria|jenny|zira|samantha|ava|allison|susan|emma|michelle|libby|sonia|natasha|hazel|karen|moira|tessa|serena|victoria|fiona)\b|google us english/i;
  const MALE = /\bmale\b|\b(guy|david|mark|davis|christopher|eric|roger|steffan|ryan|thomas|alex|daniel|fred|george|tony|andrew|brian|william)\b/i;
  function pair() {
    const f = voices.find((v) => FEMALE.test(v.name) && !/\bmale\b/i.test(v.name.replace(/female/i, "")));
    const m = voices.find((v) => MALE.test(v.name) && !/female/i.test(v.name) && v !== f);
    if (f && m) return { f: { voice: f, pitch: 1, rate: 1 }, m: { voice: m, pitch: 1, rate: 1 }, two: true };
    const one = f || m || voices[0] || null;
    return { f: { voice: one, pitch: 1.3, rate: 1.04 }, m: { voice: one, pitch: 0.75, rate: 0.94 }, two: false };
  }

  // 읽기. onend는 다 읽었을 때(음성이 끝 신호를 안 주는 기기를 위해 글 길이로 어림한 시간에도 한 번 부름)
  //  who: "f"|"m"(두 목소리 중 하나). 없으면 기본 목소리
  function say(text, { rate = 0.95, onend, who } = {}) {
    if (!ok) { if (onend) setTimeout(onend, 300); return false; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const pv = who ? pair()[who] : null;
    const v = pv && pv.voice ? pv.voice : voices[0];
    if (v) u.voice = v;
    u.lang = v ? v.lang : "en-US";
    u.rate = rate * (pv ? pv.rate : 1);
    if (pv) u.pitch = pv.pitch;
    let done = false;
    const end = () => { if (done) return; done = true; clearTimeout(fallback); if (onend) onend(); };
    // 끝 신호를 안 주는 기기 대비 시간: 실제 빠르기(u.rate)로 어림하고, 소리가 시작되면(onstart) 그때부터 다시 잼
    //  → 온라인 목소리가 늦게 시작해도 다음 문장으로 먼저 넘어가 표시와 소리가 어긋나지 않게(2026-11-30)
    const est = (text.length * 85) / u.rate;
    let fallback = setTimeout(end, 6000 + est);
    u.onstart = () => { clearTimeout(fallback); fallback = setTimeout(end, 2500 + est); };
    u.onend = end; u.onerror = end;
    speechSynthesis.speak(u);
    return true;
  }
  function stop() { if (ok) speechSynthesis.cancel(); }
  // 영어 목소리가 없을 때 안내(이 PC의 Windows에는 한국어 목소리만 깔려 있을 수 있음)
  const NO_EN = "영어 목소리가 없어요. 크롬이나 엣지로 열거나, Windows 설정 → 시간 및 언어 → 음성 → 「음성 추가」에서 영어(미국)를 추가해 주세요.";
  const hasEnglish = () => voices.length > 0;
  const missingEnglish = () => !ok || (loaded && !voices.length);
  const voiceName = () => (voices[0] ? `${voices[0].name} (${voices[0].lang})` : !ok ? "이 브라우저는 음성 읽기를 지원하지 않아요" : loaded ? NO_EN : "영어 목소리를 찾는 중");

  // 🔊 단추: 화면 어디서든 data-say="읽을 글"인 단추를 누르면 읽습니다(결과 화면·단어장, 2026-11-30).
  const escAttr = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function btn(text, label = "🔊", title = "읽어 주기", cls = "ib", who = "") {
    return `<button type="button" class="${cls} say" data-say="${escAttr(text)}"${who ? ` data-who="${who}"` : ""} title="${escAttr(title)}" aria-label="${escAttr(title)}">${label}</button>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-say]");
    if (!b) return;
    e.preventDefault();
    if (missingEnglish() && ET.ui) ET.ui.toast(NO_EN);
    say(b.dataset.say, b.dataset.who ? { who: b.dataset.who } : {});
  });
  const pairName = () => { const p = pair(); if (!voices.length) return missingEnglish() ? "영어 목소리 없음" : "영어 목소리를 찾는 중"; return p.two ? `${p.f.voice.name} · ${p.m.voice.name}` : "목소리 하나(높낮이로 두 사람 구분)"; };

  ET.speech = { ok, say, stop, voiceName, hasEnglish, missingEnglish, NO_EN, btn, pair, pairName };
})();
