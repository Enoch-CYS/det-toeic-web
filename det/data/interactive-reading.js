// Interactive Reading 문제은행 1판(2026-11-30) — 교재·공식 자료의 형식·수준만 참고해 새로 지은 지문입니다.
//  세트 = 첫 문단 p1(빈칸 [[정답|오답|오답|오답|오답]], 보기 5개) + 둘째 문단 p2(ctp.at 번째 문장이 Complete the Passage의 정답)
//  문장 번호(ev·근거)는 p1부터 이어 셈(p1이 6문장이면 p2 첫 문장 = 6). hl.a는 지문에 그대로 있는 낱말 묶음.
//  ko1·ko2 = 문장별 번역, gl = 빈칸 정답의 뜻, why = 정답 이유(결과 화면)
window.DET = window.DET || {};
DET.packs = DET.packs || {};
DET.packs.interactiveReading = {
  version: 1,
  items: [
    {
      key: "community-fridge", lv: 1, genre: "info", min: 7,
      p1: [
        "In many towns, people have started to share food through community fridges.",
        "A community fridge is a [[public|private|silent|hungry|publicly]] refrigerator that anyone can use.",
        "Every day, local shops and families [[place|places|placing|to place|placement]] extra food inside, and people who need it can take it for free.",
        "This simple idea [[helps|help|helping|helpful|helper]] in two ways.",
        "It gives people a free meal, and it also [[reduces|reduce|reduction|reducing|reducible]] the amount of food that is thrown away.",
        "Most fridges stand outside a [[building|buildings|build|builder|built]] such as a library or a café, so they are easy to find."
      ],
      p2: [
        "Volunteers keep the fridges clean and safe.",
        "They check the food every day and remove anything that has gone bad.",
        "Many volunteers say that this work has changed how they see their neighborhood.",
        "Before, they did not know the people living on their street, but now they greet them by name.",
        "In this way, a fridge full of food has also become a way to build friendships."
      ],
      ko1: [
        "많은 마을에서 사람들이 공동체 냉장고를 통해 음식을 나누기 시작했다.",
        "공동체 냉장고는 누구나 쓸 수 있는 공공 냉장고이다.",
        "날마다 동네 가게와 가정이 남는 음식을 안에 넣어 두고, 필요한 사람은 그것을 무료로 가져갈 수 있다.",
        "이 단순한 생각은 두 가지로 도움이 된다.",
        "사람들에게 무료 식사를 주고, 버려지는 음식의 양도 줄여 준다.",
        "대부분의 냉장고는 도서관이나 카페 같은 건물 밖에 서 있어서 찾기 쉽다."
      ],
      ko2: [
        "봉사자들이 냉장고를 깨끗하고 안전하게 관리한다.",
        "그들은 날마다 음식을 확인하고 상한 것은 모두 치운다.",
        "많은 봉사자들은 이 일이 자기 동네를 보는 눈을 바꾸었다고 말한다.",
        "전에는 같은 거리에 사는 사람들을 몰랐지만, 이제는 이름을 부르며 인사한다.",
        "이렇게 음식으로 가득한 냉장고는 우정을 쌓는 길도 되었다."
      ],
      gl: { public: "공공의, 누구나 쓰는", place: "놓다, 두다", helps: "돕다, 도움이 되다", reduces: "줄이다", building: "건물" },
      ctp: { at: 3, wrong: [
        "Fridges use a lot of electricity, so some towns have decided to close them.",
        "Most refrigerators in stores are much larger than the ones people have at home."
      ], ev: [8, 10], why: "앞 문장이 「동네를 보는 눈이 바뀌었다」고 하고, 뒤 문장이 「우정을 쌓는 길」이라고 정리해요. 그 사이에는 이웃을 알게 된 구체적인 변화가 와야 자연스러워요." },
      hl: [
        { q: "What do volunteers do every day?", qko: "봉사자들은 날마다 무엇을 하나요?", a: "check the food every day and remove anything that has gone bad" },
        { q: "Where do most community fridges stand?", qko: "공동체 냉장고는 대부분 어디에 있나요?", a: "outside a building such as a library or a café" }
      ],
      idea: { a: "Community fridges can reduce food waste and bring neighbors closer.", wrong: [
        "Only shops are allowed to put food in community fridges.",
        "Most community fridges are kept inside people's homes.",
        "Volunteers sell the food in community fridges at low prices."
      ], ev: [4, 10], why: "넷째 문장(버려지는 음식을 줄임)과 마지막 문장(우정을 쌓음)을 합친 생각이에요. 나머지는 지문과 반대(가정도 넣음·건물 밖·무료)예요." },
      title: { a: "Sharing Food, Building Friendships", wrong: [
        "How to Repair an Old Refrigerator",
        "The History of the Modern Kitchen",
        "Why Cafés Are Closing in Small Towns",
        "A Guide to Cooking Healthy Meals"
      ], ev: [0, 4, 10], why: "음식 나눔(앞 문단)과 이웃 관계(뒤 문단)를 둘 다 담은 제목이에요. 다른 제목은 글에 없는 내용이에요." }
    },
    {
      key: "lost-dog-poster", lv: 1, genre: "story", min: 8,
      p1: [
        "On a rainy Saturday morning, Lena found a small brown dog sitting outside her apartment building.",
        "The dog was wet and [[shaking|shook|shakes|to shake|shakily]], and it wore a red collar with no name tag.",
        "Lena gave it some water and a towel, and the dog [[quickly|quick|quicker|quickness|quickest]] fell asleep on her sofa.",
        "She knew that somebody must be [[worried|worry|worries|to worry|worrisome]] about the little dog.",
        "So she took a photo of it and [[made|make|making|makes|maker]] ten posters with her phone number.",
        "She put them up at the bus stop, the park, and the [[corner|cornered|corners|cornering|cornerstone]] store."
      ],
      p2: [
        "That evening, her phone rang while she was eating dinner.",
        "An elderly man named Mr. Ortiz said that the dog in the poster was his dog, Coco.",
        "He explained that Coco had run away during a loud storm the night before.",
        "When he arrived, Coco jumped into his arms and licked his face.",
        "Mr. Ortiz thanked Lena many times, and now she visits Coco every weekend."
      ],
      ko1: [
        "비 오는 토요일 아침, 레나는 아파트 건물 밖에 앉아 있는 작은 갈색 개를 발견했다.",
        "개는 젖은 채 떨고 있었고, 이름표 없는 빨간 목걸이를 하고 있었다.",
        "레나가 물과 수건을 주자 개는 금세 소파에서 잠들었다.",
        "레나는 누군가 이 작은 개를 걱정하고 있을 것이라고 생각했다.",
        "그래서 개의 사진을 찍어 자기 전화번호를 넣은 포스터 열 장을 만들었다.",
        "레나는 포스터를 버스 정류장, 공원, 모퉁이 가게에 붙였다."
      ],
      ko2: [
        "그날 저녁, 레나가 저녁을 먹고 있을 때 전화가 울렸다.",
        "오르티스 씨라는 할아버지가 포스터 속 개가 자기 개 코코라고 말했다.",
        "그는 코코가 전날 밤 시끄러운 폭풍이 치는 동안 도망쳤다고 설명했다.",
        "그가 도착하자 코코는 그의 품으로 뛰어들어 얼굴을 핥았다.",
        "오르티스 씨는 레나에게 여러 번 고마워했고, 이제 레나는 주말마다 코코를 보러 간다."
      ],
      gl: { shaking: "떨고 있는", quickly: "빨리, 금세", worried: "걱정하는", made: "만들었다", corner: "모퉁이(의)" },
      ctp: { at: 2, wrong: [
        "Lena decided to keep the dog because nobody called her.",
        "Many people enjoy walking in the park on sunny days."
      ], ev: [7, 9], why: "앞 문장에서 주인이 「내 개」라고 밝히고, 뒤 문장에서 주인이 도착해요. 그 사이에는 개를 잃어버린 사정이 와야 해요. 아무도 전화하지 않았다는 말은 앞 문장과 반대예요." },
      hl: [
        { q: "When did Coco run away?", qko: "코코는 언제 도망쳤나요?", a: "during a loud storm the night before" },
        { q: "What did Lena do to find the dog's owner?", qko: "레나는 개 주인을 찾으려고 무엇을 했나요?", a: "took a photo of it and made ten posters with her phone number" }
      ],
      idea: { a: "Lena's posters helped a lost dog return to its owner.", wrong: [
        "Lena bought a new dog at a pet store.",
        "Mr. Ortiz found Coco by himself at the bus stop.",
        "The dog wore a name tag with its owner's address."
      ], ev: [4, 7, 9], why: "포스터를 만들고(넷째 문장) 그 포스터를 본 주인이 전화해 개를 찾았어요. 이름표는 없었고, 주인은 포스터로 찾았어요." },
      title: { a: "A Rainy Day Rescue", wrong: [
        "How to Train a Puppy",
        "The Best Parks in the City",
        "Why Storms Are Dangerous",
        "Lena's New Phone"
      ], ev: [0, 4, 9], why: "비 오는 날 길 잃은 개를 도와 주인에게 돌려보낸 이야기 전체를 담았어요. 폭풍·공원은 글의 작은 부분일 뿐이에요." }
    },
    {
      key: "rooftop-garden", lv: 1, genre: "info", min: 7,
      p1: [
        "Some schools in large cities have very little space for a garden.",
        "To solve this problem, many of them are now [[growing|grow|grown|grows|growth]] vegetables on their rooftops.",
        "A rooftop garden needs strong walls, good soil, and a [[safe|safely|safety|save|saved]] way for students to reach it.",
        "Students plant tomatoes, lettuce, and herbs in the spring and [[water|waters|watered|watering|to water]] them every morning.",
        "In science class, they [[learn|learns|learning|to learn|learner]] how sunlight and rain help plants grow.",
        "The plants also block the hot sun, so the classrooms below [[stay|stays|staying|to stay|steady]] cooler in summer."
      ],
      p2: [
        "At the end of the season, the students harvest what they have grown.",
        "Part of the food is used in the school cafeteria for lunch.",
        "The rest is given to a local food bank that helps families in need.",
        "Because of this, the students feel proud that their work helps their neighbors.",
        "Many teachers say that the garden has become the most popular classroom in the school."
      ],
      ko1: [
        "큰 도시의 어떤 학교들은 텃밭을 만들 공간이 거의 없다.",
        "이 문제를 풀려고 지금 많은 학교가 옥상에서 채소를 기르고 있다.",
        "옥상 텃밭에는 튼튼한 벽, 좋은 흙, 그리고 학생들이 안전하게 올라갈 길이 필요하다.",
        "학생들은 봄에 토마토, 상추, 허브를 심고 매일 아침 물을 준다.",
        "과학 시간에는 햇빛과 비가 식물을 어떻게 자라게 하는지 배운다.",
        "식물이 뜨거운 햇볕도 막아 주어서 아래층 교실은 여름에 더 시원하게 유지된다."
      ],
      ko2: [
        "철이 끝나면 학생들은 자기가 기른 것을 거둔다.",
        "음식의 일부는 학교 식당 점심에 쓰인다.",
        "나머지는 어려운 가정을 돕는 지역 푸드뱅크에 보낸다.",
        "그래서 학생들은 자기 일이 이웃을 돕는다는 데 자부심을 느낀다.",
        "많은 선생님들은 텃밭이 학교에서 가장 인기 있는 교실이 되었다고 말한다."
      ],
      gl: { growing: "기르는", safe: "안전한", water: "물을 주다", learn: "배우다", stay: "(어떤 상태로) 머물다, 유지되다" },
      ctp: { at: 2, wrong: [
        "Rooftops are usually the coldest part of a building in winter.",
        "Some students prefer to eat pizza instead of salad."
      ], ev: [7, 9], why: "앞 문장 「일부(Part)는 식당에」 다음에 「나머지(The rest)는 …」가 짝을 이루고, 뒤 문장의 「이웃을 돕는다」는 자부심의 이유가 돼요." },
      hl: [
        { q: "What do students do every morning?", qko: "학생들은 매일 아침 무엇을 하나요?", a: "water them every morning" },
        { q: "How is part of the harvest used?", qko: "거둔 것의 일부는 어떻게 쓰이나요?", a: "used in the school cafeteria for lunch" }
      ],
      idea: { a: "Rooftop gardens give city students a place to learn and to help others.", wrong: [
        "City schools have more space for gardens than country schools.",
        "Students sell their vegetables to make money for the school.",
        "Rooftop gardens make classrooms much colder in winter."
      ], ev: [1, 4, 9], why: "옥상에서 기르고(둘째 문장) 배우며(다섯째) 이웃을 돕는다(뒤 문단)는 내용을 합쳤어요. 채소는 팔지 않고 나눠요." },
      title: { a: "Learning on the Roof", wrong: [
        "How to Fix a Leaking Roof",
        "The Dangers of Tall Buildings",
        "A Recipe for Tomato Soup",
        "Why Students Skip Lunch"
      ], ev: [1, 4, 10], why: "옥상 텃밭이 「교실」이 되었다는 글의 중심을 짧게 담았어요." }
    },
    {
      key: "first-solo-bus", lv: 1, genre: "story", min: 8,
      p1: [
        "When Minho turned twelve, his parents finally let him take the bus to his grandmother's house by himself.",
        "The trip [[took|takes|taking|take|taken]] about forty minutes, and he had to change buses once.",
        "The night before, he [[studied|study|studies|studying|student]] the bus map carefully and wrote the stop names in a notebook.",
        "On the first bus, he sat near the driver and [[counted|count|counts|counting|counter]] every stop.",
        "However, at the transfer station, the crowd was so [[large|largely|larger|largest|enlarge]] that he missed his second bus.",
        "For a moment, he felt [[nervous|nervously|nerve|nerves|nervousness]] and wanted to call his mother."
      ],
      p2: [
        "Then he remembered what his grandmother always told him: stay calm and look for help.",
        "He walked to the information desk and showed the worker his notebook.",
        "The worker smiled and told him that the next bus would come in just ten minutes.",
        "Minho waited patiently, and this time he got on the right bus.",
        "When he arrived, his grandmother hugged him and said he was braver than he thought."
      ],
      ko1: [
        "민호가 열두 살이 되자, 부모님은 마침내 민호 혼자 버스를 타고 할머니 댁에 가도록 허락하셨다.",
        "가는 데 40분쯤 걸렸고, 버스를 한 번 갈아타야 했다.",
        "전날 밤 민호는 버스 노선도를 꼼꼼히 살펴보고 정류장 이름을 공책에 적었다.",
        "첫 버스에서 민호는 기사님 가까이 앉아 정류장을 하나하나 세었다.",
        "그런데 환승역에서 사람이 너무 많아서 두 번째 버스를 놓쳤다.",
        "잠깐 동안 민호는 불안해져서 엄마에게 전화하고 싶었다."
      ],
      ko2: [
        "그때 할머니가 늘 하시던 말씀이 떠올랐다. 침착하게, 도움을 찾으렴.",
        "민호는 안내 데스크로 걸어가 직원에게 공책을 보여 주었다.",
        "직원은 웃으며 다음 버스가 10분 뒤면 온다고 알려 주었다.",
        "민호는 참을성 있게 기다렸고, 이번에는 맞는 버스에 탔다.",
        "도착하자 할머니는 민호를 안아 주며 생각보다 용감하다고 말씀하셨다."
      ],
      gl: { took: "(시간이) 걸렸다", studied: "자세히 살펴보았다", counted: "세었다", large: "(수가) 많은, 큰", nervous: "불안한, 긴장한" },
      ctp: { at: 2, wrong: [
        "The information desk sells snacks and bus cards to travelers.",
        "His grandmother lives in a small apartment near the river."
      ], ev: [7, 9], why: "공책을 보여 준 뒤(앞) 직원의 대답이 와야, 「이번에는(this time) 맞는 버스를 탔다」(뒤)로 이어져요." },
      hl: [
        { q: "Why did Minho miss his second bus?", qko: "민호는 왜 두 번째 버스를 놓쳤나요?", a: "the crowd was so large that he missed his second bus" },
        { q: "What did Minho do the night before the trip?", qko: "민호는 떠나기 전날 밤 무엇을 했나요?", a: "studied the bus map carefully and wrote the stop names in a notebook" }
      ],
      idea: { a: "Staying calm and asking for help solved Minho's problem.", wrong: [
        "Minho's parents drove him to his grandmother's house.",
        "Minho decided never to take the bus again.",
        "The bus driver forgot to stop at the transfer station."
      ], ev: [6, 7, 9], why: "할머니 말씀대로 침착하게 안내 데스크에 도움을 청해 다음 버스를 탔어요. 버스를 놓친 까닭은 기사님이 아니라 많은 사람이었어요." },
      title: { a: "Minho's First Trip Alone", wrong: [
        "A Map of the City Subway",
        "Why Grandparents Love Cooking",
        "The History of Public Buses",
        "How to Buy a Bus Card"
      ], ev: [0, 10], why: "처음으로 혼자 떠난 여행 이야기 전체를 담았어요." }
    },
    {
      key: "teen-sleep", lv: 2, genre: "info", min: 7,
      p1: [
        "Many teenagers find it hard to fall asleep before eleven o'clock at night.",
        "This is not simply a bad habit; it is [[partly|partial|parted|parting|party]] caused by changes in the body during adolescence.",
        "During these years, the brain [[releases|release|released|releasing|to release]] the sleep hormone melatonin later in the evening than it does in childhood.",
        "As a result, teenagers naturally feel [[alert|alarm|alerting|alertness|alerts]] late at night and sleepy early in the morning.",
        "Because most schools start early, many students get far less sleep than the eight to ten hours that experts [[recommend|recommends|recommendation|recommending|recommender]].",
        "A lack of sleep can affect memory, mood, and even the [[ability|able|ably|enable|disable]] to concentrate in class.",
        "Some researchers [[argue|argues|arguing|argument|arguable]] that changing school schedules could help."
      ],
      p2: [
        "In several school districts, the first class now begins at half past eight instead of half past seven.",
        "After the change, teachers reported that students seemed more awake and asked more questions.",
        "Attendance also improved, because fewer students overslept or felt too tired to come.",
        "However, the later start also created challenges, such as later bus times and less time for after-school sports.",
        "For this reason, each community must weigh the benefits of more sleep against these practical costs."
      ],
      ko1: [
        "많은 십 대는 밤 11시 전에 잠들기 어려워한다.",
        "이것은 단순히 나쁜 습관이 아니라, 부분적으로는 청소년기 몸의 변화 때문에 생긴다.",
        "이 시기에 뇌는 수면 호르몬 멜라토닌을 어린 시절보다 저녁 늦게 내보낸다.",
        "그 결과 십 대는 자연스럽게 밤늦게 정신이 또렷하고 이른 아침에 졸리다.",
        "대부분의 학교가 일찍 시작하기 때문에, 많은 학생은 전문가들이 권하는 8~10시간보다 훨씬 덜 잔다.",
        "잠이 부족하면 기억력, 기분, 그리고 수업에 집중하는 능력까지 영향을 받을 수 있다.",
        "어떤 연구자들은 학교 시간표를 바꾸면 도움이 될 수 있다고 주장한다."
      ],
      ko2: [
        "몇몇 학군에서는 이제 첫 수업이 7시 반이 아니라 8시 반에 시작한다.",
        "바꾼 뒤 교사들은 학생들이 더 깨어 있어 보이고 질문도 더 많이 했다고 전했다.",
        "늦잠을 자거나 너무 피곤해서 못 오는 학생이 줄어 출석률도 좋아졌다.",
        "하지만 늦은 시작은 늦어진 버스 시간, 방과 후 운동 시간 부족 같은 어려움도 낳았다.",
        "그래서 지역마다 더 많은 잠이 주는 이로움과 이런 현실적인 비용을 견주어 보아야 한다."
      ],
      gl: { partly: "부분적으로", releases: "내보내다, 분비하다", alert: "정신이 또렷한", recommend: "권하다", ability: "능력", argue: "주장하다" },
      ctp: { at: 2, wrong: [
        "Most teenagers prefer to study in the library rather than at home.",
        "Melatonin is also found in some fruits, such as cherries."
      ], ev: [8, 10], why: "앞 문장의 좋은 결과(더 깨어 있음)에 「출석률도(also)」가 더해지고, 뒤 문장의 However가 반대쪽(어려움)으로 넘어가요." },
      hl: [
        { q: "What happens to melatonin during the teenage years?", qko: "십 대 시기에 멜라토닌은 어떻게 되나요?", a: "releases the sleep hormone melatonin later in the evening than it does in childhood" },
        { q: "What challenges did the later start create?", qko: "늦은 시작은 어떤 어려움을 낳았나요?", a: "later bus times and less time for after-school sports" }
      ],
      idea: { a: "Teenagers' late sleep is partly biological, and later school start times may help.", wrong: [
        "Teenagers stay up late only because they use their phones.",
        "Starting school later has no disadvantages for families.",
        "Children release more melatonin at night than teenagers do."
      ], ev: [1, 2, 6, 8], why: "늦게 자는 것은 몸의 변화 때문이기도 하고(둘째·셋째 문장), 늦은 시작이 도움이 된다(뒤 문단)는 내용이에요. 「단순한 습관이 아니다」라고 했으니 휴대폰 때문만은 아니에요." },
      title: { a: "Why Teens Need Later Mornings", wrong: [
        "The Best Time to Eat Breakfast",
        "How Phones Damage Our Eyes",
        "A History of School Buses",
        "Sports That Improve Memory"
      ], ev: [1, 6, 11], why: "십 대의 수면 리듬과 늦은 등교 시간이라는 글 전체의 주제를 담았어요." }
    },
    {
      key: "bakery-mistake", lv: 2, genre: "story", min: 8,
      p1: [
        "Ana had worked at her aunt's bakery for only two weeks when she made her first serious mistake.",
        "While preparing the morning bread, she [[accidentally|accident|accidental|accidents|accidented]] added sugar instead of salt to a large batch of dough.",
        "She did not [[notice|noticed|notices|noticing|notion]] the error until the loaves came out of the oven, sweet and golden.",
        "Ana was [[afraid|fears|frightening|afraidly|afraider]] that her aunt would be angry about the wasted flour.",
        "Instead of throwing the bread away, her aunt cut a slice, tasted it, and [[suggested|suggest|suggestion|suggesting|suggestive]] adding cinnamon and raisins.",
        "They [[offered|offer|offers|offering|offerer]] the new bread as a special that afternoon at a lower price.",
        "To their surprise, every loaf was sold [[within|without|between|among|beside]] an hour."
      ],
      p2: [
        "Customers began asking for the sweet bread every day, so Ana and her aunt added it to the regular menu.",
        "They named it Lucky Mistake Bread, and a local newspaper even wrote a short article about it.",
        "Ana still feels a little embarrassed when people mention the article, but she is also proud of it.",
        "More importantly, the experience taught her that a mistake can lead to a new idea when people stay open-minded.",
        "Now, whenever a new worker makes an error, Ana tells them the story of the sweet bread."
      ],
      ko1: [
        "아나가 이모의 빵집에서 일한 지 겨우 2주 되었을 때 처음으로 큰 실수를 했다.",
        "아침 빵을 준비하다가 많은 양의 반죽에 소금 대신 설탕을 실수로 넣었다.",
        "아나는 빵이 달콤하고 노릇하게 오븐에서 나올 때까지 그 실수를 알아차리지 못했다.",
        "아나는 버린 밀가루 때문에 이모가 화를 낼까 봐 두려웠다.",
        "이모는 빵을 버리는 대신 한 조각을 잘라 맛보고는 계피와 건포도를 넣자고 했다.",
        "두 사람은 그날 오후 새 빵을 더 싼 값의 특별 메뉴로 내놓았다.",
        "놀랍게도 빵은 한 시간 안에 모두 팔렸다."
      ],
      ko2: [
        "손님들이 날마다 그 달콤한 빵을 찾기 시작해서, 아나와 이모는 그것을 정식 메뉴에 넣었다.",
        "두 사람은 그 빵을 「행운의 실수 빵」이라고 이름 붙였고, 동네 신문은 짧은 기사까지 썼다.",
        "아나는 사람들이 그 기사 이야기를 하면 아직 조금 쑥스럽지만, 자랑스럽기도 하다.",
        "더 중요한 것은, 열린 마음을 가지면 실수가 새로운 생각으로 이어질 수 있다는 것을 이 일로 배웠다는 점이다.",
        "이제 새 직원이 실수를 할 때마다 아나는 달콤한 빵 이야기를 들려준다."
      ],
      gl: { accidentally: "실수로, 우연히", notice: "알아차리다", afraid: "두려워하는", suggested: "제안했다", offered: "내놓았다, 제공했다", within: "~안에(기간)" },
      ctp: { at: 2, wrong: [
        "Cinnamon comes from the bark of a tree that grows in warm countries.",
        "The bakery decided to close for a week because business was slow."
      ], ev: [8, 10], why: "앞 문장의 신문 기사에 대한 아나의 느낌이 이어지고, 뒤 문장 「More importantly(더 중요한 것은)」가 그보다 큰 교훈으로 넘어가요. 장사가 안 됐다는 말은 글과 반대예요." },
      hl: [
        { q: "What mistake did Ana make?", qko: "아나는 어떤 실수를 했나요?", a: "added sugar instead of salt to a large batch of dough" },
        { q: "What did Ana learn from the experience?", qko: "아나는 이 일로 무엇을 배웠나요?", a: "a mistake can lead to a new idea when people stay open-minded" }
      ],
      idea: { a: "A baking mistake became a popular new product.", wrong: [
        "Ana's aunt was angry and asked her to leave the bakery.",
        "The newspaper criticized the bakery's sweet bread.",
        "Ana prefers salty bread to sweet bread."
      ], ev: [6, 7], why: "실수로 만든 빵이 한 시간 만에 다 팔리고 정식 메뉴가 되었어요. 이모는 화내지 않고 새 생각을 보탰어요." },
      title: { a: "The Bread That Began with an Error", wrong: [
        "How to Open Your Own Bakery",
        "The Health Risks of Sugar",
        "A Guide to Local Newspapers",
        "Why Flour Prices Are Rising"
      ], ev: [1, 6, 10], why: "실수에서 시작해 인기 빵이 된 이야기와 교훈을 한 줄로 담았어요." }
    },
    {
      key: "city-trees-heat", lv: 2, genre: "info", min: 7,
      p1: [
        "On hot summer days, the center of a city can be several degrees warmer than the surrounding countryside.",
        "This effect, known as the urban heat island, happens because roads and buildings [[absorb|absorbs|absorbed|absorption|absorbent]] heat during the day and release it at night.",
        "Dark surfaces such as asphalt are [[especially|special|specially|especial|specialty]] good at storing heat.",
        "Trees offer a [[natural|nature|naturally|naturalist|naturalize]] solution to this problem.",
        "Their leaves provide shade, and they also cool the air by [[releasing|release|released|releases|relief]] water vapor.",
        "Studies have shown that streets with many trees can be up to five degrees [[cooler|cool|coolest|coolness|coolly]] than streets without them.",
        "For this reason, a growing [[number|amount|deal|plenty|much]] of cities are planting trees along their busiest roads."
      ],
      p2: [
        "However, planting a tree is only the first step.",
        "Young trees need regular watering, and many of them die within their first few years in the city.",
        "To protect their investment, some cities now ask residents to adopt a tree and water it during dry weeks.",
        "Volunteers receive a small sign with their tree's name, which helps them feel responsible for it.",
        "Programs like this show that cooling a city requires both good planning and help from ordinary citizens."
      ],
      ko1: [
        "더운 여름날, 도시 한가운데는 주변 시골보다 몇 도 더 따뜻할 수 있다.",
        "「도시 열섬」이라고 부르는 이 현상은 도로와 건물이 낮에 열을 흡수했다가 밤에 내보내기 때문에 생긴다.",
        "아스팔트 같은 어두운 표면은 특히 열을 잘 저장한다.",
        "나무는 이 문제에 대한 자연의 해결책이 된다.",
        "나뭇잎은 그늘을 만들고, 수증기를 내보내 공기를 식히기도 한다.",
        "연구에 따르면 나무가 많은 거리는 나무가 없는 거리보다 최대 5도까지 더 시원할 수 있다.",
        "그래서 점점 더 많은 도시가 가장 붐비는 도로를 따라 나무를 심고 있다."
      ],
      ko2: [
        "하지만 나무를 심는 것은 첫걸음일 뿐이다.",
        "어린 나무는 꾸준히 물을 주어야 하고, 많은 나무가 도시에 심긴 뒤 처음 몇 해 안에 죽는다.",
        "들인 돈과 노력을 지키려고, 어떤 도시는 이제 주민에게 나무 한 그루를 입양해 가문 주에 물을 주도록 부탁한다.",
        "자원봉사자는 자기 나무 이름이 적힌 작은 팻말을 받는데, 이것이 나무에 책임감을 느끼게 해 준다.",
        "이런 프로그램은 도시를 식히려면 좋은 계획과 평범한 시민의 도움이 모두 필요하다는 것을 보여 준다."
      ],
      gl: { absorb: "흡수하다", especially: "특히", natural: "자연의", releasing: "내보내는", cooler: "더 시원한", number: "수(셀 수 있는 것)" },
      ctp: { at: 2, wrong: [
        "Most people prefer to spend their summer holidays at the beach.",
        "Asphalt was first used to build roads more than a hundred years ago."
      ], ev: [8, 10], why: "앞 문장의 문제(어린 나무가 죽음)에 대한 해결(나무 입양)이 오고, 뒤 문장의 Volunteers가 바로 그 입양한 주민을 가리켜요." },
      hl: [
        { q: "How do trees cool the air?", qko: "나무는 어떻게 공기를 식히나요?", a: "by releasing water vapor" },
        { q: "What do volunteers receive?", qko: "자원봉사자는 무엇을 받나요?", a: "a small sign with their tree's name" }
      ],
      idea: { a: "Trees can reduce city heat, but they need ongoing care from people.", wrong: [
        "Asphalt roads stay cool even on hot summer days.",
        "Cities are usually colder than the countryside in summer.",
        "Most young trees in cities live for hundreds of years."
      ], ev: [3, 8, 11], why: "나무가 열을 줄이는 해결책이지만(앞 문단), 심은 뒤 사람들의 돌봄이 필요하다(뒤 문단)는 두 내용을 합쳤어요." },
      title: { a: "Cooling Cities with Trees", wrong: [
        "The Invention of Air Conditioning",
        "Building Roads in the Desert",
        "Why Leaves Change Color",
        "A Day at a Countryside Farm"
      ], ev: [3, 5, 11], why: "나무로 도시 열을 낮춘다는 글의 핵심을 담았어요." }
    },
    {
      key: "orchestra-substitute", lv: 2, genre: "story", min: 8,
      p1: [
        "Two hours before the school's spring concert, the orchestra's first violinist called to say she had a high fever.",
        "The conductor, Mr. Kim, looked around the room and [[asked|ask|asks|asking|question]] Daniel, a second violinist, to play her solo.",
        "Daniel had [[practiced|practice|practicing|practices|practical]] the solo at home just for fun, but he had never performed it for anyone.",
        "His hands began to [[tremble|trembles|trembled|trembling|tremor]] as he took his new seat at the front of the stage.",
        "During the short rehearsal, he played several wrong notes and felt [[embarrassed|embarrassing|embarrass|embarrassment|embarrasses]].",
        "Mr. Kim told him to [[focus|focuses|focused|focusing|focal]] on the music rather than on the audience.",
        "He also reminded Daniel that the other musicians would [[support|supports|supported|supporting|supportive]] him."
      ],
      p2: [
        "When the concert began, Daniel closed his eyes for a moment and took a deep breath.",
        "He imagined that he was playing alone in his bedroom, just as he had done many times before.",
        "Slowly, his fingers relaxed, and the first notes of the solo filled the quiet hall.",
        "When he finished, the audience stood up and applauded for a long time.",
        "Later, Daniel said that the most important thing he learned was to trust the hours of practice no one had seen."
      ],
      ko1: [
        "학교 봄 연주회 두 시간 전, 오케스트라의 제1 바이올린 연주자가 고열이 난다고 전화했다.",
        "지휘자 김 선생님은 방을 둘러보고는 제2 바이올린 연주자 다니엘에게 그 독주를 맡아 달라고 했다.",
        "다니엘은 그 독주를 집에서 재미로 연습해 보았지만, 누구 앞에서도 연주한 적은 없었다.",
        "무대 앞쪽 새 자리에 앉자 손이 떨리기 시작했다.",
        "짧은 리허설 동안 그는 음을 몇 번 틀렸고 당황했다.",
        "김 선생님은 관객보다 음악에 집중하라고 말했다.",
        "또 다른 연주자들이 그를 받쳐 줄 것이라고 일깨워 주었다."
      ],
      ko2: [
        "연주회가 시작되자 다니엘은 잠깐 눈을 감고 숨을 깊이 들이쉬었다.",
        "그는 전에 여러 번 그랬듯이 자기 방에서 혼자 연주하고 있다고 상상했다.",
        "천천히 손가락이 풀렸고, 독주의 첫 음들이 조용한 강당을 채웠다.",
        "연주를 마치자 관객들이 일어나 오랫동안 손뼉을 쳤다.",
        "나중에 다니엘은 가장 큰 배움이 아무도 보지 않던 연습 시간을 믿는 것이었다고 말했다."
      ],
      gl: { asked: "부탁했다", practiced: "연습했다", tremble: "떨리다", embarrassed: "당황한, 쑥스러운", focus: "집중하다", support: "받쳐 주다, 돕다" },
      ctp: { at: 2, wrong: [
        "Violins are usually made from several different kinds of wood.",
        "After the rehearsal, he decided to leave the school and go home."
      ], ev: [8, 10], why: "혼자 연주한다고 상상한 뒤(앞) 마음이 풀려 연주가 시작되어야, 연주를 「마쳤다」(뒤)로 이어져요." },
      hl: [
        { q: "What did Mr. Kim tell Daniel to do?", qko: "김 선생님은 다니엘에게 무엇을 하라고 했나요?", a: "focus on the music rather than on the audience" },
        { q: "How did Daniel calm himself at the concert?", qko: "다니엘은 연주회에서 어떻게 마음을 가라앉혔나요?", a: "He imagined that he was playing alone in his bedroom" }
      ],
      idea: { a: "Daniel's quiet practice helped him succeed when he was suddenly needed.", wrong: [
        "Daniel had performed the solo in many concerts before.",
        "The audience left the hall before the solo ended.",
        "The first violinist recovered and played the solo herself."
      ], ev: [2, 10, 11], why: "아무도 모르게 해 둔 연습(셋째 문장) 덕분에 갑자기 맡은 독주를 해냈어요(뒤 문단). 그는 전에 무대에서 연주한 적이 없어요." },
      title: { a: "An Unexpected Solo", wrong: [
        "How Violins Are Made",
        "The Life of a Famous Conductor",
        "Treating a High Fever at Home",
        "Why Schools Cancel Concerts"
      ], ev: [0, 1, 10], why: "갑자기 맡게 된 독주라는 이야기 전체를 담았어요." }
    },
    {
      key: "microplastics", lv: 3, genre: "info", min: 7,
      p1: [
        "Plastic does not simply disappear when it is thrown away.",
        "Over time, sunlight and waves break larger objects into [[countless|count|counter|countlessly|counted]] tiny pieces known as microplastics.",
        "These fragments, some smaller than a grain of sand, have been [[detected|detect|detecting|detection|detective]] in oceans, rivers, soil, and even the air we breathe.",
        "Because they are so small, they are [[extremely|extreme|extremes|extremity|extremist]] difficult to remove from the environment.",
        "Marine animals often [[mistake|mistakes|mistaken|mistaking|mistakenly]] these particles for food.",
        "Once swallowed, the plastic can [[accumulate|accumulates|accumulated|accumulation|accumulative]] in their bodies and move up the food chain.",
        "Scientists are still investigating the [[potential|potentially|potently|potentials|potency]] effects on human health.",
        "However, most agree that reducing plastic waste at its [[source|sauce|sourcing|sourced|resource]] is the most effective approach."
      ],
      p2: [
        "Some solutions focus on individual behavior, such as carrying reusable bottles and bags.",
        "Others target industry, for example by banning tiny plastic beads that were once common in face washes and toothpaste.",
        "Engineers are also designing filters that can catch the microfibers released when synthetic clothes are washed.",
        "Although none of these measures can solve the problem alone, together they could greatly slow the flow of plastic into nature."
      ],
      ko1: [
        "플라스틱은 버린다고 그냥 사라지지 않는다.",
        "시간이 지나면 햇빛과 파도가 큰 물건을 미세플라스틱이라는 셀 수 없이 많은 작은 조각으로 부순다.",
        "어떤 것은 모래알보다 작은 이 조각들이 바다, 강, 흙, 심지어 우리가 숨 쉬는 공기에서도 발견되었다.",
        "아주 작기 때문에 환경에서 없애기가 매우 어렵다.",
        "바다 동물들은 이 알갱이를 먹이로 착각하는 일이 많다.",
        "삼킨 플라스틱은 몸속에 쌓여 먹이 사슬을 따라 위로 올라갈 수 있다.",
        "과학자들은 사람의 건강에 미칠 수 있는 영향을 아직 조사하고 있다.",
        "하지만 대부분은 플라스틱 쓰레기를 근원에서 줄이는 것이 가장 효과적인 방법이라는 데 동의한다."
      ],
      ko2: [
        "어떤 해결책은 다회용 병과 가방을 들고 다니는 것 같은 개인의 행동에 초점을 맞춘다.",
        "다른 해결책은 산업을 겨냥한다. 예를 들어 한때 세안제와 치약에 흔했던 작은 플라스틱 알갱이를 금지하는 것이다.",
        "기술자들은 합성 섬유 옷을 빨 때 나오는 미세 섬유를 걸러 내는 필터도 설계하고 있다.",
        "이 방법 중 어느 것도 혼자서는 문제를 풀 수 없지만, 함께라면 플라스틱이 자연으로 흘러드는 것을 크게 늦출 수 있다."
      ],
      gl: { countless: "셀 수 없이 많은", detected: "발견된, 검출된", extremely: "매우, 극도로", mistake: "(~을 …으로) 착각하다", accumulate: "쌓이다, 축적되다", potential: "잠재적인, ~일 수 있는", source: "근원, 출처" },
      ctp: { at: 2, wrong: [
        "Sand is formed slowly as rocks are worn down by wind and water over thousands of years.",
        "Many people enjoy swimming in the ocean during the summer months."
      ], ev: [9, 11], why: "Some(개인) → Others(산업) → also(기술)로 해결책이 이어지고, 뒤 문장 「these measures(이 방법들)」가 셋을 묶어요." },
      hl: [
        { q: "Why do marine animals swallow microplastics?", qko: "바다 동물들은 왜 미세플라스틱을 삼키나요?", a: "mistake these particles for food" },
        { q: "What kind of products once commonly contained plastic beads?", qko: "한때 플라스틱 알갱이가 흔히 들어 있던 제품은?", a: "face washes and toothpaste" }
      ],
      idea: { a: "Microplastics are hard to remove, so preventing plastic waste is essential.", wrong: [
        "Microplastics have been found only in the deep ocean.",
        "Scientists have proven that microplastics are harmless to humans.",
        "Sunlight makes plastic disappear completely within a few weeks."
      ], ev: [3, 7, 11], why: "없애기 매우 어렵다(넷째 문장) → 근원에서 줄이는 것이 가장 효과적(여덟째 문장)이 글의 중심이에요. 건강 영향은 「아직 조사 중」이라 증명되지 않았어요." },
      title: { a: "The Hidden Problem of Tiny Plastics", wrong: [
        "How Sand Is Formed on Beaches",
        "The Benefits of Plastic Packaging",
        "A Guide to Ocean Fishing",
        "Why Toothpaste Contains Fluoride"
      ], ev: [0, 2, 7], why: "눈에 잘 안 보이는 작은 플라스틱 문제와 그 해결을 다룬 글 전체를 담았어요." }
    },
    {
      key: "translation-apps", lv: 3, genre: "info", min: 8,
      p1: [
        "Translation apps have improved dramatically in the past decade.",
        "Modern systems can [[instantly|instant|instance|instants|instantaneous]] convert speech from one language into another, allowing travelers to communicate with people they would otherwise not understand.",
        "Given this progress, some students wonder whether learning a foreign language is still [[worthwhile|worth|worthless|worthy|worthiness]].",
        "Language experts, however, point out that translation is not the [[same|similar|identical|alike|equal]] as understanding.",
        "An app may produce a [[grammatically|grammatical|grammar|grammarian|grammars]] correct sentence while missing the humor, emotion, or cultural meaning behind it.",
        "Moreover, conversations [[rely|relies|relied|reliance|reliable]] on quick reactions, eye contact, and shared references that technology cannot easily capture.",
        "Learning a language also [[shapes|shape|shaped|shaping|shapely]] the way people think, helping them notice ideas that do not exist in their first language.",
        "For these reasons, many teachers [[encourage|encourages|encouraging|encouragement|courage]] students to see apps as tools rather than replacements."
      ],
      p2: [
        "Used wisely, translation apps can actually support language learning.",
        "Learners can check the meaning of an unfamiliar phrase or compare their own sentences with a machine's version.",
        "The key is to think first and use the app only to confirm or correct one's own attempt.",
        "Students who rely on the app from the very start often remember very little of what they read.",
        "In the end, technology works best as a partner in learning, not as a shortcut around it."
      ],
      ko1: [
        "번역 앱은 지난 10년 동안 눈에 띄게 좋아졌다.",
        "요즘 시스템은 한 언어의 말을 다른 언어로 즉시 바꿀 수 있어서, 여행자가 그렇지 않으면 알아듣지 못할 사람과도 이야기할 수 있게 해 준다.",
        "이런 발전 때문에 어떤 학생들은 외국어를 배우는 것이 아직도 가치 있는 일인지 궁금해한다.",
        "그러나 언어 전문가들은 번역이 이해와 같지 않다고 지적한다.",
        "앱은 문법적으로 맞는 문장을 만들면서도 그 뒤에 담긴 유머, 감정, 문화적 의미를 놓칠 수 있다.",
        "게다가 대화는 빠른 반응, 눈 맞춤, 함께 아는 배경에 기대는데, 기술은 이것을 쉽게 담아내지 못한다.",
        "언어를 배우는 일은 사람의 생각하는 방식도 빚어서, 모국어에 없는 생각을 알아보게 해 준다.",
        "그래서 많은 교사는 학생들에게 앱을 대신하는 것이 아니라 도구로 보라고 권한다."
      ],
      ko2: [
        "지혜롭게 쓰면 번역 앱은 오히려 언어 학습을 도울 수 있다.",
        "학습자는 낯선 표현의 뜻을 확인하거나 자기 문장을 기계가 만든 문장과 견주어 볼 수 있다.",
        "핵심은 먼저 스스로 생각하고, 앱은 자기가 해 본 것을 확인하거나 고치는 데만 쓰는 것이다.",
        "처음부터 앱에 기대는 학생은 읽은 것을 거의 기억하지 못하는 경우가 많다.",
        "결국 기술은 배움을 건너뛰는 지름길이 아니라 배움의 짝으로 쓸 때 가장 잘 작동한다."
      ],
      gl: { instantly: "즉시", worthwhile: "할 가치가 있는", same: "같은(the same as)", grammatically: "문법적으로", rely: "의존하다(rely on)", shapes: "빚다, 형성하다", encourage: "권장하다, 격려하다" },
      ctp: { at: 2, wrong: [
        "Many airports now offer free wireless internet to their passengers.",
        "Some languages, such as Korean, use their own unique writing systems."
      ], ev: [9, 11], why: "앞 문장의 활용법(확인·비교)을 「핵심은 먼저 생각하기」로 정리하고, 뒤 문장이 반대 경우(처음부터 앱에 기댐)를 보여 줘요." },
      hl: [
        { q: "What can an app miss even when its sentence is correct?", qko: "문장이 맞아도 앱이 놓칠 수 있는 것은 무엇인가요?", a: "the humor, emotion, or cultural meaning behind it" },
        { q: "What happens to students who use the app from the very start?", qko: "처음부터 앱을 쓰는 학생은 어떻게 되나요?", a: "often remember very little of what they read" }
      ],
      idea: { a: "Translation apps are useful tools, but they cannot replace real language learning.", wrong: [
        "Translation apps always capture the cultural meaning of a sentence.",
        "Language teachers have banned students from using apps.",
        "Learning a foreign language no longer helps travelers."
      ], ev: [3, 7, 12], why: "번역은 이해와 같지 않고(넷째 문장) 앱은 대신이 아니라 도구(여덟째 문장)라는 내용이에요. 교사들은 금지하지 않고 「도구로 쓰라」고 권해요." },
      title: { a: "Can Apps Replace Language Learning?", wrong: [
        "The History of Smartphones",
        "Traveling Cheaply in Europe",
        "How to Improve Your Handwriting",
        "The World's Most Difficult Grammar"
      ], ev: [2, 7, 12], why: "「외국어를 배울 가치가 아직 있을까?」라는 글의 질문과 답을 제목으로 담았어요." }
    },
    {
      key: "lighthouse-keeper", lv: 3, genre: "story", min: 8,
      p1: [
        "For thirty years, Margaret Lowe tended the lighthouse on a rocky island off the northern coast.",
        "Every evening she climbed the [[narrow|narrowly|narrowness|narrows|narrate]] spiral staircase to light the lamp that guided ships past the dangerous reef.",
        "Her life was [[solitary|solid|solitude|solitarily|soloist]] but never empty; she filled her notebooks with observations of birds, storms, and passing vessels.",
        "When the government announced that the lighthouse would become [[automated|automation|automate|automates|autograph]], Margaret felt as though her purpose had been taken away.",
        "A machine would now [[perform|performs|performed|performance|performer]] her duties without rest or error.",
        "On her final night, a [[fierce|fiercely|fierceness|ferry|pierce]] storm knocked out the island's power.",
        "The new system failed, and the beam went dark just as a fishing boat was [[approaching|approach|approached|approaches|approachable]] the reef.",
        "Without [[hesitation|hesitate|hesitant|hesitantly|hesitates]], Margaret lit the old oil lamp she had kept for emergencies."
      ],
      p2: [
        "The fishermen saw the faint glow and turned away from the rocks just in time.",
        "The next morning, they came ashore to thank the woman who had saved their lives.",
        "Their story spread quickly, and officials agreed that the lighthouse needed a human backup after all.",
        "Margaret was invited to stay on as a part-time keeper and to train younger volunteers.",
        "She often told them that no machine, however clever, could replace careful attention and a ready heart."
      ],
      ko1: [
        "30년 동안 마거릿 로는 북쪽 해안 앞 바위섬의 등대를 지켰다.",
        "저녁마다 그녀는 좁은 나선 계단을 올라, 배들이 위험한 암초를 비켜 가도록 이끄는 등불을 켰다.",
        "그녀의 삶은 홀로였지만 결코 비어 있지 않았다. 새와 폭풍과 지나가는 배를 관찰한 기록으로 공책을 채웠다.",
        "정부가 등대를 자동화한다고 발표하자, 마거릿은 삶의 목적을 빼앗긴 것처럼 느꼈다.",
        "이제 기계가 쉬지도 실수하지도 않고 그녀의 일을 할 것이었다.",
        "마지막 밤, 사나운 폭풍이 섬의 전기를 끊어 버렸다.",
        "새 장치는 멈췄고, 고기잡이배 한 척이 암초로 다가가던 바로 그때 불빛이 꺼졌다.",
        "망설임 없이 마거릿은 비상용으로 남겨 둔 옛 기름 등잔에 불을 붙였다."
      ],
      ko2: [
        "어부들은 희미한 불빛을 보고 아슬아슬하게 바위를 피해 방향을 돌렸다.",
        "다음 날 아침, 그들은 자기 목숨을 구한 여인에게 고마움을 전하러 뭍에 올랐다.",
        "그들의 이야기는 빠르게 퍼졌고, 관리들은 결국 등대에 사람의 대비가 필요하다는 데 동의했다.",
        "마거릿은 시간제 등대지기로 남아 젊은 자원봉사자들을 가르쳐 달라는 부탁을 받았다.",
        "그녀는 아무리 똑똑한 기계라도 세심한 주의와 준비된 마음을 대신할 수 없다고 자주 말했다."
      ],
      gl: { narrow: "좁은", solitary: "홀로 지내는, 외딴", automated: "자동화된", perform: "수행하다", fierce: "사나운, 맹렬한", approaching: "다가가는", hesitation: "망설임" },
      ctp: { at: 2, wrong: [
        "Most modern fishing boats use satellites instead of maps to find fish.",
        "Margaret had always dreamed of moving to a large city far from the sea."
      ], ev: [9, 11], why: "어부들이 감사하러 온 일(앞)이 알려져 관리들이 생각을 바꾸고, 그래서 마거릿이 다시 부탁을 받는(뒤) 흐름이에요." },
      hl: [
        { q: "What did Margaret write in her notebooks?", qko: "마거릿은 공책에 무엇을 적었나요?", a: "observations of birds, storms, and passing vessels" },
        { q: "What did Margaret do when the light failed?", qko: "불빛이 꺼지자 마거릿은 무엇을 했나요?", a: "lit the old oil lamp she had kept for emergencies" }
      ],
      idea: { a: "Margaret's experience proved that human care is still needed alongside machines.", wrong: [
        "The automated system worked perfectly during the storm.",
        "Margaret was happy to leave the lighthouse forever.",
        "The fishermen blamed Margaret for the accident."
      ], ev: [10, 12], why: "기계가 멈춘 밤 사람이 배를 구했고, 관리들도 사람의 대비가 필요하다고 인정했어요. 장치는 폭풍에 멈췄어요." },
      title: { a: "The Keeper's Last Night", wrong: [
        "How Ships Navigate with Satellites",
        "Building a House on an Island",
        "A Guide to Bird Watching",
        "The Dangers of Oil Lamps"
      ], ev: [0, 5, 7, 11], why: "등대지기의 마지막 밤에 일어난 일이 이야기의 중심이에요." }
    },
    {
      key: "citizen-science-birds", lv: 3, genre: "info", min: 7,
      p1: [
        "Every winter, thousands of ordinary people spend a weekend counting the birds that visit their gardens and parks.",
        "Their observations are [[collected|collect|collection|collecting|collective]] online and shared with researchers who study changes in bird populations.",
        "This kind of project, called citizen science, allows scientists to gather data on a scale that would be [[impossible|impossibly|possibility|impossibility|possibly]] for a small team.",
        "Volunteers need no special training; they simply [[follow|follows|followed|following|follower]] clear instructions and record what they see.",
        "Critics once worried that such data would be too [[unreliable|unreliably|reliance|reliable|unrelated]] to use.",
        "However, when thousands of records are [[combined|combine|combining|combination|combines]], individual mistakes tend to cancel each other out.",
        "Bird counts have already [[revealed|reveal|revealing|revelation|revealer]] that several common species are declining.",
        "Such findings have [[prompted|prompt|prompting|promptly|prompter]] governments to protect key habitats."
      ],
      p2: [
        "Participants benefit as well.",
        "Many report that the activity makes them more aware of the natural world around their homes.",
        "Some even change their habits, planting native flowers or keeping cats indoors to protect small birds.",
        "In this way, citizen science not only produces valuable data but also builds a community that cares about the environment."
      ],
      ko1: [
        "겨울마다 수천 명의 평범한 사람들이 주말을 들여 자기 정원과 공원에 찾아오는 새를 센다.",
        "그들의 관찰 기록은 온라인으로 모여 새 개체 수의 변화를 연구하는 학자들과 나누어진다.",
        "「시민 과학」이라 불리는 이런 프로젝트 덕분에 과학자들은 작은 연구팀으로는 불가능할 만큼 큰 규모로 자료를 모을 수 있다.",
        "자원봉사자에게는 특별한 훈련이 필요 없다. 분명한 안내를 따라 본 것을 기록하면 된다.",
        "한때 비판하는 사람들은 그런 자료가 너무 믿을 수 없어서 쓸 수 없을까 걱정했다.",
        "하지만 수천 개의 기록을 합치면 각자의 실수가 서로 상쇄되는 경향이 있다.",
        "새 세기는 흔한 종 몇 가지가 줄고 있다는 사실을 이미 밝혀냈다.",
        "이런 발견은 정부가 중요한 서식지를 보호하도록 이끌었다."
      ],
      ko2: [
        "참여자들도 얻는 것이 있다.",
        "많은 사람이 이 활동으로 집 주변 자연을 더 잘 알아차리게 되었다고 말한다.",
        "어떤 사람은 습관까지 바꿔서, 토종 꽃을 심거나 작은 새를 지키려고 고양이를 집 안에서 기른다.",
        "이렇게 시민 과학은 귀한 자료를 만들 뿐 아니라 환경을 아끼는 공동체도 세운다."
      ],
      gl: { collected: "모인, 수집된", impossible: "불가능한", follow: "따르다", unreliable: "믿을 수 없는", combined: "합쳐진", revealed: "밝혀냈다, 드러냈다", prompted: "(~하도록) 이끌었다, 촉구했다" },
      ctp: { at: 2, wrong: [
        "Most birds migrate south to escape the cold winter weather.",
        "Scientists usually work in laboratories with expensive equipment."
      ], ev: [9, 11], why: "자연을 더 잘 알게 됨(앞) → 습관까지 바꿈 → 「이렇게(In this way) 공동체를 세운다」(뒤)로 이어져요." },
      hl: [
        { q: "What have bird counts revealed?", qko: "새 세기는 무엇을 밝혀냈나요?", a: "several common species are declining" },
        { q: "What happens when thousands of records are combined?", qko: "수천 개의 기록을 합치면 어떻게 되나요?", a: "individual mistakes tend to cancel each other out" }
      ],
      idea: { a: "Volunteer bird counts produce useful data and connect people with nature.", wrong: [
        "Only trained scientists are allowed to count birds.",
        "Governments have never used data from citizen science.",
        "Bird populations are increasing in every region."
      ], ev: [2, 6, 11], why: "많은 자료(셋째 문장)와 참여자의 변화(뒤 문단)를 합친 생각이에요. 특별한 훈련은 필요 없고, 정부도 그 자료로 서식지를 보호했어요." },
      title: { a: "Counting Birds, Changing Science", wrong: [
        "How to Build a Bird Feeder",
        "The Fastest Birds in the World",
        "Why Cats Make Good Pets",
        "A Winter Holiday in the Mountains"
      ], ev: [0, 2, 11], why: "평범한 사람들의 새 세기가 과학을 바꾼다는 글 전체를 담았어요." }
    }
  ]
};
