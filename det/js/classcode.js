// 학급코드(2026-11-29) — 관리자가 정한 코드를 넣은 기기만 공부를 시작합니다.
//  · 기기마다 처음 한 번 확인하고 기억합니다. 코드가 바뀌면(판 번호 v가 달라지면) 모든 기기에서 다시 묻습니다.
//  · 앱에는 코드 원문이 없고, 소금(salt)을 섞은 SHA-256 해시만 있습니다(data/classcode.js).
//  · 관리자가 설정 화면에서 코드를 정하면 새 classcode.js를 내려받게 하고, 배포하기.bat이 다운로드 폴더에서 가져와 적용·게시합니다.
//  ※ 서버가 없는 앱이라 「우리 반만 쓰게 하는 문」 정도의 보호입니다(문제 파일 자체는 공개 저장소에 있음).
(function () {
  const norm = (c) => String(c || "").trim().toLowerCase(); // 대소문자·앞뒤 띄어쓰기는 따지지 않음
  const needed = () => !!(DET.classCode && DET.classCode.hash && DET.classCode.v);

  async function check(code) {
    const cc = DET.classCode;
    if (!needed() || !norm(code)) return false;
    return (await ET.hash(cc.salt + ":" + norm(code))) === cc.hash;
  }

  function download(text) {
    const blob = new Blob([text], { type: "text/javascript" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "classcode.js";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  const header = "// 학급코드 — 관리자가 앱 설정에서 만든 파일입니다(배포하기.bat이 다운로드 폴더에서 가져와 적용).\n" +
    "// 학급코드 원문은 저장하지 않고, 소금(salt)을 섞은 SHA-256 해시만 둡니다. null이면 학급코드 없이 누구나 시작합니다.\n" +
    "window.DET = window.DET || {};\n";

  // 새 학급코드 파일 만들기(내려받기). 돌려주는 값: 새 판 번호
  async function makeFile(code) {
    const rnd = () => Math.random().toString(36).slice(2, 10);
    const salt = rnd() + rnd();
    const v = ET.ui.today() + "-" + rnd().slice(0, 4);
    const hash = await ET.hash(salt + ":" + norm(code));
    download(header + "DET.classCode = " + JSON.stringify({ v, salt, hash, setAt: ET.ui.today() }) + ";\n");
    return v;
  }
  function offFile() { download(header + "DET.classCode = null;\n"); }

  DET.classGate = { needed, check, makeFile, offFile, norm };
})();
