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

  // 읽기. onend는 다 읽었을 때(음성이 끝 신호를 안 주는 기기를 위해 글 길이로 어림한 시간에도 한 번 부름)
  function say(text, { rate = 0.95, onend } = {}) {
    if (!ok) { if (onend) setTimeout(onend, 300); return false; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voices[0]) u.voice = voices[0];
    u.lang = voices[0] ? voices[0].lang : "en-US";
    u.rate = rate;
    let done = false;
    const end = () => { if (done) return; done = true; clearTimeout(fallback); if (onend) onend(); };
    const fallback = setTimeout(end, 2000 + (text.length * 70) / rate);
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
  function btn(text, label = "🔊", title = "읽어 주기", cls = "ib") {
    return `<button type="button" class="${cls} say" data-say="${escAttr(text)}" title="${escAttr(title)}" aria-label="${escAttr(title)}">${label}</button>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-say]");
    if (!b) return;
    e.preventDefault();
    if (missingEnglish() && ET.ui) ET.ui.toast(NO_EN);
    say(b.dataset.say);
  });

  ET.speech = { ok, say, stop, voiceName, hasEnglish, missingEnglish, NO_EN, btn };
})();
