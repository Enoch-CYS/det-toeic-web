// Interactive Listening 문제은행 3판(2026-12-22, DET 문제 늘리기 3판) — Claude가 새로 지은 18세트(교재·공식 연습 시험 문제 아님).
//  훈련용 12(난이도마다 교수 2 · 친구 2) + 모의고사 전용 6(mock: true, 난이도마다 교수 1 · 친구 1).
//  모양은 1판(interactive-listening.js) 머리말과 같음: 빈칸 4 + 대답 5(첫째 = 내가 여는 말), 보기 5개(정답이 맨 앞).
//  오답은 같은 주제의 말이지만 상황이나 방금 들은 말과 어긋나게 지음(들어야 풀리도록).
//  1판 배열에 push하므로 lazy.js GROUPS의 sets 묶음에서 interactive-listening.js 뒤에 읽습니다.
//  fresh = 「새 문항」 표시를 붙일 key(기기 설정 ilChecked).
window.DET = window.DET || {};
DET.packs = DET.packs || {};
(function (il) {
  const list = [
    // ── 쉬움 · 훈련 ──
    {
      key: "library-printer", lv: 1, kind: "peer", topic: "과제 인쇄하기", them: { name: "Leo", sex: "m" },
      scen: [
        "Your history report is due at ten o'clock this morning.",
        "You are trying to print it in the library, but the printer is out of paper.",
        "You have only twenty minutes before class starts.",
        "Your classmate Leo is sitting at the next table, so you ask him for help."
      ],
      scenKo: [
        "당신의 역사 보고서는 오늘 오전 10시까지 내야 한다.",
        "도서관에서 인쇄하려고 하는데 프린터에 종이가 떨어졌다.",
        "수업이 시작하기까지 20분밖에 없다.",
        "같은 반 친구 리오가 옆 탁자에 앉아 있어서 도움을 청한다."
      ],
      lc: [
        { q: "What do you have to hand in today?", pre: "I have to hand in my", a: "history report", post: ".", ko: "나는 역사 보고서를 내야 한다." },
        { q: "What is wrong with the printer?", pre: "It is out of", a: "paper", post: ".", ko: "종이가 떨어졌다." },
        { q: "How much time do you have?", pre: "I have only", a: "twenty minutes", alt: ["20 minutes"], post: " before class.", ko: "수업 전까지 20분밖에 없다." },
        { q: "Where is Leo sitting?", pre: "He is sitting at the", a: "next table", post: ".", ko: "그는 옆 탁자에 앉아 있다." }
      ],
      talk: [
        { open: true, opts: ["Hi, Leo. The printer has no paper. Do you know where I can get some?", "Hi, Leo. I finished printing my report, so you can use the printer now.", "Hi, Leo. Can you help me choose a topic for my history report?", "Hi, Leo. Our history class was canceled, so let's go home.", "Hi, Leo. Do you want to borrow some of my paper?"],
          oko: "안녕, 리오. 프린터에 종이가 없어. 어디서 구할 수 있는지 알아?", why: "지금 문제(종이가 없음)를 말하고 도움을 청해요. 보고서는 이미 썼고 인쇄만 남았어요." },
        { t: "The librarian keeps it behind the desk, but she just left for a meeting.", ko: "사서 선생님이 책상 뒤에 두시는데, 방금 회의에 가셨어.",
          opts: ["Oh no. Is there another printer I could use near here?", "Great, then I'll ask her for some right now.", "That's fine. My report isn't due until next week.", "I see. What was the meeting about?", "Then she can print it for me while I wait."],
          oko: "이런. 근처에 내가 쓸 수 있는 다른 프린터가 있을까?", why: "사서가 자리에 없으니 다른 방법을 물어야 해요. 지금 부탁하는 것은 불가능해요." },
        { t: "Yes, there's one in the computer room on the second floor.", ko: "응, 2층 컴퓨터실에 하나 있어.",
          opts: ["Perfect. Do I need a password to use it?", "But I don't want to leave the building.", "I already printed it on the second floor.", "Then I'll write the report again by hand.", "Thanks, but I don't need to print anything."],
          oko: "잘됐다. 그걸 쓰려면 비밀번호가 필요해?", why: "다른 프린터를 알게 되었으니 쓰는 방법을 물어요." },
        { t: "No, but you have to send the file from your school email.", ko: "아니, 하지만 학교 이메일로 파일을 보내야 해.",
          opts: ["Okay, I'll email it to the printer on my way upstairs.", "Okay, I'll call the printer from my phone.", "I'm sorry, but I can't remember the password.", "Good. I'll mail it from the post office after school.", "Then I'll wait here until the librarian comes back."],
          oko: "알겠어. 올라가면서 프린터로 이메일을 보낼게.", why: "학교 이메일로 보내라는 말을 그대로 실천하겠다고 답해요. 비밀번호는 필요 없다고 했어요." },
        { t: "Good idea. Do you want me to save you a seat in class?", ko: "좋은 생각이야. 교실에 네 자리를 맡아 줄까?",
          opts: ["Yes, please. I might get there just before ten.", "No, I'd like to stand in the library.", "Yes, I'll give you my seat after class.", "Sure, how much does the seat cost?", "Thanks, but the class was yesterday."],
          oko: "응, 부탁해. 10시 직전에 도착할지도 몰라.", why: "자리를 맡아 준다는 제안을 고맙게 받아들이고 까닭을 말해요." }
      ],
      end: { t: "No problem. Now hurry, and good luck!", ko: "문제없어. 이제 서둘러, 행운을 빌어!" },
      sum: {
        model: "In this conversation, I asked my classmate Leo for help because the library printer had no paper and my history report was due at ten. Leo explained that the librarian was at a meeting, but he told me about another printer in the computer room upstairs. I decided to send my file there by school email, and Leo offered to keep a seat for me in class.",
        ko: "이 대화에서 나는 도서관 프린터에 종이가 없고 역사 보고서를 10시까지 내야 해서 같은 반 친구 리오에게 도움을 청했다. 리오는 사서가 회의 중이라고 설명했지만, 위층 컴퓨터실에 다른 프린터가 있다고 알려 주었다. 나는 학교 이메일로 그곳에 파일을 보내기로 했고, 리오는 교실에 내 자리를 맡아 주겠다고 했다.",
        keys: [
          { k: ["paper"], ko: "종이가 없는 프린터" },
          { k: ["report"], ko: "역사 보고서 마감" },
          { k: ["computer room", "second floor", "upstairs"], ko: "2층 컴퓨터실 프린터" },
          { k: ["email"], ko: "학교 이메일로 보내기" },
          { k: ["seat"], ko: "자리 맡아 주기" }
        ]
      }
    },
    {
      key: "bus-driver-card", lv: 1, kind: "peer", topic: "버스 기사님께 감사 카드", them: { name: "Priya", sex: "f" },
      scen: [
        "Mr. Lopez, your school bus driver, is retiring this Friday.",
        "He has driven your bus for twelve years.",
        "You want to give him a thank-you card from all the students on the bus.",
        "You talk to your friend Priya because she is good at drawing."
      ],
      scenKo: [
        "학교 버스 기사 로페스 씨가 이번 금요일에 은퇴한다.",
        "그는 12년 동안 당신이 타는 버스를 운전했다.",
        "당신은 버스를 타는 모든 학생의 이름으로 감사 카드를 드리고 싶다.",
        "친구 프리야가 그림을 잘 그려서 이야기를 꺼낸다."
      ],
      lc: [
        { q: "When is Mr. Lopez retiring?", pre: "He is retiring this", a: "Friday", post: ".", ko: "그는 이번 금요일에 은퇴한다." },
        { q: "How long has he driven your bus?", pre: "He has driven it for", a: "twelve years", alt: ["12 years"], post: ".", ko: "그는 12년 동안 운전했다." },
        { q: "What do you want to give him?", pre: "I want to give him a", a: "thank-you card", post: ".", ko: "나는 감사 카드를 드리고 싶다." },
        { q: "What is Priya good at?", pre: "She is good at", a: "drawing", post: ".", ko: "그녀는 그림을 잘 그린다." }
      ],
      talk: [
        { open: true, opts: ["Priya, Mr. Lopez is retiring. Could you help me make a card for him?", "Priya, did you know that our bus will be late on Friday?", "Priya, Mr. Lopez gave me a card. Do you want to see it?", "Priya, could you teach me how to drive a bus?", "Priya, I finished drawing the card for Mr. Lopez last night, so I don't need any help."],
          oko: "프리야, 로페스 기사님이 은퇴하셔. 카드 만드는 걸 도와줄래?", why: "은퇴 소식과 부탁(카드 만들기)을 함께 말해 대화를 열어요." },
        { t: "I'd love to! What should I draw on the front?", ko: "좋지! 앞면에 무엇을 그릴까?",
          opts: ["How about our yellow school bus with everyone waving?", "Let's put the card in a big envelope.", "You can draw it after he leaves on Saturday.", "I think he is about sixty-five years old.", "Please write your name on the back."],
          oko: "우리 노란 학교 버스에서 모두 손을 흔드는 그림 어때?", why: "앞면에 「무엇을」 그릴지 물었으니 그림 내용을 제안해요." },
        { t: "That's cute. But how can we get all the students to sign it?", ko: "귀엽다. 그런데 어떻게 하면 모든 학생에게 서명을 받을 수 있을까?",
          opts: ["We can pass it around on the bus on Thursday morning.", "We can sign everyone's name ourselves tonight.", "Mr. Lopez can ask them to sign it for us.", "We can collect their signatures next month, when everyone has more time.", "Only the students who can draw should sign it."],
          oko: "목요일 아침에 버스에서 돌리면 돼.", why: "금요일이 은퇴 날이니 그 전에, 모두가 모이는 버스에서 돌리는 것이 알맞아요." },
        { t: "But Mr. Lopez will see us. It won't be a surprise.", ko: "하지만 로페스 기사님이 보실 거야. 깜짝 선물이 안 되잖아.",
          opts: ["You're right. Let's do it at lunch in the cafeteria instead.", "You're right. Let's ask him to close his eyes and drive.", "That's true, so let's give him the card today.", "He has seen many surprises in twelve years.", "Then we should not let the students sign it."],
          oko: "맞아. 대신 점심시간에 급식실에서 하자.", why: "들킬 수 있다는 걱정을 받아들이고 다른 장소를 제안해요." },
        { t: "Good thinking. I can finish the drawing by Wednesday night.", ko: "좋은 생각이야. 그림은 수요일 밤까지 끝낼 수 있어.",
          opts: ["Great. Then I'll bring some colored pens for the signatures.", "That's too late, because he already retired.", "Great. Then we can start the drawing on Thursday.", "Wednesday is no good. Can you finish it by Friday night, after he leaves?", "Then I'll ask someone else to draw the bus."],
          oko: "잘됐다. 그럼 나는 서명할 색 펜을 가져올게.", why: "프리야의 일정에 맞춰 내가 할 일을 나눠 맡아요." }
      ],
      end: { t: "Perfect. He's going to love it!", ko: "완벽해. 기사님이 정말 좋아하실 거야!" },
      sum: {
        model: "In this conversation, I asked my friend Priya to help me make a card for Mr. Lopez, our bus driver, who is retiring on Friday. She agreed to draw our school bus on the front and will finish the picture by Wednesday. To keep it a surprise, we decided to collect signatures at lunch in the cafeteria, and I will bring the pens.",
        ko: "이 대화에서 나는 금요일에 은퇴하시는 버스 기사 로페스 씨께 드릴 카드를 만들자고 친구 프리야에게 도움을 청했다. 프리야는 앞면에 우리 학교 버스를 그리기로 했고 수요일까지 그림을 끝낼 것이다. 깜짝 선물이 되도록 우리는 점심시간에 급식실에서 서명을 받기로 했고, 펜은 내가 가져오기로 했다.",
        keys: [
          { k: ["card"], ko: "감사 카드" },
          { k: ["retiring", "retire", "retirement"], ko: "기사님의 은퇴" },
          { k: ["draw", "drawing", "picture"], ko: "프리야가 그림" },
          { k: ["surprise"], ko: "깜짝 선물" },
          { k: ["lunch", "cafeteria"], ko: "점심시간 급식실에서 서명" }
        ]
      }
    },
    {
      key: "choir-audition", lv: 1, kind: "prof", topic: "합창단 오디션 미루기", them: { name: "Mr. Evans", sex: "m" },
      scen: [
        "You have an audition for the school choir this afternoon.",
        "You practiced for three weeks, but you woke up with a sore throat.",
        "You can speak, but you cannot sing high notes today.",
        "You visit Mr. Evans, the music teacher, before your first class."
      ],
      scenKo: [
        "당신은 오늘 오후에 학교 합창단 오디션이 있다.",
        "3주 동안 연습했지만, 아침에 일어나니 목이 아팠다.",
        "말은 할 수 있지만 오늘은 높은음을 부를 수 없다.",
        "첫 수업 전에 음악 선생님인 에번스 선생님을 찾아간다."
      ],
      lc: [
        { q: "What do you have this afternoon?", pre: "I have an audition for the", a: "school choir", post: ".", ko: "나는 학교 합창단 오디션이 있다." },
        { q: "How long did you practice?", pre: "I practiced for", a: "three weeks", alt: ["3 weeks"], post: ".", ko: "나는 3주 동안 연습했다." },
        { q: "What is wrong with you today?", pre: "I have a", a: "sore throat", post: ".", ko: "나는 목이 아프다." },
        { q: "What can't you do today?", pre: "I cannot sing", a: "high notes", post: ".", ko: "나는 높은음을 부를 수 없다." }
      ],
      talk: [
        { open: true, opts: ["Good morning, Mr. Evans. I have a sore throat. Could I talk to you about my audition?", "Good morning, Mr. Evans. My audition went very well yesterday.", "Good morning, Mr. Evans. I'd like to leave the choir after three years.", "Good morning, Mr. Evans. Could you tell me what a choir is?", "Good morning, Mr. Evans. My throat feels great, so I'm ready to sing all of the high notes now."],
          oko: "안녕하세요, 에번스 선생님. 제가 목이 아파서요. 오디션에 대해 말씀드려도 될까요?", why: "공손하게 인사하고 문제(목 아픔)와 용건(오디션)을 말해요." },
        { t: "Of course. I'm sorry to hear that. How bad is it?", ko: "물론이지. 안됐구나. 얼마나 안 좋니?",
          opts: ["I can talk, but my voice breaks when I try high notes.", "It's really good. I've never felt better.", "It takes about ten minutes to get to school.", "I practiced with my friends in the music room.", "The song has three parts, and it's very beautiful."],
          oko: "말은 할 수 있는데, 높은음을 내려고 하면 목소리가 갈라져요.", why: "얼마나 안 좋은지 물었으니 지금 목 상태를 자세히 말해요." },
        { t: "Then you shouldn't sing today. You could hurt your voice.", ko: "그러면 오늘은 노래하면 안 되겠다. 목을 다칠 수 있어.",
          opts: ["I understand. Is it possible to have my audition on another day?", "Okay, I'll sing louder so that everyone can hear me.", "I'm sorry I missed the audition last week.", "Then I'll practice the high notes all morning.", "That's all right. I only practiced once, and I didn't want to join the choir anyway."],
          oko: "알겠습니다. 다른 날에 오디션을 볼 수 있을까요?", why: "조언을 받아들이고, 3주나 연습했으니 다른 날을 부탁해요." },
        { t: "Yes. I'm listening to a few more students next Monday at four.", ko: "그래. 다음 주 월요일 4시에 학생 몇 명을 더 들을 거란다.",
          opts: ["Monday at four is fine. Should I prepare the same song?", "I'm sorry, but I can't come this afternoon.", "Four students are enough for a choir.", "Could I come at four o'clock today instead?", "Then I'll see you on Friday morning."],
          oko: "월요일 4시 좋아요. 같은 노래를 준비하면 될까요?", why: "새 날짜를 확인하고 준비할 것을 물어요." },
        { t: "Yes, the same song. Until then, drink warm water and rest your voice.", ko: "그래, 같은 노래로. 그때까지 따뜻한 물을 마시고 목을 쉬게 하렴.",
          opts: ["I will. Thank you for giving me another chance, Mr. Evans.", "I will. I'll choose a completely new song this weekend and practice it every night.", "Thank you, but I don't like cold water.", "I will sing every night until Monday.", "Thank you. I hope your throat feels better soon."],
          oko: "그럴게요. 다시 기회를 주셔서 고맙습니다, 에번스 선생님.", why: "조언을 따르겠다고 하고 감사 인사로 마무리해요. 목이 아픈 사람은 나예요." }
      ],
      end: { t: "You're welcome. Feel better soon!", ko: "천만에. 얼른 나으렴!" },
      sum: {
        model: "In this conversation, I told Mr. Evans, the music teacher, that I had a sore throat and could not sing well enough for the choir audition. He warned me that singing today might damage my voice, so he moved my audition to Monday at four. I will prepare the same song, and until then I need to rest and drink warm water.",
        ko: "이 대화에서 나는 음악 선생님인 에번스 선생님께 목이 아파서 합창단 오디션에서 제대로 노래할 수 없다고 말씀드렸다. 선생님은 오늘 노래하면 목을 다칠 수 있다고 하시며 오디션을 월요일 4시로 옮겨 주셨다. 나는 같은 노래를 준비할 것이고, 그때까지 쉬면서 따뜻한 물을 마셔야 한다.",
        keys: [
          { k: ["sore throat", "throat"], ko: "목 아픔" },
          { k: ["audition"], ko: "합창단 오디션" },
          { k: ["monday"], ko: "월요일 4시로 옮김" },
          { k: ["same song"], ko: "같은 노래" },
          { k: ["rest", "warm water"], ko: "목 쉬게 하기" }
        ]
      }
    },
    {
      key: "seat-change", lv: 1, kind: "prof", topic: "앞자리로 옮기기", them: { name: "Ms. Wood", sex: "f" },
      scen: [
        "You sit in the back row in your math class.",
        "Lately, the numbers on the board look blurry to you.",
        "You have an eye test next Tuesday, but there is a quiz this Thursday.",
        "After class, you go to your teacher, Ms. Wood, to ask about your seat."
      ],
      scenKo: [
        "당신은 수학 시간에 맨 뒷줄에 앉는다.",
        "요즘 칠판의 숫자가 흐릿하게 보인다.",
        "다음 주 화요일에 시력 검사가 있지만, 이번 목요일에 퀴즈가 있다.",
        "수업이 끝난 뒤 자리에 대해 여쭤보려고 우드 선생님께 간다."
      ],
      lc: [
        { q: "Where do you sit in math class?", pre: "I sit in the", a: "back row", post: ".", ko: "나는 맨 뒷줄에 앉는다." },
        { q: "How do the numbers on the board look?", pre: "They look", a: "blurry", post: " to me.", ko: "숫자가 흐릿하게 보인다." },
        { q: "What do you have next Tuesday?", pre: "I have an", a: "eye test", post: ".", ko: "나는 시력 검사가 있다." },
        { q: "What is happening this Thursday?", pre: "There is a", a: "quiz", post: " this Thursday.", ko: "이번 목요일에 퀴즈가 있다." }
      ],
      talk: [
        { open: true, opts: ["Excuse me, Ms. Wood. I can't see the board well. May I ask you about my seat?", "Excuse me, Ms. Wood. Could you write smaller numbers on the board?", "Excuse me, Ms. Wood. I missed your class because of my eye test.", "Excuse me, Ms. Wood. Is there any math homework for tomorrow?", "Excuse me, Ms. Wood. I'd like to move to the back row."],
          oko: "실례합니다, 우드 선생님. 칠판이 잘 안 보여서요. 제 자리에 대해 여쭤봐도 될까요?", why: "문제(칠판이 안 보임)와 용건(자리)을 공손하게 꺼내요. 이미 맨 뒷줄에 앉아 있어요." },
        { t: "Sure. Have you had any trouble with your eyes before?", ko: "그럼. 전에도 눈에 문제가 있었니?",
          opts: ["No, it started about two weeks ago, and I have an eye test on Tuesday.", "Yes, I have a lot of trouble with fractions and decimals, especially on quizzes.", "No, I've never had any trouble in your class.", "Yes, the quiz last week was very difficult.", "No, my old seat was next to the window."],
          oko: "아니요, 2주쯤 전에 시작됐고, 화요일에 시력 검사가 있어요.", why: "눈 문제가 전에도 있었는지에 답하고 지금 계획(검사)을 알려요." },
        { t: "I'm glad you're getting it checked. Would you like to sit in the front for now?", ko: "검사를 받는다니 다행이구나. 우선 앞에 앉겠니?",
          opts: ["Yes, please. That would really help me with the quiz on Thursday.", "No, thank you. I can see everything clearly from there.", "Yes, I'd like to stand in front of the class.", "I'm sorry, but I've already taken the quiz.", "Yes, but I'd like to stay in the back row until I get my new glasses next month."],
          oko: "네, 부탁드려요. 목요일 퀴즈에 정말 도움이 될 거예요.", why: "앞자리 제안을 받아들이고, 검사 전에 있는 퀴즈 때문에 필요하다고 말해요." },
        { t: "All right. Kevin sits by the door in the front row. I'll ask him to trade with you.", ko: "좋아. 케빈이 앞줄 문 옆에 앉는데, 너와 자리를 바꿔 달라고 부탁하마.",
          opts: ["Thank you. I hope he doesn't mind sitting in the back.", "Thank you. I'll sit in the back with Kevin.", "Thank you, but I don't want to trade my book.", "Kevin can sit on my chair with me.", "I didn't know that Kevin was a teacher."],
          oko: "고맙습니다. 케빈이 뒤에 앉는 걸 싫어하지 않으면 좋겠어요.", why: "자리를 바꾸면 케빈이 뒷줄로 가게 돼요. 감사와 배려를 함께 말해요." },
        { t: "I think he'll be fine. He asked me about moving last week.", ko: "괜찮을 거야. 지난주에 자리를 옮기고 싶다고 했거든.",
          opts: ["That's perfect. I'll move my things before class tomorrow.", "That's too bad. I'll stay in the back row, then, and ask someone else to trade.", "Then I'll wait until he asks you.", "Last week was even colder than this week.", "Good. I'll tell him that you said no."],
          oko: "잘됐네요. 내일 수업 전에 제 물건을 옮길게요.", why: "두 사람 모두에게 좋은 일이니 다음에 할 일을 말하며 마무리해요." }
      ],
      end: { t: "Good. Let me know how your eye test goes.", ko: "좋아. 시력 검사가 어떻게 되었는지 알려 주렴." },
      sum: {
        model: "In this conversation, I told my math teacher, Ms. Wood, that I could not see the board clearly from the back row. Since my eye test is next week but the quiz is on Thursday, she offered me a place in the front. She will ask Kevin to change seats with me, and I plan to move my things before class tomorrow.",
        ko: "이 대화에서 나는 수학 선생님인 우드 선생님께 맨 뒷줄에서 칠판이 또렷하게 보이지 않는다고 말씀드렸다. 시력 검사는 다음 주인데 퀴즈는 목요일이라서, 선생님은 앞자리를 권해 주셨다. 선생님이 케빈에게 나와 자리를 바꿔 달라고 부탁하실 것이고, 나는 내일 수업 전에 물건을 옮길 계획이다.",
        keys: [
          { k: ["board"], ko: "칠판이 잘 안 보임" },
          { k: ["eye test"], ko: "다음 주 시력 검사" },
          { k: ["quiz"], ko: "목요일 퀴즈" },
          { k: ["front"], ko: "앞자리로 옮김" },
          { k: ["kevin"], ko: "케빈과 자리 바꾸기" }
        ]
      }
    },
    // ── 보통 · 훈련 ──
    {
      key: "charity-run-training", lv: 2, kind: "peer", topic: "자선 달리기 함께 준비하기", them: { name: "Ben", sex: "m" },
      scen: [
        "You signed up for a five-kilometer charity run that takes place in six weeks.",
        "You have never run more than one kilometer without stopping.",
        "Your friend Ben finished the same race last year.",
        "You see him at the gym and decide to ask for his advice."
      ],
      scenKo: [
        "당신은 6주 뒤에 열리는 5킬로미터 자선 달리기에 신청했다.",
        "쉬지 않고 1킬로미터 넘게 달려 본 적이 없다.",
        "친구 벤은 작년에 같은 대회를 완주했다.",
        "체육관에서 벤을 보고 조언을 구하기로 한다."
      ],
      lc: [
        { q: "What did you sign up for?", pre: "I signed up for a five-kilometer", a: "charity run", post: ".", ko: "나는 5킬로미터 자선 달리기에 신청했다." },
        { q: "When does it take place?", pre: "It takes place in", a: "six weeks", alt: ["6 weeks"], post: ".", ko: "6주 뒤에 열린다." },
        { q: "What did Ben do last year?", pre: "He finished the", a: "same race", post: " last year.", ko: "그는 작년에 같은 대회를 완주했다." },
        { q: "Where do you see Ben?", pre: "I see him at the", a: "gym", post: ".", ko: "나는 체육관에서 그를 본다." }
      ],
      talk: [
        { open: true, opts: ["Hey, Ben. I signed up for the charity run, but I'm a beginner. Any advice?", "Hey, Ben. Congratulations on winning the race this morning!", "Hey, Ben. I heard you've never run a race. Would you like some tips?", "Hey, Ben. Do you know how much this gym costs per month?", "Hey, Ben. I finished the charity run last year. How about you?"],
          oko: "안녕, 벤. 자선 달리기에 신청했는데 나는 초보야. 조언 좀 해 줄래?", why: "신청한 일과 내 수준을 알리고 조언을 구해요. 작년에 완주한 사람은 벤이에요." },
        { t: "That's awesome! How far can you run now?", ko: "멋지다! 지금은 얼마나 멀리 달릴 수 있어?",
          opts: ["Only about one kilometer. Then I have to stop and walk.", "It's about two kilometers from my house to the gym.", "I can run on Mondays, Wednesdays, and Fridays.", "I can already run ten kilometers without any trouble.", "I'm going to run with about three hundred other people."],
          oko: "1킬로미터쯤이 다야. 그다음에는 멈춰서 걸어야 해.", why: "「얼마나 멀리」에 지금 실력으로 답해요. 상황 설명에 1킬로미터라고 나왔어요." },
        { t: "That's a fine place to start. I used to run for two minutes and walk for one minute.", ko: "시작으로는 괜찮아. 나는 2분 달리고 1분 걷는 식으로 했어.",
          opts: ["So walking is allowed? I thought that I should never stop.", "So you ran for three hours without a break? That's amazing.", "I see. Then I should finish the race in three minutes.", "I'd rather walk for the whole six weeks.", "That's a pity. Maybe you'll do better this year."],
          oko: "그럼 걸어도 되는 거야? 절대 멈추면 안 되는 줄 알았어.", why: "달리기와 걷기를 섞는 방법을 듣고, 내가 잘못 알던 점을 확인해요." },
        { t: "Many beginners think so. Just make the running part a little longer every week.", ko: "초보자들이 많이 그렇게 생각해. 매주 달리는 시간을 조금씩만 늘려.",
          opts: ["That sounds manageable. How many days a week should I train?", "Okay, I'll run the full five kilometers every day, starting today.", "So I should walk a little longer every week, right?", "I don't think beginners should be allowed to run.", "Then I'll begin training one week before the race."],
          oko: "그건 할 만하겠다. 일주일에 며칠이나 연습해야 해?", why: "조금씩 늘리라는 조언을 받아들이고 구체적인 계획을 물어요." },
        { t: "Three days is enough, and rest in between. I run on Saturday mornings if you want to join.", ko: "사흘이면 충분하고, 사이사이에 쉬어. 나는 토요일 아침에 달리는데 원하면 같이 하자.",
          opts: ["I'd love to. It'll be easier to keep going with a partner.", "Thanks, but the race isn't on a Saturday.", "Sure. I'll see you every day this week, then.", "I'd love to, but I don't know anyone who runs.", "That's not much time. The race is in three days, and I haven't started training."],
          oko: "좋아. 함께하면 계속하기가 더 쉬울 거야.", why: "함께 달리자는 초대를 받아들이고 까닭을 덧붙여요." }
      ],
      end: { t: "Great. Meet me at the park entrance at eight, and wear comfortable shoes.", ko: "좋아. 8시에 공원 입구에서 만나자. 편한 신발 신고 와." },
      sum: {
        model: "In this conversation, I asked my friend Ben how to prepare for a five-kilometer charity run because I am a beginner. He suggested mixing running with short walking breaks, increasing the running time each week, and training three days a week with rest days. He also invited me to join him on Saturday mornings, and we agreed to meet at the park.",
        ko: "이 대화에서 나는 초보자라서 친구 벤에게 5킬로미터 자선 달리기를 어떻게 준비해야 하는지 물었다. 벤은 달리기에 짧은 걷기를 섞고, 매주 달리는 시간을 늘리고, 쉬는 날을 두면서 일주일에 사흘 연습하라고 했다. 또 토요일 아침에 함께 달리자고 초대해서, 우리는 공원에서 만나기로 했다.",
        keys: [
          { k: ["charity run", "race"], ko: "5킬로미터 자선 달리기" },
          { k: ["beginner"], ko: "나는 초보자" },
          { k: ["walking", "walk"], ko: "걷기를 섞기" },
          { k: ["three days"], ko: "일주일에 사흘" },
          { k: ["saturday"], ko: "토요일에 함께" }
        ]
      }
    },
    {
      key: "deleted-video-files", lv: 2, kind: "peer", topic: "지워진 영상 과제", them: { name: "Zoe", sex: "f" },
      scen: [
        "You and Zoe are making a short documentary about the river in your town.",
        "Last night, you deleted two of the interviews by mistake.",
        "The video must be uploaded by Sunday evening.",
        "You feel terrible, and you call Zoe to tell her the truth."
      ],
      scenKo: [
        "당신과 조이는 마을의 강에 대한 짧은 다큐멘터리를 만들고 있다.",
        "어젯밤 당신은 실수로 인터뷰 두 개를 지웠다.",
        "영상은 일요일 저녁까지 올려야 한다.",
        "당신은 몹시 미안해하며 사실대로 말하려고 조이에게 전화한다."
      ],
      lc: [
        { q: "What is the documentary about?", pre: "It is about the", a: "river", post: " in our town.", ko: "우리 마을의 강에 대한 것이다." },
        { q: "What did you delete?", pre: "I deleted two of the", a: "interviews", post: " by mistake.", ko: "나는 실수로 인터뷰 두 개를 지웠다." },
        { q: "When must the video be uploaded?", pre: "It must be uploaded by", a: "Sunday evening", post: ".", ko: "일요일 저녁까지 올려야 한다." },
        { q: "What do you want to tell Zoe?", pre: "I want to tell her the", a: "truth", post: ".", ko: "나는 그녀에게 사실대로 말하고 싶다." }
      ],
      talk: [
        { open: true, opts: ["Zoe, I'm so sorry. I accidentally deleted two of our interviews last night.", "Zoe, I'm calling to say that our video is finished and uploaded.", "Zoe, did you delete two of our interviews last night? I can't find them anywhere on the computer.", "Zoe, let's change our topic. The river is too boring.", "Zoe, could you interview me for your documentary on Sunday?"],
          oko: "조이, 정말 미안해. 어젯밤에 실수로 우리 인터뷰 두 개를 지웠어.", why: "사실대로 말하려고 건 전화예요. 내 실수를 인정하고 사과해요." },
        { t: "Oh no. Which ones? Please don't say the fisherman's interview.", ko: "이런. 어떤 거야? 제발 어부 아저씨 인터뷰는 아니라고 해 줘.",
          opts: ["No, that one is safe. I lost the teacher's and the shop owner's.", "The fisherman said that the river was much cleaner in the past.", "Yes, I'm going to interview him next month.", "I deleted them at about eleven o'clock at night.", "Don't worry. I only deleted the ones that we recorded."],
          oko: "아니, 그건 무사해. 선생님과 가게 주인 인터뷰를 잃어버렸어.", why: "「어떤 것」인지 물었으니 지워진 두 인터뷰가 무엇인지 답해요." },
        { t: "Okay, that's better than I feared. Did you check the camera's memory card?", ko: "그래, 걱정했던 것보다는 낫네. 카메라 메모리 카드는 확인해 봤어?",
          opts: ["I did, but I had already erased it to make space for new clips.", "I did, and the camera is black with a small screen.", "Not yet. Where did you put the river?", "I did. That's why I have copies of both interviews right here in front of me.", "No, I don't think the fisherman has a memory card."],
          oko: "확인했는데, 새 영상을 담을 공간을 만들려고 이미 지웠더라고.", why: "카드를 확인했는지에 답하면서 거기서도 되살릴 수 없다는 것을 알려요." },
        { t: "Then we'll have to record them again. Are you free on Saturday?", ko: "그러면 다시 찍어야겠네. 토요일에 시간 있어?",
          opts: ["Yes, all day. I'll contact both of them tonight and set up the times.", "Yes, let's do it on Saturday of next week.", "No, but I'm free all day on Monday, so let's record both of them again then.", "Yes, I was free last Saturday, too.", "I'm free, but I don't think we need those interviews now."],
          oko: "응, 하루 종일 괜찮아. 오늘 밤 두 분께 연락해서 시간을 잡을게.", why: "마감이 일요일 저녁이니 토요일에 해야 해요. 실수한 사람으로서 할 일을 맡아요." },
        { t: "Thanks. And maybe we should keep our files in two places from now on.", ko: "고마워. 그리고 이제부터는 파일을 두 군데에 보관하는 게 좋겠어.",
          opts: ["Definitely. I'll set up a shared online folder before we record anything.", "I agree. Two interviews are more than enough.", "Good idea. I'll delete the second copy tonight.", "I don't see why. Nothing has ever gone wrong with our files.", "Sure, we can record at the school and at the river."],
          oko: "당연하지. 뭐든 찍기 전에 온라인 공유 폴더를 만들어 둘게.", why: "같은 실수를 막자는 제안에 구체적인 방법으로 답해요." }
      ],
      end: { t: "Good. And thank you for being honest with me. We'll fix this together.", ko: "좋아. 솔직하게 말해 줘서 고마워. 같이 해결하자." },
      sum: {
        model: "In this conversation, I called Zoe to admit that I had deleted two interviews for our documentary about the river. The files could not be recovered from the memory card, so we decided to film the teacher and the shop owner again on Saturday, one day before the deadline. I promised to contact them tonight and to create a shared folder so that our files are stored in two places.",
        ko: "이 대화에서 나는 강에 대한 우리 다큐멘터리의 인터뷰 두 개를 지웠다고 털어놓으려고 조이에게 전화했다. 메모리 카드에서도 파일을 되살릴 수 없어서, 우리는 마감 하루 전인 토요일에 선생님과 가게 주인을 다시 찍기로 했다. 나는 오늘 밤 두 분께 연락하고, 파일을 두 군데에 보관하도록 공유 폴더를 만들겠다고 약속했다.",
        keys: [
          { k: ["interviews", "interview"], ko: "지워진 인터뷰 두 개" },
          { k: ["documentary", "video"], ko: "강 다큐멘터리" },
          { k: ["memory card"], ko: "메모리 카드에도 없음" },
          { k: ["saturday"], ko: "토요일에 다시 찍기" },
          { k: ["folder", "two places"], ko: "공유 폴더에 함께 보관" }
        ]
      }
    },
    {
      key: "spanish-level-up", lv: 2, kind: "prof", topic: "스페인어 상급반으로 옮기기", them: { name: "Professor Morales", sex: "m" },
      scen: [
        "You are taking an intermediate Spanish course this semester.",
        "You lived in Mexico for two years as a child, so the class feels too easy.",
        "You would like to move to the advanced course, but the deadline for changes is tomorrow.",
        "You go to Professor Morales during his office hours."
      ],
      scenKo: [
        "당신은 이번 학기에 중급 스페인어 수업을 듣고 있다.",
        "어릴 때 멕시코에서 2년 살아서 수업이 너무 쉽게 느껴진다.",
        "상급반으로 옮기고 싶지만, 변경 마감이 내일이다.",
        "면담 시간에 모랄레스 교수님을 찾아간다."
      ],
      lc: [
        { q: "What course are you taking?", pre: "I am taking an", a: "intermediate", post: " Spanish course.", ko: "나는 중급 스페인어 수업을 듣고 있다." },
        { q: "Where did you live as a child?", pre: "I lived in", a: "Mexico", post: " for two years.", ko: "나는 멕시코에서 2년 살았다." },
        { q: "What would you like to do?", pre: "I would like to move to the", a: "advanced course", post: ".", ko: "나는 상급반으로 옮기고 싶다." },
        { q: "When is the deadline for changes?", pre: "The deadline is", a: "tomorrow", post: ".", ko: "마감은 내일이다." }
      ],
      talk: [
        { open: true, opts: ["Hello, Professor Morales. I'd like to ask about moving to the advanced Spanish course.", "Hello, Professor Morales. Your class is too hard for me, so I'd like an easier one.", "Hello, Professor Morales. I'm planning to live in Mexico next year.", "Hello, Professor Morales. I moved to the advanced course last week.", "Hello, Professor Morales. Could you give me one more week for my homework?"],
          oko: "안녕하세요, 모랄레스 교수님. 스페인어 상급반으로 옮기는 것에 대해 여쭤보고 싶습니다.", why: "찾아온 목적(상급반으로 옮기기)을 분명하고 공손하게 말해요." },
        { t: "I see. What makes you think you're ready for it?", ko: "그렇군요. 준비가 되었다고 생각하는 까닭은 무엇인가요?",
          opts: ["I lived in Mexico as a child, and I can follow everything in class easily.", "The advanced class starts at a more convenient time for me, and my best friend is in it.", "I've just started learning Spanish, and I really enjoy it.", "I think that the deadline is tomorrow afternoon.", "Many of my friends say that you are a kind teacher."],
          oko: "어릴 때 멕시코에서 살았고, 수업 내용을 모두 쉽게 따라갈 수 있습니다.", why: "준비가 된 근거를 묻는 말이니 실력을 보여 주는 경험을 말해요." },
        { t: "Your speaking is excellent, but the advanced course requires long essays. How is your writing?", ko: "말하기는 훌륭하지만 상급반은 긴 에세이를 써야 해요. 쓰기는 어떤가요?",
          opts: ["To be honest, it's weaker than my speaking, but I'm willing to work on it.", "I usually write with a black pen in a small notebook.", "Speaking is my favorite part of your class.", "Essays are easy to read if they are short.", "It's excellent, because I never had to write anything at all during my two years in Mexico."],
          oko: "솔직히 말하기보다 약하지만, 노력할 각오가 되어 있습니다.", why: "쓰기 실력을 물었으니 약점을 솔직히 말하고 의지를 보여요." },
        { t: "I appreciate your honesty. Could you write one page for me today, so I can check your level?", ko: "솔직해서 좋군요. 수준을 확인할 수 있게 오늘 한 쪽을 써 줄 수 있나요?",
          opts: ["Yes, I can. Is there a topic that you'd like me to write about?", "Yes, I'll give it to you after the deadline has passed.", "I'm afraid I can't speak Spanish for a whole page.", "Of course. I'll ask a friend from Mexico to write it for me.", "I'd rather write it at the end of the semester."],
          oko: "네, 할 수 있습니다. 어떤 주제로 쓰면 될까요?", why: "오늘 써야 내일 마감에 맞출 수 있어요. 부탁을 받아들이고 주제를 물어요." },
        { t: "Describe a childhood memory from Mexico. Email it to me by six this evening.", ko: "멕시코에서의 어린 시절 기억을 써 보세요. 오늘 저녁 6시까지 이메일로 보내요.",
          opts: ["I'll send it before six. If you approve, can I still change courses tomorrow?", "I'll write about my memory tonight and bring it to your office at six tomorrow morning.", "I don't remember what topic you gave me.", "Thank you. I'll write about my plans for the future.", "Six pages might be difficult, but I'll do my best."],
          oko: "6시 전에 보내겠습니다. 허락해 주시면 내일 수업을 바꿀 수 있을까요?", why: "마감 시각을 확인하고, 남은 걱정(내일까지인 변경 마감)을 물어요." }
      ],
      end: { t: "Yes. I'll read it tonight and sign your form in the morning if everything looks good.", ko: "그래요. 오늘 밤 읽어 보고, 괜찮으면 아침에 신청서에 서명해 줄게요." },
      sum: {
        model: "In this conversation, I asked Professor Morales whether I could move from intermediate to advanced Spanish because I lived in Mexico as a child. He praised my speaking but was concerned about my writing, since the higher course includes long essays. I agreed to email him one page about a childhood memory by six, and he will sign my form tomorrow morning if it is good enough.",
        ko: "이 대화에서 나는 어릴 때 멕시코에서 살았기 때문에 스페인어 중급반에서 상급반으로 옮길 수 있는지 모랄레스 교수님께 여쭤보았다. 교수님은 내 말하기를 칭찬하셨지만, 상급반에는 긴 에세이가 있어서 쓰기를 걱정하셨다. 나는 어린 시절 기억에 대해 한 쪽을 써서 6시까지 이메일로 보내기로 했고, 글이 충분히 좋으면 교수님이 내일 아침 신청서에 서명해 주실 것이다.",
        keys: [
          { k: ["advanced"], ko: "상급반으로 옮기기" },
          { k: ["mexico"], ko: "멕시코에서 산 경험" },
          { k: ["writing", "essays"], ko: "쓰기가 걱정" },
          { k: ["one page", "memory"], ko: "한 쪽 글쓰기" },
          { k: ["form", "sign"], ko: "내일 신청서 서명" }
        ]
      }
    },
    {
      key: "missing-citation", lv: 2, kind: "prof", topic: "빠뜨린 출처 표시", them: { name: "Professor Novak", sex: "f" },
      scen: [
        "Professor Novak returned your paper on ocean currents without a grade.",
        "She wrote that two paragraphs looked like they were copied from a website.",
        "You did use the website, but you forgot to name your source.",
        "You are nervous, but you visit her office to explain what happened."
      ],
      scenKo: [
        "노박 교수님이 해류에 대한 당신의 보고서를 점수 없이 돌려주었다.",
        "두 단락이 웹사이트에서 베낀 것처럼 보인다고 적혀 있었다.",
        "당신은 그 웹사이트를 참고했지만, 출처를 적는 것을 잊었다.",
        "긴장되지만, 어떻게 된 일인지 설명하려고 교수님 연구실을 찾아간다."
      ],
      lc: [
        { q: "What was your paper about?", pre: "It was about", a: "ocean currents", post: ".", ko: "해류에 대한 것이었다." },
        { q: "What was missing when the paper was returned?", pre: "It was returned without a", a: "grade", post: ".", ko: "점수 없이 돌려받았다." },
        { q: "How many paragraphs looked copied?", pre: "She said that", a: "two paragraphs", alt: ["2 paragraphs"], post: " looked copied.", ko: "교수님은 두 단락이 베낀 것처럼 보인다고 하셨다." },
        { q: "What did you forget to do?", pre: "I forgot to name my", a: "source", post: ".", ko: "나는 출처를 적는 것을 잊었다." }
      ],
      talk: [
        { open: true, opts: ["Professor Novak, I'd like to explain the two paragraphs you marked in my paper.", "Professor Novak, thank you for the excellent grade on my paper.", "Professor Novak, I think someone else copied my paper.", "Professor Novak, I haven't started my paper on ocean currents yet.", "Professor Novak, which website should I copy for the next paper?"],
          oko: "노박 교수님, 제 보고서에 표시하신 두 단락에 대해 설명드리고 싶습니다.", why: "피하지 않고 찾아온 까닭(표시된 두 단락 설명)을 바로 말해요." },
        { t: "I'm glad you came. Did you take those sentences from a website?", ko: "찾아와 줘서 다행이에요. 그 문장들을 웹사이트에서 가져왔나요?",
          opts: ["I used one for the facts, but I forgot to say where they came from.", "No, I've never looked at a website for this class.", "Yes, I copied them on purpose, and I honestly didn't think that you would notice.", "I took them to the library before I came here.", "The website has some beautiful pictures of the ocean."],
          oko: "사실을 참고하려고 웹사이트를 썼는데, 어디서 가져왔는지 적는 것을 잊었습니다.", why: "상황 설명 그대로 솔직히 말해요. 쓴 것은 맞고 출처를 빠뜨렸어요." },
        { t: "I see. Forgetting a source is still a serious problem, even if you didn't mean it.", ko: "그렇군요. 일부러 그런 게 아니더라도 출처를 빠뜨리는 것은 심각한 문제예요.",
          opts: ["I understand, and I'm sorry. Is there a way for me to correct it?", "I didn't mean it, so it isn't really a problem.", "I agree. The website should have told me.", "Then please give me the grade that I deserve today.", "I'm sorry that you copied the paragraphs."],
          oko: "이해합니다. 죄송합니다. 바로잡을 방법이 있을까요?", why: "잘못을 인정하고 사과한 뒤 바로잡을 방법을 물어요. 변명은 알맞지 않아요." },
        { t: "You can revise the paper. Put the ideas in your own words and add a list of sources.", ko: "보고서를 고쳐 내면 돼요. 내용을 자기 말로 바꾸고 출처 목록을 덧붙이세요.",
          opts: ["I'll do both. Should I also show the source inside the paragraphs?", "So I should remove all of my own ideas?", "I'll choose a different topic and write a new paper.", "Can I just add the list of sources but leave all of the sentences as they are?", "I've already lost the paper that you returned."],
          oko: "둘 다 하겠습니다. 단락 안에도 출처를 표시해야 할까요?", why: "두 가지 요구를 모두 받아들이고 더 정확하게 하려고 확인 질문을 해요." },
        { t: "Yes, right after each fact. The writing center can help you with the format.", ko: "네, 사실마다 바로 뒤에요. 형식은 글쓰기 센터에서 도와줄 거예요.",
          opts: ["I'll make an appointment there today. When should I hand in the new version?", "I don't need any help, because the format doesn't matter.", "I'll ask the writing center to write the paper for me.", "Thank you. I'll put all the facts together at the end of the paper, without any sources.", "Does the writing center have a website that I can copy?"],
          oko: "오늘 그곳에 예약하겠습니다. 고친 보고서는 언제까지 내면 될까요?", why: "도움받을 곳을 이용하겠다고 하고, 아직 모르는 것(제출 날짜)을 물어요." }
      ],
      end: { t: "Next Monday. If it's done properly, I'll grade it like any other paper.", ko: "다음 주 월요일까지요. 제대로 고치면 다른 보고서와 똑같이 채점하겠습니다." },
      sum: {
        model: "In this conversation, I explained to Professor Novak that I had used a website for my paper on ocean currents but had forgotten to name the source. She said that this was a serious problem, yet she allowed me to revise the paper by using my own words and citing each fact. I will visit the writing center for help and submit the new version next Monday.",
        ko: "이 대화에서 나는 해류에 대한 보고서에 웹사이트를 참고했지만 출처를 적는 것을 잊었다고 노박 교수님께 설명했다. 교수님은 심각한 문제라고 하셨지만, 내 말로 바꿔 쓰고 사실마다 출처를 밝혀 보고서를 고치도록 허락해 주셨다. 나는 글쓰기 센터에 가서 도움을 받고 다음 주 월요일에 고친 보고서를 낼 것이다.",
        keys: [
          { k: ["website"], ko: "웹사이트 참고" },
          { k: ["source", "cite", "citing"], ko: "출처를 빠뜨림" },
          { k: ["revise", "own words"], ko: "내 말로 고쳐 쓰기" },
          { k: ["writing center"], ko: "글쓰기 센터" },
          { k: ["monday"], ko: "다음 주 월요일 제출" }
        ]
      }
    },
    // ── 어려움 · 훈련 ──
    {
      key: "tutoring-attendance", lv: 3, kind: "peer", topic: "또래 학습 도우미 참여 늘리기", them: { name: "Idris", sex: "m" },
      scen: [
        "You and Idris run a free tutoring program for first-year students.",
        "Attendance has dropped by half since the beginning of the semester.",
        "Idris wants to cancel the program, but you believe the schedule is the real problem.",
        "You sit down with him after a nearly empty session to talk about its future."
      ],
      scenKo: [
        "당신과 이드리스는 신입생을 위한 무료 학습 도우미 프로그램을 운영한다.",
        "학기 초보다 참석자가 절반으로 줄었다.",
        "이드리스는 프로그램을 그만두고 싶어 하지만, 당신은 시간표가 진짜 문제라고 생각한다.",
        "거의 텅 빈 모임이 끝난 뒤, 앞날을 의논하려고 그와 마주 앉는다."
      ],
      lc: [
        { q: "Who is the program for?", pre: "It is for", a: "first-year students", alt: ["first year students"], post: ".", ko: "신입생을 위한 것이다." },
        { q: "How much has attendance dropped?", pre: "It has dropped by", a: "half", post: ".", ko: "절반으로 줄었다." },
        { q: "What does Idris want to do?", pre: "He wants to", a: "cancel the program", post: ".", ko: "그는 프로그램을 그만두고 싶어 한다." },
        { q: "What do you believe is the real problem?", pre: "I believe it is the", a: "schedule", post: ".", ko: "나는 시간표가 문제라고 생각한다." }
      ],
      talk: [
        { open: true, opts: ["Idris, before we decide to cancel, can we look at why students stopped coming?", "Idris, I agree with you. Let's tell everyone that the program is over.", "Idris, we need to find a much bigger room, because too many students came to our session today.", "Idris, would you like to join a tutoring program that I run?", "Idris, I think we should start charging students for each session."],
          oko: "이드리스, 그만두기로 하기 전에 학생들이 왜 안 오게 됐는지 살펴볼 수 있을까?", why: "그만두려는 이드리스의 생각을 존중하면서, 원인을 먼저 보자고 제안해요." },
        { t: "Honestly, I think they just aren't interested. Only three people showed up today.", ko: "솔직히 그냥 관심이 없는 것 같아. 오늘은 세 명밖에 안 왔잖아.",
          opts: ["Maybe, but today's session was at the same time as the biology lab.", "Three is more than we had on the first day of the semester.", "You're right. The three students were very interested in biology.", "Then let's hold every session at the same time as today's.", "I didn't come today either, so I can't say anything."],
          oko: "그럴 수도 있지만, 오늘 모임은 생물 실험 수업과 시간이 겹쳤어.", why: "「관심이 없다」는 말에, 시간표가 문제라는 내 생각의 근거를 대요." },
        { t: "I hadn't realized that. But even so, we can't find an hour that suits everybody.", ko: "그건 몰랐네. 그래도 모두에게 맞는 시간을 찾을 수는 없어.",
          opts: ["We don't need one. What if we offered two shorter sessions on different days?", "Exactly. One hour is long enough for everybody.", "Then the students should drop their biology lab.", "In that case, let's keep the current schedule exactly as it is and simply hope for the best.", "I've already found an hour that suits everybody: right now."],
          oko: "그럴 필요 없어. 서로 다른 날에 더 짧은 모임을 두 번 열면 어때?", why: "한 시간에 모두를 맞출 수 없다는 문제를, 나누어 여는 방법으로 풀어요." },
        { t: "That could work, but it would double our preparation. I'm already overwhelmed with my own courses.", ko: "될 수도 있겠지만 준비가 두 배가 되잖아. 나는 내 수업만으로도 벅차.",
          opts: ["We could use the same materials twice, and I'd lead one of the sessions alone.", "Then you should drop a few of your courses for the program.", "Don't worry. Preparing twice as much will only take a little longer.", "I'm glad that you have enough free time to help.", "We could ask the first-year students to prepare our courses."],
          oko: "같은 자료를 두 번 쓰면 되고, 한 번은 나 혼자 맡을게.", why: "부담이 커진다는 걱정을 줄여 줄 방법(자료 다시 쓰기, 역할 나누기)을 내놓아요." },
        { t: "All right, but how will we know whether it's actually making a difference?", ko: "좋아. 그런데 실제로 효과가 있는지 어떻게 알지?",
          opts: ["Let's try it for a month, count who comes, and then make a final decision.", "We'll know as soon as we announce the new schedule.", "It doesn't matter, since we've decided to cancel anyway.", "The difference between the two sessions is thirty minutes.", "Let's ask the students who have never heard of the program whether it has helped them."],
          oko: "한 달 동안 해 보면서 참석자를 세어 보고, 그때 최종 결정을 하자.", why: "효과를 확인할 방법을 물었으니 기간과 기준을 정해 답해요." }
      ],
      end: { t: "That's fair. If the numbers go up by the end of the month, I'm in for the rest of the year.", ko: "공평하네. 월말까지 숫자가 늘면 올해 끝까지 함께할게." },
      sum: {
        model: "In this conversation, Idris and I discussed whether to end our tutoring program because attendance had fallen by half. He assumed that students had lost interest, but I pointed out that the sessions clashed with a biology lab. We agreed to offer two shorter sessions on different days, reuse the same materials to limit the extra work, and count the students for a month before making a final decision.",
        ko: "이 대화에서 이드리스와 나는 참석자가 절반으로 줄어든 학습 도우미 프로그램을 끝낼지 의논했다. 그는 학생들이 관심을 잃었다고 여겼지만, 나는 모임이 생물 실험 수업과 겹쳤다고 짚어 주었다. 우리는 서로 다른 날에 더 짧은 모임을 두 번 열고, 일이 늘지 않도록 같은 자료를 다시 쓰며, 최종 결정을 하기 전에 한 달 동안 학생 수를 세어 보기로 했다.",
        keys: [
          { k: ["tutoring"], ko: "학습 도우미 프로그램" },
          { k: ["attendance", "half"], ko: "참석자가 절반으로" },
          { k: ["biology", "lab", "schedule"], ko: "실험 수업과 겹침" },
          { k: ["two shorter", "different days"], ko: "짧은 모임 두 번" },
          { k: ["month"], ko: "한 달 해 보고 결정" }
        ]
      }
    },
    {
      key: "shared-apartment", lv: 3, kind: "peer", topic: "기숙사와 자취 사이", them: { name: "Clara", sex: "f" },
      scen: [
        "Your friend Clara has found an apartment near campus and wants you to share it with her next year.",
        "The rent is slightly lower than the dormitory fee, but utilities are not included.",
        "You would have to sign a twelve-month contract, although you plan to go home for the summer.",
        "You meet Clara at the student center to talk through your concerns."
      ],
      scenKo: [
        "친구 클라라가 학교 근처 아파트를 찾았고, 내년에 당신과 함께 살고 싶어 한다.",
        "월세는 기숙사비보다 조금 싸지만, 공과금은 포함되어 있지 않다.",
        "여름에는 집에 갈 계획인데도 12개월 계약을 해야 한다.",
        "걱정되는 점을 의논하려고 학생회관에서 클라라를 만난다."
      ],
      lc: [
        { q: "Where is the apartment?", pre: "It is near", a: "campus", post: ".", ko: "학교 근처에 있다." },
        { q: "What is not included in the rent?", pre: "The rent does not include", a: "utilities", post: ".", ko: "월세에 공과금은 포함되지 않는다." },
        { q: "How long is the contract?", pre: "It is a", a: "twelve-month", alt: ["twelve month", "12-month", "12 month"], post: " contract.", ko: "12개월 계약이다." },
        { q: "What do you plan to do in the summer?", pre: "I plan to", a: "go home", post: " for the summer.", ko: "나는 여름에 집에 갈 계획이다." }
      ],
      talk: [
        { open: true, opts: ["Clara, the apartment sounds nice, but I have some concerns about the cost and the contract.", "Clara, I've already signed the contract, so we can move in tomorrow.", "Clara, I found an apartment near campus. Would you like to share it with me?", "Clara, could you help me carry my things into the dormitory?", "Clara, I'm sorry, but I'm transferring to another university next year."],
          oko: "클라라, 아파트는 좋은 것 같은데 비용과 계약이 좀 걱정돼.", why: "제안을 좋게 받아들이면서 의논하려는 두 가지 걱정을 꺼내요. 아파트를 찾은 사람은 클라라예요." },
        { t: "That's understandable. The rent is actually less than what we pay for the dorm, though.", ko: "이해해. 그래도 월세는 사실 우리가 내는 기숙사비보다 적어.",
          opts: ["True, but once we add electricity and heating, it could end up costing more.", "True, and the electricity and heating are included, so it's a great deal.", "I didn't know that the dormitory was going to be free next year.", "In that case, why don't we pay the landlord more?", "The dorm is less crowded in the summer, though."],
          oko: "맞아, 하지만 전기료와 난방비를 더하면 오히려 더 들 수도 있어.", why: "공과금이 포함되지 않는다는 상황 설명을 근거로 실제 비용을 따져요." },
        { t: "The current tenants told me they pay about sixty dollars a month in total.", ko: "지금 사는 사람들은 다 합쳐 한 달에 60달러쯤 낸다고 했어.",
          opts: ["That's thirty each, so the cost isn't a problem. The summer still worries me.", "Sixty dollars each is more than I pay for rent now.", "Then we should ask the tenants to pay our bills as well.", "That's sixty each on top of the rent, so living there would cost far more than the dorm.", "I'd rather not know how much the tenants pay."],
          oko: "그럼 각자 30달러니까 비용은 문제없네. 여름은 여전히 걱정돼.", why: "합계 60달러를 둘로 나눠 비용 걱정을 풀고, 남은 걱정(12개월 계약)으로 넘어가요." },
        { t: "Because of the contract, right? What if someone else rented your room while you were away?", ko: "계약 때문이지? 네가 없는 동안 다른 사람이 네 방을 빌리면 어때?",
          opts: ["That would solve it, as long as the landlord allows it in writing.", "That would be impossible, because I'm staying for the whole summer.", "I'd prefer to pay for an empty room all summer, since I won't be using it anyway.", "Then you would have to find a new place to live.", "Good idea. I'll rent my dormitory room to the landlord."],
          oko: "집주인이 서면으로 허락하기만 하면 해결되겠다.", why: "방을 다시 빌려주는 방법에 동의하면서 꼭 필요한 조건을 확인해요." },
        { t: "I can call him this afternoon. He wants our answer by Friday, by the way.", ko: "오늘 오후에 전화해 볼게. 참, 집주인이 금요일까지 답을 달래.",
          opts: ["Good. If he agrees to that, I'll sign. Could we see the place before Friday?", "That's fine. I'll think about it over the summer and tell you in the fall.", "Friday is too early for me to call him this afternoon.", "Then let's sign it now and ask him about the summer later.", "Please tell him that we need our answer by Friday, too."],
          oko: "좋아. 집주인이 그걸 허락하면 서명할게. 금요일 전에 집을 볼 수 있을까?", why: "조건이 맞으면 계약하겠다고 하고, 마감 전에 할 일을 제안해요." }
      ],
      end: { t: "Sure. I'll ask about a visit on Wednesday and send you a copy of the contract tonight.", ko: "물론이지. 수요일에 볼 수 있는지 물어보고, 오늘 밤 계약서 사본을 보낼게." },
      sum: {
        model: "In this conversation, Clara and I talked about sharing an apartment near campus next year. I was worried about the extra bills and the twelve-month contract, but we worked out that utilities would cost only about thirty dollars each. For the summer, she suggested renting out my room, so she will ask the landlord for permission. If he agrees, I will sign by Friday after visiting the place.",
        ko: "이 대화에서 클라라와 나는 내년에 학교 근처 아파트에서 함께 사는 것을 의논했다. 나는 추가로 드는 돈과 12개월 계약이 걱정이었지만, 따져 보니 공과금은 각자 30달러쯤밖에 들지 않았다. 여름에는 내 방을 다시 빌려주자고 클라라가 제안해서, 클라라가 집주인에게 허락을 구하기로 했다. 집주인이 동의하면 나는 집을 본 뒤 금요일까지 서명할 것이다.",
        keys: [
          { k: ["apartment"], ko: "아파트 함께 쓰기" },
          { k: ["utilities", "bills"], ko: "공과금 각자 30달러" },
          { k: ["contract"], ko: "12개월 계약" },
          { k: ["summer"], ko: "여름에 방 빌려주기" },
          { k: ["landlord"], ko: "집주인 허락" }
        ]
      }
    },
    {
      key: "unexpected-results", lv: 3, kind: "prof", topic: "예상과 다른 실험 결과", them: { name: "Professor Lindqvist", sex: "m" },
      scen: [
        "For your psychology project, you predicted that background music would improve memory.",
        "However, the students who studied in silence remembered more words.",
        "You are worried that your project has failed, and the report is due in ten days.",
        "You visit Professor Lindqvist to ask what you should do with your results."
      ],
      scenKo: [
        "심리학 과제에서 당신은 배경 음악이 기억력을 높일 것이라고 예측했다.",
        "그러나 조용한 곳에서 공부한 학생들이 낱말을 더 많이 기억했다.",
        "과제가 실패한 것 같아 걱정되고, 보고서는 열흘 뒤까지 내야 한다.",
        "결과를 어떻게 해야 할지 여쭤보려고 린드크비스트 교수님을 찾아간다."
      ],
      lc: [
        { q: "What did you predict?", pre: "I predicted that background music would improve", a: "memory", post: ".", ko: "나는 배경 음악이 기억력을 높일 것이라고 예측했다." },
        { q: "Which students remembered more words?", pre: "The students who studied in", a: "silence", post: " remembered more words.", ko: "조용한 곳에서 공부한 학생들이 낱말을 더 많이 기억했다." },
        { q: "When is the report due?", pre: "It is due in", a: "ten days", alt: ["10 days"], post: ".", ko: "열흘 뒤까지이다." },
        { q: "What do you want to ask about?", pre: "I want to ask what I should do with my", a: "results", post: ".", ko: "나는 결과를 어떻게 해야 할지 묻고 싶다." }
      ],
      talk: [
        { open: true, opts: ["Professor Lindqvist, my results are the opposite of what I predicted. May I ask what I should do?", "Professor Lindqvist, my experiment proved that music improves memory, just as I predicted.", "Professor Lindqvist, I haven't collected any results yet. May I have ten more days?", "Professor Lindqvist, could you play some music while I write my report?", "Professor Lindqvist, I can't remember what my project was about."],
          oko: "린드크비스트 교수님, 제 결과가 예측과 반대로 나왔습니다. 어떻게 해야 할지 여쭤봐도 될까요?", why: "결과가 예측과 다르다는 문제와 찾아온 까닭을 간단히 말해요." },
        { t: "That happens more often than you'd think. Why does it trouble you?", ko: "생각보다 자주 있는 일이에요. 왜 걱정이 되나요?",
          opts: ["I'm afraid that my project will be seen as a failure.", "It happened in the library on a Tuesday afternoon.", "I'm troubled because the results matched my prediction too closely.", "Because I think about music more often than you do.", "It doesn't. I've already changed the numbers in my report."],
          oko: "제 과제가 실패로 여겨질까 봐 걱정됩니다.", why: "걱정하는 「까닭」을 물었으니 실패로 보일까 두렵다고 솔직하게 답해요." },
        { t: "Not at all. A result that contradicts your prediction can be just as valuable, provided you explain it.", ko: "전혀요. 예측에 어긋나는 결과도, 설명만 잘한다면 똑같이 가치가 있어요.",
          opts: ["So instead of hiding it, I should discuss why music might have distracted people?", "So I should repeat the experiment until I get the result I predicted?", "So I should change my prediction to make it look correct?", "Then a result is only valuable if it supports the prediction?", "So I should leave the results out and explain only my prediction?"],
          oko: "그러니까 숨기지 말고, 음악이 왜 집중을 흩뜨렸을지 다루어야겠군요?", why: "「설명하면 가치가 있다」는 말을 내 과제에 맞게 풀어 확인해요. 예측을 고치거나 결과를 빼는 것은 정직하지 않아요." },
        { t: "Precisely. What kind of music did you use? Did it have lyrics?", ko: "바로 그거예요. 어떤 음악을 썼나요? 가사가 있었나요?",
          opts: ["Yes, they were pop songs, so the lyrics may have interfered with the words.", "Yes, I used silence for the first group and noise for the second.", "No, I don't usually listen to music when I study.", "Yes, the participants wrote the lyrics themselves and sang them very well after the experiment.", "I used it for about fifteen minutes in each session."],
          oko: "네, 대중가요였습니다. 그래서 가사가 낱말 외우기를 방해했을지도 모르겠네요.", why: "음악 종류와 가사 여부에 답하고, 결과를 설명할 실마리로 이어 가요." },
        { t: "That's a promising explanation. You could suggest testing instrumental music in a future study.", ko: "그럴듯한 설명이네요. 다음 연구에서는 연주곡으로 시험해 보자고 제안할 수 있겠어요.",
          opts: ["I'll add that to the last section. Could you look at my draft before I submit it?", "I'll run that study tonight and quietly replace all of my old results with the new ones.", "I'll suggest that future studies use songs with even more lyrics.", "But I don't know how to play an instrument.", "Thank you. In that case, I won't need to write a report."],
          oko: "마지막 부분에 그 내용을 넣겠습니다. 내기 전에 초안을 봐 주실 수 있을까요?", why: "제안을 보고서에 반영하겠다고 하고 다음 도움을 공손히 부탁해요." }
      ],
      end: { t: "Certainly. Send it to me by next Wednesday, and I'll return it with comments.", ko: "물론이죠. 다음 주 수요일까지 보내면 의견을 적어 돌려줄게요." },
      sum: {
        model: "In this conversation, I asked Professor Lindqvist what to do because my experiment showed that silence, not music, helped students remember words. He reassured me that unexpected findings are useful if they are explained well. We concluded that the lyrics may have disturbed the participants, so I will propose a future study with instrumental music. I will also send him my draft by next Wednesday for comments.",
        ko: "이 대화에서 나는 실험에서 음악이 아니라 조용함이 낱말 기억에 도움이 되는 것으로 나와서 어떻게 해야 할지 린드크비스트 교수님께 여쭤보았다. 교수님은 예상 밖의 결과도 잘 설명하면 쓸모가 있다고 안심시켜 주셨다. 우리는 가사가 참가자를 방해했을 수 있다고 결론 내렸고, 나는 연주곡을 쓰는 다음 연구를 제안할 것이다. 또 다음 주 수요일까지 초안을 보내 의견을 받기로 했다.",
        keys: [
          { k: ["music"], ko: "음악과 기억력 실험" },
          { k: ["silence", "unexpected", "opposite"], ko: "예측과 다른 결과" },
          { k: ["lyrics"], ko: "가사가 방해" },
          { k: ["instrumental", "future study"], ko: "연주곡으로 다음 연구" },
          { k: ["draft"], ko: "초안 보내기" }
        ]
      }
    },
    {
      key: "leave-of-absence", lv: 3, kind: "prof", topic: "한 학기 휴학 고민", them: { name: "Professor Abara", sex: "f" },
      scen: [
        "Your family runs a small bakery, and your father recently injured his back.",
        "You are thinking about taking a semester off to help at the shop.",
        "Your main worry is that you might lose your scholarship.",
        "You make an appointment with your academic advisor, Professor Abara."
      ],
      scenKo: [
        "당신의 가족은 작은 빵집을 하는데, 최근 아버지가 허리를 다치셨다.",
        "가게를 도우려고 한 학기를 쉴까 생각하고 있다.",
        "가장 큰 걱정은 장학금을 잃을지도 모른다는 것이다.",
        "지도 교수인 아바라 교수님과 면담 약속을 잡는다."
      ],
      lc: [
        { q: "What does your family run?", pre: "My family runs a small", a: "bakery", post: ".", ko: "우리 가족은 작은 빵집을 한다." },
        { q: "What happened to your father?", pre: "He recently injured his", a: "back", post: ".", ko: "아버지가 최근 허리를 다치셨다." },
        { q: "What are you thinking about doing?", pre: "I am thinking about taking a", a: "semester off", post: ".", ko: "나는 한 학기를 쉴까 생각하고 있다." },
        { q: "What are you afraid of losing?", pre: "I am afraid of losing my", a: "scholarship", post: ".", ko: "나는 장학금을 잃을까 두렵다." }
      ],
      talk: [
        { open: true, opts: ["Professor Abara, my father is injured, and I'm considering a semester off. Could I get your advice?", "Professor Abara, I've decided to leave the university for good and become a baker.", "Professor Abara, I injured my back, so I can't come to class this week.", "Professor Abara, I'd like to apply for a scholarship for the first time.", "Professor Abara, would you like to order some bread from my family's shop?"],
          oko: "아바라 교수님, 아버지가 다치셔서 한 학기를 쉴까 생각 중입니다. 조언을 들을 수 있을까요?", why: "사정과 고민을 말하고 조언을 청해요. 아직 결정한 것은 아니에요." },
        { t: "I'm sorry to hear about your father. How long do you expect him to need help?", ko: "아버지 일은 안됐군요. 얼마나 오래 도움이 필요할 것 같나요?",
          opts: ["The doctor said about four months, so roughly one semester.", "He has been running the bakery for more than twenty years, since before I was born.", "He usually starts work at four o'clock in the morning.", "I expect to graduate in about two years.", "It took the doctor about an hour to examine him."],
          oko: "의사 선생님이 넉 달쯤이라고 하셨으니, 대략 한 학기입니다.", why: "앞으로 도움이 필요한 「기간」을 물었으니 넉 달이라고 답해요." },
        { t: "I see. A leave of absence is possible, but have you considered studying part-time instead?", ko: "그렇군요. 휴학도 할 수 있지만, 대신 수업을 줄여 듣는 것은 생각해 봤나요?",
          opts: ["I hadn't thought of that. Would I still keep my scholarship if I took fewer classes?", "Yes, I'd like to take two extra classes this semester.", "I have, but my father doesn't want to study at his age.", "I'm already working full-time at the university library.", "No, thank you. I'd rather finish my degree this semester."],
          oko: "그건 생각하지 못했습니다. 수업을 적게 들어도 장학금을 유지할 수 있을까요?", why: "새 방법에 관심을 보이면서 가장 큰 걱정인 장학금을 물어요." },
        { t: "Your scholarship requires at least three courses. With a full leave, it would be frozen, not canceled.", ko: "장학금은 적어도 세 과목을 들어야 해요. 완전히 휴학하면 취소되지 않고 멈춰 있게 됩니다.",
          opts: ["That's a relief. So I wouldn't lose it either way, as long as I follow the rules.", "That's disappointing. So I would lose my scholarship for good if I took even one semester off.", "Then I'll take two courses and keep my scholarship.", "So I have to take three courses during my leave?", "I see. Then I should cancel the scholarship before I leave."],
          oko: "다행이네요. 규정만 지키면 어느 쪽이든 장학금을 잃지는 않겠군요.", why: "세 과목 이상이면 유지, 휴학이면 멈춤이라 두 경우 모두 잃지 않아요. 두 과목은 규정에 모자라요." },
        { t: "Correct. Three of your courses are also offered online, which might give you more flexibility.", ko: "맞아요. 그중 세 과목은 온라인으로도 열리니 시간을 더 자유롭게 쓸 수 있을 거예요.",
          opts: ["Then I could work at the bakery and study at night. I'll talk it over with my family.", "Then I could attend all three in person while I work at the bakery.", "Unfortunately, three courses aren't enough to keep my scholarship.", "I'm not sure that a bakery can be moved online.", "In that case, I'll have to come to campus for all three, so I won't be able to help at the bakery."],
          oko: "그러면 빵집에서 일하고 밤에 공부할 수 있겠네요. 가족과 의논해 보겠습니다.", why: "온라인 세 과목이면 장학금도 지키고 가게도 도울 수 있어요. 가족과 의논하겠다고 마무리해요." }
      ],
      end: { t: "Please do. Come back before the twentieth, because that's the last day to change your registration.", ko: "그렇게 해요. 수강 변경 마지막 날이 20일이니 그 전에 다시 오세요." },
      sum: {
        model: "In this conversation, I asked my advisor, Professor Abara, whether I should take a semester off to work in my family's bakery after my father's injury. She explained that my scholarship would only be frozen during a leave, but that I could also keep it by taking at least three courses. Since three of them are available online, I am going to discuss this option with my family and return before the twentieth.",
        ko: "이 대화에서 나는 아버지가 다치신 뒤 가족의 빵집을 도우려고 한 학기를 쉬는 것이 좋을지 지도 교수인 아바라 교수님께 여쭤보았다. 교수님은 휴학하면 장학금이 멈춰 있을 뿐이고, 적어도 세 과목을 들으면 그대로 유지할 수도 있다고 설명해 주셨다. 그중 세 과목은 온라인으로 들을 수 있어서, 나는 이 방법을 가족과 의논하고 20일 전에 다시 찾아갈 것이다.",
        keys: [
          { k: ["bakery"], ko: "가족의 빵집 돕기" },
          { k: ["semester off", "leave"], ko: "한 학기 휴학" },
          { k: ["scholarship"], ko: "장학금 걱정" },
          { k: ["three courses", "online"], ko: "온라인 세 과목" },
          { k: ["family"], ko: "가족과 의논" }
        ]
      }
    },
    // ── 모의고사 전용(난이도마다 친구 1 · 교수 1) ──
    {
      key: "mock-food-day", lv: 1, kind: "peer", topic: "세계 음식의 날 요리", mock: true, them: { name: "Lina", sex: "f" },
      scen: [
        "Your school is having an International Food Day next Friday.",
        "You and Lina are in charge of the Korean food table.",
        "You want to make rice rolls, but some students cannot eat meat.",
        "You talk to Lina during the lunch break about what to cook."
      ],
      scenKo: [
        "당신의 학교는 다음 주 금요일에 세계 음식의 날을 연다.",
        "당신과 리나는 한국 음식 탁자를 맡았다.",
        "김밥을 만들고 싶지만, 고기를 먹지 못하는 학생들이 있다.",
        "점심시간에 무엇을 요리할지 리나와 이야기한다."
      ],
      lc: [
        { q: "When is International Food Day?", pre: "It is", a: "next Friday", post: ".", ko: "다음 주 금요일이다." },
        { q: "What are you in charge of?", pre: "We are in charge of the Korean", a: "food table", post: ".", ko: "우리는 한국 음식 탁자를 맡았다." },
        { q: "What do you want to make?", pre: "I want to make", a: "rice rolls", post: ".", ko: "나는 김밥을 만들고 싶다." },
        { q: "What can some students not eat?", pre: "Some students cannot eat", a: "meat", post: ".", ko: "고기를 먹지 못하는 학생들이 있다." }
      ],
      talk: [
        { open: true, opts: ["Lina, let's decide what to cook for Food Day. How about rice rolls?", "Lina, thanks for the rice rolls you made for Food Day last week.", "Lina, what did you eat for lunch today? It looks good.", "Lina, I heard that Food Day was canceled. Is that true?", "Lina, let's go to a Korean restaurant next Friday."],
          oko: "리나, 음식의 날에 뭘 만들지 정하자. 김밥 어때?", why: "의논할 일(무엇을 요리할지)을 꺼내고 내 생각을 제안해요." },
        { t: "I love rice rolls! Should we put beef in them?", ko: "나 김밥 정말 좋아해! 소고기를 넣을까?",
          opts: ["Some students don't eat meat, so let's make some with only vegetables.", "Yes, let's put beef in all of them, because everyone at our school eats meat every day.", "Good idea. Beef is my favorite vegetable.", "No, let's put the rice rolls on the table.", "I don't know how many tables we need."],
          oko: "고기를 안 먹는 학생들이 있으니, 채소만 넣은 것도 만들자.", why: "상황 설명의 「고기를 못 먹는 학생」을 떠올려 답해요." },
        { t: "Good point. How many rolls do we need?", ko: "좋은 지적이야. 몇 줄이나 필요할까?",
          opts: ["About thirty, I think. We can cut each one into ten small pieces.", "We need rice, carrots, eggs, and spinach.", "I need about two hours to get ready.", "We made them with my mother last year.", "They cost about three dollars at the store."],
          oko: "서른 줄쯤일 것 같아. 한 줄을 작게 열 조각으로 자르면 돼.", why: "「몇 줄」인지 개수를 물었으니 수로 답해요. 재료나 값이 아니에요." },
        { t: "That's a lot of work for two people. When should we make them?", ko: "두 사람이 하기엔 일이 많네. 언제 만들까?",
          opts: ["Friday morning, so they'll be fresh. I'll ask my sister to help us.", "On the weekend after Food Day, when we have more time.", "In the school kitchen, next to the gym.", "We made them very quickly, didn't we?", "Let's make them all today after school and keep them in my bag until next Friday."],
          oko: "신선하게 금요일 아침에. 우리 누나한테 도와 달라고 할게.", why: "「언제」에 알맞은 때를 답하고, 일이 많다는 걱정도 풀어 줘요." },
        { t: "Great. I can buy the vegetables on Thursday.", ko: "좋아. 채소는 내가 목요일에 살 수 있어.",
          opts: ["Thanks. Then I'll bring the rice and the seaweed.", "Thanks, but we need them for last Wednesday.", "No, vegetables don't go in any of our rolls.", "Then I'll buy all of the vegetables on Thursday, too, just like you.", "Okay, let's cook everything without vegetables."],
          oko: "고마워. 그럼 나는 쌀과 김을 가져올게.", why: "리나가 채소를 맡았으니 나는 다른 준비물을 맡아요." }
      ],
      end: { t: "Perfect. This is going to be fun!", ko: "완벽해. 재미있겠다!" },
      sum: {
        model: "In this conversation, Lina and I planned the Korean table for International Food Day next Friday. We decided to make about thirty rice rolls, and some of them will have only vegetables because a few students do not eat meat. We will cook on Friday morning with my sister's help. Lina is buying the vegetables, and I am bringing the rice and seaweed.",
        ko: "이 대화에서 리나와 나는 다음 주 금요일 세계 음식의 날에 차릴 한국 음식을 계획했다. 우리는 김밥을 서른 줄쯤 만들기로 했고, 고기를 먹지 않는 학생들이 있어서 일부는 채소만 넣기로 했다. 누나의 도움을 받아 금요일 아침에 요리할 것이다. 리나는 채소를 사고, 나는 쌀과 김을 가져온다.",
        keys: [
          { k: ["food day"], ko: "세계 음식의 날" },
          { k: ["rice rolls"], ko: "김밥" },
          { k: ["vegetables", "meat"], ko: "고기 없는 김밥" },
          { k: ["friday morning"], ko: "금요일 아침에 만들기" },
          { k: ["sister"], ko: "누나의 도움" }
        ]
      }
    },
    {
      key: "mock-spilled-paint", lv: 1, kind: "prof", topic: "물감이 쏟아진 그림", mock: true, them: { name: "Mr. Park", sex: "m" },
      scen: [
        "You spent two weeks on a painting for the school art show.",
        "This morning, your little brother spilled water on it.",
        "The sky in your picture is ruined, and the show opens on Saturday.",
        "You bring the painting to your art teacher, Mr. Park."
      ],
      scenKo: [
        "당신은 학교 미술 전시회에 낼 그림에 2주를 들였다.",
        "오늘 아침 남동생이 그림에 물을 쏟았다.",
        "그림의 하늘 부분이 망가졌는데, 전시회는 토요일에 열린다.",
        "당신은 그림을 미술 선생님인 박 선생님께 가져간다."
      ],
      lc: [
        { q: "How long did you work on the painting?", pre: "I worked on it for", a: "two weeks", alt: ["2 weeks"], post: ".", ko: "나는 2주 동안 그렸다." },
        { q: "What did your brother spill?", pre: "He spilled", a: "water", post: " on it.", ko: "그는 그림에 물을 쏟았다." },
        { q: "Which part of the picture is ruined?", pre: "The", a: "sky", post: " in the picture is ruined.", ko: "그림의 하늘 부분이 망가졌다." },
        { q: "When does the show open?", pre: "It opens on", a: "Saturday", post: ".", ko: "토요일에 열린다." }
      ],
      talk: [
        { open: true, opts: ["Mr. Park, something happened to my painting. Can you help me fix it?", "Mr. Park, I'm happy to show you my finished painting.", "Mr. Park, my brother wants to join the art show.", "Mr. Park, could you tell me when the art show was held?", "Mr. Park, I don't have a painting for the show because I forgot to start one."],
          oko: "박 선생님, 제 그림에 일이 생겼어요. 고치는 걸 도와주실 수 있나요?", why: "문제가 생겼다고 알리고 도움을 청해요." },
        { t: "Oh, dear. What happened to the sky?", ko: "이런. 하늘이 어떻게 된 거니?",
          opts: ["My little brother spilled water on it this morning.", "I painted it blue because it was a sunny day.", "I'm going to paint the sky next week.", "It's the best part of the painting, isn't it?", "The sky was very cloudy this morning."],
          oko: "오늘 아침에 남동생이 물을 쏟았어요.", why: "그림의 하늘이 망가진 까닭을 물었어요. 진짜 날씨 이야기가 아니에요." },
        { t: "I see. The rest of the picture still looks good. We only need to repaint the top.", ko: "그렇구나. 나머지는 여전히 좋아 보인다. 윗부분만 다시 칠하면 돼.",
          opts: ["That's good news. Can I do it before Saturday?", "Then I'll throw the whole picture away.", "I'm sorry that you don't like the rest of it.", "So I need to repaint the bottom, right?", "Then can I start a completely new picture after the show is over?"],
          oko: "다행이에요. 토요일 전에 할 수 있을까요?", why: "고칠 수 있다는 말에 기뻐하며 전시회 날짜에 맞출 수 있는지 물어요." },
        { t: "Yes, but the paper must be completely dry first. Leave it here until tomorrow.", ko: "그래, 하지만 먼저 종이가 완전히 말라야 해. 내일까지 여기 두렴.",
          opts: ["Okay. May I come back and paint after school tomorrow?", "Okay. I'll take it home with me now and paint the sky again tonight.", "Okay. I'll put some more water on it now.", "Is it going to rain tomorrow, Mr. Park?", "But the paper is already dry in my picture."],
          oko: "네. 내일 방과 후에 다시 와서 칠해도 될까요?", why: "내일까지 말려야 하니 그 뒤에 와서 칠하겠다고 해요." },
        { t: "Of course. I'll have the blue and white paint ready for you.", ko: "물론이지. 파란색과 흰색 물감을 준비해 두마.",
          opts: ["Thank you so much. I'll bring my own brushes.", "Thank you, but I need the paint for the grass.", "Thank you. I'll be there before school today.", "I don't like the colors that you wore yesterday.", "Thank you. Please finish the sky for me."],
          oko: "정말 고맙습니다. 붓은 제 것을 가져올게요.", why: "감사하고 내가 준비할 것을 말해요. 칠하는 것은 내가 할 일이에요." }
      ],
      end: { t: "Good. Don't worry. It will look even better than before.", ko: "좋아. 걱정하지 마라. 전보다 더 멋져질 거야." },
      sum: {
        model: "In this conversation, I asked my art teacher, Mr. Park, for help because my brother had spilled water on my painting for the art show. He said that only the sky needed to be painted again, but the paper has to dry first. I will leave the picture with him and return after school tomorrow with my own brushes, and he will prepare the paint.",
        ko: "이 대화에서 나는 남동생이 미술 전시회에 낼 그림에 물을 쏟아서 미술 선생님인 박 선생님께 도움을 청했다. 선생님은 하늘 부분만 다시 칠하면 되지만 먼저 종이가 말라야 한다고 하셨다. 나는 그림을 선생님께 맡기고 내일 방과 후에 내 붓을 가지고 다시 갈 것이며, 선생님은 물감을 준비해 주실 것이다.",
        keys: [
          { k: ["painting", "picture"], ko: "전시회 그림" },
          { k: ["water"], ko: "물이 쏟아짐" },
          { k: ["sky"], ko: "하늘만 다시 칠하기" },
          { k: ["dry"], ko: "먼저 말리기" },
          { k: ["tomorrow"], ko: "내일 방과 후" }
        ]
      }
    },
    {
      key: "mock-competition-ride", lv: 2, kind: "peer", topic: "대회장까지 가는 길", mock: true, them: { name: "Omar", sex: "m" },
      scen: [
        "Your robotics team has a competition in another city this Saturday.",
        "The school bus was canceled because the engine broke down.",
        "Your team has six members and one large robot.",
        "You call Omar, the team captain, to work out another way to get there."
      ],
      scenKo: [
        "당신의 로봇 팀은 이번 토요일에 다른 도시에서 대회가 있다.",
        "엔진이 고장 나서 학교 버스가 취소되었다.",
        "팀원은 여섯 명이고 커다란 로봇이 하나 있다.",
        "다른 방법을 찾으려고 팀장 오마르에게 전화한다."
      ],
      lc: [
        { q: "What kind of team are you on?", pre: "I am on the", a: "robotics team", post: ".", ko: "나는 로봇 팀에 있다." },
        { q: "Why was the bus canceled?", pre: "It was canceled because the", a: "engine", post: " broke down.", ko: "엔진이 고장 나서 취소되었다." },
        { q: "How many members does your team have?", pre: "Our team has", a: "six members", alt: ["6 members"], post: ".", ko: "우리 팀은 여섯 명이다." },
        { q: "Who is Omar?", pre: "He is the", a: "team captain", post: ".", ko: "그는 팀장이다." }
      ],
      talk: [
        { open: true, opts: ["Omar, the school bus was canceled. We need another way to get to the competition.", "Omar, the competition was canceled this morning, so all six of us can relax this weekend.", "Omar, I'm on the school bus right now. Where are you?", "Omar, do you know how to repair the engine of our robot?", "Omar, can you tell me who won the competition last Saturday?"],
          oko: "오마르, 학교 버스가 취소됐어. 대회장에 갈 다른 방법이 필요해.", why: "버스가 취소된 소식과 해결할 일을 알려요. 대회는 그대로 열려요." },
        { t: "Seriously? Could we take the train? There's one at seven in the morning.", ko: "정말? 기차를 탈 수 있을까? 아침 7시에 하나 있어.",
          opts: ["The six of us could, but the robot is too large to carry on a train.", "Yes, the bus leaves at seven, so let's meet at the bus stop.", "No, because the train was canceled when its engine broke down.", "Seven people can't fit on one train.", "Sure. The train is much larger than our robot."],
          oko: "우리 여섯 명은 탈 수 있지만, 로봇이 너무 커서 기차에 실을 수 없어.", why: "기차 제안에 커다란 로봇이라는 문제를 짚어요. 고장 난 것은 버스예요." },
        { t: "You're right. My uncle has a van, but it only seats four people.", ko: "맞네. 우리 삼촌한테 승합차가 있는데 네 명밖에 못 타.",
          opts: ["Then the robot and a few of us could go in the van, and the rest by train.", "Great, then all six of us can ride in the van together with the robot and your uncle.", "That's a shame. Can your uncle take the train to work?", "Four robots are more than we need for the competition.", "Then we should ask two members to leave the team."],
          oko: "그럼 로봇과 몇 명은 승합차로 가고, 나머지는 기차로 가면 되겠다.", why: "네 명만 탈 수 있으니 여섯 명을 나누는 방법을 내놓아요." },
        { t: "That could work. But who will pay for the train tickets?", ko: "그러면 되겠다. 그런데 기차표 값은 누가 내지?",
          opts: ["Let's ask our coach. The school saved money because the bus was canceled.", "The tickets are sold at the station and on the website.", "I paid for all of the robot parts last month, so none of us will need a train ticket.", "The train will arrive at about nine o'clock.", "Nobody has to pay, because the van doesn't need a ticket."],
          oko: "코치님께 여쭤보자. 버스가 취소돼서 학교 돈이 남았잖아.", why: "표 값을 「누가」 낼지에 대해 까닭 있는 방법을 제안해요." },
        { t: "Good thinking. I'll call my uncle now. Can you talk to the coach?", ko: "좋은 생각이야. 나는 지금 삼촌께 전화할게. 너는 코치님께 말씀드려 줄래?",
          opts: ["Sure. I'll call her right away and send everyone a message tonight.", "Sure. I'll call your uncle and ask him about the van.", "I can, but I'd rather wait until after the competition.", "I've never met your uncle, so I don't think I can.", "No problem. I'll tell the coach that we aren't coming."],
          oko: "그럼. 바로 전화드리고 오늘 밤 모두에게 메시지를 보낼게.", why: "내가 맡은 일(코치님께 연락)을 받아들이고 다음 할 일도 말해요." }
      ],
      end: { t: "Thanks. Let's all meet at the station at six thirty, just to be safe.", ko: "고마워. 만약을 위해 6시 반에 역에서 모두 만나자." },
      sum: {
        model: "In this conversation, I told our captain, Omar, that the school bus for Saturday's robotics competition had been canceled. The robot is too big for the train and his uncle's van holds only four people, so we decided to split the team between the two. Omar will contact his uncle, while I will ask the coach whether the school can pay for the tickets and then message everyone.",
        ko: "이 대화에서 나는 팀장 오마르에게 토요일 로봇 대회에 갈 학교 버스가 취소되었다고 알렸다. 로봇은 기차에 싣기에 너무 크고 삼촌의 승합차에는 네 명만 탈 수 있어서, 우리는 팀을 둘로 나누어 가기로 했다. 오마르는 삼촌에게 연락하고, 나는 학교가 표 값을 내줄 수 있는지 코치님께 여쭤본 뒤 모두에게 메시지를 보낼 것이다.",
        keys: [
          { k: ["bus"], ko: "학교 버스 취소" },
          { k: ["competition"], ko: "로봇 대회" },
          { k: ["van"], ko: "삼촌의 승합차" },
          { k: ["train"], ko: "나머지는 기차" },
          { k: ["coach", "tickets"], ko: "코치님께 표 값 여쭙기" }
        ]
      }
    },
    {
      key: "mock-guest-speaker", lv: 2, kind: "prof", topic: "초청 강연 준비", mock: true, them: { name: "Professor Reed", sex: "f" },
      scen: [
        "You are the president of the environmental club at your university.",
        "You want to invite a local farmer to speak about saving water.",
        "The club has never organized a public event before.",
        "You ask Professor Reed, the club's advisor, for guidance after her lecture."
      ],
      scenKo: [
        "당신은 대학 환경 동아리의 회장이다.",
        "물 절약에 대해 이야기해 줄 지역 농부를 초대하고 싶다.",
        "동아리는 공개 행사를 열어 본 적이 없다.",
        "강의가 끝난 뒤 동아리 지도 교수인 리드 교수님께 조언을 구한다."
      ],
      lc: [
        { q: "What club are you the president of?", pre: "I am the president of the", a: "environmental club", post: ".", ko: "나는 환경 동아리의 회장이다." },
        { q: "Who do you want to invite?", pre: "I want to invite a", a: "local farmer", post: ".", ko: "나는 지역 농부를 초대하고 싶다." },
        { q: "What will the speech be about?", pre: "It will be about", a: "saving water", post: ".", ko: "물 절약에 대한 것이다." },
        { q: "What has the club never organized?", pre: "It has never organized a", a: "public event", post: ".", ko: "공개 행사를 열어 본 적이 없다." }
      ],
      talk: [
        { open: true, opts: ["Professor Reed, our club would like to invite a guest speaker. Could you give us some advice?", "Professor Reed, thank you for speaking at our club event last night.", "Professor Reed, I'd like to join the environmental club. Who is the president?", "Professor Reed, could you explain the part of today's lecture about farming?", "Professor Reed, a farmer invited our club to work on his land this summer."],
          oko: "리드 교수님, 저희 동아리가 강연자를 초청하고 싶습니다. 조언해 주실 수 있을까요?", why: "동아리 회장으로서 계획(초청 강연)을 알리고 조언을 구해요." },
        { t: "That's a wonderful idea. Who do you have in mind?", ko: "멋진 생각이네요. 누구를 생각하고 있나요?",
          opts: ["A farmer from this area who has cut his water use by a third.", "I was thinking of the last week of October.", "About fifty students, if we advertise it well.", "The main hall would be the best place for it.", "I have a lot on my mind these days because of the exams and my part-time job."],
          oko: "물 사용량을 3분의 1이나 줄인 이 지역 농부입니다.", why: "「누구」인지 물었으니 강연자를 소개해요. 때·장소·인원이 아니에요." },
        { t: "Interesting. Have you contacted him yet?", ko: "흥미롭네요. 그분께 연락은 했나요?",
          opts: ["Not yet. I wanted to ask you what we should prepare first.", "Yes, I'm going to contact him next week.", "Yes, he uses much less water than he did before.", "No, he hasn't contacted the president of our club.", "Not yet. Do you think he is a real farmer?"],
          oko: "아직입니다. 무엇을 먼저 준비해야 할지 여쭤보고 싶었습니다.", why: "연락했는지에 답하고, 조언을 구하러 온 까닭으로 이어 가요." },
        { t: "First, reserve a room and choose two possible dates. Speakers appreciate having a choice.", ko: "먼저 강의실을 예약하고 가능한 날짜를 두 개 정하세요. 강연자는 고를 수 있으면 좋아해요.",
          opts: ["I'll do that today. Should we also offer to pay for his travel?", "So I should let him choose the topic and the room?", "I'll choose a single date and tell him that he must come then or not at all.", "We have already held the event in two different rooms.", "Is it all right if I reserve the room after the event?"],
          oko: "오늘 하겠습니다. 교통비도 드린다고 해야 할까요?", why: "조언(강의실·날짜 두 개)을 받아들이고 초청에 필요한 다른 점을 물어요." },
        { t: "Yes, that's polite. The department has a small fund for student events, but you need to apply.", ko: "네, 그게 예의죠. 학과에 학생 행사를 위한 작은 기금이 있는데, 신청해야 해요.",
          opts: ["I didn't know that. Where can I find the application form?", "I'm sorry, but we don't have enough money to give to the department.", "Then I'll ask the farmer to apply for the fund himself.", "That's all right. We don't need any money for his travel.", "I already used the fund to pay for my own trip."],
          oko: "몰랐습니다. 신청서는 어디서 찾을 수 있을까요?", why: "기금은 신청해야 한다고 했으니 신청 방법을 물어요." }
      ],
      end: { t: "It's on the department website. Send it to me when it's finished, and I'll sign it.", ko: "학과 홈페이지에 있어요. 다 쓰면 보내 주세요. 서명해 줄게요." },
      sum: {
        model: "In this conversation, I asked Professor Reed how our environmental club could invite a local farmer to talk about saving water. She advised me to book a room and offer two dates before contacting him. She also mentioned that the department has money for student events, so I will apply for it to cover his travel, and she will sign the form.",
        ko: "이 대화에서 나는 환경 동아리가 물 절약에 대해 이야기해 줄 지역 농부를 어떻게 초청하면 좋을지 리드 교수님께 여쭤보았다. 교수님은 그분께 연락하기 전에 강의실을 예약하고 날짜를 두 개 제시하라고 조언하셨다. 또 학과에 학생 행사를 위한 돈이 있다고 알려 주셔서, 나는 교통비를 마련하려고 신청할 것이고 교수님은 신청서에 서명해 주실 것이다.",
        keys: [
          { k: ["farmer"], ko: "지역 농부 초청" },
          { k: ["water"], ko: "물 절약" },
          { k: ["room"], ko: "강의실 예약" },
          { k: ["two dates", "two possible dates"], ko: "날짜 두 개" },
          { k: ["apply", "fund"], ko: "학과 기금 신청" }
        ]
      }
    },
    {
      key: "mock-campus-radio", lv: 3, kind: "peer", topic: "줄어드는 학교 라디오 청취자", mock: true, them: { name: "Theo", sex: "m" },
      scen: [
        "You and Theo host a weekly show on the campus radio station.",
        "The station manager says that fewer than forty people listen live.",
        "Unless the audience grows by the end of the term, the show will lose its time slot.",
        "You want to turn the show into a podcast, and you discuss the idea with Theo in the studio."
      ],
      scenKo: [
        "당신과 테오는 학교 라디오 방송국에서 매주 방송을 진행한다.",
        "방송국장은 생방송을 듣는 사람이 40명도 안 된다고 한다.",
        "학기 말까지 청취자가 늘지 않으면 방송 시간대를 잃게 된다.",
        "당신은 방송을 팟캐스트로 바꾸고 싶어서 스튜디오에서 테오와 의논한다."
      ],
      lc: [
        { q: "Where do you host your show?", pre: "I host it on the", a: "campus radio station", post: ".", ko: "나는 학교 라디오 방송국에서 진행한다." },
        { q: "How many people listen live?", pre: "Fewer than", a: "forty people", alt: ["40 people"], post: " listen live.", ko: "생방송을 듣는 사람은 40명도 안 된다." },
        { q: "What could the show lose?", pre: "It could lose its", a: "time slot", post: ".", ko: "방송 시간대를 잃을 수 있다." },
        { q: "What do you want to turn the show into?", pre: "I want to turn it into a", a: "podcast", post: ".", ko: "나는 방송을 팟캐스트로 바꾸고 싶다." }
      ],
      talk: [
        { open: true, opts: ["Theo, our live audience is tiny. What do you think about releasing the show as a podcast?", "Theo, good news! The manager loves our show so much that she wants to give us a longer time slot.", "Theo, I've started my own podcast, so I'm leaving our show today.", "Theo, how many people do you think work at this radio station?", "Theo, let's stop recording our podcast and go on live radio instead."],
          oko: "테오, 우리 생방송 청취자가 너무 적어. 방송을 팟캐스트로 내는 건 어떻게 생각해?", why: "문제(적은 청취자)와 내 제안(팟캐스트)을 함께 꺼내요. 지금은 라디오 생방송이에요." },
        { t: "I'm not sure. The best part of our show is that listeners call in and talk to us live.", ko: "글쎄. 우리 방송의 가장 좋은 점은 청취자가 전화해서 실시간으로 이야기한다는 거잖아.",
          opts: ["We could keep that. We'd still broadcast live and simply post the recording afterward.", "Exactly. That's why we should stop taking calls from listeners.", "I agree. The listeners never call, so nobody would notice the change.", "Then let's call every listener and ask them to be quiet.", "The best part of a podcast is that it can only be heard once."],
          oko: "그건 지킬 수 있어. 여전히 생방송을 하고 끝난 뒤에 녹음을 올리기만 하면 돼.", why: "실시간 전화를 잃을까 하는 걱정을, 생방송은 그대로 두는 방법으로 풀어요." },
        { t: "Okay, but we play a lot of music. Wouldn't that cause copyright problems online?", ko: "좋아, 그런데 우리는 음악을 많이 틀잖아. 온라인에서는 저작권 문제가 생기지 않을까?",
          opts: ["It might. We'd have to cut the songs out and post only the conversations.", "No, because people online don't like listening to music.", "It might, so let's play even more songs during the live show.", "Copyright isn't a problem as long as we don't tell the manager.", "Yes, we should play the songs twice to be safe."],
          oko: "그럴 수 있어. 노래는 잘라 내고 이야기 부분만 올려야 할 거야.", why: "저작권 걱정을 인정하고 지킬 수 있는 방법을 내놓아요. 몰래 올리는 것은 옳지 않아요." },
        { t: "That means extra editing every week. How much time are we talking about?", ko: "그러면 매주 편집을 더 해야 하네. 시간이 얼마나 들까?",
          opts: ["Roughly an hour. We could take turns, so you'd only do it every other week.", "The show itself lasts exactly an hour, from seven to eight o'clock every Thursday evening.", "Until the end of the term, unless the audience grows.", "It's been about a year since we started the show.", "We'd have to talk about time in every episode."],
          oko: "한 시간쯤. 번갈아 하면 너는 2주에 한 번만 하면 돼.", why: "편집에 드는 시간을 물었으니 시간과 함께 부담을 나눌 방법을 말해요." },
        { t: "I can live with that. But will the manager count podcast downloads as part of our audience?", ko: "그 정도면 할 만하네. 그런데 국장님이 팟캐스트 내려받기도 청취자로 쳐 줄까?",
          opts: ["That's the key question. Let's ask her before we put any work into it.", "She already told us that she counts every download.", "It doesn't matter, because our time slot is completely safe until the end of next year.", "We can count the downloads ourselves and keep the number secret.", "Yes, I'm sure that she downloads our show every week."],
          oko: "그게 가장 중요한 문제야. 일을 시작하기 전에 국장님께 여쭤보자.", why: "아직 모르는 중요한 조건이니 먼저 확인하자고 해요. 국장이 그렇게 말한 적은 없어요." }
      ],
      end: { t: "Agreed. She's usually in her office on Thursday mornings. Let's go together.", ko: "좋아. 보통 목요일 아침에 사무실에 계셔. 같이 가자." },
      sum: {
        model: "In this conversation, Theo and I discussed turning our campus radio show into a podcast because we could lose our time slot if the audience does not grow. We plan to keep the live program with phone calls and to post recordings without the songs in order to avoid copyright trouble. We would share the editing, but first we are going to ask the manager on Thursday whether downloads count as listeners.",
        ko: "이 대화에서 테오와 나는 청취자가 늘지 않으면 방송 시간대를 잃을 수 있어서 학교 라디오 방송을 팟캐스트로 만드는 것을 의논했다. 우리는 전화 연결이 있는 생방송은 그대로 두고, 저작권 문제를 피하려고 노래를 뺀 녹음을 올릴 계획이다. 편집은 나누어 하겠지만, 먼저 목요일에 국장님께 내려받기도 청취자로 치는지 여쭤볼 것이다.",
        keys: [
          { k: ["podcast"], ko: "팟캐스트로 내기" },
          { k: ["audience", "time slot"], ko: "적은 청취자·시간대 위기" },
          { k: ["copyright", "songs"], ko: "저작권 때문에 노래 빼기" },
          { k: ["editing", "edit"], ko: "편집 나누기" },
          { k: ["manager"], ko: "국장님께 확인" }
        ]
      }
    },
    {
      key: "mock-exhibit-labels", lv: 3, kind: "prof", topic: "박물관 전시 설명문 고치기", mock: true, them: { name: "Professor Haddad", sex: "m" },
      scen: [
        "Your history class is preparing an exhibit about immigrant families for the city museum.",
        "You wrote the labels that will appear beside the old photographs.",
        "The museum says your labels are twice as long as they should be.",
        "You ask Professor Haddad how to shorten them without losing the families' stories."
      ],
      scenKo: [
        "당신의 역사 수업은 시립 박물관에 낼 이민자 가족 전시를 준비하고 있다.",
        "당신은 옛 사진 옆에 붙을 설명문을 썼다.",
        "박물관은 설명문이 정해진 길이의 두 배라고 한다.",
        "당신은 가족들의 이야기를 잃지 않으면서 어떻게 줄일지 하다드 교수님께 여쭤본다."
      ],
      lc: [
        { q: "What is the exhibit about?", pre: "It is about", a: "immigrant families", post: ".", ko: "이민자 가족에 대한 것이다." },
        { q: "Where will the labels appear?", pre: "They will appear beside the", a: "old photographs", post: ".", ko: "옛 사진 옆에 붙을 것이다." },
        { q: "What does the museum say about your labels?", pre: "It says they are", a: "twice as long", post: " as they should be.", ko: "정해진 길이의 두 배라고 한다." },
        { q: "What don't you want to lose?", pre: "I don't want to lose the families'", a: "stories", post: ".", ko: "나는 가족들의 이야기를 잃고 싶지 않다." }
      ],
      talk: [
        { open: true, opts: ["Professor Haddad, the museum wants shorter labels, but I don't want to lose the stories. Could you help?", "Professor Haddad, the museum loved my labels and asked me to make them longer.", "Professor Haddad, I haven't written the labels because I couldn't find any photographs.", "Professor Haddad, could you tell me how much a ticket to the city museum costs?", "Professor Haddad, I'd like to remove the families' stories from the exhibit."],
          oko: "하다드 교수님, 박물관은 더 짧은 설명문을 원하는데 저는 이야기를 잃고 싶지 않습니다. 도와주시겠어요?", why: "박물관의 요구와 내 걱정을 함께 말하고 도움을 청해요." },
        { t: "I'd be happy to. How long is each label at the moment?", ko: "기꺼이요. 지금 설명문 하나가 얼마나 긴가요?",
          opts: ["About one hundred and sixty words, and the limit is eighty.", "About forty photographs, and each one needs a label.", "It took me almost three weeks to write all of the labels by myself.", "The exhibit will stay open for about two months.", "Each photograph is about a hundred years old."],
          oko: "160단어쯤인데, 제한은 80단어입니다.", why: "설명문의 길이를 물었어요. 두 배라는 말과도 맞는 답이에요." },
        { t: "Most visitors spend only ten seconds on a label. What is the one thing they should remember?", ko: "관람객 대부분은 설명문 하나에 10초밖에 쓰지 않아요. 그들이 꼭 기억해야 할 한 가지는 무엇인가요?",
          opts: ["For this family, it's that they carried their bread oven across the ocean.", "They should remember to buy a ticket before they enter.", "They should remember everything, which is why I included every date and address I could find.", "Ten seconds is enough time to read one hundred and sixty words.", "I can't remember how many visitors came last year."],
          oko: "이 가족이라면, 빵 굽는 화덕을 가지고 바다를 건넜다는 점입니다.", why: "「한 가지」를 고르라는 말에 가족의 이야기에서 가장 인상 깊은 점을 골라요." },
        { t: "Then begin with the oven. Dates and addresses can go into a booklet for people who want more.", ko: "그러면 화덕으로 시작하세요. 날짜와 주소는 더 알고 싶은 사람을 위한 소책자에 넣으면 돼요.",
          opts: ["So the label tells the story, and the booklet holds the details. That makes sense.", "So the dates go on the label, and the story of the oven goes in the booklet.", "So I should throw away all of the dates and addresses that I collected.", "So the booklet should be shorter than eighty words.", "So the visitors will have to write the booklet themselves."],
          oko: "그러니까 설명문은 이야기를, 소책자는 세부 내용을 담는 거군요. 이해됩니다.", why: "교수님의 조언을 내 말로 바르게 정리해요. 날짜는 버리지 않고 소책자로 옮겨요." },
        { t: "Exactly. Try rewriting two of them first, and read them aloud to someone who isn't in our class.", ko: "맞아요. 먼저 두 개만 고쳐 써 보고, 우리 수업을 듣지 않는 사람에게 소리 내어 읽어 주세요.",
          opts: ["I'll test them on my roommate tonight and bring you both versions tomorrow.", "I'll read all forty of them to our class this afternoon.", "I'll ask someone in our class to rewrite two of them for me.", "I'll finish every label first and test them only after the exhibit has opened to the public.", "I don't think that my classmates would enjoy reading aloud."],
          oko: "오늘 밤 룸메이트에게 시험해 보고, 내일 두 가지를 가져오겠습니다.", why: "두 개를 먼저, 수업 밖의 사람에게 읽어 주라는 조언을 그대로 실천해요." }
      ],
      end: { t: "Good. If your roommate remembers the oven, you'll know the label works.", ko: "좋아요. 룸메이트가 화덕을 기억한다면 설명문이 통한다는 뜻이에요." },
      sum: {
        model: "In this conversation, I asked Professor Haddad how to shorten my labels for a museum exhibit about immigrant families, since they were twice the permitted length. He advised me to focus each one on a single memorable detail and to move dates and addresses into a booklet. As a next step, I will rewrite two labels, test them on my roommate, and show them to him tomorrow.",
        ko: "이 대화에서 나는 이민자 가족에 대한 박물관 전시의 설명문이 허용된 길이의 두 배여서 어떻게 줄일지 하다드 교수님께 여쭤보았다. 교수님은 설명문마다 기억에 남을 한 가지에 초점을 맞추고, 날짜와 주소는 소책자로 옮기라고 조언하셨다. 다음으로 나는 설명문 두 개를 고쳐 쓰고, 룸메이트에게 시험해 본 뒤 내일 교수님께 보여 드릴 것이다.",
        keys: [
          { k: ["labels", "label"], ko: "설명문 줄이기" },
          { k: ["museum", "exhibit"], ko: "박물관 전시" },
          { k: ["booklet"], ko: "세부 내용은 소책자로" },
          { k: ["two labels", "rewrite"], ko: "두 개 먼저 고쳐 쓰기" },
          { k: ["roommate"], ko: "룸메이트에게 시험" }
        ]
      }
    }
  ];
  il.version = 3;
  il.items.push(...list);
  il.fresh = (il.fresh || []).concat(list.map((x) => x.key));
})(DET.packs.interactiveListening);
