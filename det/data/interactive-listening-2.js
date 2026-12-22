// Interactive Listening 문제은행 2판(2026-12-01) — 실전모의고사 3회분(2025.09)·시원스쿨 기본서(2025.07)의 형식·주제·길이만 참고해 새로 지은 대화 12개.
//  모양은 interactive-listening.js 머리말과 같음: 빈칸 4 + 대답 5(첫째 = 내가 대화를 여는 말), 보기 5개
window.DET = window.DET || {};
DET.packs = DET.packs || {};
DET.packs.interactiveListening.version = 2;
DET.packs.interactiveListening.items.push(
  {
    key: "photography-club", lv: 1, kind: "peer", topic: "사진 동아리 가입", them: { name: "Nora", sex: "f" },
    scen: [
      "You want to join the photography club at your school.",
      "Your classmate Nora has been a member since last year.",
      "You don't own a camera, and you are not sure when the club meets.",
      "You find Nora in the hallway before class to ask her some questions."
    ],
    scenKo: [
      "당신은 학교 사진 동아리에 들어가고 싶다.",
      "같은 반 친구 노라는 작년부터 회원이다.",
      "당신은 카메라가 없고, 동아리가 언제 모이는지도 잘 모른다.",
      "몇 가지 물어보려고 수업 전 복도에서 노라를 찾는다."
    ],
    lc: [
      { q: "Which club do you want to join?", pre: "I want to join the", a: "photography club", post: ".", ko: "나는 사진 동아리에 들어가고 싶다." },
      { q: "How long has Nora been a member?", pre: "She has been a member since", a: "last year", post: ".", ko: "그녀는 작년부터 회원이다." },
      { q: "What don't you own?", pre: "I don't own a", a: "camera", post: ".", ko: "나는 카메라가 없다." },
      { q: "Where do you find Nora?", pre: "I find her in the", a: "hallway", post: " before class.", ko: "나는 수업 전 복도에서 그녀를 찾는다." }
    ],
    talk: [
      { open: true, opts: ["Hi, Nora! Can I ask you a few questions about the photography club?", "Hi, Nora. I just quit the photography club.", "Nora, can I borrow your history notes?", "Hey! Do you know where the cafeteria is?", "Hi, Nora! I heard that you want to join the photography club. Can I help?"],
        oko: "안녕, 노라! 사진 동아리에 대해 몇 가지 물어봐도 돼?", why: "물어보러 온 목적(동아리 질문)으로 대화를 열어요." },
      { t: "Sure! Are you thinking about joining?", ko: "물론! 들어올 생각이야?",
        opts: ["Yes, but I don't own a camera. Is that a problem?", "No, I've never liked taking pictures.", "I joined the soccer team last week.", "Cameras were invented a long time ago.", "Yes, and I already own three cameras. Would you like to borrow one?"],
        oko: "응, 그런데 나는 카메라가 없어. 문제가 될까?", why: "가입 생각을 묻는 말에 답하며 걱정(카메라 없음)을 꺼내요." },
      { t: "Not at all. Most members just use their phones, and the club also lends cameras.", ko: "전혀. 회원 대부분은 그냥 휴대폰을 쓰고, 동아리에서 카메라도 빌려줘.",
        opts: ["That's great to hear. When does the club usually meet?", "Then I'll buy the most expensive camera tomorrow.", "My phone is too old to make calls.", "I don't want to borrow anything from anyone.", "Phones are not allowed in my house."],
        oko: "다행이다. 동아리는 보통 언제 모여?", why: "걱정이 풀렸으니 남은 궁금증(모임 시간)을 물어요." },
      { t: "We meet every Wednesday after school in the art room.", ko: "매주 수요일 방과 후에 미술실에서 모여.",
        opts: ["Wednesday works for me. Do I need to sign up somewhere?", "I usually eat dinner at six.", "The art room is painted blue, right?", "Oh no. I'm always busy after school on Wednesdays, so I'll see you there.", "Can we meet last Wednesday instead?"],
        oko: "수요일 괜찮아. 어디에 신청해야 해?", why: "모임 때가 맞는다고 답하고 다음 할 일(신청)을 물어요." },
      { t: "Just come this Wednesday. I'll introduce you to the club leader.", ko: "그냥 이번 수요일에 와. 동아리 회장한테 소개해 줄게.",
        opts: ["Thanks, Nora! I'll see you there on Wednesday.", "Thanks, Nora! I'll tell the club leader that you want to quit.", "The club leader should introduce himself to me first.", "I'll bring my history homework to the club.", "Wednesday is the third day of the week."],
        oko: "고마워, 노라! 수요일에 거기서 봐.", why: "초대에 감사하며 약속을 확인해요." }
    ],
    end: { t: "Great! Don't forget to bring your phone.", ko: "좋아! 휴대폰 챙기는 거 잊지 마." },
    sum: {
      model: "In this conversation, I asked my classmate Nora about joining the photography club because I don't have a camera of my own. She told me that most members take pictures with their phones and that the club also lends cameras to students. The club gets together on Wednesdays after school in the art room, so Nora invited me to come this week and promised to introduce me to the leader.",
      ko: "이 대화에서 나는 카메라가 없어서 같은 반 친구 노라에게 사진 동아리 가입에 대해 물었다. 노라는 회원 대부분이 휴대폰으로 사진을 찍고 동아리에서 카메라도 빌려준다고 알려 주었다. 동아리는 수요일 방과 후 미술실에서 모이기 때문에, 노라는 이번 주에 오라고 하며 회장에게 소개해 주겠다고 약속했다.",
      keys: [
        { k: ["photography club", "photography"], ko: "사진 동아리 가입" },
        { k: ["phones", "phone", "lends"], ko: "휴대폰·카메라 빌려줌" },
        { k: ["wednesday"], ko: "수요일 방과 후" },
        { k: ["art room"], ko: "미술실" },
        { k: ["introduce", "leader"], ko: "회장에게 소개" }
      ]
    }
  },
  {
    key: "missed-class-quiz", lv: 1, kind: "prof", topic: "결석한 수업의 퀴즈", them: { name: "Professor Lee", sex: "m" },
    scen: [
      "You missed your economics class on Monday because you had a dentist appointment.",
      "Your professor gave a short quiz in that class.",
      "You visit Professor Lee during his office hours to ask what you should do."
    ],
    scenKo: [
      "당신은 치과 예약 때문에 월요일 경제학 수업에 빠졌다.",
      "교수님은 그 수업에서 짧은 퀴즈를 내셨다.",
      "어떻게 해야 할지 여쭈려고 면담 시간에 이 교수님을 찾아간다."
    ],
    lc: [
      { q: "Which class did you miss?", pre: "I missed my", a: "economics class", post: " on Monday.", ko: "나는 월요일 경제학 수업에 빠졌다." },
      { q: "Why did you miss it?", pre: "I had a", a: "dentist appointment", post: ".", ko: "나는 치과 예약이 있었다." },
      { q: "What did the professor give in that class?", pre: "He gave a short", a: "quiz", post: ".", ko: "교수님은 짧은 퀴즈를 내셨다." },
      { q: "When are you visiting the professor?", pre: "I am visiting him during his", a: "office hours", post: ".", ko: "나는 교수님의 면담 시간에 찾아간다." }
    ],
    talk: [
      { open: true, opts: ["Hello, Professor Lee. I missed class on Monday. Could I ask what I should do?", "Hello, Professor. I'd like to skip class again next Monday.", "Hi. Could you tell me where the dentist's office is?", "Hello, Professor Lee. I took the quiz on Monday. Could I ask you about my score?", "Good morning, Professor. Economics is my least favorite subject."],
        oko: "안녕하세요, 이 교수님. 월요일 수업에 빠졌는데 어떻게 하면 될지 여쭤봐도 될까요?", why: "빠진 사정과 여쭙고 싶은 것을 함께 말하며 대화를 열어요." },
      { t: "Of course. Was everything all right?", ko: "그래요. 별일 없었나요?",
        opts: ["Yes, thank you. I just had a dentist appointment that I couldn't change.", "Yes, everything was fine. I just forgot that we had a class on Monday morning.", "Everything in the classroom was all right.", "I'd like to change my major to medicine.", "Yes, the weather was very nice on Monday."],
        oko: "네, 감사합니다. 바꿀 수 없는 치과 예약이 있었을 뿐이에요.", why: "안부에 답하며 빠진 까닭을 솔직하게 설명해요." },
      { t: "I see. We had a short quiz that day. You can take it during my office hours on Thursday.", ko: "그렇군요. 그날 짧은 퀴즈가 있었어요. 목요일 면담 시간에 볼 수 있어요.",
        opts: ["Thank you. What time on Thursday would be best?", "I don't think I need to take the quiz.", "Thank you, but I already took the quiz in class on Monday.", "Could you just give me full marks instead?", "Quizzes are usually shorter than exams."],
        oko: "감사합니다. 목요일 몇 시가 가장 좋을까요?", why: "기회를 주신 데 감사하고 정확한 시간을 물어요." },
      { t: "Come at two o'clock. Also, the lecture slides are posted online.", ko: "두 시에 와요. 그리고 강의 슬라이드는 온라인에 올려 두었어요.",
        opts: ["Great. I'll study the slides before the quiz.", "I can't use computers at all.", "Great. I'll read the slides after I finish the quiz.", "Could you explain the whole lecture again right now?", "Slides are fun at the playground."],
        oko: "좋아요. 퀴즈 전에 슬라이드를 공부할게요.", why: "알려 주신 자료로 무엇을 할지 말해요." },
      { t: "Good plan. If anything in the slides is unclear, just email me.", ko: "좋은 계획이에요. 슬라이드에서 이해 안 되는 게 있으면 이메일 줘요.",
        opts: ["I will. Thank you for your help, Professor.", "Everything is always clear to me.", "I don't have an email address.", "Could you email me the quiz answers?", "Emails are faster than letters."],
        oko: "그럴게요. 도와주셔서 감사합니다, 교수님.", why: "감사로 마무리해요. 퀴즈 답을 묻는 것은 부당한 부탁이에요." }
    ],
    end: { t: "You're welcome. See you on Thursday.", ko: "천만에요. 목요일에 봐요." },
    sum: {
      model: "In this conversation, I told Professor Lee that I had missed Monday's economics class because of a dentist appointment I could not change. He explained that there had been a short quiz that day and allowed me to take it at two o'clock on Thursday. He also said the lecture slides were online, so I will study them first and email him if anything is unclear.",
      ko: "이 대화에서 나는 이 교수님께 바꿀 수 없는 치과 예약 때문에 월요일 경제학 수업에 빠졌다고 말씀드렸다. 교수님은 그날 짧은 퀴즈가 있었다고 설명하시며 목요일 두 시에 볼 수 있게 해 주셨다. 강의 슬라이드가 온라인에 있다고 하셔서, 나는 먼저 그것을 공부하고 모르는 것이 있으면 이메일을 드릴 것이다.",
      keys: [
        { k: ["dentist"], ko: "치과 예약으로 결석" },
        { k: ["quiz"], ko: "놓친 퀴즈" },
        { k: ["thursday", "two o'clock"], ko: "목요일 2시에 보기" },
        { k: ["slides"], ko: "온라인 슬라이드 공부" },
        { k: ["email"], ko: "모르면 이메일" }
      ]
    }
  },
  {
    key: "chemistry-study-group", lv: 1, kind: "peer", topic: "화학 스터디 모임", them: { name: "Owen", sex: "m" },
    scen: [
      "Your chemistry test is next Friday, and you want to start a small study group.",
      "Your friend Owen also needs help with chemistry.",
      "You call Owen in the evening to choose a time and a place to study."
    ],
    scenKo: [
      "다음 주 금요일에 화학 시험이 있어서 당신은 작은 스터디 모임을 만들고 싶다.",
      "친구 오언도 화학에 도움이 필요하다.",
      "공부할 시간과 장소를 정하려고 저녁에 오언에게 전화한다."
    ],
    lc: [
      { q: "Which test is next Friday?", pre: "My", a: "chemistry test", post: " is next Friday.", ko: "내 화학 시험은 다음 주 금요일이다." },
      { q: "What do you want to start?", pre: "I want to start a small", a: "study group", post: ".", ko: "나는 작은 스터디 모임을 만들고 싶다." },
      { q: "Who also needs help with chemistry?", pre: "My friend", a: "Owen", post: " also needs help.", ko: "내 친구 오언도 도움이 필요하다." },
      { q: "When do you call him?", pre: "I call him in the", a: "evening", post: ".", ko: "나는 저녁에 그에게 전화한다." }
    ],
    talk: [
      { open: true, opts: ["Hi, Owen! Do you want to start a study group for the chemistry test?", "Hi, Owen. I already finished studying for every test.", "Owen, do you know any good pizza places?", "Hey, Owen. The chemistry test was really hard yesterday. How did you do on it?", "Hi! I think chemistry is the most boring subject."],
        oko: "안녕, 오언! 화학 시험 대비 스터디 모임 할래?", why: "전화한 목적(스터디 제안)으로 대화를 열어요. 시험은 아직 오지 않았어요." },
      { t: "That's a great idea. I'm really worried about the questions on balancing equations.", ko: "좋은 생각이야. 나 화학 반응식 맞추는 문제가 정말 걱정돼.",
        opts: ["Me too. We could practice those problems together first.", "Balancing on one foot is hard for me.", "I'm not worried about anything at all.", "Equations are only used in math class.", "Don't worry. The test is only about history, so we can skip equations."],
        oko: "나도. 그 문제들부터 같이 연습하면 되겠다.", why: "친구의 걱정에 공감하고 함께할 방법을 제안해요." },
      { t: "Sounds good. When are you free this week?", ko: "좋아. 이번 주 언제 시간 돼?",
        opts: ["I'm free on Tuesday and Thursday after school.", "I was free last week.", "I'll be free after the test is over.", "Free time is important for everyone.", "My free gift came in the mail."],
        oko: "화요일이랑 목요일 방과 후에 시간 있어.", why: "「이번 주 언제」에 시험 전 구체적인 때로 답해요." },
      { t: "Tuesday and Thursday work for me too. Where should we meet?", ko: "나도 화요일, 목요일 괜찮아. 어디서 만날까?",
        opts: ["How about the public library? It has quiet study rooms.", "Let's meet at a loud concert.", "How about my house on Saturday? I'm not free on Tuesday or Thursday.", "I met my cousin at the airport last year.", "Meeting is not necessary for studying together."],
        oko: "공공 도서관 어때? 조용한 공부방이 있어.", why: "「어디서」에 알맞은 장소와 까닭을 말해요." },
      { t: "Perfect. Should we invite anyone else?", ko: "완벽해. 다른 사람도 부를까?",
        opts: ["Maybe Lily. She's good at chemistry and could explain things to us.", "No, I don't want anyone else to pass the test.", "Yes, let's invite the whole school. The study room has space for three people.", "Lily's birthday is in May.", "Inviting is spelled with two i's."],
        oko: "릴리는 어때? 화학을 잘해서 우리한테 설명해 줄 수 있을 거야.", why: "누구를 부를지와 그 까닭을 말해요." }
    ],
    end: { t: "Good idea. I'll text Lily right now.", ko: "좋은 생각이야. 지금 릴리한테 문자 보낼게." },
    sum: {
      model: "In this conversation, I called my friend Owen to start a study group before our chemistry test next Friday. We agreed to meet on Tuesday and Thursday after school in a quiet study room at the public library and to practice balancing equations first, since we are both worried about them. We also decided to invite Lily because she is good at chemistry, and Owen will send her a text.",
      ko: "이 대화에서 나는 다음 주 금요일 화학 시험 전에 스터디 모임을 만들려고 친구 오언에게 전화했다. 우리는 화요일과 목요일 방과 후 공공 도서관의 조용한 공부방에서 만나고, 둘 다 걱정하는 반응식 맞추기부터 연습하기로 했다. 또 화학을 잘하는 릴리를 부르기로 했고, 오언이 릴리에게 문자를 보내기로 했다.",
      keys: [
        { k: ["study group"], ko: "스터디 모임" },
        { k: ["tuesday", "thursday"], ko: "화·목 방과 후" },
        { k: ["library"], ko: "공공 도서관" },
        { k: ["equations"], ko: "반응식 문제부터" },
        { k: ["lily"], ko: "릴리 초대" }
      ]
    }
  },
  {
    key: "field-trip-form", lv: 1, kind: "prof", topic: "현장 학습 동의서", them: { name: "Ms. Carter", sex: "f" },
    scen: [
      "Your class is going on a field trip to the science museum next Tuesday.",
      "You forgot to bring back the permission form that your parents had to sign.",
      "You go to your teacher, Ms. Carter, before school to explain."
    ],
    scenKo: [
      "당신의 반은 다음 주 화요일에 과학관으로 현장 학습을 간다.",
      "당신은 부모님이 서명해야 하는 동의서를 다시 가져오는 것을 잊었다.",
      "사정을 말씀드리려고 등교 전에 카터 선생님을 찾아간다."
    ],
    lc: [
      { q: "Where is the field trip?", pre: "We are going to the", a: "science museum", post: ".", ko: "우리는 과학관에 간다." },
      { q: "When is the trip?", pre: "The trip is", a: "next Tuesday", post: ".", ko: "현장 학습은 다음 주 화요일이다." },
      { q: "What did you forget to bring back?", pre: "I forgot to bring back the", a: "permission form", post: ".", ko: "나는 동의서를 다시 가져오는 것을 잊었다." },
      { q: "When do you go to Ms. Carter?", pre: "I go to her", a: "before school", post: ".", ko: "나는 등교 전에 선생님께 간다." }
    ],
    talk: [
      { open: true, opts: ["Good morning, Ms. Carter. I'm sorry, but I forgot to bring my permission form.", "Good morning. I don't want to go on the field trip.", "Hi, Ms. Carter. Is the museum open on Sundays?", "Good morning, Ms. Carter. Here is the permission form that my parents signed for you.", "Hello. Could I go to the museum by myself?"],
        oko: "안녕하세요, 카터 선생님. 죄송하지만 동의서 가져오는 걸 잊었어요.", why: "찾아온 까닭(동의서를 잊음)을 솔직하게 말하며 대화를 열어요." },
      { t: "Thanks for telling me. Did your parents sign it?", ko: "말해 줘서 고마워. 부모님은 서명하셨니?",
        opts: ["Yes, they did. It's on my desk at home.", "No, my parents never sign anything.", "Not yet, but I can sign it for them right now.", "Parents usually work during the day.", "The museum has many signs."],
        oko: "네, 하셨어요. 집 책상 위에 있어요.", why: "질문에 사실대로 답해요. 부모님 대신 서명하면 안 돼요." },
      { t: "Okay. Can you bring it tomorrow? I need all the forms by Friday.", ko: "그래. 내일 가져올 수 있니? 금요일까지 모든 동의서가 필요해.",
        opts: ["Yes, I'll put it in my bag tonight so I don't forget.", "Yes, I'll bring it next Tuesday when we get to the museum.", "Friday is my favorite day.", "Can I bring it next month?", "I forgot my lunch too."],
        oko: "네, 잊지 않게 오늘 밤 가방에 넣어 둘게요.", why: "부탁을 받아들이고 잊지 않을 방법까지 말해요." },
      { t: "Good. Also, remember to bring a packed lunch on the day of the trip.", ko: "좋아. 그리고 현장 학습 날 도시락 챙기는 것도 잊지 마.",
        opts: ["I will. Is there anything else we need to bring?", "I never eat lunch.", "I will. I can buy a hot lunch at school that day, right before the trip ends.", "My lunch box is blue.", "Lunch is the meal between breakfast and dinner."],
        oko: "그럴게요. 더 가져가야 할 것이 있나요?", why: "알겠다고 답하고 더 필요한 것을 물어요." },
      { t: "Just a notebook and a pencil. We'll be taking notes at the space exhibit.", ko: "공책이랑 연필만. 우주 전시를 보며 필기할 거야.",
        opts: ["Great, I'm really excited about the space exhibit.", "I don't know how to write.", "Space is very far from here.", "Could you take the notes for me?", "Pencils are made of wood."],
        oko: "좋아요. 우주 전시가 정말 기대돼요.", why: "안내에 기대감으로 답하며 대화를 마무리해요." }
    ],
    end: { t: "Me too. See you in class, and don't forget that form!", ko: "나도. 수업에서 보자, 그 동의서 잊지 말고!" },
    sum: {
      model: "In this conversation, I apologized to Ms. Carter for forgetting the permission form for our class trip to the science museum next Tuesday. Since my parents have already signed it, I promised to bring it tomorrow, before the Friday deadline. She also reminded me to pack a lunch and to bring a notebook and a pencil for taking notes at the space exhibit.",
      ko: "이 대화에서 나는 다음 주 화요일 과학관 현장 학습 동의서를 잊은 것을 카터 선생님께 사과드렸다. 부모님이 이미 서명하셨기 때문에 금요일 마감 전인 내일 가져오겠다고 약속했다. 선생님은 도시락을 싸 오고 우주 전시에서 필기할 공책과 연필도 가져오라고 일러 주셨다.",
      keys: [
        { k: ["permission form", "form"], ko: "동의서를 잊음" },
        { k: ["tomorrow"], ko: "내일 가져오기" },
        { k: ["lunch"], ko: "도시락" },
        { k: ["notebook", "pencil"], ko: "공책·연필" },
        { k: ["space exhibit", "space"], ko: "우주 전시 필기" }
      ]
    }
  },
  {
    key: "service-hours", lv: 2, kind: "prof", topic: "봉사 시간 채우기", them: { name: "Professor Diaz", sex: "m" },
    scen: [
      "To graduate, every student must complete thirty hours of community service.",
      "You have finished only twelve hours, and the deadline is the end of the semester.",
      "You meet your advisor, Professor Diaz, to ask about volunteer opportunities on campus."
    ],
    scenKo: [
      "졸업하려면 모든 학생이 지역 봉사 30시간을 채워야 한다.",
      "당신은 12시간밖에 채우지 못했고, 마감은 학기 말이다.",
      "캠퍼스 안의 봉사 기회에 대해 여쭈려고 지도 교수인 디아즈 교수님을 만난다."
    ],
    lc: [
      { q: "How many hours must every student complete?", pre: "Every student must complete", a: "thirty hours", alt: ["30 hours"], post: " of community service.", ko: "모든 학생은 지역 봉사 30시간을 채워야 한다." },
      { q: "How many hours have you finished?", pre: "I have finished only", a: "twelve hours", alt: ["12 hours"], post: ".", ko: "나는 12시간밖에 채우지 못했다." },
      { q: "When is the deadline?", pre: "The deadline is the", a: "end of the semester", post: ".", ko: "마감은 학기 말이다." },
      { q: "What are you asking about?", pre: "I am asking about", a: "volunteer opportunities", post: " on campus.", ko: "나는 캠퍼스 안의 봉사 기회에 대해 묻는다." }
    ],
    talk: [
      { open: true, opts: ["Hello, Professor Diaz. Could you help me find more community service hours?", "Hello, Professor Diaz. I finished all thirty of my service hours. Can I graduate now?", "Hi. Could you tell me how to graduate without any service?", "Hello. I'd like to work at a bank this summer.", "Good afternoon. Is the campus closed during the semester?"],
        oko: "안녕하세요, 디아즈 교수님. 봉사 시간을 더 채울 곳을 찾도록 도와주실 수 있을까요?", why: "상담 목적(봉사 시간 찾기)으로 대화를 열어요." },
      { t: "Of course. How many hours do you still need?", ko: "물론이죠. 아직 몇 시간이 더 필요하죠?",
        opts: ["I need eighteen more, because I've only done twelve.", "I need about thirty minutes to finish lunch.", "I need twelve more, because I've already done eighteen.", "Hours are made of sixty minutes.", "Twelve students joined the club."],
        oko: "열여덟 시간 더 필요해요. 열두 시간밖에 못 했거든요.", why: "30 − 12 = 18. 남은 시간을 정확히 계산해 답해요." },
      { t: "That's quite a few. The campus library needs volunteers to read to children on Saturdays.", ko: "꽤 많네요. 캠퍼스 도서관에서 토요일마다 아이들에게 책을 읽어 줄 봉사자가 필요해요.",
        opts: ["That sounds perfect. How many hours could I get each week?", "That sounds great. I've always wanted to work with animals on Saturdays.", "Saturdays are always rainy.", "The library should hire a professional instead.", "I read a book about Saturday once."],
        oko: "딱 좋네요. 매주 몇 시간을 받을 수 있나요?", why: "제안을 반기며 가장 중요한 것(시간)을 물어요." },
      { t: "About three hours each Saturday. If you start next week, you could finish in six weeks.", ko: "토요일마다 세 시간쯤이에요. 다음 주에 시작하면 6주면 끝낼 수 있어요.",
        opts: ["Great, that's well before the deadline. How do I sign up?", "Six weeks is too short for me.", "Three hours is the length of a long movie.", "Can I start last week instead?", "That's too bad. The deadline will have passed long before then."],
        oko: "좋아요, 마감보다 훨씬 전이네요. 어떻게 신청하나요?", why: "3시간 × 6주 = 18시간으로 필요한 시간을 다 채우니, 반기며 신청 방법을 물어요." },
      { t: "Just fill out the form on the library's website and mention my name.", ko: "도서관 누리집의 신청서를 쓰고 내 이름을 적으면 돼요.",
        opts: ["I'll do it tonight. Thank you so much for the suggestion.", "I don't have time to fill out forms.", "Could you fill out the form for me?", "Your name is very easy to spell.", "Websites are usually blue and white."],
        oko: "오늘 밤에 할게요. 제안해 주셔서 정말 감사합니다.", why: "할 일을 언제 할지 말하고 감사로 마무리해요." }
    ],
    end: { t: "You're welcome. I think you'll really enjoy it.", ko: "천만에요. 정말 즐거울 거예요." },
    sum: {
      model: "In this conversation, I asked my advisor, Professor Diaz, for help because I still need eighteen more community service hours to graduate. He suggested volunteering at the campus library, where I could read to children for about three hours every Saturday and finish within six weeks. I decided to apply on the library's website tonight and to mention his name on the form.",
      ko: "이 대화에서 나는 졸업하려면 봉사 시간이 아직 18시간 더 필요해서 지도 교수인 디아즈 교수님께 도움을 청했다. 교수님은 캠퍼스 도서관 봉사를 권하셨는데, 토요일마다 세 시간쯤 아이들에게 책을 읽어 주면 6주 안에 끝낼 수 있다. 나는 오늘 밤 도서관 누리집에서 신청하고 신청서에 교수님 이름을 적기로 했다.",
      keys: [
        { k: ["eighteen", "18"], ko: "18시간 더 필요" },
        { k: ["library"], ko: "캠퍼스 도서관" },
        { k: ["children"], ko: "아이들에게 책 읽기" },
        { k: ["saturday", "six weeks"], ko: "토요일 3시간·6주" },
        { k: ["website", "apply"], ko: "누리집 신청" }
      ]
    }
  },
  {
    key: "lab-partner-talk", lv: 2, kind: "peer", topic: "실험 짝과 솔직한 대화", them: { name: "Mia", sex: "f" },
    scen: [
      "You and your lab partner, Mia, must hand in a joint lab report next Wednesday.",
      "You have done most of the experiments, but Mia has not started her part of the writing.",
      "You want to talk with her honestly without starting an argument."
    ],
    scenKo: [
      "당신과 실험 짝 미아는 다음 주 수요일에 공동 실험 보고서를 내야 한다.",
      "실험은 대부분 당신이 했는데, 미아는 자기가 맡은 글쓰기를 아직 시작하지 않았다.",
      "다투지 않고 솔직하게 이야기하고 싶다."
    ],
    lc: [
      { q: "Who is your lab partner?", pre: "My lab partner is", a: "Mia", post: ".", ko: "내 실험 짝은 미아이다." },
      { q: "What must you hand in?", pre: "We must hand in a", a: "joint lab report", post: ".", ko: "우리는 공동 실험 보고서를 내야 한다." },
      { q: "What has Mia not started?", pre: "She has not started her", a: "part of the writing", post: ".", ko: "그녀는 자기가 맡은 글쓰기를 시작하지 않았다." },
      { q: "When is it due?", pre: "It is due", a: "next Wednesday", post: ".", ko: "마감은 다음 주 수요일이다." }
    ],
    talk: [
      { open: true, opts: ["Hi, Mia. Do you have a minute to talk about our lab report?", "Mia, you're the worst partner I've ever had.", "Hi, Mia. I finished your part of the report, so you can relax now.", "Hey, Mia. Do you want to go to the movies tonight?", "Hi! Did you hear that the lab is closing forever?"],
        oko: "안녕, 미아. 우리 실험 보고서에 대해 잠깐 얘기할 수 있어?", why: "다투지 않고 정중하게 이야기를 꺼내요. 첫마디부터 비난하면 대화가 어려워져요." },
      { t: "Sure. Is something wrong?", ko: "응. 뭐 잘못됐어?",
        opts: ["Well, it's due next Wednesday, and I'm a little worried because your part isn't started yet.", "Nothing is wrong. I just wanted to say hello.", "Everything is wrong with you.", "The lab is on the third floor.", "I'm wrong about many things."],
        oko: "음, 다음 주 수요일 마감인데 네 부분이 아직 시작되지 않아서 조금 걱정돼.", why: "사실(마감·진행 상황)과 내 느낌을 차분히 말해요." },
      { t: "Oh, I'm really sorry. I've had two big tests this week, and I fell behind.", ko: "아, 정말 미안해. 이번 주에 큰 시험이 두 개 있어서 밀렸어.",
        opts: ["I understand. Could you finish the results section by Monday?", "That's not my problem at all.", "I had three tests, so I'm better than you.", "Tests are usually given on paper.", "I understand. Then let's hand in the report without a results section."],
        oko: "이해해. 월요일까지 결과 부분을 끝내 줄 수 있어?", why: "사정을 이해하면서 구체적인 기한을 부탁해요." },
      { t: "Yes, I can do that. Could you send me your data from the experiments?", ko: "응, 할 수 있어. 실험 데이터 보내 줄래?",
        opts: ["Sure, I'll email you the spreadsheet tonight.", "No, the data is a secret.", "I'm sorry, but I haven't done any of the experiments yet.", "Experiments are fun but dangerous.", "Could you collect the data again?"],
        oko: "물론, 오늘 밤 스프레드시트를 이메일로 보낼게.", why: "필요한 자료를 언제 어떻게 줄지 답해요." },
      { t: "Thanks. Then we can check the whole report together on Tuesday.", ko: "고마워. 그럼 화요일에 보고서 전체를 같이 확인하자.",
        opts: ["That works for me. Thanks for being understanding.", "I'll check it alone without you.", "Tuesday is too late for anything.", "Reports are easier to read on paper.", "Sounds good. Let's check it together after we hand it in next week."],
        oko: "좋아. 이해해 줘서 고마워.", why: "계획에 동의하고 고마움으로 마무리해요. 다음 달은 마감보다 늦어요." }
    ],
    end: { t: "No, thank you for being patient with me.", ko: "아니야, 참아 줘서 내가 고맙지." },
    sum: {
      model: "In this conversation, I spoke politely with my lab partner Mia because our joint report is due next Wednesday and she had not begun her section. She apologized and explained that two big tests had put her behind, so she agreed to complete the results section by Monday. I will email her the experiment data tonight, and we plan to review the whole report together on Tuesday.",
      ko: "이 대화에서 나는 공동 보고서 마감이 다음 주 수요일인데 미아가 맡은 부분을 시작하지 않아서 정중하게 이야기를 꺼냈다. 미아는 큰 시험 두 개 때문에 밀렸다고 사과하며 월요일까지 결과 부분을 끝내기로 했다. 나는 오늘 밤 실험 데이터를 이메일로 보내고, 우리는 화요일에 보고서 전체를 함께 검토할 계획이다.",
      keys: [
        { k: ["report"], ko: "공동 실험 보고서" },
        { k: ["tests"], ko: "시험 두 개로 밀림" },
        { k: ["monday", "results section"], ko: "월요일까지 결과 부분" },
        { k: ["data", "email"], ko: "오늘 밤 데이터 보내기" },
        { k: ["tuesday"], ko: "화요일 함께 검토" }
      ]
    }
  },
  {
    key: "scholarship-essay", lv: 2, kind: "prof", topic: "장학금 에세이 조언", them: { name: "Professor Ahmed", sex: "f" },
    scen: [
      "You are applying for a scholarship for students who want to study engineering.",
      "The application requires a personal essay of five hundred words.",
      "You have written a draft, but you think it sounds too general.",
      "You visit Professor Ahmed to ask for her advice."
    ],
    scenKo: [
      "당신은 공학을 공부하려는 학생을 위한 장학금에 지원하고 있다.",
      "지원서에는 500단어짜리 개인 에세이가 필요하다.",
      "초안을 썼지만 너무 일반적으로 들린다고 생각한다.",
      "조언을 구하러 아메드 교수님을 찾아간다."
    ],
    lc: [
      { q: "What are you applying for?", pre: "I am applying for a", a: "scholarship", post: ".", ko: "나는 장학금에 지원하고 있다." },
      { q: "What do the students want to study?", pre: "They want to study", a: "engineering", post: ".", ko: "그 학생들은 공학을 공부하고 싶어 한다." },
      { q: "How long must the essay be?", pre: "It must be", a: "five hundred words", alt: ["500 words"], post: ".", ko: "에세이는 500단어여야 한다." },
      { q: "What do you think about your draft?", pre: "I think it sounds too", a: "general", post: ".", ko: "나는 초안이 너무 일반적으로 들린다고 생각한다." }
    ],
    talk: [
      { open: true, opts: ["Hello, Professor Ahmed. Could you look at my scholarship essay and give me some advice?", "Hello, Professor. Could you write my scholarship essay for me?", "Hi. I've decided not to study engineering.", "Hello, Professor Ahmed. I won the scholarship! Thank you for all of your advice on my essay.", "Good afternoon. Do you know any good restaurants nearby?"],
        oko: "안녕하세요, 아메드 교수님. 제 장학금 에세이를 보고 조언해 주실 수 있을까요?", why: "도움을 청하되, 대신 써 달라고 하지 않고 조언을 구해요." },
      { t: "I'd be happy to. What part are you most worried about?", ko: "기꺼이요. 어느 부분이 가장 걱정되나요?",
        opts: ["I feel like it sounds too general, like anyone could have written it.", "I'm worried about the weather tomorrow.", "I'm worried that it's too personal. It has too many stories about my own life in it.", "The font is too small to read.", "Essays are usually written in English."],
        oko: "누구나 쓸 수 있을 것처럼 너무 일반적으로 들리는 것 같아요.", why: "가장 걱정되는 부분을 구체적으로 말해요." },
      { t: "That's a common problem. Do you have a personal story about why you love engineering?", ko: "흔한 문제예요. 공학을 좋아하게 된 개인적인 이야기가 있나요?",
        opts: ["Yes. When I was ten, I fixed my grandmother's broken radio by myself.", "Yes. My grandmother was an engineer, and she repaired radios for more than forty years.", "Engineers build bridges and roads.", "My grandmother loves listening to music.", "I'd rather write about someone else."],
        oko: "네. 열 살 때 할머니의 고장 난 라디오를 혼자 고쳤어요.", why: "개인적인 이야기를 묻는 말에 구체적인 경험으로 답해요." },
      { t: "That's a wonderful example. Start your essay with that moment.", ko: "아주 좋은 예예요. 에세이를 그 순간으로 시작해 봐요.",
        opts: ["That's a great idea. Should I also explain how it shaped my goals?", "Radios are not used anymore.", "I'd prefer to start with a dictionary definition.", "Moments are shorter than minutes.", "That's a great idea. I'll put the radio story at the very end, after the conclusion."],
        oko: "좋은 생각이에요. 그것이 제 목표에 어떤 영향을 주었는지도 설명해야 할까요?", why: "조언을 받아들이고 한 걸음 더 나아가는 질문을 해요." },
      { t: "Exactly. Connect that story to what you hope to do in the future. The deadline is next Friday, isn't it?", ko: "바로 그거예요. 그 이야기를 앞으로 하고 싶은 일과 연결해요. 마감이 다음 주 금요일이죠?",
        opts: ["Yes, it is. Could I send you my new draft by Tuesday?", "No, the deadline was last year.", "I don't know when the deadline is.", "Fridays are usually busy for professors.", "The future is hard to predict."],
        oko: "네, 맞아요. 화요일까지 새 초안을 보내 드려도 될까요?", why: "마감을 확인하고 그 전에 다시 봐 달라고 부탁해요." }
    ],
    end: { t: "Of course. I'm looking forward to reading it.", ko: "물론이죠. 읽어 볼 날이 기대되네요." },
    sum: {
      model: "In this conversation, I asked Professor Ahmed for advice on my engineering scholarship essay because my draft seemed too general. She suggested opening with a personal story, so I will begin with the time I repaired my grandmother's broken radio at the age of ten and connect it to my future goals. I plan to send her my revised draft by Tuesday, before the deadline next Friday.",
      ko: "이 대화에서 나는 초안이 너무 일반적인 것 같아 아메드 교수님께 공학 장학금 에세이에 대한 조언을 구했다. 교수님은 개인적인 이야기로 시작하라고 하셔서, 나는 열 살 때 할머니의 고장 난 라디오를 고친 일로 시작해 앞으로의 목표와 연결할 것이다. 다음 주 금요일 마감 전인 화요일까지 고친 초안을 보내 드릴 계획이다.",
      keys: [
        { k: ["scholarship"], ko: "장학금 에세이" },
        { k: ["too general", "general"], ko: "너무 일반적" },
        { k: ["radio", "personal story"], ko: "라디오를 고친 이야기" },
        { k: ["future", "goals"], ko: "앞으로의 목표와 연결" },
        { k: ["tuesday"], ko: "화요일까지 새 초안" }
      ]
    }
  },
  {
    key: "concert-or-exam", lv: 2, kind: "peer", topic: "콘서트와 시험 사이", them: { name: "Noah", sex: "m" },
    scen: [
      "Your friend Noah has two tickets to a concert on Thursday night.",
      "He wants you to go with him, but you have a history exam on Friday morning.",
      "You meet Noah at lunch to talk about it."
    ],
    scenKo: [
      "친구 노아에게 목요일 밤 콘서트 표가 두 장 있다.",
      "노아는 당신이 함께 가기를 바라지만, 당신은 금요일 아침에 역사 시험이 있다.",
      "그 이야기를 하려고 점심시간에 노아를 만난다."
    ],
    lc: [
      { q: "What does Noah have?", pre: "Noah has two", a: "tickets", post: " to a concert.", ko: "노아에게 콘서트 표가 두 장 있다." },
      { q: "When is the concert?", pre: "The concert is on", a: "Thursday night", post: ".", ko: "콘서트는 목요일 밤이다." },
      { q: "What exam do you have?", pre: "I have a", a: "history exam", post: " on Friday morning.", ko: "나는 금요일 아침에 역사 시험이 있다." },
      { q: "When do you meet Noah?", pre: "I meet him at", a: "lunch", post: ".", ko: "나는 점심시간에 그를 만난다." }
    ],
    talk: [
      { open: true, opts: ["Hey, Noah. About the concert on Thursday, can we talk for a minute?", "Hey, Noah. I just bought my own concert tickets.", "Noah, can you take my history exam for me?", "Hey, Noah. Thanks for taking me to the concert last night. It was great!", "Hey, Noah. I hate music, so never invite me again."],
        oko: "안녕, 노아. 목요일 콘서트 말인데, 잠깐 얘기할 수 있어?", why: "초대받은 일(목요일 콘서트)로 대화를 열어요. 이미 알고 있는 콘서트예요." },
      { t: "Sure! You're coming, right? It's my favorite band.", ko: "그럼! 너 올 거지? 내가 제일 좋아하는 밴드야.",
        opts: ["I really want to, but I have a history exam on Friday morning.", "Yes, I am! My history exam is on Thursday morning, so I'll be free by then.", "Bands usually have four members.", "I've never heard of any bands.", "My favorite band broke up last year."],
        oko: "정말 가고 싶은데, 금요일 아침에 역사 시험이 있어.", why: "마음은 가고 싶다고 하면서 사정을 솔직하게 말해요." },
      { t: "Oh no. The concert ends at eleven. Is that too late?", ko: "저런. 콘서트는 11시에 끝나. 너무 늦을까?",
        opts: ["I think so. I need to sleep well before the exam.", "Eleven is a very large number.", "Concerts should start at eleven.", "No, I never sleep before exams.", "No, that's fine. My exam doesn't start until Friday afternoon."],
        oko: "그런 것 같아. 시험 전에는 잠을 잘 자야 하거든.", why: "늦은 시간이 문제인지 묻는 말에 까닭(시험 전 잠)을 들어 답해요." },
      { t: "That makes sense. Maybe I could ask my brother to go instead.", ko: "그럴 만하네. 대신 우리 형한테 가자고 해 볼까.",
        opts: ["That's a good idea. I'm sorry I can't join you this time.", "Your brother doesn't like you.", "I'll ask your brother to take my exam.", "Brothers are usually taller than sisters.", "Then I'll take both tickets."],
        oko: "좋은 생각이야. 이번에 같이 못 가서 미안해.", why: "친구의 대안을 반기며 미안한 마음을 전해요." },
      { t: "No problem. Let's do something together after your exam instead.", ko: "괜찮아. 대신 네 시험 끝나고 같이 뭐 하자.",
        opts: ["Definitely. How about going for pizza on Friday afternoon?", "I'm busy for the rest of the year.", "Exams are never finished.", "Pizza was invented in Italy.", "Good idea. Let's go for pizza on Thursday night, right before my exam."],
        oko: "좋지. 금요일 오후에 피자 먹으러 갈래?", why: "시험 뒤에 함께하자는 제안에 구체적인 때와 할 일로 답해요. 목요일 밤은 시험 전날이에요." }
    ],
    end: { t: "Deal! Good luck on your exam.", ko: "좋아! 시험 잘 봐." },
    sum: {
      model: "In this conversation, my friend Noah invited me to see his favorite band on Thursday night, but I have a history exam the next morning. Since the show finishes at eleven and I need a good night's sleep, I decided not to go, and Noah said he would ask his brother instead. To make up for it, we planned to get pizza together on Friday afternoon after my exam.",
      ko: "이 대화에서 친구 노아는 목요일 밤 자기가 좋아하는 밴드 공연에 나를 초대했지만, 나는 다음 날 아침 역사 시험이 있다. 공연이 11시에 끝나고 나는 푹 자야 해서 가지 않기로 했고, 노아는 대신 형에게 부탁하겠다고 했다. 그 대신 우리는 내 시험이 끝난 금요일 오후에 함께 피자를 먹기로 했다.",
      keys: [
        { k: ["concert", "band", "show"], ko: "목요일 공연 초대" },
        { k: ["history exam", "exam"], ko: "금요일 아침 역사 시험" },
        { k: ["sleep"], ko: "잠을 자야 함" },
        { k: ["brother"], ko: "대신 형과 감" },
        { k: ["pizza", "friday afternoon"], ko: "금요일 오후 피자" }
      ]
    }
  },
  {
    key: "survey-sample-size", lv: 3, kind: "prof", topic: "설문 응답이 모자랄 때", them: { name: "Professor Klein", sex: "m" },
    scen: [
      "You are writing a senior thesis on how students use public transportation.",
      "You sent an online survey to two hundred students, but only thirty-five responded.",
      "Your thesis advisor, Professor Klein, warned you that such a small sample might not be reliable.",
      "You meet him to discuss how to collect more responses before the deadline in March."
    ],
    scenKo: [
      "당신은 학생들이 대중교통을 어떻게 이용하는지에 관한 졸업 논문을 쓰고 있다.",
      "학생 200명에게 온라인 설문을 보냈지만 35명만 응답했다.",
      "논문 지도 교수인 클라인 교수님은 그렇게 작은 표본은 믿을 만하지 않을 수 있다고 경고하셨다.",
      "3월 마감 전에 응답을 더 모을 방법을 의논하려고 교수님을 만난다."
    ],
    lc: [
      { q: "What is your thesis about?", pre: "It is about how students use", a: "public transportation", post: ".", ko: "논문은 학생들이 대중교통을 어떻게 이용하는지에 관한 것이다." },
      { q: "How many students responded?", pre: "Only", a: "thirty-five", alt: ["35", "thirty five"], post: " students responded.", ko: "35명만 응답했다." },
      { q: "What did the professor warn you about?", pre: "He warned that a small", a: "sample", post: " might not be reliable.", ko: "교수님은 작은 표본은 믿을 만하지 않을 수 있다고 경고하셨다." },
      { q: "When is the deadline?", pre: "The deadline is in", a: "March", post: ".", ko: "마감은 3월이다." }
    ],
    talk: [
      { open: true, opts: ["Hello, Professor Klein. I'd like to talk about the low response rate on my survey.", "Hello, Professor Klein. All two hundred students answered my survey, so I'm ready to write.", "Hi. Could you fill out my survey a few hundred times?", "Hello. I've decided to change my thesis topic to music.", "Good morning. Is public transportation free for professors?"],
        oko: "안녕하세요, 클라인 교수님. 제 설문의 낮은 응답률에 대해 이야기하고 싶어요.", why: "교수님이 짚은 문제(응답 부족)를 직접 꺼내며 대화를 열어요." },
      { t: "Yes, thirty-five responses won't be enough to draw strong conclusions. How did you send the survey?", ko: "그래요, 응답 35개로는 확실한 결론을 내리기 어려워요. 설문은 어떻게 보냈나요?",
        opts: ["I only sent it once by email, and I think many students ignored it.", "I sent it by airplane.", "I handed it out on paper at bus stops, and all of the students answered it.", "Conclusions are always at the end of a paper.", "Thirty-five is an odd number."],
        oko: "이메일로 한 번만 보냈는데, 많은 학생이 그냥 넘긴 것 같아요.", why: "보낸 방법과 응답이 적은 까닭을 함께 말해요." },
      { t: "That's common. You could also hand out short paper surveys at bus stops near campus.", ko: "흔한 일이에요. 캠퍼스 근처 버스 정류장에서 짧은 종이 설문을 나눠 줄 수도 있어요.",
        opts: ["That's a great idea, since those students actually use public transportation.", "Paper surveys are bad for trees, so I'll never use them.", "Bus stops are usually painted red.", "I'd rather fill out the remaining surveys myself, since I know what students would say.", "Campus is too far from my house."],
        oko: "좋은 생각이에요. 거기 있는 학생들은 실제로 대중교통을 이용하니까요.", why: "제안의 장점(실제 이용자를 만남)을 짚어 받아들여요. 응답을 지어내는 것은 연구 윤리에 어긋나요." },
      { t: "Right. But be careful. If you only survey bus riders, your sample might be biased.", ko: "맞아요. 하지만 조심해요. 버스 타는 사람만 조사하면 표본이 한쪽으로 치우칠 수 있어요.",
        opts: ["Good point. Maybe I should also send a reminder email to the original list.", "Bias doesn't matter in research.", "That's fine. I'll survey only bus riders, because they are the people who agree with me.", "Buses are larger than cars.", "Then I'll stop collecting data."],
        oko: "좋은 지적이에요. 처음 명단에도 다시 알림 이메일을 보내야겠어요.", why: "치우침 문제를 인정하고 균형을 맞출 방법을 내놓아요." },
      { t: "Exactly. Combining both methods should give you a more balanced picture. Can you finish by the end of February?", ko: "바로 그거예요. 두 방법을 합치면 더 균형 잡힌 결과가 나올 거예요. 2월 말까지 끝낼 수 있나요?",
        opts: ["Yes, I'll start this week and send you an update in two weeks.", "No, I'll need until next year.", "February is the shortest month.", "Could you finish it for me?", "I'll combine my lunch and dinner."],
        oko: "네, 이번 주에 시작해서 2주 뒤에 진행 상황을 보내 드릴게요.", why: "기한에 답하고 구체적인 진행 계획을 말해요." }
    ],
    end: { t: "Good. That leaves you enough time to analyze the data before March.", ko: "좋아요. 그러면 3월 전에 자료를 분석할 시간이 충분해요." },
    sum: {
      model: "In this conversation, I told Professor Klein that only thirty-five of the two hundred students responded to the online survey for my thesis on public transportation. He suggested handing out brief paper surveys at bus stops close to campus, but he also warned that surveying only bus riders could make my sample biased. We agreed that I should combine both methods by also emailing a reminder, finish collecting data by the end of February, and update him in two weeks.",
      ko: "이 대화에서 나는 클라인 교수님께 대중교통에 관한 논문의 온라인 설문에 학생 200명 중 35명만 응답했다고 말씀드렸다. 교수님은 캠퍼스 근처 버스 정류장에서 짧은 종이 설문을 나눠 주라고 하시면서도, 버스 타는 사람만 조사하면 표본이 치우칠 수 있다고 경고하셨다. 우리는 알림 이메일도 보내 두 방법을 합치고, 2월 말까지 자료 모으기를 마치며, 2주 뒤 진행 상황을 알려 드리기로 했다.",
      keys: [
        { k: ["thirty-five", "35"], ko: "응답 35개뿐" },
        { k: ["bus stops", "paper surveys"], ko: "버스 정류장 종이 설문" },
        { k: ["biased", "bias"], ko: "표본 치우침 주의" },
        { k: ["reminder", "both methods", "combine"], ko: "알림 이메일과 함께" },
        { k: ["february"], ko: "2월 말까지" }
      ]
    }
  },
  {
    key: "textbook-app-idea", lv: 3, kind: "peer", topic: "교과서 나눔 앱 계획", them: { name: "Ava", sex: "f" },
    scen: [
      "Your friend Ava has an idea for a mobile app that helps students share textbooks.",
      "She wants you to join her because you know how to write code.",
      "You like the idea, but you are worried about how much time it would take during the semester.",
      "You meet her at a café to discuss the details."
    ],
    scenKo: [
      "친구 에바에게는 학생들이 교과서를 나눠 쓰도록 돕는 휴대폰 앱 아이디어가 있다.",
      "당신이 코드를 짤 줄 알기 때문에 에바는 당신이 함께하기를 바란다.",
      "아이디어는 마음에 들지만, 학기 중에 시간이 얼마나 들지 걱정된다.",
      "자세한 이야기를 하려고 카페에서 에바를 만난다."
    ],
    lc: [
      { q: "What would the app help students do?", pre: "It would help students", a: "share textbooks", post: ".", ko: "그 앱은 학생들이 교과서를 나눠 쓰도록 도울 것이다." },
      { q: "Why does Ava want you to join?", pre: "I know how to", a: "write code", post: ".", ko: "나는 코드를 짤 줄 안다." },
      { q: "What are you worried about?", pre: "I am worried about how much", a: "time", post: " it would take.", ko: "나는 시간이 얼마나 들지 걱정된다." },
      { q: "Where do you meet her?", pre: "We meet at a", a: "café", alt: ["cafe"], post: ".", ko: "우리는 카페에서 만난다." }
    ],
    talk: [
      { open: true, opts: ["Ava, I love your textbook app idea, but can we talk about how much time it would take?", "Ava, I already built the whole app last night.", "Ava, I have an idea for an app that shares textbooks. Would you like to write the code for me?", "Ava, I think sharing textbooks should be against the rules.", "Hey, have you tried the new coffee here?"],
        oko: "에바, 교과서 앱 아이디어 정말 좋아. 그런데 시간이 얼마나 걸릴지 얘기해 볼 수 있을까?", why: "아이디어를 칭찬하면서 내 걱정(시간)을 함께 꺼내 대화를 열어요." },
      { t: "Of course. I was thinking we could launch it before the end of the semester.", ko: "물론이야. 학기 끝나기 전에 출시하면 어떨까 생각했어.",
        opts: ["That might be too fast. With my classes, I could only work about five hours a week.", "That's way too slow. Let's launch it tomorrow.", "Semesters are usually about four months long.", "That sounds easy. I don't have any classes this semester, so I can work on it every day.", "Launching rockets is very expensive."],
        oko: "너무 빠를 수도 있어. 수업이 있어서 일주일에 5시간쯤밖에 못 해.", why: "출시 일정에 대해 내 상황(일주일 5시간)을 구체적으로 알려요." },
      { t: "Hmm, that's fair. What if we built a simple first version with only the most important features?", ko: "음, 그렇겠네. 가장 중요한 기능만 넣은 간단한 첫 버전을 만들면 어때?",
        opts: ["That sounds realistic. For example, just listing books and sending messages.", "That sounds realistic. Let's start with a hundred features and remove the simple ones.", "Simple things are always boring.", "Versions are numbered from one to ten.", "I'd rather build nothing at all."],
        oko: "현실적이네. 예를 들면 책 목록 올리기와 메시지 보내기만.", why: "제안에 동의하고 구체적인 예를 들어 함께 다듬어요." },
      { t: "Exactly. We could test it in our own dormitory first and get feedback.", ko: "바로 그거야. 먼저 우리 기숙사에서 시험해 보고 의견을 받을 수 있어.",
        opts: ["Good idea. If it works there, we can add features over the summer.", "Our dormitory doesn't have any students.", "Feedback is a kind of loud noise.", "Testing is only for exams.", "Good idea. Let's test it everywhere else first and try our dormitory last."],
        oko: "좋은 생각이야. 거기서 잘 되면 여름 동안 기능을 더할 수 있겠다.", why: "작게 시험하는 생각을 받아들이고 다음 단계로 이어 가요." },
      { t: "I love that plan. Should we write down who does what?", ko: "그 계획 좋다. 누가 무엇을 할지 적어 둘까?",
        opts: ["Yes. I'll handle the coding, and you could design the screens and talk to users.", "No, let's both do everything without any plan.", "Writing is easier with a pen than a pencil.", "I'll do all the work, and you can rest.", "Let's write down our favorite movies."],
        oko: "응. 코딩은 내가 맡고, 너는 화면 디자인과 사용자와 이야기하는 일을 맡으면 돼.", why: "역할을 나누자는 말에 각자 잘하는 일로 나눠요." }
    ],
    end: { t: "Perfect. I'll make a shared document tonight so we can start next week.", ko: "완벽해. 다음 주에 시작할 수 있게 오늘 밤 공유 문서를 만들게." },
    sum: {
      model: "In this conversation, my friend Ava and I discussed her idea for an app that lets students share textbooks. Because I can only spend about five hours a week on it, we decided to build a simple first version with just book listings and messaging, test it in our dormitory, and add more features over the summer. I will write the code while Ava designs the screens and talks to users, and she will set up a shared document tonight.",
      ko: "이 대화에서 친구 에바와 나는 학생들이 교과서를 나눠 쓰게 하는 앱 아이디어를 의논했다. 내가 일주일에 5시간쯤밖에 쓸 수 없어서, 우리는 책 목록과 메시지 기능만 있는 간단한 첫 버전을 만들어 기숙사에서 시험해 보고 여름에 기능을 더하기로 했다. 나는 코드를 짜고 에바는 화면을 디자인하며 사용자와 이야기하기로 했고, 에바가 오늘 밤 공유 문서를 만들기로 했다.",
      keys: [
        { k: ["textbooks", "textbook"], ko: "교과서 나눔 앱" },
        { k: ["five hours"], ko: "일주일 5시간" },
        { k: ["first version", "simple"], ko: "간단한 첫 버전" },
        { k: ["dormitory"], ko: "기숙사에서 시험" },
        { k: ["code", "design"], ko: "역할 나누기" }
      ]
    }
  },
  {
    key: "conference-invite", lv: 3, kind: "prof", topic: "학생 학회 발표 준비", them: { name: "Professor Mendes", sex: "f" },
    scen: [
      "Professor Mendes has invited you to present your research at a student conference next month.",
      "Your project compares how plants grow under different colors of light.",
      "You are excited, but you have never spoken in front of a large audience.",
      "You visit her office to ask how to prepare."
    ],
    scenKo: [
      "멘데스 교수님이 다음 달 학생 학회에서 당신의 연구를 발표하라고 초대하셨다.",
      "당신의 연구는 서로 다른 색의 빛 아래에서 식물이 어떻게 자라는지 비교한다.",
      "설레지만, 많은 사람 앞에서 말해 본 적이 없다.",
      "어떻게 준비할지 여쭈려고 교수님 연구실을 찾아간다."
    ],
    lc: [
      { q: "Where were you invited to present?", pre: "I was invited to a student", a: "conference", post: " next month.", ko: "나는 다음 달 학생 학회에 초대받았다." },
      { q: "What does your project study?", pre: "It compares how", a: "plants", post: " grow under different colors of light.", ko: "내 연구는 서로 다른 색의 빛 아래에서 식물이 어떻게 자라는지 비교한다." },
      { q: "Under what do the plants grow?", pre: "They grow under different colors of", a: "light", post: ".", ko: "식물은 서로 다른 색의 빛 아래에서 자란다." },
      { q: "What have you never done?", pre: "I have never spoken in front of a", a: "large audience", post: ".", ko: "나는 많은 사람 앞에서 말해 본 적이 없다." }
    ],
    talk: [
      { open: true, opts: ["Hello, Professor Mendes. Thank you for inviting me to the conference. Could you help me prepare?", "Hello, Professor Mendes. I'm sorry, but I can't come to the conference that you invited me to next month.", "Hi. Could you give the presentation for me?", "Hello. I've given hundreds of speeches, so I'm ready.", "Good morning. Do plants grow better in the dark?"],
        oko: "안녕하세요, 멘데스 교수님. 학회에 초대해 주셔서 감사해요. 준비하는 것을 도와주실 수 있을까요?", why: "초대에 감사하고 찾아온 목적(준비 도움)을 밝혀요." },
      { t: "Of course. You'll have ten minutes to speak, followed by five minutes of questions. How do you feel about that?", ko: "물론이죠. 10분 발표하고 이어서 5분 질문을 받아요. 어떤 느낌이에요?",
        opts: ["Honestly, I'm nervous because I've never spoken to a large audience.", "Ten minutes is far too short for me to say hello.", "I feel that questions are not allowed.", "Minutes are longer than seconds.", "I feel relaxed, because I've already given many talks to large audiences."],
        oko: "솔직히 많은 사람 앞에서 말해 본 적이 없어서 긴장돼요.", why: "느낌을 묻는 말에 솔직한 마음과 그 까닭을 말해요." },
      { t: "That's completely normal. The best cure is practice. Could you rehearse in front of our lab group next week?", ko: "아주 당연한 일이에요. 가장 좋은 약은 연습이에요. 다음 주에 우리 연구실 사람들 앞에서 연습해 볼래요?",
        opts: ["Yes, that would help a lot. Should I prepare slides for the rehearsal?", "No, practicing makes people worse.", "Our lab group is too small to listen.", "Rehearsals are only for actors.", "No, thank you. I'd rather practice for the first time at the conference itself."],
        oko: "네, 많이 도움이 될 거예요. 연습 때 슬라이드도 준비해야 할까요?", why: "제안을 받아들이고 준비할 것을 물어요." },
      { t: "Yes, but keep them simple. Use graphs to show how the plants grew under each color.", ko: "네, 하지만 간단하게요. 색깔마다 식물이 어떻게 자랐는지 그래프로 보여 주세요.",
        opts: ["That makes sense. A graph will be clearer than a long table of numbers.", "That makes sense. I'll put every number from my notebook on the first slide.", "Graphs are too colorful for science.", "Plants don't grow under colored light.", "Colors are hard to describe."],
        oko: "그렇겠네요. 긴 숫자 표보다 그래프가 더 분명할 거예요.", why: "조언의 까닭을 이해했다고 답해요. 모든 숫자를 적겠다는 말은 조언과 반대예요." },
      { t: "Exactly. And think about questions people might ask, such as why you chose those colors.", ko: "바로 그거예요. 그리고 왜 그 색들을 골랐는지처럼 사람들이 할 만한 질문도 생각해 봐요.",
        opts: ["Good idea. I'll write down possible questions and practice my answers.", "I'll refuse to answer any questions.", "Questions are usually asked at the end.", "I chose the colors because they were cheap.", "Let me ask you questions instead."],
        oko: "좋은 생각이에요. 나올 만한 질문을 적고 답을 연습할게요.", why: "조언을 받아 구체적인 준비 방법으로 답해요." }
    ],
    end: { t: "Wonderful. I'm sure you'll do a great job.", ko: "훌륭해요. 분명 잘 해낼 거예요." },
    sum: {
      model: "In this conversation, I thanked Professor Mendes for inviting me to present my research on plants grown under different colors of light at next month's student conference. Since I felt nervous about speaking to a large audience, she suggested rehearsing my ten-minute talk for our lab group next week. She also advised me to use simple graphs instead of tables and to prepare answers to questions people might ask.",
      ko: "이 대화에서 나는 다음 달 학생 학회에서 서로 다른 색의 빛 아래 자란 식물에 관한 연구를 발표하도록 초대해 주신 멘데스 교수님께 감사드렸다. 많은 사람 앞에서 말하는 것이 긴장된다고 하자, 교수님은 다음 주에 연구실 사람들 앞에서 10분 발표를 연습해 보라고 하셨다. 또 표 대신 간단한 그래프를 쓰고 사람들이 할 만한 질문에 대한 답을 준비하라고 조언하셨다.",
      keys: [
        { k: ["conference"], ko: "학생 학회 발표" },
        { k: ["nervous"], ko: "긴장됨" },
        { k: ["rehears", "lab group", "practice"], ko: "연구실 앞에서 연습" },
        { k: ["graphs", "graph"], ko: "간단한 그래프" },
        { k: ["questions"], ko: "예상 질문 준비" }
      ]
    }
  },
  {
    key: "cafeteria-cutlery", lv: 3, kind: "peer", topic: "급식실 플라스틱 줄이기", them: { name: "Daniel", sex: "m" },
    scen: [
      "You and your friend Daniel lead the school's environmental club.",
      "Every day, the cafeteria throws away large amounts of plastic cutlery.",
      "You want to propose a campaign that replaces it with reusable forks and spoons.",
      "You meet Daniel to plan what to say to the school principal."
    ],
    scenKo: [
      "당신과 친구 대니얼은 학교 환경 동아리를 이끌고 있다.",
      "급식실은 날마다 많은 양의 플라스틱 수저를 버린다.",
      "그것을 다회용 포크와 숟가락으로 바꾸는 캠페인을 제안하고 싶다.",
      "교장 선생님께 무슨 말을 할지 계획하려고 대니얼을 만난다."
    ],
    lc: [
      { q: "Which club do you lead?", pre: "We lead the school's", a: "environmental club", post: ".", ko: "우리는 학교 환경 동아리를 이끈다." },
      { q: "What does the cafeteria throw away?", pre: "It throws away large amounts of", a: "plastic cutlery", post: ".", ko: "급식실은 많은 양의 플라스틱 수저를 버린다." },
      { q: "What do you want to use instead?", pre: "We want to use", a: "reusable forks and spoons", post: ".", ko: "우리는 다회용 포크와 숟가락을 쓰고 싶다." },
      { q: "Who will you speak to?", pre: "We will speak to the school", a: "principal", post: ".", ko: "우리는 교장 선생님께 말씀드릴 것이다." }
    ],
    talk: [
      { open: true, opts: ["Daniel, let's plan what we'll say to the principal about the plastic cutlery.", "Daniel, I think we should quit the environmental club.", "Hey, Daniel. The cafeteria food is delicious today.", "Daniel, could you throw this plastic fork into the river?", "Daniel, the principal said yes to our campaign. When should we buy the reusable forks?"],
        oko: "대니얼, 플라스틱 수저에 대해 교장 선생님께 무슨 말을 할지 계획하자.", why: "오늘 만난 목적(교장 선생님께 할 제안 준비)으로 대화를 열어요." },
      { t: "Good idea. I think we need numbers. Do we know how much cutlery is thrown away?", ko: "좋아. 숫자가 필요할 것 같아. 수저가 얼마나 버려지는지 알아?",
        opts: ["Not yet, but we could count the waste for one week.", "Numbers are boring, so let's skip them.", "We throw away about a million planets.", "Cutlery is a fancy word for knives.", "Yes, the principal counted it for us last week and sent us the numbers."],
        oko: "아직 몰라. 하지만 일주일 동안 쓰레기를 세어 볼 수 있어.", why: "아직 모른다고 솔직히 말하고 알아낼 방법을 제안해요." },
      { t: "That's smart. The principal will probably ask about the cost of washing reusable forks, though.", ko: "좋은 생각이야. 그런데 교장 선생님은 아마 다회용 포크 설거지 비용을 물어보실 거야.",
        opts: ["True. We could compare that with how much the school spends on plastic each month.", "Washing is not our problem at all.", "True. Washing is free, though, so we don't need to tell her anything about the plastic forks.", "Let's tell the principal it's free, even if it isn't.", "Reusable things are always dirty."],
        oko: "맞아. 학교가 매달 플라스틱에 쓰는 돈과 비교해 볼 수 있어.", why: "예상되는 반대(설거지 비용)에 근거(비교 자료)로 답해요. 사실과 다르게 말하면 안 돼요." },
      { t: "Great. And maybe we could suggest a trial in just one lunch period first.", ko: "좋아. 그리고 먼저 점심시간 한 번에만 시험해 보자고 제안할 수도 있겠다.",
        opts: ["I like that. A small trial is easier for the school to accept.", "A trial is when someone goes to court.", "Let's change every school in the country at once.", "Lunch periods are too short to eat.", "I'd rather not suggest anything."],
        oko: "좋다. 작은 시험이 학교가 받아들이기 더 쉬울 거야.", why: "제안의 장점(받아들이기 쉬움)을 짚어 동의해요. 여기서 trial은 「시험해 보기」예요." },
      { t: "So, we count the waste, compare the costs, and propose a one-period trial. When should we meet the principal?", ko: "그럼 쓰레기를 세고, 비용을 비교하고, 한 시간 시험을 제안하자. 교장 선생님은 언제 뵐까?",
        opts: ["Let's ask for a meeting in two weeks, after we finish counting.", "Let's ask for a meeting tomorrow, before we collect any of the numbers.", "We should meet the principal ten years from now.", "Principals usually wear suits.", "Two weeks have fourteen days."],
        oko: "세는 일을 마친 뒤, 2주 뒤에 면담을 요청하자.", why: "계획 순서(자료 먼저)에 맞는 때를 제안해요. 자료를 모으기 전에 만나면 근거가 없어요." }
    ],
    end: { t: "Agreed. I'll make a counting sheet for the club members tomorrow.", ko: "좋아. 내일 동아리 회원들이 쓸 집계표를 만들게." },
    sum: {
      model: "In this conversation, Daniel and I planned how to convince the principal to replace the cafeteria's plastic cutlery with reusable forks and spoons. We decided to count the waste for one week, compare the cost of washing with what the school spends on plastic, and suggest trying the change during a single lunch period first. We will request a meeting in two weeks, and Daniel will make a sheet tomorrow for club members to record their counts.",
      ko: "이 대화에서 대니얼과 나는 급식실의 플라스틱 수저를 다회용 포크와 숟가락으로 바꾸도록 교장 선생님을 설득할 방법을 계획했다. 일주일 동안 쓰레기를 세고, 설거지 비용과 학교가 플라스틱에 쓰는 돈을 비교하며, 먼저 점심시간 한 번에만 바꿔 보자고 제안하기로 했다. 우리는 2주 뒤에 면담을 요청할 것이고, 대니얼이 내일 동아리 회원들이 쓸 집계표를 만들기로 했다.",
      keys: [
        { k: ["plastic cutlery", "cutlery"], ko: "플라스틱 수저" },
        { k: ["count"], ko: "일주일 쓰레기 세기" },
        { k: ["cost", "costs"], ko: "비용 비교" },
        { k: ["trial", "single lunch period", "one lunch period"], ko: "점심 한 시간 시험" },
        { k: ["two weeks", "meeting"], ko: "2주 뒤 면담" }
      ]
    }
  }
);
