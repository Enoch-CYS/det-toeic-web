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
          minutes: 8, tip: "최대 3번 듣기. 20초·40초에 다시 듣고, 마지막 10초는 대문자·마침표 점검." },
    // 세트 문제(2026-11-30): 「오늘의 세트」(하루 IR 1 + IL 1)와 유형별 연습. sec = 세트 전체 시계(IR은 세트마다 7·8분)
    ir: { name: "Interactive Reading", ko: "지문 하나로 6문항", sec: 420, count: 1, range: "2~3세트", ready: true, set: true, secLabel: "세트 7·8분",
          minutes: 8, tip: "문항별 시간이 없어요. 남은 시간을 보며 나누고, 마지막 제목 문제에 1분은 남기기." },
    il: { name: "Interactive Listening", ko: "듣고 채우기·대답·요약", sec: 390, count: 1, range: "2~3세트", ready: true, set: true, secLabel: "6분 30초 + 요약 75초",
          minutes: 8, tip: "상황은 몇 번이든 다시 듣기, 대화 한 줄은 한 번만. 요약은 상황·요지·결말 3문장." }
  },
  setOrder: ["ir", "il"],
  avatars: ["🦉", "🦊", "🐻", "🐼", "🐯", "🦁", "🐨", "🐰", "🐢", "🐳", "🦅", "🐝"]
};
DET.store = ET.createStore("det.", "det-trainer");
