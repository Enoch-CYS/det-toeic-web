// Interactive Listening 문제은행(1판 2026-11-30 → 2판 모양 2026-12-01) — 비법서·실전모의고사 3회분·공식 Question Guide 2026의 형식·수준만 참고해 새로 지은 대화입니다.
//  세트 = 상황 설명 scen(「나」에게 하는 말, 나·상황 목소리) + lc 4개(「나」의 문장 빈칸, 답은 scen에 그대로 있음)
//         + talk 5개: 첫째 { open: true } = 내가 대화를 여는 말 고르기(소리 없음), 나머지는 상대의 말 t → 내 대답. opts[0]이 정답, 보기 5개
//         + end(마지막 말) + sum(모범 요약·핵심어). 9문항(빈칸 4 + 대답 5), 6분 30초
//  kind: prof = 학생–교수, peer = 학생–학생. them.sex = 상대 목소리(f·m), 나는 반대 목소리.
window.DET = window.DET || {};
DET.packs = DET.packs || {};
DET.packs.interactiveListening = {
  "version": 1,
  "items": [
    {
      "key": "lab-report-extension",
      "lv": 1,
      "kind": "prof",
      "topic": "실험 보고서 마감 연장",
      "them": {
        "name": "Dr. Hale",
        "sex": "f"
      },
      "scen": [
        "You are a first-year student in a biology class.",
        "Your lab report is due on Friday, but you were sick with a fever for three days this week.",
        "You go to your professor's office to ask for more time.",
        "Your professor, Dr. Hale, wants to hear what happened."
      ],
      "scenKo": [
        "당신은 생물학 수업을 듣는 1학년 학생이다.",
        "실험 보고서 마감이 금요일인데, 이번 주에 사흘 동안 열이 나서 아팠다.",
        "시간을 더 달라고 부탁하러 교수님 연구실에 간다.",
        "헤일 교수님은 무슨 일이 있었는지 듣고 싶어 한다."
      ],
      "lc": [
        {
          "q": "What do you need to finish?",
          "pre": "I need to finish my",
          "a": "lab report",
          "post": ".",
          "ko": "나는 실험 보고서를 끝내야 한다."
        },
        {
          "q": "Why couldn't you work on it?",
          "pre": "I was sick with",
          "a": "a fever",
          "alt": [
            "fever"
          ],
          "post": " for three days.",
          "ko": "나는 사흘 동안 열이 나서 아팠다."
        },
        {
          "q": "What are you going to ask for?",
          "pre": "I am going to ask for",
          "a": "more time",
          "post": ".",
          "ko": "나는 시간을 더 달라고 부탁할 것이다."
        },
        {
          "q": "What kind of class are you taking?",
          "pre": "I am a first-year student in a",
          "a": "biology class",
          "post": ".",
          "ko": "나는 생물학 수업을 듣는 1학년 학생이다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Hi, Dr. Hale. I wanted to talk to you about my lab report.",
            "Hi, Dr. Hale. Thank you for giving me more time on the report.",
            "Hello. Could you tell me where the biology building is?",
            "Hi, Dr. Hale. I finished my lab report early, so I'd like to hand it in now.",
            "Good morning. Is the biology club meeting today?"
          ],
          "oko": "안녕하세요, 헤일 교수님. 제 실험 보고서에 대해 말씀드리고 싶었어요.",
          "why": "찾아온 목적(보고서 이야기)을 밝히며 대화를 열어요. 아직 시간을 받지 않았으니 고맙다고 하기엔 일러요."
        },
        {
          "t": "Of course. It's due this Friday. Is there a problem?",
          "ko": "그래요. 이번 금요일이 마감이죠. 무슨 문제가 있나요?",
          "opts": [
            "Yes. I was sick with a fever for three days, so I couldn't finish it.",
            "No problem at all. I'll hand it in early.",
            "I think Friday is the best day of the week.",
            "The lab report needs at least five pages.",
            "No, I was at the library all week, so my report is almost ready to hand in."
          ],
          "oko": "네. 사흘 동안 열이 나서 아파서 끝내지 못했어요.",
          "why": "「문제가 있나요?」에 아팠던 사정을 설명해야 다음 부탁으로 이어져요."
        },
        {
          "t": "I'm sorry to hear that. Are you feeling better now?",
          "ko": "그랬다니 안됐네요. 지금은 좀 나아졌나요?",
          "opts": [
            "Yes, much better, thank you. Could I have a few more days to finish it?",
            "No, I'm going to the library to study now.",
            "Yes, the lab was very clean yesterday.",
            "No, I'm still at home with a fever, so I can't come to your office this week.",
            "Yes, I'd like to drop the biology class."
          ],
          "oko": "네, 훨씬 나아졌어요, 감사합니다. 끝낼 수 있게 며칠 더 주실 수 있을까요?",
          "why": "안부에 답하고 바로 부탁(며칠 더)을 꺼내는 대답이에요. 나머지는 질문과 어긋나요."
        },
        {
          "t": "That's reasonable. How about next Wednesday? Would that work for you?",
          "ko": "합당한 부탁이네요. 다음 주 수요일은 어때요? 괜찮겠어요?",
          "opts": [
            "Wednesday would be perfect. I'll make sure it's done by then.",
            "Actually, I don't need any more time.",
            "I'd prefer to take the test on Monday instead.",
            "Could I hand it in this Friday instead? Wednesday is a little too early for me.",
            "I usually have lunch on Wednesdays."
          ],
          "oko": "수요일이면 아주 좋아요. 그때까지 꼭 끝낼게요.",
          "why": "제안한 날짜를 받아들이는 대답이에요. 시간이 필요 없다는 말은 앞의 부탁과 반대예요."
        },
        {
          "t": "Good. Just send me a short email so I have a record of our agreement.",
          "ko": "좋아요. 우리가 정한 것을 기록해 둘 수 있게 짧은 이메일만 보내 줘요.",
          "opts": [
            "Sure, I'll send it this afternoon. Thank you so much for understanding.",
            "I don't have your phone number, sorry.",
            "Could you write the report for me?",
            "Email is faster than writing a letter.",
            "I already finished the report yesterday."
          ],
          "oko": "물론이죠, 오늘 오후에 보낼게요. 이해해 주셔서 정말 감사합니다.",
          "why": "이메일 부탁에 답하고 감사로 마무리해요. 전화번호는 묻지 않았어요."
        }
      ],
      "end": {
        "t": "You're welcome. Take care of yourself, and I'll see you in class.",
        "ko": "천만에요. 몸조심하고, 수업에서 봐요."
      },
      "sum": {
        "model": "In this conversation, I asked Dr. Hale for more time on my biology lab report because I had been sick with a fever for three days. She agreed and gave me a new deadline of next Wednesday. In the end, I promised to send her a short email that afternoon so that she would have a record of our agreement.",
        "ko": "이 대화에서 나는 사흘 동안 열이 나서 아팠기 때문에 헤일 교수님께 생물학 실험 보고서 시간을 더 달라고 부탁했다. 교수님은 동의하시고 다음 주 수요일을 새 마감으로 정해 주셨다. 마지막으로 나는 교수님이 우리의 합의를 기록해 둘 수 있도록 그날 오후에 짧은 이메일을 보내겠다고 약속했다.",
        "keys": [
          {
            "k": [
              "lab report",
              "report",
              "assignment"
            ],
            "ko": "실험 보고서"
          },
          {
            "k": [
              "sick",
              "fever",
              "ill"
            ],
            "ko": "아팠던 사정"
          },
          {
            "k": [
              "wednesday",
              "new deadline",
              "extension"
            ],
            "ko": "새 마감(수요일)"
          },
          {
            "k": [
              "email",
              "e-mail"
            ],
            "ko": "이메일 보내기"
          }
        ]
      }
    },
    {
      "key": "group-project-roles",
      "lv": 1,
      "kind": "peer",
      "topic": "모둠 포스터 역할 나누기",
      "them": {
        "name": "Jake",
        "sex": "m"
      },
      "scen": [
        "You and your classmate Jake are working on a poster about recycling for your science class.",
        "The poster is due next Monday, and you have not divided the work yet.",
        "You meet Jake in the library after lunch to make a plan."
      ],
      "scenKo": [
        "당신과 같은 반 친구 제이크는 과학 수업 과제로 재활용에 관한 포스터를 만들고 있다.",
        "포스터 마감은 다음 주 월요일인데, 아직 일을 나누지 않았다.",
        "계획을 세우려고 점심시간 뒤 도서관에서 제이크를 만난다."
      ],
      "lc": [
        {
          "q": "What is your poster about?",
          "pre": "Our poster is about",
          "a": "recycling",
          "post": ".",
          "ko": "우리 포스터는 재활용에 관한 것이다."
        },
        {
          "q": "When is the poster due?",
          "pre": "It is due",
          "a": "next Monday",
          "post": ".",
          "ko": "마감은 다음 주 월요일이다."
        },
        {
          "q": "Where are you meeting Jake?",
          "pre": "We are meeting in",
          "a": "the library",
          "alt": [
            "library"
          ],
          "post": " after lunch.",
          "ko": "우리는 점심 뒤 도서관에서 만난다."
        },
        {
          "q": "Which class is the poster for?",
          "pre": "It is for our",
          "a": "science class",
          "post": ".",
          "ko": "그것은 과학 수업 과제이다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Hi, Jake! Should we decide how to split up the work on our poster?",
            "Hi, Jake. I already finished the whole poster, so there's nothing left to do.",
            "Jake, do you know when the library closes tonight?",
            "Hey, Jake. I think recycling is boring.",
            "Hi! Did you watch the soccer game last night?"
          ],
          "oko": "안녕, 제이크! 포스터 일을 어떻게 나눌지 정해 볼까?",
          "why": "만난 목적(일 나누기)으로 대화를 열어요. 포스터를 혼자 다 끝냈다면 만날 까닭이 없어요."
        },
        {
          "t": "Sure. I'm pretty good at drawing, so I could do the design.",
          "ko": "그래. 나는 그림을 꽤 잘 그리니까 디자인을 맡을게.",
          "opts": [
            "Great. Then I'll find the facts and write the short paragraphs.",
            "Great. Then I'll do all the drawings, and you can write the paragraphs for us.",
            "Let's do both parts together on Monday morning.",
            "Recycling bins are usually blue or green.",
            "I'm not sure we need a poster for science class."
          ],
          "oko": "좋아. 그럼 내가 자료를 찾고 짧은 글을 쓸게.",
          "why": "제이크가 디자인을 맡았으니 남은 일(조사·글)을 맡아요. 월요일 아침은 마감 날이라 늦어요."
        },
        {
          "t": "Where do you think you'll find good information about recycling?",
          "ko": "재활용에 대한 좋은 정보는 어디서 찾을 것 같아?",
          "opts": [
            "I'll check the city's recycling website and a few science magazines.",
            "I usually recycle plastic bottles at home.",
            "The library closes at six on weekdays.",
            "I found a new recycling bin near the cafeteria, right next to the main door.",
            "Information is very important for every project."
          ],
          "oko": "시의 재활용 누리집과 과학 잡지 몇 권을 찾아볼게.",
          "why": "「어디서」 찾을지 물었으니 자료 출처를 말해요. 집에서 재활용한다는 말은 질문의 답이 아니에요."
        },
        {
          "t": "Perfect. When should we meet again to put everything together?",
          "ko": "좋아. 모든 걸 합치려면 언제 다시 만날까?",
          "opts": [
            "How about Friday after school? That gives us the weekend to fix things.",
            "We met in the library after lunch today.",
            "I'd rather work on a different project.",
            "I'd like to meet in the gym because it's bigger.",
            "We should finish everything without meeting again."
          ],
          "oko": "금요일 방과 후 어때? 그러면 주말에 고칠 시간도 있어.",
          "why": "다시 만날 때를 물었으니 날짜를 제안해요. 오늘 만난 이야기는 지난 일이에요."
        },
        {
          "t": "Friday works for me. Should I bring the poster board and markers?",
          "ko": "금요일 괜찮아. 포스터 판이랑 마커는 내가 가져갈까?",
          "opts": [
            "Yes, please. I'll bring printed pictures and glue.",
            "No, I'll bring them on Monday, after we hand in the poster.",
            "I think markers are more expensive than pencils.",
            "I'll bring my lunch from home.",
            "Markers don't work on poster board, so let's not use any."
          ],
          "oko": "응, 부탁해. 나는 인쇄한 그림이랑 풀을 가져갈게.",
          "why": "준비물을 나누는 대답이에요. 포스터 과제인데 교실에서 금지라는 말은 맞지 않아요."
        }
      ],
      "end": {
        "t": "Sounds like a plan. See you on Friday!",
        "ko": "좋은 계획이야. 금요일에 봐!"
      },
      "sum": {
        "model": "In this conversation, my classmate Jake and I planned how to divide the work on our recycling poster for science class. Jake will do the design because he is good at drawing, and I will research facts on the city's website and in science magazines and write the short paragraphs. We decided to meet again on Friday after school, and Jake will bring the poster board while I bring pictures and glue.",
        "ko": "이 대화에서 같은 반 친구 제이크와 나는 과학 수업 재활용 포스터 일을 어떻게 나눌지 계획했다. 제이크는 그림을 잘 그려서 디자인을 맡고, 나는 시 누리집과 과학 잡지에서 자료를 조사해 짧은 글을 쓰기로 했다. 우리는 금요일 방과 후에 다시 만나기로 했고, 제이크는 포스터 판을, 나는 그림과 풀을 가져가기로 했다.",
        "keys": [
          {
            "k": [
              "recycling",
              "poster"
            ],
            "ko": "재활용 포스터"
          },
          {
            "k": [
              "design",
              "drawing",
              "draw"
            ],
            "ko": "제이크 = 디자인"
          },
          {
            "k": [
              "research",
              "facts",
              "information"
            ],
            "ko": "나 = 조사·글"
          },
          {
            "k": [
              "friday"
            ],
            "ko": "금요일에 다시 만남"
          }
        ]
      }
    },
    {
      "key": "lost-student-id",
      "lv": 1,
      "kind": "peer",
      "topic": "잃어버린 학생증",
      "them": {
        "name": "Sofia",
        "sex": "f"
      },
      "scen": [
        "You lost your student ID card yesterday, and you need it to borrow books.",
        "Your friend Sofia works part-time at the student center.",
        "You visit her at the front desk to ask how to get a new card."
      ],
      "scenKo": [
        "당신은 어제 학생증을 잃어버렸는데, 책을 빌리려면 학생증이 필요하다.",
        "친구 소피아는 학생회관에서 시간제로 일한다.",
        "새 학생증을 받는 방법을 물으러 안내 데스크로 소피아를 찾아간다."
      ],
      "lc": [
        {
          "q": "What did you lose?",
          "pre": "I lost my",
          "a": "student ID card",
          "alt": [
            "student id",
            "id card"
          ],
          "post": ".",
          "ko": "나는 학생증을 잃어버렸다."
        },
        {
          "q": "Why do you need it?",
          "pre": "I need it to",
          "a": "borrow books",
          "post": ".",
          "ko": "나는 책을 빌리려면 그것이 필요하다."
        },
        {
          "q": "Where does Sofia work?",
          "pre": "She works part-time at",
          "a": "the student center",
          "alt": [
            "student center"
          ],
          "post": ".",
          "ko": "그녀는 학생회관에서 시간제로 일한다."
        },
        {
          "q": "When did you lose it?",
          "pre": "I lost it",
          "a": "yesterday",
          "post": ".",
          "ko": "나는 그것을 어제 잃어버렸다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Hi, Sofia. I lost my student ID card yesterday. Can you help me?",
            "Hi, Sofia. I'd like to borrow some books from you.",
            "Hello. Is the student center open on Sundays?",
            "Hi, Sofia. I found someone's ID card in the cafeteria. Is it yours?",
            "Sofia, can you help me with my math homework?"
          ],
          "oko": "안녕, 소피아. 어제 학생증을 잃어버렸어. 도와줄 수 있어?",
          "why": "찾아온 까닭(학생증 분실)과 부탁을 함께 말하며 대화를 열어요."
        },
        {
          "t": "Oh no. Did you check the lost and found box? A lot of cards end up there.",
          "ko": "저런. 분실물 상자는 확인했어? 학생증이 거기로 많이 가거든.",
          "opts": [
            "Yes, I checked it this morning, but it wasn't there.",
            "I don't like boxes made of plastic.",
            "Yes, I found my card in it this morning, so I don't need a new one.",
            "Lost and found boxes are usually made of cardboard.",
            "Yes, and I'd like to apply for a part-time job here."
          ],
          "oko": "응, 오늘 아침에 확인했는데 거기 없었어.",
          "why": "분실물 상자를 확인했는지 묻는 말에 답해요. 가방에서 찾았다면 새 학생증이 필요 없어요."
        },
        {
          "t": "Okay. Then you'll need to fill out this form and pay a five-dollar fee.",
          "ko": "알겠어. 그럼 이 신청서를 쓰고 5달러 수수료를 내야 해.",
          "opts": [
            "No problem. Can I pay with my bank card?",
            "Five dollars is the price of a library book.",
            "I'd like to borrow a pencil to draw a picture.",
            "I'd rather not fill out any forms today.",
            "Five dollars is too cheap for a new card."
          ],
          "oko": "괜찮아. 은행 카드로 내도 돼?",
          "why": "수수료를 내야 한다는 말에 내는 방법을 물어요."
        },
        {
          "t": "Sure, we take cards. Do you have a photo, or should I take a new one?",
          "ko": "그럼, 카드 받아. 사진 있어, 아니면 새로 찍을까?",
          "opts": [
            "Could you take a new one? My old photo is from middle school.",
            "I already have a new phone with a good camera.",
            "Yes, I have one from middle school. I'll bring it to you next year.",
            "I don't like taking photos of the student center.",
            "My phone takes great pictures of food."
          ],
          "oko": "새로 찍어 줄래? 예전 사진은 중학교 때 거야.",
          "why": "사진이 있는지, 새로 찍을지 묻는 말에 고르는 답이에요. 내년에 보내면 학생증을 오래 못 써요."
        },
        {
          "t": "All right, smile! Your new card will be ready tomorrow at noon.",
          "ko": "좋아, 웃어! 새 학생증은 내일 정오에 준비될 거야.",
          "opts": [
            "Thanks, Sofia. I'll come back tomorrow to pick it up.",
            "Can you make it ready last week instead?",
            "I don't need a card to borrow books.",
            "Can I pick it up yesterday instead?",
            "Thanks, Sofia. I'll come back this afternoon, before you go home."
          ],
          "oko": "고마워, 소피아. 내일 찾으러 올게.",
          "why": "내일 정오에 준비된다니 내일 찾으러 오겠다고 답해요. 학생증이 있어야 책을 빌릴 수 있어요."
        }
      ],
      "end": {
        "t": "You're welcome. And keep it somewhere safe this time!",
        "ko": "천만에. 이번엔 안전한 곳에 잘 둬!"
      },
      "sum": {
        "model": "In this conversation, I told my friend Sofia at the student center that I had lost my student ID card, which I need to borrow books. Since it was not in the lost and found box, I filled out a form, paid a five-dollar fee, and had a new photo taken. Sofia said that the new card would be ready tomorrow at noon, so I will come back to pick it up.",
        "ko": "이 대화에서 나는 학생회관에 있는 친구 소피아에게 책을 빌릴 때 필요한 학생증을 잃어버렸다고 말했다. 분실물 상자에 없었기 때문에 신청서를 쓰고 5달러 수수료를 내고 새 사진을 찍었다. 소피아는 새 학생증이 내일 정오에 준비된다고 해서, 나는 내일 찾으러 갈 것이다.",
        "keys": [
          {
            "k": [
              "student id",
              "id card",
              "card"
            ],
            "ko": "학생증 분실"
          },
          {
            "k": [
              "form",
              "fee",
              "five dollars",
              "five-dollar"
            ],
            "ko": "신청서·5달러"
          },
          {
            "k": [
              "photo",
              "picture"
            ],
            "ko": "새 사진"
          },
          {
            "k": [
              "tomorrow"
            ],
            "ko": "내일 정오에 찾기"
          }
        ]
      }
    },
    {
      "key": "quiz-grade-check",
      "lv": 1,
      "kind": "prof",
      "topic": "퀴즈 점수 확인",
      "them": {
        "name": "Professor Grant",
        "sex": "m"
      },
      "scen": [
        "You got your history quiz back today, and your score was lower than you expected.",
        "You think the professor may have missed one of your answers on the second page.",
        "You visit Professor Grant during his office hours to ask about it politely."
      ],
      "scenKo": [
        "당신은 오늘 역사 퀴즈를 돌려받았는데, 점수가 생각보다 낮았다.",
        "교수님이 둘째 쪽의 답 하나를 놓치셨을지도 모른다고 생각한다.",
        "그것을 예의 바르게 여쭈려고 면담 시간에 그랜트 교수님을 찾아간다."
      ],
      "lc": [
        {
          "q": "Which quiz did you get back?",
          "pre": "I got my",
          "a": "history quiz",
          "post": " back today.",
          "ko": "나는 오늘 역사 퀴즈를 돌려받았다."
        },
        {
          "q": "Where do you think an answer was missed?",
          "pre": "I think he missed an answer on",
          "a": "the second page",
          "alt": [
            "second page"
          ],
          "post": ".",
          "ko": "교수님이 둘째 쪽의 답을 놓치신 것 같다."
        },
        {
          "q": "When are you visiting the professor?",
          "pre": "I am visiting him during his",
          "a": "office hours",
          "post": ".",
          "ko": "나는 교수님의 면담 시간에 찾아간다."
        },
        {
          "q": "How was your score?",
          "pre": "My score was",
          "a": "lower",
          "post": " than I expected.",
          "ko": "내 점수는 생각보다 낮았다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Good afternoon, Professor Grant. Could I ask you about my history quiz?",
            "Good afternoon. I'd like to change my major to history.",
            "Hi, Professor. Could you give me the answers to next week's quiz?",
            "Good afternoon, Professor Grant. I'm sorry that I missed the history quiz today.",
            "Good afternoon. Where is the history department office?"
          ],
          "oko": "안녕하세요, 그랜트 교수님. 역사 퀴즈에 대해 여쭤봐도 될까요?",
          "why": "면담 온 목적(퀴즈 질문)을 예의 바르게 꺼내요. 다음 주 퀴즈 답을 묻는 것은 부당한 부탁이에요."
        },
        {
          "t": "Sure. Which part of the quiz are you asking about?",
          "ko": "그래요. 퀴즈의 어느 부분을 묻는 건가요?",
          "opts": [
            "Question seven, on the second page. I don't think it was graded.",
            "I studied for about three hours last night.",
            "The quiz was printed on very thin paper.",
            "My friend's quiz. Her score on the first page was higher than she expected.",
            "The whole quiz was about ancient Rome."
          ],
          "oko": "둘째 쪽의 7번이요. 채점이 안 된 것 같아요.",
          "why": "「어느 부분」을 물었으니 문제 번호와 쪽을 정확히 말해요."
        },
        {
          "t": "Let me take a look. Ah, you're right. I must have turned two pages at once.",
          "ko": "한번 봅시다. 아, 맞네요. 두 장을 한꺼번에 넘겼나 봐요.",
          "opts": [
            "That's okay. It can happen when there are so many quizzes to grade.",
            "Then you should give me a perfect score, because this was entirely your mistake.",
            "I knew you would make many mistakes.",
            "Then I'm sure you graded everyone wrong.",
            "Turning pages is good exercise for your hands."
          ],
          "oko": "괜찮아요. 채점할 퀴즈가 많으면 그럴 수 있죠.",
          "why": "실수를 인정한 교수님께 예의 바르게 이해한다고 답해요. 나머지는 무례하거나 지나친 요구예요."
        },
        {
          "t": "Your answer is correct, so that adds five points. Your new score is eighty-five.",
          "ko": "답이 맞으니 5점이 더해져요. 새 점수는 85점이에요.",
          "opts": [
            "Thank you so much. I'm really glad I asked.",
            "Eighty-five is lower than my last score.",
            "Could you add five more points for my handwriting?",
            "Could you also check my friend's quiz?",
            "I'm sorry, but I think my first score was already correct."
          ],
          "oko": "정말 감사합니다. 여쭤보길 잘했어요.",
          "why": "점수를 고쳐 주신 데 감사로 답해요."
        },
        {
          "t": "I'll update the grade online tonight. Is there anything else I can help you with?",
          "ko": "오늘 밤 온라인 성적을 고쳐 둘게요. 더 도와줄 것이 있나요?",
          "opts": [
            "No, that's all. Thank you for your time, Professor.",
            "Yes, could you tell me the answers to next week's quiz?",
            "I didn't take the quiz this week.",
            "Yes, could you change my grade from last year too?",
            "No, I'm going to the cafeteria for lunch now."
          ],
          "oko": "아니요, 그게 다예요. 시간 내 주셔서 감사합니다, 교수님.",
          "why": "볼일을 마쳤으니 감사하며 마무리해요. 다음 주 퀴즈 답을 묻는 것은 부당한 부탁이에요."
        }
      ],
      "end": {
        "t": "You're welcome. Good job noticing that, and I'll see you in class.",
        "ko": "천만에요. 잘 알아챘어요. 수업에서 봐요."
      },
      "sum": {
        "model": "In this conversation, I visited Professor Grant during his office hours because I thought he had missed one of my answers on my history quiz. He checked the second page and found that question seven had not been graded because he had turned two pages at once. My answer was correct, so my score went up by five points to eighty-five, and he promised to update it online tonight.",
        "ko": "이 대화에서 나는 역사 퀴즈의 답 하나를 교수님이 놓치신 것 같아 면담 시간에 그랜트 교수님을 찾아갔다. 교수님은 둘째 쪽을 확인하시고, 두 장을 한꺼번에 넘기셔서 7번이 채점되지 않았다는 것을 알게 되셨다. 내 답이 맞아서 점수가 5점 올라 85점이 되었고, 교수님은 오늘 밤 온라인 성적을 고치겠다고 하셨다.",
        "keys": [
          {
            "k": [
              "history quiz",
              "quiz"
            ],
            "ko": "역사 퀴즈"
          },
          {
            "k": [
              "second page",
              "question seven",
              "missed"
            ],
            "ko": "채점 안 된 문제"
          },
          {
            "k": [
              "eighty-five",
              "85",
              "five points"
            ],
            "ko": "85점으로 오름"
          },
          {
            "k": [
              "online",
              "update"
            ],
            "ko": "온라인 성적 수정"
          }
        ]
      }
    },
    {
      "key": "internship-advice",
      "lv": 2,
      "kind": "prof",
      "topic": "여름 인턴십 고르기",
      "them": {
        "name": "Professor Rivera",
        "sex": "f"
      },
      "scen": [
        "You are a second-year student who wants to find a summer internship in environmental science.",
        "You have found two possible positions, one at a city water agency and one at a small research lab.",
        "You are not sure which one would be better for your future, so you ask your advisor, Professor Rivera, for advice."
      ],
      "scenKo": [
        "당신은 환경과학 분야의 여름 인턴십을 찾고 싶은 2학년 학생이다.",
        "시 수자원청 자리 하나와 작은 연구실 자리 하나, 두 곳을 찾았다.",
        "어느 쪽이 앞날에 더 좋을지 잘 몰라서 지도 교수인 리베라 교수님께 조언을 구한다."
      ],
      "lc": [
        {
          "q": "What field do you want an internship in?",
          "pre": "I want an internship in",
          "a": "environmental science",
          "post": ".",
          "ko": "나는 환경과학 분야의 인턴십을 원한다."
        },
        {
          "q": "Where is the first position?",
          "pre": "One position is at a",
          "a": "city water agency",
          "post": ".",
          "ko": "한 자리는 시 수자원청에 있다."
        },
        {
          "q": "Where is the second position?",
          "pre": "The other one is at a",
          "a": "small research lab",
          "post": ".",
          "ko": "다른 하나는 작은 연구실에 있다."
        },
        {
          "q": "Who are you asking for advice?",
          "pre": "I am asking my",
          "a": "advisor",
          "post": ", Professor Rivera.",
          "ko": "나는 지도 교수인 리베라 교수님께 여쭌다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Hello, Professor Rivera. Could I ask for your advice about summer internships?",
            "Hello, Professor. I've decided not to look for an internship.",
            "Hi. Could you write my internship application for me?",
            "Hello. Is the city water agency open on weekends?",
            "Hello, Professor Rivera. Thank you for the internship at the city water agency."
          ],
          "oko": "안녕하세요, 리베라 교수님. 여름 인턴십에 대해 조언을 구해도 될까요?",
          "why": "조언을 구하러 온 목적을 밝히며 대화를 열어요. 인턴십을 찾지 않겠다면 조언이 필요 없어요."
        },
        {
          "t": "Of course. What options are you considering?",
          "ko": "그럼요. 어떤 곳들을 생각하고 있나요?",
          "opts": [
            "One is at the city water agency, and the other is at a small research lab.",
            "One is a summer class on campus, and the other is a long vacation with my family.",
            "I don't remember what they are.",
            "I'm considering taking a long vacation instead.",
            "The options are written in my notebook at home."
          ],
          "oko": "하나는 시 수자원청이고, 다른 하나는 작은 연구실이에요.",
          "why": "두 선택지가 무엇인지 그대로 답해요."
        },
        {
          "t": "What kind of career are you hoping to have after you graduate?",
          "ko": "졸업한 뒤에 어떤 일을 하고 싶나요?",
          "opts": [
            "I'd like to do research on water pollution, maybe in graduate school.",
            "I hope to graduate as soon as possible.",
            "My career counselor's office is next to the cafeteria.",
            "My favorite subject in high school was art, but I also enjoyed studying history.",
            "Graduation is usually held in the spring."
          ],
          "oko": "수질 오염을 연구하고 싶어요. 대학원에서 할 수도 있고요.",
          "why": "진로를 묻는 말에 하고 싶은 일을 말해요. 빨리 졸업하고 싶다는 말은 진로가 아니에요."
        },
        {
          "t": "In that case, the research lab might be a better fit. You'd learn how real studies are designed.",
          "ko": "그렇다면 연구실이 더 잘 맞겠네요. 실제 연구가 어떻게 설계되는지 배울 테니까요.",
          "opts": [
            "That makes sense. But won't the agency look better on my resume?",
            "I don't really care how studies are designed.",
            "Research labs usually have very bright lights.",
            "Labs are dangerous, so I don't want to work in one.",
            "I designed a poster for my science class last year."
          ],
          "oko": "그럴 것 같아요. 그런데 수자원청이 이력서에 더 좋아 보이지 않을까요?",
          "why": "조언을 받아들이면서 남은 걱정을 묻는 대답이라 대화가 이어져요. 연구를 하고 싶다면서 연구 설계에 관심 없다는 말은 앞뒤가 맞지 않아요."
        },
        {
          "t": "Not necessarily. Lab experience and a strong recommendation from the lab director can matter just as much.",
          "ko": "꼭 그렇지는 않아요. 연구실 경험과 연구실 책임자의 좋은 추천서도 그만큼 중요할 수 있어요.",
          "opts": [
            "Then I'll apply to the lab first. Would you be willing to look over my application?",
            "I already have a recommendation from my high school coach.",
            "Then I'll apply to the agency first. Could you write to the lab director and say no?",
            "In that case, I'll quit environmental science.",
            "Recommendations are usually written in English."
          ],
          "oko": "그럼 연구실에 먼저 지원할게요. 제 지원서를 한번 봐 주실 수 있을까요?",
          "why": "걱정이 풀렸으니 결정을 말하고 다음 도움을 부탁해요."
        }
      ],
      "end": {
        "t": "Of course. Send it to me by Thursday, and I'll give you feedback.",
        "ko": "물론이죠. 목요일까지 보내 주면 의견을 줄게요."
      },
      "sum": {
        "model": "In this conversation, I asked my advisor, Professor Rivera, to help me choose between two summer internships, one with a city water agency and the other in a small research lab. Because I want to research water pollution in the future, she suggested that the lab would teach me how real studies are designed and that lab experience can matter as much as a famous name. In the end, I decided to apply to the lab first, and she agreed to give me feedback if I send my application by Thursday.",
        "ko": "이 대화에서 나는 지도 교수인 리베라 교수님께 시 수자원청 여름 인턴십과 작은 연구실 인턴십 중 하나를 고르도록 도와 달라고 부탁했다. 내가 앞으로 수질 오염을 연구하고 싶어 하므로, 교수님은 연구실에서 실제 연구 설계를 배울 수 있고 연구실 경험도 유명한 이름만큼 중요할 수 있다고 하셨다. 결국 나는 연구실에 먼저 지원하기로 했고, 목요일까지 지원서를 보내면 교수님이 의견을 주시기로 했다.",
        "keys": [
          {
            "k": [
              "internship"
            ],
            "ko": "여름 인턴십"
          },
          {
            "k": [
              "research lab",
              "lab"
            ],
            "ko": "연구실 추천"
          },
          {
            "k": [
              "water pollution"
            ],
            "ko": "나의 진로(수질 오염 연구)"
          },
          {
            "k": [
              "thursday",
              "feedback"
            ],
            "ko": "목요일까지 지원서 → 의견"
          }
        ]
      }
    },
    {
      "key": "charity-bake-sale",
      "lv": 2,
      "kind": "peer",
      "topic": "자선 빵 판매 계획",
      "them": {
        "name": "Ethan",
        "sex": "m"
      },
      "scen": [
        "You and your friend Ethan are members of the school volunteer club.",
        "The club wants to raise money for a local animal shelter by holding a bake sale.",
        "You are meeting Ethan to decide on the date, the location, and what to sell."
      ],
      "scenKo": [
        "당신과 친구 이선은 학교 봉사 동아리 회원이다.",
        "동아리는 빵 판매 행사를 열어 지역 동물 보호소를 위한 돈을 모으려 한다.",
        "날짜, 장소, 팔 것을 정하려고 이선을 만난다."
      ],
      "lc": [
        {
          "q": "Which club are you members of?",
          "pre": "We are members of the school",
          "a": "volunteer club",
          "post": ".",
          "ko": "우리는 학교 봉사 동아리 회원이다."
        },
        {
          "q": "Who will the money help?",
          "pre": "The money will help a local",
          "a": "animal shelter",
          "post": ".",
          "ko": "모은 돈은 지역 동물 보호소를 도울 것이다."
        },
        {
          "q": "What event are you planning?",
          "pre": "We are planning a",
          "a": "bake sale",
          "post": ".",
          "ko": "우리는 빵 판매 행사를 계획하고 있다."
        },
        {
          "q": "Who are you meeting?",
          "pre": "I am meeting my friend",
          "a": "Ethan",
          "post": ".",
          "ko": "나는 친구 이선을 만난다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Hey, Ethan! Do you have time to plan the bake sale for the animal shelter?",
            "Hey, Ethan. I bought cupcakes for my family yesterday.",
            "Hey, Ethan! Did you hear how much money we raised at the bake sale last weekend?",
            "Ethan, could you lend me five dollars for lunch?",
            "Hi! I don't think our club should help animals."
          ],
          "oko": "안녕, 이선! 동물 보호소를 위한 빵 판매 계획 세울 시간 있어?",
          "why": "만난 목적(빵 판매 계획)으로 대화를 열어요."
        },
        {
          "t": "Sure. When do you think we should hold it?",
          "ko": "그럼. 언제 하면 좋을 것 같아?",
          "opts": [
            "How about next Friday? Lots of parents come to school for sports day.",
            "I baked chocolate cookies last weekend.",
            "We held a bake sale at my old school five years ago.",
            "How about the evening after sports day? All of the parents will have gone home by then.",
            "Bake sales usually sell cookies and cakes."
          ],
          "oko": "다음 주 금요일 어때? 운동회 날이라 부모님들이 학교에 많이 오셔.",
          "why": "「언제」를 물었으니 날짜와 그 이유를 말해요."
        },
        {
          "t": "Good idea. Where should we set up the tables?",
          "ko": "좋은 생각이야. 탁자는 어디에 놓을까?",
          "opts": [
            "Near the main gate, so people see us when they arrive.",
            "Inside the animal shelter, so that nobody at school can see us.",
            "I think the tables are too heavy for the shelter.",
            "Tables are cheaper than chairs.",
            "We should set them up after the sale ends."
          ],
          "oko": "정문 근처에. 그래야 사람들이 들어올 때 우리를 보지.",
          "why": "「어디에」를 물었으니 장소와 이유를 말해요."
        },
        {
          "t": "What should we sell? I was thinking only cupcakes.",
          "ko": "뭘 팔까? 나는 컵케이크만 생각했어.",
          "opts": [
            "Cupcakes are great, but let's add some cookies and healthy snacks too.",
            "I don't think we should sell anything at all.",
            "Cupcakes were invented a long time ago.",
            "Only cupcakes, then. We can add the cookies and healthy snacks after the sale is over.",
            "Cupcakes are my sister's favorite food."
          ],
          "oko": "컵케이크 좋지. 그런데 쿠키랑 건강한 간식도 더하자.",
          "why": "친구 생각을 받아들이면서 더 나은 생각을 보태요. 아무것도 팔지 말자는 말은 행사 목적과 반대예요."
        },
        {
          "t": "Good idea. Should we make posters to advertise it?",
          "ko": "좋은 생각이야. 알리려면 포스터를 만들까?",
          "opts": [
            "Yes. I can design them tonight and put them up tomorrow.",
            "Posters are not useful for animals.",
            "I advertised my bike online last month.",
            "My bike is for sale too.",
            "Advertising is never allowed for school clubs."
          ],
          "oko": "응. 내가 오늘 밤에 만들어서 내일 붙일게.",
          "why": "포스터를 만들지 묻는 말에 맡겠다고 답해요."
        }
      ],
      "end": {
        "t": "Awesome. I'll ask the club members to bake something this week.",
        "ko": "좋아. 이번 주에 동아리 회원들한테 뭔가 구워 달라고 할게."
      },
      "sum": {
        "model": "In this conversation, Ethan and I planned a bake sale for our school volunteer club so that we can collect donations for a local animal shelter. We decided to hold it next Friday near the main gate because many parents will visit for sports day, and we will sell cupcakes along with cookies and healthy snacks. I also agreed to design posters tonight, and Ethan will ask the other members to bake this week.",
        "ko": "이 대화에서 이선과 나는 지역 동물 보호소를 위한 기부금을 모을 수 있도록 학교 봉사 동아리의 빵 판매 행사를 계획했다. 운동회 날 부모님들이 많이 오시므로 다음 주 금요일 정문 근처에서 열기로 했고, 컵케이크와 함께 쿠키·건강한 간식도 팔기로 했다. 나는 오늘 밤 포스터를 만들기로 했고, 이선은 이번 주에 다른 회원들에게 빵을 구워 달라고 부탁하기로 했다.",
        "keys": [
          {
            "k": [
              "animal shelter",
              "shelter"
            ],
            "ko": "동물 보호소 모금"
          },
          {
            "k": [
              "friday"
            ],
            "ko": "다음 주 금요일"
          },
          {
            "k": [
              "main gate",
              "gate"
            ],
            "ko": "정문 근처"
          },
          {
            "k": [
              "posters",
              "poster"
            ],
            "ko": "포스터 만들기"
          }
        ]
      }
    },
    {
      "key": "roommate-quiet-hours",
      "lv": 2,
      "kind": "peer",
      "topic": "기숙사 조용한 시간 정하기",
      "them": {
        "name": "Grace",
        "sex": "f"
      },
      "scen": [
        "You live in a dormitory with your roommate, Grace.",
        "Your final exams start next week, but Grace often plays music late at night.",
        "You want to talk to her about setting quiet hours without hurting your friendship."
      ],
      "scenKo": [
        "당신은 룸메이트 그레이스와 기숙사에서 산다.",
        "다음 주에 기말시험이 시작되는데, 그레이스는 밤늦게 음악을 자주 튼다.",
        "우정을 해치지 않으면서 조용한 시간을 정하자고 이야기하고 싶다."
      ],
      "lc": [
        {
          "q": "Where do you live?",
          "pre": "I live in a",
          "a": "dormitory",
          "post": " with Grace.",
          "ko": "나는 그레이스와 기숙사에서 산다."
        },
        {
          "q": "What starts next week?",
          "pre": "My",
          "a": "final exams",
          "post": " start next week.",
          "ko": "다음 주에 기말시험이 시작된다."
        },
        {
          "q": "What does Grace often do late at night?",
          "pre": "She often",
          "a": "plays music",
          "post": " late at night.",
          "ko": "그녀는 밤늦게 음악을 자주 튼다."
        },
        {
          "q": "What do you want to set?",
          "pre": "I want to set",
          "a": "quiet hours",
          "post": ".",
          "ko": "나는 조용한 시간을 정하고 싶다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Hi, Grace. My finals start next week. Could we talk about noise in our room?",
            "Hi, Grace. Could you play your music a little louder tonight?",
            "Grace, I'm moving out of the dormitory tomorrow.",
            "Hey, have you seen my history textbook anywhere?",
            "Hi, Grace. I just finished my finals. Could we play some loud music to celebrate?"
          ],
          "oko": "안녕, 그레이스. 다음 주에 기말시험이 시작돼. 우리 방 소음에 대해 얘기할 수 있을까?",
          "why": "사정(다음 주 시험)과 이야기할 주제(소음)를 부드럽게 꺼내요. 시험이 이미 끝났다면 이야기할 까닭이 없어요."
        },
        {
          "t": "Oh, I see. Is my music too loud at night?",
          "ko": "아, 그렇구나. 내 음악이 밤에 너무 시끄러워?",
          "opts": [
            "A little, especially after eleven. Could we agree on some quiet hours?",
            "No, I love listening to your music while I sleep.",
            "My music teacher is very strict.",
            "Yes, it is, especially in the afternoon. I want you to move to another room this week.",
            "I don't really listen to music."
          ],
          "oko": "조금, 특히 11시 넘어서. 조용한 시간을 같이 정할 수 있을까?",
          "why": "부드럽게 사실을 말하고 해결책을 제안해요. 음악이 좋다고 하면 대화의 목적과 반대예요."
        },
        {
          "t": "Sure, that's fair. What time would work for you?",
          "ko": "그래, 그게 공평하지. 몇 시가 좋아?",
          "opts": [
            "Could we keep it quiet from eleven at night until seven in the morning?",
            "I'd like you to stop playing music forever.",
            "I usually eat breakfast at eight.",
            "Could we keep it quiet all day long, from seven in the morning until eleven at night?",
            "My first exam starts at nine in the morning."
          ],
          "oko": "밤 11시부터 아침 7시까지 조용히 하면 어떨까?",
          "why": "「몇 시」를 물었으니 구체적인 시간을 제안해요. 영원히 틀지 말라는 말은 지나쳐요."
        },
        {
          "t": "That's fine. But I sometimes practice guitar in the evening. Is that okay?",
          "ko": "괜찮아. 그런데 나 가끔 저녁에 기타 연습하거든. 그건 괜찮아?",
          "opts": [
            "Of course, as long as it's before eleven. I can study in the library then.",
            "No, guitars should not be allowed in dormitories.",
            "I used to play the piano when I was a child.",
            "No, you should sell your guitar.",
            "Guitars usually have six strings."
          ],
          "oko": "물론이지, 11시 전이라면. 그때 나는 도서관에서 공부하면 돼.",
          "why": "친구의 사정도 받아 주며 정한 시간 안에서 조율해요."
        },
        {
          "t": "Great. And if I forget, just remind me. I won't be upset.",
          "ko": "좋아. 내가 깜빡하면 말해 줘. 기분 나빠하지 않을게.",
          "opts": [
            "Thanks, Grace. And please tell me if I ever bother you too.",
            "Thanks, but I'd rather report you to the dormitory manager right away.",
            "I always forget my keys in the morning.",
            "I'll remind you every five minutes.",
            "I'm always upset in the morning."
          ],
          "oko": "고마워, 그레이스. 나도 너를 방해하면 꼭 말해 줘.",
          "why": "고마움을 전하고 서로 배려하자고 답해요. 바로 신고하겠다는 말은 우정을 해쳐요."
        }
      ],
      "end": {
        "t": "Deal. Good luck on your exams!",
        "ko": "약속. 시험 잘 봐!"
      },
      "sum": {
        "model": "In this conversation, I asked my roommate Grace to keep our dorm room quiet at night because my final exams start next week. We agreed that the room would stay quiet from 11 at night to 7 in the morning, and she can still practice guitar in the evening while I study in the library. Grace said that I could remind her if she forgets, and I asked her to tell me if I ever bother her too.",
        "ko": "이 대화에서 나는 다음 주에 기말시험이 시작되어서 룸메이트 그레이스에게 밤에 방을 조용히 해 달라고 부탁했다. 우리는 밤 11시부터 아침 7시까지를 조용한 시간으로 정했고, 그레이스는 내가 도서관에서 공부하는 저녁에는 기타를 연습할 수 있다. 그레이스는 자기가 깜빡하면 말해 달라고 했고, 나도 그녀를 방해하면 알려 달라고 부탁했다.",
        "keys": [
          {
            "k": [
              "final exams",
              "exams",
              "finals"
            ],
            "ko": "다음 주 기말시험"
          },
          {
            "k": [
              "quiet hours",
              "quiet"
            ],
            "ko": "조용한 시간"
          },
          {
            "k": [
              "eleven",
              "11"
            ],
            "ko": "밤 11시~아침 7시"
          },
          {
            "k": [
              "guitar"
            ],
            "ko": "저녁 기타 연습은 괜찮음"
          }
        ]
      }
    },
    {
      "key": "essay-topic-narrow",
      "lv": 2,
      "kind": "prof",
      "topic": "에세이 주제 좁히기",
      "them": {
        "name": "Professor Bennett",
        "sex": "m"
      },
      "scen": [
        "You are writing a research essay for your sociology class.",
        "Your topic is social media and teenagers, but you have found too much information to fit in five pages.",
        "You go to Professor Bennett to ask whether you can change your topic."
      ],
      "scenKo": [
        "당신은 사회학 수업의 연구 에세이를 쓰고 있다.",
        "주제는 소셜 미디어와 십 대인데, 다섯 쪽에 담기에는 자료를 너무 많이 찾았다.",
        "주제를 바꿔도 되는지 여쭈러 베넷 교수님께 간다."
      ],
      "lc": [
        {
          "q": "Which class is the essay for?",
          "pre": "The essay is for my",
          "a": "sociology class",
          "post": ".",
          "ko": "이 에세이는 사회학 수업 과제이다."
        },
        {
          "q": "What is your topic?",
          "pre": "My topic is",
          "a": "social media and teenagers",
          "post": ".",
          "ko": "내 주제는 소셜 미디어와 십 대이다."
        },
        {
          "q": "How long should the essay be?",
          "pre": "It should be",
          "a": "five pages",
          "post": " long.",
          "ko": "에세이는 다섯 쪽이어야 한다."
        },
        {
          "q": "What kind of essay are you writing?",
          "pre": "I am writing a",
          "a": "research essay",
          "post": ".",
          "ko": "나는 연구 에세이를 쓰고 있다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Hello, Professor Bennett. My essay topic is too big for five pages. Could I change it?",
            "Hello, Professor. I finished my essay a week early.",
            "Hi. Could you tell me what sociology means?",
            "Hello, Professor Bennett. I can't find enough information on my topic. May I have more time?",
            "Good morning. Social media is the best invention in history."
          ],
          "oko": "안녕하세요, 베넷 교수님. 에세이 주제가 다섯 쪽에 담기엔 너무 넓어요. 바꿔도 될까요?",
          "why": "에세이의 어려움과 부탁을 함께 말하며 대화를 열어요."
        },
        {
          "t": "That's very common. Instead of changing the topic, have you thought about narrowing it?",
          "ko": "아주 흔한 일이에요. 주제를 바꾸는 대신 좁혀 볼 생각은 해 봤나요?",
          "opts": [
            "Not really. What do you mean by narrowing it?",
            "I've never thought about anything before.",
            "I'd prefer a wider desk in the library.",
            "I narrowed my eyes because the light was bright.",
            "Yes, I've already narrowed it three times, and now it's too short."
          ],
          "oko": "아니요. 좁힌다는 게 무슨 뜻이에요?",
          "why": "처음 듣는 방법이니 뜻을 되묻는 것이 자연스러워요."
        },
        {
          "t": "Well, you could focus on just one part, like how social media affects teenagers' sleep.",
          "ko": "음, 소셜 미디어가 십 대의 잠에 어떤 영향을 주는지처럼 한 부분에만 집중할 수 있어요.",
          "opts": [
            "Oh, that's interesting. I already found a few studies about sleep.",
            "Sleep is not related to sociology at all.",
            "Teenagers should never use social media.",
            "I don't think that will work, because I couldn't find any information about sleep.",
            "Social media apps are free to download."
          ],
          "oko": "아, 흥미롭네요. 잠에 관한 연구를 이미 몇 개 찾았어요.",
          "why": "제안을 받아들이고, 이미 가진 자료와 이어 줘요. 마지막은 내 의견일 뿐 대답이 아니에요."
        },
        {
          "t": "Great. Then build your essay around those studies and leave out the other parts.",
          "ko": "좋아요. 그럼 그 연구들을 중심으로 에세이를 짜고 다른 부분은 빼세요.",
          "opts": [
            "That will make it much easier to organize. Should I change my title too?",
            "I'll include every part anyway to make it longer.",
            "I left my studies on the bus this morning.",
            "So I should add several more parts to the essay in order to make it longer, right?",
            "I'd rather write about a different class."
          ],
          "oko": "그러면 정리하기가 훨씬 쉽겠어요. 제목도 바꿔야 할까요?",
          "why": "조언을 이해했다고 답하고 다음 할 일(제목)을 물어요. 모두 넣겠다는 말은 조언과 반대예요."
        },
        {
          "t": "Yes, a clear title will help. Send me your new outline by next Tuesday.",
          "ko": "네, 분명한 제목이 도움이 될 거예요. 새 개요를 다음 주 화요일까지 보내 줘요.",
          "opts": [
            "I will. Thank you, Professor. This really helps.",
            "Could you write the outline for me instead?",
            "Tuesday is my favorite day of the week.",
            "Can I send it next year?",
            "My outline is drawn with colored pencils."
          ],
          "oko": "그럴게요. 감사합니다, 교수님. 정말 도움이 돼요.",
          "why": "할 일을 받아들이고 감사로 마무리해요."
        }
      ],
      "end": {
        "t": "My pleasure. I'm looking forward to reading it.",
        "ko": "천만에요. 읽어 볼 날이 기대되네요."
      },
      "sum": {
        "model": "In this conversation, I told Professor Bennett that my sociology essay topic, social media and teenagers, was too big for five pages. Instead of changing the topic, he suggested narrowing it to how social media affects teenagers' sleep, which fits the studies I had already found. I will change my title and send him a new outline by next Tuesday.",
        "ko": "이 대화에서 나는 베넷 교수님께 사회학 에세이 주제인 소셜 미디어와 십 대가 다섯 쪽에 담기에는 너무 넓다고 말씀드렸다. 교수님은 주제를 바꾸는 대신 소셜 미디어가 십 대의 잠에 주는 영향으로 좁히라고 하셨고, 그것은 내가 이미 찾은 연구와 잘 맞는다. 나는 제목을 바꾸고 다음 주 화요일까지 새 개요를 보내 드릴 것이다.",
        "keys": [
          {
            "k": [
              "too big",
              "too much",
              "narrow"
            ],
            "ko": "주제가 넓음 → 좁히기"
          },
          {
            "k": [
              "sleep"
            ],
            "ko": "잠에 초점"
          },
          {
            "k": [
              "title"
            ],
            "ko": "제목 바꾸기"
          },
          {
            "k": [
              "outline",
              "tuesday"
            ],
            "ko": "화요일까지 개요"
          }
        ]
      }
    },
    {
      "key": "research-assistant",
      "lv": 3,
      "kind": "prof",
      "topic": "연구 조교 지원",
      "them": {
        "name": "Professor Okafor",
        "sex": "f"
      },
      "scen": [
        "Professor Okafor is looking for a research assistant to help with a study on how people use public libraries.",
        "The position requires about ten hours a week, mostly collecting survey responses and entering data.",
        "You are interested, but you are worried that the work might conflict with your part-time job at a café.",
        "You visit her office to learn more before applying."
      ],
      "scenKo": [
        "오카포 교수님은 사람들이 공공 도서관을 어떻게 이용하는지에 관한 연구를 도울 연구 조교를 찾고 있다.",
        "이 자리는 일주일에 10시간쯤 필요하고, 주로 설문 응답을 모으고 자료를 입력하는 일이다.",
        "관심은 있지만, 이 일이 카페 시간제 일과 겹칠까 봐 걱정된다.",
        "지원하기 전에 더 알아보려고 교수님 연구실을 찾아간다."
      ],
      "lc": [
        {
          "q": "What is the study about?",
          "pre": "The study is about how people use",
          "a": "public libraries",
          "post": ".",
          "ko": "연구는 사람들이 공공 도서관을 어떻게 이용하는지에 관한 것이다."
        },
        {
          "q": "How much time does the position require?",
          "pre": "It requires about",
          "a": "ten hours a week",
          "alt": [
            "10 hours a week"
          ],
          "post": ".",
          "ko": "그 자리는 일주일에 10시간쯤 필요하다."
        },
        {
          "q": "What would you mostly collect?",
          "pre": "I would mostly collect",
          "a": "survey responses",
          "post": " and enter data.",
          "ko": "나는 주로 설문 응답을 모으고 자료를 입력할 것이다."
        },
        {
          "q": "What are you worried about?",
          "pre": "I am worried about my",
          "a": "part-time job",
          "alt": [
            "part time job"
          ],
          "post": " at a café.",
          "ko": "나는 카페 시간제 일이 걱정된다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Hello, Professor Okafor. I'm interested in the research assistant position. Could you tell me more about it?",
            "Hello. I'd like to return a book to the public library.",
            "Hello, Professor Okafor. I've quit my job at the café, so I can start as your research assistant this afternoon.",
            "Hello. Could you hire my friend instead of me?",
            "Good morning. Are surveys usually printed on paper?"
          ],
          "oko": "안녕하세요, 오카포 교수님. 연구 조교 자리에 관심이 있어요. 더 알려 주실 수 있을까요?",
          "why": "관심 있는 자리를 밝히고 더 알아보러 왔다는 목적을 말해요."
        },
        {
          "t": "Of course. Most of the work involves collecting surveys at three libraries in the city and entering the results.",
          "ko": "그럼요. 일은 대부분 시내 도서관 세 곳에서 설문을 모으고 결과를 입력하는 거예요.",
          "opts": [
            "I see. Would I need to visit the libraries at specific times?",
            "Surveys are usually printed on recycled paper.",
            "I've never been inside a library in my life.",
            "Libraries are quiet places to study.",
            "I see. Would I be able to do all of it without ever leaving your office?"
          ],
          "oko": "알겠습니다. 도서관에는 정해진 시간에 가야 하나요?",
          "why": "내 걱정(일정 겹침)과 이어지는 질문이에요."
        },
        {
          "t": "Some visits are on weekday afternoons, but the data entry can be done whenever you like.",
          "ko": "어떤 방문은 평일 오후지만, 자료 입력은 원할 때 아무 때나 해도 돼요.",
          "opts": [
            "That's helpful, because I work at a café on Tuesday and Thursday afternoons.",
            "I prefer to enter data with a pencil.",
            "Weekday afternoons are always sunny in this city.",
            "Data entry is easier on a large screen.",
            "That's perfect, because I'm free every afternoon now that I don't have a job anywhere."
          ],
          "oko": "다행이에요. 저는 화요일과 목요일 오후에 카페에서 일하거든요.",
          "why": "평일 오후 방문이라는 말에 내 일정을 알려 조율할 수 있게 해요."
        },
        {
          "t": "That shouldn't be a problem. We can schedule your library visits on Mondays, Wednesdays, and Fridays.",
          "ko": "그건 문제없을 거예요. 도서관 방문은 월·수·금으로 잡으면 돼요.",
          "opts": [
            "That would work perfectly. Thank you for being so flexible.",
            "Then I'll quit my job at the café tomorrow.",
            "Most libraries in the world are closed on Mondays.",
            "Mondays are usually the busiest days at libraries.",
            "I'm afraid I can't, because I work at the café on Mondays and Wednesdays."
          ],
          "oko": "그러면 딱 좋아요. 맞춰 주셔서 감사합니다.",
          "why": "일정 문제가 풀렸으니 받아들이고 다음 궁금한 점(교육)을 물어요. 일정을 맞춰 주셨는데 일을 그만둘 이유가 없어요."
        },
        {
          "t": "Great. If you're still interested, send me your class schedule and a short statement by Friday.",
          "ko": "좋아요. 여전히 관심 있으면 금요일까지 수업 시간표와 짧은 자기소개서를 보내 줘요.",
          "opts": [
            "I will. Thank you for explaining everything so clearly.",
            "Could you send me your class schedule instead?",
            "I've decided that I don't want to apply anymore.",
            "Friday is the last school day of the week.",
            "I'll send you my café's menu instead."
          ],
          "oko": "그럴게요. 모든 것을 이렇게 분명하게 설명해 주셔서 감사합니다.",
          "why": "할 일을 받아들이고 감사로 마무리해요. 걱정이 다 풀렸으니 지원하지 않겠다는 말은 흐름에 맞지 않아요."
        }
      ],
      "end": {
        "t": "You're welcome. I look forward to reading your statement.",
        "ko": "천만에요. 자기소개서를 읽어 볼 날을 기다릴게요."
      },
      "sum": {
        "model": "In this conversation, I asked Professor Okafor about a research assistant position for her study of public library use. The job takes about ten hours a week, mostly collecting surveys at three libraries and entering the data. Since my café shifts are on Tuesday and Thursday afternoons, she agreed to schedule my library visits on other days, and I will send her a short personal statement along with my class timetable by Friday.",
        "ko": "이 대화에서 나는 오카포 교수님께 공공 도서관 이용 연구의 조교 자리를 여쭈었다. 일은 일주일에 10시간쯤이고, 주로 도서관 세 곳에서 설문을 모으고 자료를 입력하는 것이다. 내가 화요일과 목요일 오후에 카페에서 일하기 때문에 교수님은 도서관 방문을 다른 요일로 잡아 주기로 하셨고, 나는 금요일까지 수업 시간표와 짧은 자기소개서를 보낼 것이다.",
        "keys": [
          {
            "k": [
              "research assistant",
              "assistant"
            ],
            "ko": "연구 조교 자리"
          },
          {
            "k": [
              "public library",
              "libraries",
              "library"
            ],
            "ko": "공공 도서관 연구"
          },
          {
            "k": [
              "other days",
              "schedule my",
              "mondays"
            ],
            "ko": "카페 일과 겹치지 않게 일정 조정"
          },
          {
            "k": [
              "statement",
              "friday"
            ],
            "ko": "금요일까지 시간표·자기소개서"
          }
        ]
      }
    },
    {
      "key": "exchange-or-internship",
      "lv": 3,
      "kind": "peer",
      "topic": "교환학생과 인턴십 사이",
      "them": {
        "name": "Lucas",
        "sex": "m"
      },
      "scen": [
        "Your friend Lucas has been accepted into a semester exchange program in Germany.",
        "However, he has also been offered a paid internship at a local engineering company for the same semester.",
        "He asks you to help him think through the decision over coffee."
      ],
      "scenKo": [
        "친구 루카스가 독일에서 한 학기 동안 하는 교환학생 프로그램에 합격했다.",
        "그런데 같은 학기에 지역 공학 회사의 유급 인턴십 제안도 받았다.",
        "루카스는 커피를 마시며 결정을 함께 생각해 달라고 부탁한다."
      ],
      "lc": [
        {
          "q": "Where is the exchange program?",
          "pre": "The program is in",
          "a": "Germany",
          "post": ".",
          "ko": "그 프로그램은 독일에서 한다."
        },
        {
          "q": "How long is the exchange program?",
          "pre": "It lasts for one",
          "a": "semester",
          "post": ".",
          "ko": "그것은 한 학기 동안이다."
        },
        {
          "q": "What else was Lucas offered?",
          "pre": "He was also offered a",
          "a": "paid internship",
          "post": ".",
          "ko": "그는 유급 인턴십 제안도 받았다."
        },
        {
          "q": "What kind of company is it?",
          "pre": "It is at a local",
          "a": "engineering company",
          "post": ".",
          "ko": "그것은 지역 공학 회사이다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Hey, Lucas. You said you needed help deciding about next semester. What's going on?",
            "Hey, Lucas. Congratulations on finishing your exchange program! How was your time in Germany?",
            "Hi, Lucas. Do you want to learn how to make coffee?",
            "Lucas, could you help me with my engineering homework?",
            "Hey! I've decided to study abroad next semester too."
          ],
          "oko": "안녕, 루카스. 다음 학기 결정을 도와 달라고 했지. 무슨 일이야?",
          "why": "친구가 도움을 청한 일(다음 학기 결정)을 먼저 물으며 대화를 열어요. 아직 아무것도 정하지 않았으니 축하는 일러요."
        },
        {
          "t": "Well, the exchange program is a once-in-a-lifetime chance, but the internship pays well and could lead to a job.",
          "ko": "음, 교환학생은 평생 한 번뿐인 기회인데, 인턴십은 보수가 좋고 취업으로 이어질 수도 있어.",
          "opts": [
            "Could you ask the company whether you could start the internship after you come back?",
            "Money is the only thing that matters in life.",
            "Then you should turn down both offers and stay here at the university for one more semester.",
            "Coffee is my favorite drink in the morning.",
            "I've never heard of Germany before."
          ],
          "oko": "돌아온 뒤에 인턴십을 시작해도 되는지 회사에 물어볼 수 있을까?",
          "why": "두 가지를 모두 살릴 수 있는 방법을 제안해요. 나머지는 친구의 고민을 돕지 않는 의견이에요."
        },
        {
          "t": "Actually, I haven't thought about that. Do you think they would agree?",
          "ko": "사실 그건 생각 못 했어. 회사가 동의할까?",
          "opts": [
            "It's possible. Companies sometimes value students with international experience.",
            "No company has ever changed its plans for anyone.",
            "I agreed to help my sister move this weekend.",
            "They already agreed yesterday. I called the company myself and changed your start date.",
            "Companies usually open at nine o'clock."
          ],
          "oko": "그럴 수 있어. 회사들은 해외 경험이 있는 학생을 높이 사기도 하거든.",
          "why": "동의할지 묻는 말에 가능성과 그 이유를 말해요."
        },
        {
          "t": "That's a good point. My German isn't great, though. I'm worried I won't keep up in class.",
          "ko": "좋은 지적이야. 그런데 내 독일어가 별로라서 수업을 못 따라갈까 걱정돼.",
          "opts": [
            "Many exchange programs offer language courses before classes begin. Did you check?",
            "Then you should never study a foreign language.",
            "German classes are usually held in the morning.",
            "German is spoken only in Germany.",
            "Then you should skip your classes there and wait until your German gets better on its own."
          ],
          "oko": "많은 교환학생 프로그램이 수업 시작 전에 어학 강좌를 열어. 확인해 봤어?",
          "why": "새 걱정(언어)에 대한 해결책을 찾아보자고 해요."
        },
        {
          "t": "You're right. They offer a four-week course in August. That makes me feel better.",
          "ko": "맞아. 8월에 4주짜리 강좌가 있대. 마음이 좀 놓인다.",
          "opts": [
            "So maybe the first step is to email the company and ask about a later start date.",
            "August is usually the hottest month of the year.",
            "Four weeks is too long for any course.",
            "Four weeks is about a month.",
            "Then you don't need to contact the company at all."
          ],
          "oko": "그럼 첫 단계는 회사에 이메일을 보내서 늦게 시작해도 되는지 묻는 거겠다.",
          "why": "걱정이 하나 풀렸으니 앞서 나온 생각(회사에 묻기)을 다음 할 일로 정리해요."
        }
      ],
      "end": {
        "t": "Good idea. I'll email them tonight. Thanks so much. Talking it through really helped.",
        "ko": "좋은 생각이야. 오늘 밤에 이메일 보낼게. 정말 고마워. 같이 이야기하니까 정말 도움이 됐어."
      },
      "sum": {
        "model": "In this conversation, my friend Lucas could not decide between a semester exchange program in Germany and a paid internship with an engineering firm in our area. I suggested that he ask the company whether he could start the internship after he returns, and we found that the program offers a four-week German course in August, which eased his worry about the language. In the end, he decided to email the company tonight so that he can make his choice with more information.",
        "ko": "이 대화에서 친구 루카스는 독일에서의 한 학기 교환학생 프로그램과 지역 공학 회사의 유급 인턴십 사이에서 결정하지 못했다. 나는 돌아온 뒤에 인턴십을 시작해도 되는지 회사에 물어보라고 제안했고, 프로그램에 8월 4주짜리 독일어 강좌가 있다는 것을 알게 되어 언어 걱정도 줄었다. 결국 그는 더 많이 알고 고를 수 있도록 오늘 밤 회사에 이메일을 보내기로 했다.",
        "keys": [
          {
            "k": [
              "germany",
              "exchange"
            ],
            "ko": "독일 교환학생"
          },
          {
            "k": [
              "internship"
            ],
            "ko": "유급 인턴십"
          },
          {
            "k": [
              "after he returns",
              "after he comes back",
              "later start",
              "start the internship after"
            ],
            "ko": "돌아와서 시작해도 되는지 묻기"
          },
          {
            "k": [
              "german course",
              "language course",
              "august"
            ],
            "ko": "8월 독일어 강좌"
          },
          {
            "k": [
              "email",
              "e-mail"
            ],
            "ko": "오늘 밤 회사에 이메일"
          }
        ]
      }
    },
    {
      "key": "presentation-feedback",
      "lv": 3,
      "kind": "prof",
      "topic": "발표 피드백 받기",
      "them": {
        "name": "Professor Shaw",
        "sex": "m"
      },
      "scen": [
        "Last week, you gave a presentation on renewable energy in your public policy seminar.",
        "Your grade was a B, and Professor Shaw wrote that your sources needed improvement.",
        "You want to understand his comments so that you can do better on the final presentation next month."
      ],
      "scenKo": [
        "지난주 당신은 공공 정책 세미나에서 재생 에너지에 대해 발표했다.",
        "성적은 B였고, 쇼 교수님은 출처를 더 좋게 해야 한다고 적으셨다.",
        "다음 달 기말 발표를 더 잘하려고 교수님의 의견을 제대로 이해하고 싶다."
      ],
      "lc": [
        {
          "q": "What was your presentation about?",
          "pre": "It was about",
          "a": "renewable energy",
          "post": ".",
          "ko": "발표는 재생 에너지에 관한 것이었다."
        },
        {
          "q": "Which class was it for?",
          "pre": "It was for my",
          "a": "public policy seminar",
          "post": ".",
          "ko": "그것은 공공 정책 세미나 과제였다."
        },
        {
          "q": "What did the professor say needed improvement?",
          "pre": "He said that my",
          "a": "sources",
          "post": " needed improvement.",
          "ko": "교수님은 내 출처를 더 좋게 해야 한다고 하셨다."
        },
        {
          "q": "When is the final presentation?",
          "pre": "The final presentation is",
          "a": "next month",
          "post": ".",
          "ko": "기말 발표는 다음 달이다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Good afternoon, Professor Shaw. Could you explain your comments about my sources?",
            "Good afternoon, Professor Shaw. I got an A on my presentation, so I wanted to thank you.",
            "Hi, Professor. Could you give my presentation for me next month?",
            "Hello. Where can I buy a new laptop on campus?",
            "Good afternoon. I really enjoyed the field trip last week."
          ],
          "oko": "안녕하세요, 쇼 교수님. 제 출처에 대한 의견을 설명해 주실 수 있을까요?",
          "why": "성적을 따지기보다 배우려는 목적(의견 이해)을 밝히며 대화를 열어요."
        },
        {
          "t": "Sure. Several of your statistics came from blogs and news headlines rather than original research.",
          "ko": "그래요. 통계 몇 개가 원래 연구가 아니라 블로그와 뉴스 제목에서 나왔어요.",
          "opts": [
            "I see. So I should look for the original studies those articles were based on?",
            "Blogs are much easier to read than research papers.",
            "Headlines are usually printed in large letters.",
            "Headlines are the most important part of a newspaper.",
            "I see. So I should use more blogs and news headlines in my final presentation next month?"
          ],
          "oko": "그렇군요. 그 기사들이 바탕으로 한 원래 연구를 찾아야 한다는 말씀이죠?",
          "why": "지적을 이해하고 고칠 방법을 확인해요."
        },
        {
          "t": "Exactly. Government reports and peer-reviewed journals are much more reliable.",
          "ko": "바로 그거예요. 정부 보고서와 동료 심사를 거친 학술지가 훨씬 믿을 만해요.",
          "opts": [
            "Could you recommend a database where I can find those kinds of sources?",
            "I'd rather keep my old sources, since nobody in the seminar will ever check them.",
            "My journal is full of drawings and poems.",
            "Journals are usually kept in a drawer.",
            "Reports are too long, so I'll skip them."
          ],
          "oko": "그런 자료를 찾을 수 있는 데이터베이스를 추천해 주실 수 있나요?",
          "why": "믿을 만한 자료를 어디서 찾을지 물어 다음 단계로 이어가요. journal은 여기서 「일기장」이 아니라 「학술지」예요."
        },
        {
          "t": "The university library has a good energy policy database. A librarian can show you how to use it.",
          "ko": "대학 도서관에 좋은 에너지 정책 데이터베이스가 있어요. 사서가 쓰는 법을 알려 줄 거예요.",
          "opts": [
            "That's great. I'll make an appointment with a librarian this week.",
            "I'd rather search on social media.",
            "The library is closed on national holidays.",
            "That's great. I'll ask the librarian to choose a topic and write my slides.",
            "Librarians usually work on weekends too."
          ],
          "oko": "좋네요. 이번 주에 사서와 약속을 잡을게요.",
          "why": "추천을 받아 구체적인 행동으로 답해요."
        },
        {
          "t": "Good. And if you'd like, you can send me a draft of your slides a week before the final presentation.",
          "ko": "좋아요. 원하면 기말 발표 일주일 전에 슬라이드 초안을 보내도 돼요.",
          "opts": [
            "Thank you. I'll definitely send you a draft so I can improve it in time.",
            "I don't need any more feedback from you.",
            "A week has seven days.",
            "My slides are always perfect.",
            "I'd rather present without any practice."
          ],
          "oko": "감사합니다. 제때 고칠 수 있게 꼭 초안을 보내 드릴게요.",
          "why": "고마운 제안을 받아들이며 마무리해요."
        }
      ],
      "end": {
        "t": "Good. I'm confident your final presentation will be much stronger.",
        "ko": "좋아요. 기말 발표는 훨씬 나아질 거라고 믿어요."
      },
      "sum": {
        "model": "In this conversation, I asked Professor Shaw about his comments on my presentation on renewable energy, which received a B. He explained that many of my statistics came from blogs and news headlines, so he advised me to use government reports and peer-reviewed journals instead. I will learn to use the library's energy policy database with a librarian this week, and I plan to send him a draft of my slides a week before the final presentation next month.",
        "ko": "이 대화에서 나는 B를 받은 재생 에너지 발표에 대한 쇼 교수님의 의견을 여쭈었다. 교수님은 내 통계 상당수가 블로그와 뉴스 제목에서 나왔다고 설명하시며 정부 보고서와 동료 심사 학술지를 쓰라고 조언하셨다. 나는 이번 주에 사서에게 도서관 에너지 정책 데이터베이스 쓰는 법을 배우고, 다음 달 기말 발표 일주일 전에 슬라이드 초안을 보내 드릴 계획이다.",
        "keys": [
          {
            "k": [
              "sources",
              "statistics",
              "blogs"
            ],
            "ko": "출처 문제(블로그·기사 제목)"
          },
          {
            "k": [
              "government reports",
              "journals"
            ],
            "ko": "믿을 만한 자료(보고서·학술지)"
          },
          {
            "k": [
              "database",
              "librarian"
            ],
            "ko": "도서관 데이터베이스·사서"
          },
          {
            "k": [
              "draft"
            ],
            "ko": "초안 미리 보내기"
          }
        ]
      }
    },
    {
      "key": "debate-strategy",
      "lv": 3,
      "kind": "peer",
      "topic": "토론 전략 맞추기",
      "them": {
        "name": "Hannah",
        "sex": "f"
      },
      "scen": [
        "You and your teammate Hannah are preparing for a debate tournament next Saturday.",
        "Your team must argue that cities should make public transportation free.",
        "You want to focus on environmental benefits, but Hannah thinks economic arguments will be more convincing."
      ],
      "scenKo": [
        "당신과 팀 동료 해나는 다음 주 토요일 토론 대회를 준비하고 있다.",
        "당신의 팀은 도시가 대중교통을 무료로 해야 한다고 주장해야 한다.",
        "당신은 환경상의 이점에 집중하고 싶지만, 해나는 경제적인 주장이 더 설득력 있을 거라고 생각한다."
      ],
      "lc": [
        {
          "q": "When is the debate tournament?",
          "pre": "The tournament is",
          "a": "next Saturday",
          "post": ".",
          "ko": "대회는 다음 주 토요일이다."
        },
        {
          "q": "What must your team argue should be free?",
          "pre": "We must argue that cities should make",
          "a": "public transportation",
          "post": " free.",
          "ko": "우리는 도시가 대중교통을 무료로 해야 한다고 주장해야 한다."
        },
        {
          "q": "What do you want to focus on?",
          "pre": "I want to focus on",
          "a": "environmental benefits",
          "post": ".",
          "ko": "나는 환경상의 이점에 집중하고 싶다."
        },
        {
          "q": "What does Hannah think will be more convincing?",
          "pre": "She thinks",
          "a": "economic arguments",
          "post": " will be more convincing.",
          "ko": "해나는 경제적인 주장이 더 설득력 있을 거라고 생각한다."
        }
      ],
      "talk": [
        {
          "open": true,
          "opts": [
            "Hannah, can we agree on our main argument? I still think the environmental benefits are our strongest point.",
            "Hannah, I think we should skip the tournament this year.",
            "Hi, Hannah. My bus was late again this morning.",
            "Hannah, could you write the whole speech by yourself?",
            "Hey, did you know the tournament was moved to last Saturday?"
          ],
          "oko": "해나, 중심 주장을 정할 수 있을까? 나는 여전히 환경상의 이점이 가장 강한 근거라고 생각해.",
          "why": "오늘 정해야 할 일(중심 주장)과 내 입장을 함께 꺼내며 대화를 열어요."
        },
        {
          "t": "I get that, but judges hear environmental arguments all the time. Economic ones might stand out more.",
          "ko": "이해는 해. 그런데 심사위원들은 환경 주장을 늘 들어. 경제 주장이 더 눈에 띌 수 있어.",
          "opts": [
            "That's a fair point. What kind of economic arguments did you have in mind?",
            "You're right. The judges have never heard an environmental argument before, so let's use only that.",
            "The economy is a very boring subject.",
            "Judges usually wear black suits.",
            "Economics is my least favorite subject, so let's not talk."
          ],
          "oko": "일리 있어. 어떤 경제 주장을 생각했어?",
          "why": "상대 의견을 인정하고 구체적으로 물어 함께 해결책을 찾아요."
        },
        {
          "t": "For example, free transit could help low-income workers save money and reach more jobs.",
          "ko": "예를 들어 무료 교통은 저소득 노동자가 돈을 아끼고 더 많은 일자리에 닿도록 도울 수 있어.",
          "opts": [
            "That's convincing. Maybe we could combine both ideas into one argument.",
            "Low-income workers never take buses.",
            "I save money by bringing lunch from home.",
            "That's exactly why cities should charge workers more for buses and trains.",
            "Free things are never valuable."
          ],
          "oko": "설득력 있네. 두 생각을 하나의 주장으로 합칠 수도 있겠다.",
          "why": "상대 예시를 인정하며 두 의견을 합치자는 해결책을 내요."
        },
        {
          "t": "Combine them how? I don't want our speech to feel scattered.",
          "ko": "어떻게 합쳐? 발표가 산만해지는 건 싫어.",
          "opts": [
            "We could argue that fewer cars mean cleaner air and lower costs for families at the same time.",
            "We could talk about something completely different, like sports.",
            "Our speech should be at least an hour long.",
            "Let's just list every idea that we can think of and hope that the judges find a connection themselves.",
            "We should speak as fast as possible."
          ],
          "oko": "차가 줄면 공기가 깨끗해지고 동시에 가족들의 비용도 준다고 주장하면 돼.",
          "why": "「어떻게」에 하나의 원인(차 감소)으로 두 결과(환경·경제)를 잇는 구체적인 방법을 말해요."
        },
        {
          "t": "I like that. It connects the two ideas. Let's each write our part tonight and practice together on Thursday.",
          "ko": "좋아. 두 생각을 이어 주네. 오늘 밤 각자 맡은 부분을 쓰고 목요일에 같이 연습하자.",
          "opts": [
            "Sounds good. I'll send you my notes before Thursday so we can check that they fit together.",
            "I can't write anything until next month.",
            "Thursday is a public holiday in some countries.",
            "Thursday comes after Wednesday.",
            "Sounds good. Let's write our parts on Saturday morning and practice together after the tournament is over."
          ],
          "oko": "좋아. 서로 잘 맞는지 확인하게 목요일 전에 내 메모를 보낼게.",
          "why": "계획에 동의하고 한 걸음 더 협력하는 대답이에요. 대회가 토요일인데 다음 달은 너무 늦어요."
        }
      ],
      "end": {
        "t": "Great teamwork. I think we've got a real chance at winning this.",
        "ko": "멋진 팀워크야. 우리 정말 이길 수 있을 것 같아."
      },
      "sum": {
        "model": "In this conversation, my debate teammate Hannah and I disagreed about the main argument for our case that public transportation should be free. I wanted to focus on environmental benefits, while she preferred economic arguments, so we combined them by arguing that having fewer cars on the road would both clean the air and save families money. We agreed to write our own parts tonight and practice together on Thursday.",
        "ko": "이 대화에서 토론 팀 동료 해나와 나는 대중교통을 무료로 해야 한다는 우리 입장의 중심 주장에 대해 의견이 달랐다. 나는 환경상의 이점에, 해나는 경제적인 주장에 집중하고 싶어 해서, 우리는 도로의 차가 줄면 공기가 깨끗해지고 가족들의 돈도 아낄 수 있다고 주장하는 것으로 두 생각을 합쳤다. 우리는 오늘 밤 각자 맡은 부분을 쓰고 목요일에 함께 연습하기로 했다.",
        "keys": [
          {
            "k": [
              "public transportation",
              "transit"
            ],
            "ko": "무료 대중교통 토론"
          },
          {
            "k": [
              "environmental"
            ],
            "ko": "나 = 환경"
          },
          {
            "k": [
              "economic"
            ],
            "ko": "해나 = 경제"
          },
          {
            "k": [
              "combined",
              "combine",
              "both"
            ],
            "ko": "두 주장을 합침"
          },
          {
            "k": [
              "thursday",
              "practice"
            ],
            "ko": "목요일 함께 연습"
          }
        ]
      }
    }
  ]
};
