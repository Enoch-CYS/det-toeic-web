// DET 앱 설정값 — 공식 Question Guide 2026의 유형·제한시간을 그대로 씁니다.
// (count = 오늘의 훈련 한 회 출제 수. 실제 시험 문항 수 범위는 range)
window.DET = window.DET || {};
DET.config = {
  goal: 130,          // 목표 점수 DET 130 (TOEFL iBT 98~103 환산, CEFR C1)
  targetAcc: 85,      // 기록 화면 목표선(임시): 정답률 85%. 교재 분석 후 다시 정합니다.
  targetWpm: 40,      // 타자 속도 목표(비법서 10일 타이핑 플랜: 분당 40단어)
  levels: { 1: "쉬움", 2: "보통", 3: "어려움" },
  order: ["rs", "fb", "rc", "lt"],
  types: {
    rs: { name: "Read and Select", ko: "진짜 단어 고르기", sec: 5, count: 18, range: "15~18", ready: true,
          minutes: 2, tip: "아는 단어만 「진짜」. 5초가 지나면 오답이에요." },
    fb: { name: "Fill in the Blanks", ko: "단어 뒷부분 채우기", sec: 20, count: 8, range: "6~9", ready: true,
          minutes: 3, tip: "문장의 나머지에서 단서를 찾고, 철자를 정확히." },
    rc: { name: "Read and Complete", ko: "문단 빈칸 채우기", sec: 180, count: 2, range: "3~6", ready: true,
          minutes: 6, tip: "문단을 먼저 읽고 쉬운 빈칸부터." },
    lt: { name: "Listen and Type", ko: "듣고 그대로 쓰기", sec: 60, count: 6, range: "6~9", ready: true,
          minutes: 8, tip: "최대 3번 듣기. 20초·40초에 다시 듣고, 마지막 10초는 대문자·마침표 점검." }
  },
  avatars: ["🦉", "🦊", "🐻", "🐼", "🐯", "🦁", "🐨", "🐰", "🐢", "🐳", "🦅", "🐝"]
};
DET.store = ET.createStore("det.", "det-trainer");
