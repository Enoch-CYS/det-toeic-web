// 녹음 · 침묵 분석 · (선택) 받아쓰기 — DET·토익이 함께 씁니다.
//  · 녹음: 브라우저 MediaRecorder. 녹음 파일은 이 기기 밖으로 보내지 않습니다.
//  · 침묵 분석: 0.1초마다 소리 크기(RMS)를 재서 기준보다 작은 구간을 침묵으로 셉니다(이 기기 안에서만).
//  · 받아쓰기(선택): 크롬·엣지의 음성 인식(SpeechRecognition). 켜면 목소리가 구글·마이크로소프트 서버로 갑니다.
(function () {
  const ET = (window.ET = window.ET || {});
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let stream = null; // 한 번 허락받은 마이크를 세트 동안 다시 씀

  async function getMic() {
    if (stream && stream.getAudioTracks().some((t) => t.readyState === "live")) return stream;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("이 브라우저는 녹음을 지원하지 않아요.");
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    return stream;
  }
  function release() {
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }

  // 녹음 시작 → { stop(): Promise<결과>, level(): 0~1, elapsed() }
  // 결과: { blob, mime, ms, speakingMs, longestPauseMs, pauses(1.5초 이상 침묵 수), transcript }
  async function start({ transcribe = false, onLevel } = {}) {
    const s = await getMic();
    const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || "";
    const rec = new MediaRecorder(s, mime ? { mimeType: mime } : undefined);
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };

    // 소리 크기 재기
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    const src = ctx.createMediaStreamSource(s);
    const an = ctx.createAnalyser();
    an.fftSize = 1024;
    src.connect(an);
    const buf = new Float32Array(an.fftSize);
    let level = 0, speakingMs = 0, silentRun = 0, longest = 0, pauses = 0, started = false, quietest = Infinity;
    const STEP = 100;
    const t0 = performance.now();
    const iv = setInterval(() => {
      an.getFloatTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
      const rms = Math.sqrt(sum / buf.length);
      level = Math.min(1, rms * 8);
      // 주변 소음 = 지금까지 가장 조용했던 순간(곧바로 말을 시작해도 목소리를 소음으로 착각하지 않음)
      quietest = Math.min(quietest, rms);
      const speaking = rms > Math.max(0.015, Math.min(0.05, quietest * 3));
      if (speaking) {
        // 말이 다시 시작될 때만 그 앞의 침묵을 셉니다(말을 끝낸 뒤 기다린 시간은 세지 않음)
        if (silentRun > 0) { longest = Math.max(longest, silentRun); if (silentRun >= 1500) pauses++; }
        started = true; speakingMs += STEP;
        silentRun = 0;
      } else if (started) {
        silentRun += STEP;
      }
      if (onLevel) onLevel(level, speaking);
    }, STEP);

    // 받아쓰기(선택)
    let recog = null, finalText = "", interim = "";
    if (transcribe && SR) {
      try {
        recog = new SR();
        recog.lang = "en-US"; recog.continuous = true; recog.interimResults = true;
        recog.onresult = (e) => {
          interim = "";
          for (let i = e.resultIndex; i < e.results.length; i++) {
            if (e.results[i].isFinal) finalText += e.results[i][0].transcript + " ";
            else interim += e.results[i][0].transcript;
          }
        };
        recog.onend = () => { if (rec.state === "recording") { try { recog.start(); } catch (err) { /* 무시 */ } } };
        recog.start();
      } catch (err) { recog = null; }
    }

    rec.start(250);
    return {
      level: () => level,
      elapsed: () => performance.now() - t0,
      stop: () => new Promise((resolve) => {
        clearInterval(iv);
        const ms = performance.now() - t0;
        rec.onstop = () => {
          try { src.disconnect(); ctx.close(); } catch (err) { /* 무시 */ }
          if (recog) { try { recog.onend = null; recog.stop(); } catch (err) { /* 무시 */ } }
          resolve({ blob: new Blob(chunks, { type: rec.mimeType || mime || "audio/webm" }), mime: rec.mimeType || mime, ms: Math.round(ms),
            speakingMs, longestPauseMs: longest, pauses, started,
            transcript: (finalText + interim).replace(/\s+/g, " ").trim() || null });
        };
        if (rec.state !== "inactive") rec.stop(); else rec.onstop();
      })
    };
  }

  ET.recorder = { start, getMic, release, canTranscribe: !!SR, canRecord: !!(navigator.mediaDevices && window.MediaRecorder) };
})();
