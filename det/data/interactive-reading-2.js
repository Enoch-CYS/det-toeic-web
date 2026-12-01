// Interactive Reading 문제은행 2판(2026-12-01) — 실전모의고사 3회분(2025.09)·시원스쿨 기본서(2025.07)의 형식·주제·길이만 참고해 새로 지은 지문 12개.
//  모양은 1판(interactive-reading.js)과 같음. 빈칸 보기 5개, 빈칸 수 = 쉬움 5~6 · 보통 7~8 · 어려움 9~10
window.DET = window.DET || {};
DET.packs = DET.packs || {};
DET.packs.interactiveReading.version = 2;
DET.packs.interactiveReading.items.push(
  {
    key: "museum-volunteer", lv: 1, genre: "story", min: 8,
    p1: [
      "Last summer, Jun spent his weekends volunteering at the city science museum.",
      "His job was to [[help|helps|helping|helped|helpful]] young visitors at the dinosaur exhibit.",
      "At first, he felt [[shy|shyly|shyness|shying|shies]] when children asked him questions.",
      "He did not know the answers to many of their [[questions|question|questioned|questioning|questionable]].",
      "So every evening, he [[read|reads|reading|readable|reader]] books about dinosaurs at home.",
      "Soon he could [[explain|explains|explained|explaining|explanation]] how scientists find and clean old bones."
    ],
    p2: [
      "One afternoon, a little girl told Jun that she wanted to become a scientist.",
      "She asked him how she could start learning about fossils.",
      "Jun gave her a list of easy books and showed her the museum's free science club.",
      "A month later, the girl came back with her mother and a notebook full of drawings.",
      "Jun realized that his small effort had helped someone take the first step toward a dream."
    ],
    ko1: [
      "지난여름, 준은 주말마다 시립 과학관에서 봉사 활동을 했다.",
      "그의 일은 공룡 전시관에서 어린 관람객들을 돕는 것이었다.",
      "처음에 그는 아이들이 질문하면 수줍었다.",
      "그는 아이들의 질문 중 많은 것에 답을 몰랐다.",
      "그래서 저녁마다 그는 집에서 공룡에 관한 책을 읽었다.",
      "곧 그는 과학자들이 오래된 뼈를 어떻게 찾고 손질하는지 설명할 수 있게 되었다."
    ],
    ko2: [
      "어느 날 오후, 한 어린 여자아이가 준에게 과학자가 되고 싶다고 말했다.",
      "아이는 화석 공부를 어떻게 시작할 수 있는지 물었다.",
      "준은 아이에게 쉬운 책 목록을 주고 과학관의 무료 과학 동아리를 보여 주었다.",
      "한 달 뒤, 아이는 엄마와 함께 그림으로 가득 찬 공책을 들고 다시 왔다.",
      "준은 자신의 작은 노력이 누군가가 꿈을 향해 첫걸음을 내딛도록 도왔다는 것을 깨달았다."
    ],
    gl: { help: "돕다", shy: "수줍은", questions: "질문들", read: "읽었다(과거)", explain: "설명하다" },
    ctp: { at: 2, wrong: [
      "The museum café sells sandwiches and cold drinks in the summer.",
      "Dinosaurs lived on the earth for millions of years."
    ], ev: [7, 9], why: "앞 문장의 질문(화석 공부를 어떻게 시작하나)에 대한 준의 도움이 와야, 한 달 뒤 공책을 들고 다시 온 일(뒤 문장)로 이어져요." },
    hl: [
      { q: "What did Jun do every evening?", qko: "준은 저녁마다 무엇을 했나요?", a: "read books about dinosaurs at home" },
      { q: "What did the girl bring when she came back?", qko: "아이는 다시 올 때 무엇을 가져왔나요?", a: "a notebook full of drawings" }
    ],
    idea: { a: "Jun's effort as a volunteer helped a child take a step toward her dream.", wrong: [
      "Jun stopped volunteering because the children's questions were too hard.",
      "The little girl already worked as a scientist at the museum.",
      "The museum asked Jun to clean dinosaur bones every evening."
    ], ev: [4, 8, 10], why: "모르는 것을 공부한 준(다섯째 문장)이 아이를 도왔고(뒤 문단), 그것이 아이의 꿈의 첫걸음이 되었어요." },
    title: { a: "A Volunteer Who Kept Learning", wrong: [
      "How Dinosaurs Disappeared",
      "The Best Summer Jobs for Students",
      "A Guide to the Museum Café",
      "Drawing Animals in a Notebook"
    ], ev: [0, 4, 10], why: "봉사하며 스스로 배우고 남을 도운 준의 이야기 전체를 담았어요." }
  },
  {
    key: "city-bike-lanes", lv: 1, genre: "info", min: 7,
    p1: [
      "Many cities are adding bike lanes to their busy streets.",
      "A bike lane is a part of the road that is [[only|lonely|once|own|alone]] for people riding bicycles.",
      "These lanes make cycling much [[safer|safe|safely|safety|save]] because cars and bikes are kept apart.",
      "When people feel safe, more of them [[choose|chooses|chosen|choice|choosing]] to ride to school or work.",
      "This can [[reduce|reduces|reduced|reduction|reducing]] traffic and air pollution.",
      "Riding a bike is also a good [[way|ways|weigh|away|wave]] to stay healthy.",
      "At first, some shop owners were [[against|again|agent|agree|aging]] the plan."
    ],
    p2: [
      "They worried that losing parking spaces would hurt their business.",
      "However, a study in one city found something surprising.",
      "Shops near the new bike lanes actually earned more money than before.",
      "Cyclists tend to stop more often at small local stores than drivers do.",
      "Because of results like this, many towns now see bike lanes as good for both people and business."
    ],
    ko1: [
      "많은 도시가 붐비는 거리에 자전거 도로를 만들고 있다.",
      "자전거 도로는 자전거 타는 사람만을 위한 도로의 한 부분이다.",
      "자동차와 자전거를 떼어 놓기 때문에 이 도로는 자전거 타기를 훨씬 안전하게 만든다.",
      "안전하다고 느끼면 더 많은 사람이 자전거로 학교나 직장에 가기를 선택한다.",
      "이것은 교통량과 대기 오염을 줄일 수 있다.",
      "자전거 타기는 건강을 지키는 좋은 방법이기도 하다.",
      "처음에 일부 가게 주인들은 그 계획에 반대했다."
    ],
    ko2: [
      "그들은 주차 공간이 줄면 장사가 안될까 걱정했다.",
      "그런데 한 도시의 연구는 놀라운 사실을 발견했다.",
      "새 자전거 도로 근처 가게들은 실제로 전보다 돈을 더 벌었다.",
      "자전거 타는 사람은 운전자보다 작은 동네 가게에 더 자주 들르는 경향이 있다.",
      "이런 결과 때문에 이제 많은 마을이 자전거 도로를 사람과 장사 모두에 좋은 것으로 본다."
    ],
    gl: { only: "오직 ~만", safer: "더 안전한", choose: "선택하다", reduce: "줄이다", way: "방법", against: "~에 반대하는" },
    ctp: { at: 2, wrong: [
      "Most bicycles have two wheels and a small bell.",
      "Drivers usually prefer to park in large, free parking lots."
    ], ev: [8, 10], why: "앞 문장의 「놀라운 사실」이 무엇인지 밝히고, 뒤 문장이 그 까닭(자전거 탄 사람이 가게에 자주 들름)을 설명해요." },
    hl: [
      { q: "Why do bike lanes make cycling safer?", qko: "자전거 도로는 왜 자전거 타기를 더 안전하게 하나요?", a: "because cars and bikes are kept apart" },
      { q: "What do cyclists tend to do?", qko: "자전거 타는 사람은 어떤 경향이 있나요?", a: "stop more often at small local stores than drivers do" }
    ],
    idea: { a: "Bike lanes can make roads safer and may even help local shops.", wrong: [
      "Shop owners were happy about the bike lanes from the start.",
      "Bike lanes cause more traffic and more air pollution.",
      "Most cities have decided to remove their bike lanes."
    ], ev: [2, 4, 9, 11], why: "안전·환경(앞 문단)과 가게 매출(뒤 문단)이라는 두 가지 이로움을 합쳤어요. 가게 주인들은 처음에 반대했어요." },
    title: { a: "Room for Bikes on City Streets", wrong: [
      "How to Fix a Flat Tire",
      "The History of the Car",
      "Shopping Online Saves Time",
      "Why Parking Should Be Free"
    ], ev: [0, 11], why: "도시 거리에 자전거 자리를 만든다는 글의 중심을 담았어요." }
  },
  {
    key: "grandfather-letters", lv: 1, genre: "story", min: 8,
    p1: [
      "While cleaning her grandmother's attic, Mina found a wooden box full of old letters.",
      "The letters were [[written|wrote|write|writing|writer]] by her grandfather more than fifty years ago.",
      "At that time, he was working in a [[distant|distance|distantly|distinct|dentist]] country to support his family.",
      "In each letter, he described the food, the weather, and the people he [[met|meet|meets|meeting|meat]].",
      "He also wrote about how much he [[missed|miss|misses|missing|mist]] his wife and young children.",
      "Mina read the letters [[carefully|careful|care|cared|careless]] one by one.",
      "She had never known that her grandfather lived [[abroad|aboard|broad|abroads|board]] for so long."
    ],
    p2: [
      "When her grandmother saw the box, she smiled and began to tell stories about those years.",
      "She explained that the letters had given the family hope during a difficult time.",
      "Mina decided to type every letter and make a small book for her cousins.",
      "Now the whole family can read their grandfather's words and remember him together."
    ],
    ko1: [
      "할머니 댁 다락방을 치우다가 미나는 옛 편지가 가득 든 나무 상자를 발견했다.",
      "그 편지들은 50여 년 전에 할아버지가 쓰신 것이었다.",
      "그때 할아버지는 가족을 부양하려고 먼 나라에서 일하고 계셨다.",
      "편지마다 할아버지는 음식, 날씨, 그리고 만난 사람들을 적으셨다.",
      "할아버지는 아내와 어린 자녀들이 얼마나 그리운지도 쓰셨다.",
      "미나는 편지를 한 장씩 꼼꼼히 읽었다.",
      "미나는 할아버지가 그렇게 오래 외국에서 사셨다는 것을 전혀 몰랐다."
    ],
    ko2: [
      "할머니는 상자를 보시고 미소 지으며 그 시절 이야기를 들려주기 시작하셨다.",
      "할머니는 그 편지들이 어려운 시기에 가족에게 희망을 주었다고 설명하셨다.",
      "미나는 편지를 모두 타자로 쳐서 사촌들을 위한 작은 책을 만들기로 했다.",
      "이제 온 가족이 할아버지의 글을 읽으며 함께 할아버지를 기억할 수 있다."
    ],
    gl: { written: "쓰인", distant: "먼", met: "만났다", missed: "그리워했다", carefully: "꼼꼼히, 주의 깊게", abroad: "해외에서" },
    ctp: { at: 2, wrong: [
      "Wooden boxes are often used to store tools in the garage.",
      "Mina's grandmother moved to a new apartment last spring."
    ], ev: [8, 10], why: "편지가 가족에게 희망을 주었다는 말(앞) 다음에 미나가 편지로 책을 만들고, 그래서 「이제 온 가족이 읽을 수 있다」(뒤)로 이어져요." },
    hl: [
      { q: "Why was Mina's grandfather working in another country?", qko: "미나의 할아버지는 왜 다른 나라에서 일하셨나요?", a: "to support his family" },
      { q: "What did the letters give the family?", qko: "편지는 가족에게 무엇을 주었나요?", a: "hope during a difficult time" }
    ],
    idea: { a: "Old letters helped Mina's family learn about and remember her grandfather.", wrong: [
      "Mina's grandfather wrote the letters last year.",
      "Mina's grandmother did not want anyone to read the letters.",
      "The letters were only about the weather."
    ], ev: [1, 9, 10], why: "편지로 할아버지의 지난 삶을 알게 되고(앞 문단), 가족이 함께 기억하게 되었어요(마지막 문장)." },
    title: { a: "Letters from Far Away", wrong: [
      "How to Clean an Attic",
      "Making Furniture from Wood",
      "The Best Food Around the World",
      "Learning to Type Quickly"
    ], ev: [0, 2, 10], why: "먼 나라에서 온 편지가 이야기의 중심이에요." }
  },
  {
    key: "morning-walks", lv: 1, genre: "info", min: 7,
    p1: [
      "Many doctors say that a short walk every morning can make a big difference to your health.",
      "Walking for just twenty minutes [[helps|help|helping|helper|helpful]] your heart and lungs work better.",
      "It also gives your body [[natural|nature|naturally|naturalist|naturals]] sunlight, which helps you sleep well at night.",
      "Many people say they feel more [[awake|awaken|awoke|awakes|wake]] and cheerful after a morning walk.",
      "Walking is easy and [[free|freely|freedom|frees|freed]], so almost anyone can do it.",
      "You do not need any special [[equipment|equip|equips|equipped|equipping]], only a pair of comfortable shoes.",
      "Some people walk alone to think, while others walk with friends."
    ],
    p2: [
      "If you want to start, begin with a short route near your home.",
      "Try to walk at the same time each day so it becomes a habit.",
      "After a week or two, you can slowly make your walk longer.",
      "Small steps like these can lead to a healthier and more active life."
    ],
    ko1: [
      "많은 의사가 매일 아침 짧게 걷는 것이 건강에 큰 차이를 만들 수 있다고 말한다.",
      "20분만 걸어도 심장과 폐가 더 잘 일하도록 돕는다.",
      "걷기는 몸에 자연의 햇빛도 주는데, 이것은 밤에 잘 자도록 돕는다.",
      "많은 사람이 아침 산책 뒤에 정신이 더 맑고 기분이 좋다고 말한다.",
      "걷기는 쉽고 돈이 들지 않아서 거의 누구나 할 수 있다.",
      "특별한 장비는 필요 없고, 편한 신발 한 켤레만 있으면 된다.",
      "어떤 사람은 생각하려고 혼자 걷고, 어떤 사람은 친구와 함께 걷는다."
    ],
    ko2: [
      "시작하고 싶다면 집 근처의 짧은 길부터 걸어 보라.",
      "습관이 되도록 날마다 같은 시간에 걸으려고 해 보라.",
      "한두 주가 지나면 걷는 거리를 천천히 늘릴 수 있다.",
      "이런 작은 걸음이 더 건강하고 활기찬 삶으로 이어질 수 있다."
    ],
    gl: { helps: "돕다", natural: "자연의", awake: "깨어 있는, 정신이 맑은", free: "무료의", equipment: "장비" },
    ctp: { at: 2, wrong: [
      "Comfortable shoes are usually more expensive than sandals.",
      "Most people sleep for about eight hours at night."
    ], ev: [8, 10], why: "짧게 시작해 습관을 만들고(앞) → 천천히 늘리는 단계(빈칸) → 「이런 작은 걸음」(뒤)으로 정리돼요." },
    hl: [
      { q: "What do you need for walking?", qko: "걷기에는 무엇이 필요한가요?", a: "only a pair of comfortable shoes" },
      { q: "How can walking become a habit?", qko: "걷기를 어떻게 습관으로 만들 수 있나요?", a: "walk at the same time each day" }
    ],
    idea: { a: "A short daily walk is an easy way to improve your health.", wrong: [
      "You need expensive equipment to start walking.",
      "Walking alone is better than walking with friends.",
      "Morning walks make it harder to sleep at night."
    ], ev: [0, 4, 10], why: "짧은 아침 걷기가 건강에 좋고 누구나 쉽게 할 수 있다는 내용이에요. 햇빛은 밤잠을 돕는다고 했어요." },
    title: { a: "Small Steps to Better Health", wrong: [
      "Choosing the Right Running Shoes",
      "Why We Need Eight Hours of Sleep",
      "The Dangers of Busy Roads",
      "Making Friends at the Gym"
    ], ev: [0, 10], why: "작은 걸음(아침 걷기)으로 더 건강해진다는 글의 중심을 담았어요." }
  },
  {
    key: "light-pollution", lv: 2, genre: "info", min: 7,
    p1: [
      "For most of human history, people could look up at night and see thousands of stars.",
      "Today, however, artificial light from cities [[hides|hide|hidden|hiding|hider]] most of them.",
      "This problem, called light pollution, is [[growing|grow|grows|growth|grew]] in many parts of the world.",
      "It affects not only stargazers but also animals that [[depend|depends|dependent|dependence|depending]] on darkness.",
      "For example, young sea turtles [[naturally|natural|nature|naturalness|naturalize]] move toward the brightest light after they hatch.",
      "On beaches near cities, they often [[mistake|mistakes|mistaken|mistakenly|mistakable]] street lamps for the moonlit sea.",
      "Light at night can also [[disturb|disturbs|disturbed|disturbing|disturbance]] human sleep.",
      "Fortunately, light pollution is one of the easiest kinds of pollution to [[reduce|reduces|reduction|reduced|reducing]]."
    ],
    p2: [
      "Simple changes can make a real difference.",
      "Cities can use lamps that point downward instead of lighting up the whole sky.",
      "Homeowners can turn off outdoor lights when they are not needed.",
      "Some towns have even been named dark-sky places for protecting their night views.",
      "These efforts show that we do not have to give up the stars to enjoy modern life."
    ],
    ko1: [
      "인류 역사의 대부분 동안 사람들은 밤에 고개를 들면 수천 개의 별을 볼 수 있었다.",
      "그러나 오늘날 도시의 인공 불빛이 그 별 대부분을 가린다.",
      "「빛 공해」라고 부르는 이 문제는 세계 여러 곳에서 커지고 있다.",
      "이것은 별을 보는 사람뿐 아니라 어둠에 기대어 사는 동물에게도 영향을 준다.",
      "예를 들어 갓 부화한 바다거북은 본능적으로 가장 밝은 빛 쪽으로 움직인다.",
      "도시 근처 해변에서 거북은 가로등을 달빛 비치는 바다로 착각하는 일이 많다.",
      "밤의 불빛은 사람의 잠도 방해할 수 있다.",
      "다행히 빛 공해는 가장 줄이기 쉬운 공해 가운데 하나이다."
    ],
    ko2: [
      "간단한 변화로도 실제 차이를 만들 수 있다.",
      "도시는 하늘 전체를 밝히는 대신 아래쪽을 비추는 등을 쓸 수 있다.",
      "집주인은 필요 없을 때 바깥 등을 끌 수 있다.",
      "어떤 마을은 밤 풍경을 지킨 덕분에 「어두운 하늘 보호 지역」으로 지정되기까지 했다.",
      "이런 노력은 현대 생활을 누리려고 별을 포기할 필요가 없다는 것을 보여 준다."
    ],
    gl: { hides: "가리다", growing: "커지는, 늘어나는", depend: "의존하다(depend on)", naturally: "본능적으로, 자연스럽게", mistake: "착각하다(mistake A for B)", disturb: "방해하다", reduce: "줄이다" },
    ctp: { at: 2, wrong: [
      "The moon takes about a month to travel around the earth.",
      "Sea turtles can live for more than fifty years."
    ], ev: [9, 11], why: "도시가 할 수 있는 일(앞) 다음에 집주인이 할 수 있는 일이 이어지고, 뒤 문장에서 마을 전체의 노력으로 넓어져요." },
    hl: [
      { q: "What do young sea turtles do after they hatch?", qko: "갓 부화한 바다거북은 무엇을 하나요?", a: "naturally move toward the brightest light" },
      { q: "What kind of lamps can cities use?", qko: "도시는 어떤 등을 쓸 수 있나요?", a: "lamps that point downward instead of lighting up the whole sky" }
    ],
    idea: { a: "Light pollution harms people and animals, but simple changes can reduce it.", wrong: [
      "Light pollution only affects people who enjoy looking at stars.",
      "Sea turtles prefer beaches near busy cities.",
      "Reducing light pollution means giving up modern life."
    ], ev: [3, 6, 7, 12], why: "동물·사람에게 해롭고(넷째·일곱째 문장) 줄이기 쉽다(여덟째)는 두 내용을 합쳤어요. 마지막 문장은 현대 생활을 포기할 필요가 없다고 해요." },
    title: { a: "Bringing Back the Night Sky", wrong: [
      "How Sea Turtles Find Food",
      "The Invention of the Electric Lamp",
      "Saving Money on Electricity Bills",
      "A Night at the Beach"
    ], ev: [0, 7, 12], why: "잃어버린 밤하늘을 되찾자는 글 전체의 흐름을 담았어요." }
  },
  {
    key: "language-exchange", lv: 2, genre: "story", min: 8,
    p1: [
      "When Sora started high school, she wanted to improve her spoken English.",
      "Her teacher [[suggested|suggest|suggestion|suggests|suggestive]] that she join a language exchange program.",
      "In the program, she was [[paired|pair|pairs|pairing|repair]] with Emma, a student from Canada who was learning Korean.",
      "They met online twice a week and spent half the time speaking each [[language|languages|languished|linguist|lounge]].",
      "At first, their conversations were short and full of [[awkward|awkwardly|awkwardness|awake|award]] pauses.",
      "Sora was [[embarrassed|embarrassing|embarrass|embarrassment|embraced]] whenever she made a mistake.",
      "However, Emma made mistakes in Korean too, and they often [[laughed|laugh|laughs|laughter|laughing]] together.",
      "Little by little, Sora became more [[confident|confidence|confidently|confide|confidential]]."
    ],
    p2: [
      "After six months, the two girls could talk about almost anything, from music to their future plans.",
      "Last winter, Emma visited Korea with her family.",
      "Sora showed her around her neighborhood and introduced her to her favorite street foods.",
      "Emma said that the trip felt special because she already had a close friend there.",
      "Sora now believes that the best way to learn a language is to make a real friend who speaks it."
    ],
    ko1: [
      "소라는 고등학교에 들어가면서 영어 말하기 실력을 늘리고 싶었다.",
      "선생님은 소라에게 언어 교환 프로그램에 참여해 보라고 권하셨다.",
      "프로그램에서 소라는 한국어를 배우는 캐나다 학생 에마와 짝이 되었다.",
      "두 사람은 일주일에 두 번 온라인으로 만나 시간의 절반씩 각 언어로 이야기했다.",
      "처음에 대화는 짧았고 어색한 침묵이 많았다.",
      "소라는 실수할 때마다 당황했다.",
      "하지만 에마도 한국어로 실수를 했고, 둘은 자주 함께 웃었다.",
      "조금씩 소라는 자신감이 생겼다."
    ],
    ko2: [
      "여섯 달 뒤, 두 소녀는 음악부터 장래 계획까지 거의 무엇이든 이야기할 수 있었다.",
      "지난겨울, 에마가 가족과 함께 한국에 왔다.",
      "소라는 에마에게 자기 동네를 구경시켜 주고 좋아하는 길거리 음식을 소개했다.",
      "에마는 그곳에 이미 친한 친구가 있어서 여행이 특별하게 느껴졌다고 말했다.",
      "소라는 이제 언어를 배우는 가장 좋은 방법은 그 언어를 쓰는 진짜 친구를 사귀는 것이라고 믿는다."
    ],
    gl: { suggested: "권했다, 제안했다", paired: "짝지어진", language: "언어", awkward: "어색한", embarrassed: "당황한", laughed: "웃었다", confident: "자신감 있는" },
    ctp: { at: 2, wrong: [
      "Canada is the second-largest country in the world by area.",
      "Sora decided to stop the program because she was too busy."
    ], ev: [9, 11], why: "에마가 한국에 온 일(앞) 다음에 소라가 맞이한 장면이 오고, 뒤 문장의 「그 여행이 특별했다」로 이어져요." },
    hl: [
      { q: "How often did Sora and Emma meet online?", qko: "소라와 에마는 얼마나 자주 온라인으로 만났나요?", a: "twice a week" },
      { q: "What does Sora believe is the best way to learn a language?", qko: "소라는 언어를 배우는 가장 좋은 방법이 무엇이라고 믿나요?", a: "to make a real friend who speaks it" }
    ],
    idea: { a: "A language exchange helped Sora gain confidence and a close friend.", wrong: [
      "Sora never made mistakes when speaking English.",
      "Emma was learning Japanese, not Korean.",
      "The two girls met in person twice a week."
    ], ev: [7, 11, 12], why: "자신감이 생기고(여덟째 문장) 친한 친구가 생겼다(뒤 문단)는 두 결과를 합쳤어요. 둘은 온라인으로 만났어요." },
    title: { a: "Learning Together, Laughing Together", wrong: [
      "The Geography of Canada",
      "Korean Street Food Recipes",
      "How to Pass an English Exam",
      "Planning a Winter Vacation"
    ], ev: [2, 6, 12], why: "함께 배우고 함께 웃으며 친구가 된 이야기 전체를 담았어요." }
  },
  {
    key: "four-day-week", lv: 2, genre: "info", min: 7,
    p1: [
      "In recent years, several companies have tested a four-day work week.",
      "Employees work four days instead of five but [[receive|receives|received|receipt|recipe]] the same pay.",
      "Supporters [[claim|claims|claimant|claiming|clam]] that rested workers are more productive.",
      "In one large trial last year, most companies [[reported|report|reports|reporter|reportedly]] that their output stayed the same or even rose.",
      "Workers also said they felt less [[stressed|stress|stressful|stresses|stressing]] and slept better.",
      "In addition, fewer people [[quit|quits|quitting|quite|quiet]] their jobs during the trial.",
      "However, the idea does not [[suit|suits|suited|suitable|suite]] every kind of business.",
      "Hospitals and stores, for example, must stay open every day, so they need [[careful|carefully|care|cared|careless]] planning.",
      "Some managers are also [[concerned|concern|concerns|concerning|concernedly]] that customers will be unhappy if staff are not available."
    ],
    p2: [
      "To solve these problems, some companies let employees choose different days off.",
      "This way, the office is never empty, but each worker still gets a three-day weekend.",
      "Other companies shorten each workday slightly instead of removing a whole day.",
      "Experts say that the right model depends on the type of work and the needs of customers.",
      "What is clear is that many workers now expect more flexible schedules than before."
    ],
    ko1: [
      "최근 몇 년 사이 여러 회사가 주 4일 근무를 시험해 보았다.",
      "직원들은 닷새 대신 나흘을 일하지만 같은 급여를 받는다.",
      "지지하는 사람들은 쉰 직원이 더 생산적이라고 주장한다.",
      "작년의 한 대규모 시험에서 대부분의 회사는 생산량이 그대로이거나 오히려 늘었다고 보고했다.",
      "직원들도 스트레스를 덜 받고 잠을 더 잘 잤다고 말했다.",
      "게다가 시험 기간에 일을 그만둔 사람도 더 적었다.",
      "하지만 이 생각이 모든 종류의 사업에 맞지는 않는다.",
      "예를 들어 병원과 가게는 날마다 문을 열어야 해서 세심한 계획이 필요하다.",
      "어떤 관리자는 직원이 없으면 손님들이 불만을 가질까 봐 걱정하기도 한다."
    ],
    ko2: [
      "이런 문제를 풀려고 어떤 회사는 직원들이 서로 다른 날 쉬도록 한다.",
      "그러면 사무실은 비는 날이 없지만, 직원마다 사흘 주말을 여전히 누린다.",
      "다른 회사는 하루를 통째로 빼는 대신 매일 근무 시간을 조금씩 줄인다.",
      "전문가들은 알맞은 방식이 일의 종류와 손님의 필요에 달려 있다고 말한다.",
      "분명한 것은 이제 많은 직원이 전보다 유연한 근무 일정을 기대한다는 점이다."
    ],
    gl: { receive: "받다", claim: "주장하다", reported: "보고했다", stressed: "스트레스를 받는", quit: "그만두다", suit: "~에 맞다", careful: "세심한", concerned: "걱정하는" },
    ctp: { at: 2, wrong: [
      "A weekend usually includes Saturday and Sunday in most countries.",
      "Many employees enjoy eating lunch with their coworkers."
    ], ev: [9, 12], why: "「어떤 회사는(some companies) …」 다음에 「다른 회사는(Other companies) …」이 짝을 이루고, 뒤 문장이 「알맞은 방식은 일에 따라 다르다」고 정리해요." },
    hl: [
      { q: "How did workers feel during the trial?", qko: "시험 기간에 직원들은 어떻게 느꼈나요?", a: "felt less stressed and slept better" },
      { q: "Why do hospitals and stores need careful planning?", qko: "병원과 가게에는 왜 세심한 계획이 필요한가요?", a: "must stay open every day" }
    ],
    idea: { a: "A four-day week can benefit workers, but it must be adapted to each business.", wrong: [
      "Workers in the trial received less pay for working fewer days.",
      "Every hospital has already moved to a four-day week.",
      "Most companies found that their output fell sharply."
    ], ev: [3, 6, 12], why: "좋은 결과(앞 문단)와 사업마다 맞춰야 한다는 점(뒤 문단)을 합쳤어요. 급여는 같고 생산량은 그대로이거나 늘었어요." },
    title: { a: "Working Less, Working Better?", wrong: [
      "How to Open a Small Store",
      "The History of the Weekend",
      "Sleeping Well Before an Exam",
      "Choosing a Career in Medicine"
    ], ev: [0, 3, 12], why: "덜 일하고 더 잘 일할 수 있을까라는 글의 질문을 담았어요." }
  },
  {
    key: "lost-in-fog", lv: 2, genre: "story", min: 8,
    p1: [
      "Ben and his older sister Clara set off early one autumn morning to hike a mountain trail near their town.",
      "The weather was [[clear|clearly|clarity|clears|clarify]] and cool, perfect for a long walk.",
      "After two hours, they [[reached|reach|reaches|reaching|reachable]] a quiet lake and stopped for lunch.",
      "When they started walking again, a thick fog [[suddenly|sudden|suddenness|suddens|suddenest]] covered the valley.",
      "Soon they could [[hardly|hard|harder|hardness|hardy]] see the painted signs on the trees.",
      "Ben wanted to keep walking, but Clara [[insisted|insist|insists|insistence|insistent]] that they stay where they were.",
      "She remembered that lost hikers are easier to find if they do not [[wander|wonder|wandered|wanders|wandering]] around.",
      "She took out a whistle and blew it three times, which is a common [[signal|signals|signaled|signature|single]] for help."
    ],
    p2: [
      "About an hour later, they heard a whistle answering theirs.",
      "A park ranger appeared through the fog and led them back to the trail.",
      "On the way down, he praised them for staying in one place and using the whistle.",
      "Back at home, Ben admitted that his sister's calm thinking had probably saved them.",
      "Since that day, he never goes hiking without a map, a whistle, and a plan."
    ],
    ko1: [
      "벤과 누나 클라라는 어느 가을 아침 일찍 동네 근처 산길을 걸으러 나섰다.",
      "날씨는 맑고 선선해서 오래 걷기에 딱 좋았다.",
      "두 시간 뒤 둘은 조용한 호수에 이르러 점심을 먹으려고 멈췄다.",
      "다시 걷기 시작하자 짙은 안개가 갑자기 골짜기를 덮었다.",
      "곧 둘은 나무에 칠해진 표시를 거의 볼 수 없었다.",
      "벤은 계속 걷고 싶었지만, 클라라는 있는 곳에 머물러야 한다고 고집했다.",
      "클라라는 길 잃은 등산객은 이리저리 헤매지 않으면 더 찾기 쉽다는 것을 기억했다.",
      "클라라는 호루라기를 꺼내 세 번 불었는데, 이것은 도움을 청하는 흔한 신호이다."
    ],
    ko2: [
      "한 시간쯤 뒤, 둘의 호루라기에 답하는 호루라기 소리가 들렸다.",
      "공원 관리원이 안개 속에서 나타나 둘을 다시 등산로로 데려갔다.",
      "내려오는 길에 그는 한곳에 머물며 호루라기를 쓴 것을 칭찬했다.",
      "집에 돌아와 벤은 누나의 침착한 판단이 아마 자기들을 살렸을 거라고 인정했다.",
      "그날 이후 벤은 지도와 호루라기와 계획 없이는 절대 산에 가지 않는다."
    ],
    gl: { clear: "맑은", reached: "이르렀다", suddenly: "갑자기", hardly: "거의 ~않다", insisted: "고집했다, 강하게 말했다", wander: "헤매다", signal: "신호" },
    ctp: { at: 2, wrong: [
      "Autumn is the best season for picking apples in many countries.",
      "The ranger told them they should have kept walking in the fog."
    ], ev: [9, 11], why: "관리원이 데려다준 길(앞)에서 칭찬한 내용이 오고, 뒤 문장의 「누나의 침착한 판단」과 이어져요. 계속 걸었어야 했다는 말은 글과 반대예요." },
    hl: [
      { q: "Why did Clara want to stay where they were?", qko: "클라라는 왜 있는 곳에 머물고 싶어 했나요?", a: "lost hikers are easier to find if they do not wander around" },
      { q: "What does Ben always take hiking now?", qko: "벤은 이제 산에 갈 때 무엇을 꼭 챙기나요?", a: "a map, a whistle, and a plan" }
    ],
    idea: { a: "Clara's calm decisions helped the two hikers get rescued safely.", wrong: [
      "Ben and Clara found the trail again by themselves.",
      "The fog cleared up before they finished lunch.",
      "The park ranger was angry that they used a whistle."
    ], ev: [5, 7, 11], why: "머물기로 한 판단과 호루라기 신호(앞 문단)가 구조로 이어졌어요(뒤 문단). 둘은 관리원의 도움으로 돌아왔어요." },
    title: { a: "Lost in the Fog", wrong: [
      "The Best Lakes for Swimming",
      "How to Become a Park Ranger",
      "Autumn Recipes for Hikers",
      "Why Brothers and Sisters Argue"
    ], ev: [3, 9, 11], why: "안개 속에서 길을 잃었다가 구조된 이야기 전체를 담았어요." }
  },
  {
    key: "honeybee-decline", lv: 3, genre: "info", min: 7,
    p1: [
      "Honeybees play a vital role in producing much of the food we eat.",
      "As they move from flower to flower, they [[transfer|transfers|transferable|transference|transfusion]] pollen, allowing plants to produce fruits and seeds.",
      "In fact, roughly one third of global crops [[rely|relies|reliance|reliable|relying]] on pollinators such as bees.",
      "In recent decades, however, beekeepers in many regions have [[reported|report|reports|reporter|reportedly]] alarming losses.",
      "Scientists believe the decline has no single cause but results from several [[interacting|interact|interaction|interacts|interacted]] factors.",
      "Certain pesticides can [[impair|impairs|impaired|impairment|repair]] a bee's ability to find its way back to the hive.",
      "Parasites and viruses [[spread|spreads|spreading|sprayed|spreadable]] rapidly through crowded colonies.",
      "Meanwhile, the loss of wildflowers has left bees with a less [[varied|vary|variety|variously|varies]] diet.",
      "Together, these pressures [[weaken|weakens|weakness|weakly|weakling]] colonies and make them more [[vulnerable|vulnerability|vulnerably|venerable|valuable]] to disease."
    ],
    p2: [
      "Protecting bees therefore requires action on several fronts.",
      "Some countries have restricted the use of the most harmful pesticides.",
      "Farmers are also being encouraged to plant strips of wildflowers along the edges of their fields.",
      "Even individuals can help by growing bee-friendly plants in gardens and on balconies.",
      "Such combined efforts give researchers hope that bee populations can recover."
    ],
    ko1: [
      "꿀벌은 우리가 먹는 음식의 상당 부분을 만드는 데 꼭 필요한 역할을 한다.",
      "꽃에서 꽃으로 옮겨 다니며 꽃가루를 옮겨 식물이 열매와 씨를 맺게 한다.",
      "실제로 세계 농작물의 약 3분의 1이 벌 같은 꽃가루받이 곤충에 의존한다.",
      "그러나 최근 수십 년 동안 여러 지역의 양봉가들이 걱정스러운 손실을 보고해 왔다.",
      "과학자들은 이 감소에 단 하나의 원인은 없고 서로 영향을 주는 여러 요인에서 비롯된다고 본다.",
      "어떤 농약은 벌이 벌집으로 돌아오는 길을 찾는 능력을 해칠 수 있다.",
      "기생충과 바이러스는 붐비는 벌 무리 속에서 빠르게 퍼진다.",
      "한편 들꽃이 사라지면서 벌의 먹이는 덜 다양해졌다.",
      "이런 압력이 함께 벌 무리를 약하게 하고 질병에 더 취약하게 만든다."
    ],
    ko2: [
      "그래서 벌을 지키려면 여러 방면의 노력이 필요하다.",
      "어떤 나라는 가장 해로운 농약의 사용을 제한했다.",
      "농부들도 밭 가장자리를 따라 들꽃 띠를 심도록 권장받고 있다.",
      "개인도 정원과 베란다에 벌이 좋아하는 식물을 길러 도울 수 있다.",
      "이렇게 힘을 합친 노력은 벌의 수가 회복될 수 있다는 희망을 연구자들에게 준다."
    ],
    gl: { transfer: "옮기다", rely: "의존하다(rely on)", reported: "보고했다", interacting: "서로 영향을 주는", impair: "손상시키다", spread: "퍼지다", varied: "다양한", weaken: "약하게 하다", vulnerable: "취약한" },
    ctp: { at: 2, wrong: [
      "Honey has been used as a natural medicine for thousands of years.",
      "Most bees die within a few weeks during the busy summer season."
    ], ev: [10, 12], why: "나라(앞) → 농부(빈칸, also) → 개인(뒤, Even individuals)으로 노력의 주체가 이어져요." },
    hl: [
      { q: "What can certain pesticides do to bees?", qko: "어떤 농약은 벌에게 무엇을 할 수 있나요?", a: "impair a bee's ability to find its way back to the hive" },
      { q: "How can individuals help bees?", qko: "개인은 어떻게 벌을 도울 수 있나요?", a: "growing bee-friendly plants in gardens and on balconies" }
    ],
    idea: { a: "Bee losses have several causes, so protecting bees requires several kinds of action.", wrong: [
      "Scientists have proven that one virus alone is killing bees.",
      "Every country has banned the use of pesticides.",
      "Bees are not important for producing food crops."
    ], ev: [4, 9, 13], why: "원인이 여럿이고(다섯째 문장) 그래서 여러 방면의 노력이 필요하다(뒤 문단 첫 문장)는 흐름이에요." },
    title: { a: "Why Bees Are Disappearing and How to Help", wrong: [
      "The History of Beekeeping",
      "How Honey Is Made",
      "Growing Vegetables on a Balcony",
      "A Guide to Common Garden Insects"
    ], ev: [0, 4, 13], why: "원인(앞 문단)과 해결(뒤 문단)을 모두 담은 제목이에요." }
  },
  {
    key: "deep-sea-mining", lv: 3, genre: "info", min: 8,
    p1: [
      "Thousands of meters below the ocean surface lie [[vast|vastly|vastness|waste|vase]] fields of metal-rich rocks called nodules.",
      "These potato-sized rocks contain cobalt, nickel, and other metals that are [[essential|essence|essentially|essentials|existential]] for electric car batteries.",
      "As demand for such batteries [[soars|soar|soaring|sore|soaringly]], several companies [[hope|hopes|hopefully|hopeful|hoping]] to collect the nodules from the seabed.",
      "Supporters argue that deep-sea mining could [[ease|eases|eased|easy|easily]] shortages and reduce the need for mines on land.",
      "Mines on land often [[damage|damages|damaged|damaging|damp]] forests and the communities that live near them.",
      "Critics, however, warn that the deep sea is one of the least [[understood|understand|understanding|understands|understatement]] places on Earth.",
      "Mining machines would [[disturb|disturbs|disturbed|disturbance|disturbing]] the seabed and create clouds of sediment.",
      "These clouds could [[drift|drifts|drifted|drifting|draft]] for many kilometers and harm creatures that have never even been studied.",
      "Because deep-sea life grows and recovers extremely [[slowly|slowness|slowed|slows|slowest]], the damage might last for centuries."
    ],
    p2: [
      "For now, international rules on deep-sea mining are still being debated.",
      "Some governments want to begin mining soon to secure a supply of metals.",
      "Others have called for a pause until scientists know more about the risks.",
      "Meanwhile, battery makers are searching for designs that use less cobalt and nickel.",
      "Whatever the outcome, the debate shows how solutions to one environmental problem can create new ones."
    ],
    ko1: [
      "바다 표면 수천 미터 아래에는 「단괴」라고 부르는 금속이 풍부한 돌들이 넓게 깔려 있다.",
      "감자만 한 이 돌에는 전기차 배터리에 꼭 필요한 코발트, 니켈 같은 금속이 들어 있다.",
      "그런 배터리 수요가 치솟자 여러 회사가 해저에서 단괴를 거두어들이기를 바라고 있다.",
      "찬성하는 사람들은 심해 채굴이 금속 부족을 덜고 땅 위 광산의 필요를 줄일 수 있다고 주장한다.",
      "땅 위 광산은 숲과 그 근처에 사는 공동체에 피해를 주는 일이 많다.",
      "그러나 비판하는 사람들은 심해가 지구에서 가장 덜 알려진 곳 가운데 하나라고 경고한다.",
      "채굴 기계는 해저를 휘저어 퇴적물 구름을 만들 것이다.",
      "이 구름은 수 킬로미터를 떠다니며 아직 연구조차 되지 않은 생물에게 해를 줄 수 있다.",
      "심해 생물은 아주 느리게 자라고 회복하기 때문에 그 피해는 수백 년 동안 이어질 수 있다."
    ],
    ko2: [
      "지금은 심해 채굴에 관한 국제 규칙이 아직 논의 중이다.",
      "어떤 정부는 금속 공급을 확보하려고 곧 채굴을 시작하고 싶어 한다.",
      "다른 정부들은 과학자들이 위험을 더 알게 될 때까지 멈추자고 요구해 왔다.",
      "한편 배터리 제조사들은 코발트와 니켈을 덜 쓰는 설계를 찾고 있다.",
      "결과가 어떻든 이 논쟁은 한 환경 문제의 해결책이 새로운 문제를 낳을 수 있음을 보여 준다."
    ],
    gl: { vast: "광대한", essential: "꼭 필요한", soars: "치솟다", hope: "바라다", ease: "덜어 주다", damage: "피해를 주다", understood: "이해된, 알려진", disturb: "휘젓다, 어지럽히다", drift: "떠다니다", slowly: "느리게" },
    ctp: { at: 2, wrong: [
      "Electric cars are usually quieter than cars with gasoline engines.",
      "Potatoes grow best in cool, damp soil."
    ], ev: [10, 12], why: "「어떤 정부는(Some governments) 곧 시작」 다음에 「다른 정부들은(Others) 멈추자」가 맞서고, 뒤 문장 Meanwhile로 다른 쪽 노력이 이어져요." },
    hl: [
      { q: "What do the nodules contain?", qko: "단괴에는 무엇이 들어 있나요?", a: "cobalt, nickel, and other metals" },
      { q: "What could the sediment clouds do?", qko: "퇴적물 구름은 무엇을 할 수 있나요?", a: "drift for many kilometers and harm creatures that have never even been studied" }
    ],
    idea: { a: "Deep-sea mining could supply important metals but may cause lasting harm to ocean life.", wrong: [
      "Scientists fully understand the deep sea and its creatures.",
      "International rules have already banned deep-sea mining forever.",
      "Electric car batteries no longer need any metals."
    ], ev: [3, 5, 8], why: "찬성 근거(넷째 문장)와 오래가는 피해 우려(여섯째·아홉째 문장)를 함께 담았어요. 규칙은 아직 논의 중이에요." },
    title: { a: "Treasure or Trouble on the Ocean Floor?", wrong: [
      "How Electric Cars Were Invented",
      "Growing Potatoes at Home",
      "The Life of a Deep-Sea Diver",
      "Recycling Old Phone Batteries"
    ], ev: [0, 3, 5, 13], why: "바다 밑 보물(금속)인지 골칫거리(피해)인지 따지는 글의 양쪽을 담았어요." }
  },
  {
    key: "violin-apprentice", lv: 3, genre: "story", min: 8,
    p1: [
      "At nineteen, Leo left university to become an apprentice to an elderly violin maker named Mr. Rossi.",
      "His friends thought the decision was [[reckless|reck|recklessly|recklessness|wreckless]], but Leo had always loved working with his hands.",
      "For the first six months, Mr. Rossi did not let him touch a single [[instrument|instrumental|instruct|instruments|instrumentation]].",
      "Instead, Leo spent his days sharpening tools and [[sweeping|sweep|swept|sweeps|sweeper]] wood shavings from the floor.",
      "He grew [[frustrated|frustrate|frustrating|frustration|frustrates]] and wondered whether he had made a terrible mistake.",
      "One evening, he finally asked his teacher why he was [[wasting|waste|wasted|wasteful|wastes]] so much time.",
      "Mr. Rossi smiled and handed him a [[rough|roughly|rougher|roughness|rouge]] piece of spruce.",
      "He explained that a violin can only be as good as the [[patience|patient|patiently|patients|impatient]] of the person who makes it.",
      "Every hour spent caring for tools, he said, was really training the [[attention|attend|attentive|attentively|tension]] that fine work [[demands|demand|demander|demanding|demandable]]."
    ],
    p2: [
      "Leo carved his first violin over the next year, slowly and carefully.",
      "When he played it for the first time, the sound was warm but slightly uneven.",
      "Instead of criticizing it, Mr. Rossi pointed out the one part that needed more care.",
      "Leo fixed it and realized that he had learned to see details he would have missed before.",
      "Years later, with a workshop of his own, he still makes every new apprentice begin with a broom."
    ],
    ko1: [
      "열아홉 살에 레오는 대학을 떠나 로시 씨라는 나이 든 바이올린 장인의 견습생이 되었다.",
      "친구들은 그 결정이 무모하다고 생각했지만, 레오는 늘 손으로 하는 일을 좋아했다.",
      "처음 여섯 달 동안 로시 씨는 레오가 악기 하나도 만지지 못하게 했다.",
      "대신 레오는 날마다 연장을 갈고 바닥의 나무 부스러기를 쓸었다.",
      "레오는 답답해졌고 자기가 큰 실수를 한 것은 아닌지 고민했다.",
      "어느 저녁, 그는 마침내 스승에게 왜 이렇게 많은 시간을 허비하고 있는지 물었다.",
      "로시 씨는 미소 지으며 그에게 다듬지 않은 가문비나무 한 조각을 건넸다.",
      "그는 바이올린은 그것을 만드는 사람의 인내심만큼만 좋을 수 있다고 설명했다.",
      "연장을 돌본 모든 시간이 사실은 섬세한 일이 요구하는 주의력을 기르는 훈련이었다고 그는 말했다."
    ],
    ko2: [
      "레오는 다음 한 해 동안 천천히, 꼼꼼하게 첫 바이올린을 깎았다.",
      "처음 켜 보았을 때 소리는 따뜻했지만 조금 고르지 않았다.",
      "로시 씨는 꾸짖는 대신 손이 더 가야 할 한 부분을 짚어 주었다.",
      "레오는 그 부분을 고치면서 전에는 놓쳤을 세부를 보는 법을 배웠다는 것을 깨달았다.",
      "여러 해 뒤 자기 작업실을 갖게 된 지금도, 그는 새 견습생에게 늘 빗자루부터 쥐게 한다."
    ],
    gl: { reckless: "무모한", instrument: "악기", sweeping: "쓸기, 쓰는", frustrated: "답답한, 좌절한", wasting: "허비하는", rough: "다듬지 않은, 거친", patience: "인내심", attention: "주의력", demands: "요구하다" },
    ctp: { at: 2, wrong: [
      "Spruce trees can grow taller than fifty meters in some forests.",
      "Mr. Rossi told Leo to go back to university immediately."
    ], ev: [10, 12], why: "고르지 않은 소리(앞)에 대한 스승의 반응이 오고, 레오가 「그것을 고쳤다」(뒤)로 이어져요." },
    hl: [
      { q: "What did Leo do instead of touching instruments?", qko: "레오는 악기를 만지는 대신 무엇을 했나요?", a: "spent his days sharpening tools and sweeping wood shavings from the floor" },
      { q: "How does Leo start training new apprentices?", qko: "레오는 새 견습생 훈련을 어떻게 시작하나요?", a: "makes every new apprentice begin with a broom" }
    ],
    idea: { a: "Leo learned that patient, careful habits are the foundation of skilled work.", wrong: [
      "Mr. Rossi let Leo build a violin on his first day.",
      "Leo's first violin sounded perfect from the start.",
      "Leo quit his apprenticeship and returned to university."
    ], ev: [7, 8, 12], why: "인내심과 주의력이 좋은 일의 바탕이라는 스승의 가르침(여덟째·아홉째 문장)을 레오가 직접 깨달았어요." },
    title: { a: "The Lesson of the Broom", wrong: [
      "How to Play the Violin in a Month",
      "Choosing the Right University Major",
      "The Trees of Northern Europe",
      "Famous Concert Halls of the World"
    ], ev: [3, 8, 13], why: "빗자루질에서 시작된 배움이 이야기의 처음과 끝을 잇는 중심이에요." }
  },
  {
    key: "sleep-and-memory", lv: 3, genre: "info", min: 7,
    p1: [
      "Students often stay up late before exams, believing that extra study time will [[improve|improves|improved|improvement|approve]] their results.",
      "Research on sleep, however, [[suggests|suggest|suggestion|suggestive|suggesting]] that this habit may [[backfire|backfires|backfired|background|backfiring]].",
      "During deep sleep, the brain [[replays|replay|replaying|replaced|replica]] information learned during the day.",
      "This process helps [[transfer|transfers|transferred|transference|transcript]] new memories into long-term storage.",
      "In one experiment, students who slept after learning a list of words [[recalled|recall|recalls|recalling|recaller]] far more of them the next day than students who stayed awake.",
      "Lack of sleep also [[reduces|reduce|reduction|reducing|reducible]] the ability to focus, making it harder to absorb new material.",
      "Even a short nap can be [[surprisingly|surprising|surprise|surprised|surprises]] effective.",
      "Cramming all night, by contrast, [[deprives|deprive|deprived|deprivation|derives]] the brain of the very time it needs to organize knowledge.",
      "For this reason, many teachers now [[advise|advice|advisable|adviser|advisory]] students to plan their study so that sleep is part of it."
    ],
    p2: [
      "Experts recommend studying in shorter sessions spread over several days.",
      "Reviewing the most difficult material in the evening may be especially useful.",
      "That way, the brain can continue working on it during the night.",
      "On the day before an exam, a full night's rest is likely to do more good than a few extra hours with a textbook.",
      "In short, sleep is not a break from learning but an essential part of it."
    ],
    ko1: [
      "학생들은 공부 시간을 늘리면 결과가 좋아질 거라 믿고 시험 전에 늦게까지 깨어 있곤 한다.",
      "그러나 수면 연구는 이 습관이 오히려 역효과를 낼 수 있다고 말한다.",
      "깊은 잠을 자는 동안 뇌는 낮에 배운 정보를 다시 재생한다.",
      "이 과정은 새 기억을 장기 저장소로 옮기도록 돕는다.",
      "한 실험에서 단어 목록을 배운 뒤 잠을 잔 학생들은 깨어 있던 학생들보다 다음 날 훨씬 많은 단어를 기억해 냈다.",
      "잠이 부족하면 집중력도 떨어져 새로운 내용을 받아들이기 더 어려워진다.",
      "짧은 낮잠도 놀랄 만큼 효과가 있을 수 있다.",
      "반대로 밤새 벼락치기를 하면 뇌가 지식을 정리하는 데 꼭 필요한 바로 그 시간을 빼앗는다.",
      "그래서 이제 많은 교사가 잠이 공부 계획의 일부가 되도록 계획을 세우라고 학생들에게 조언한다."
    ],
    ko2: [
      "전문가들은 며칠에 걸쳐 나눈 짧은 공부 시간을 권한다.",
      "가장 어려운 내용을 저녁에 복습하는 것이 특히 쓸모 있을 수 있다.",
      "그러면 뇌가 밤사이에도 그 내용을 계속 다룰 수 있다.",
      "시험 전날에는 교과서와 보내는 몇 시간보다 푹 자는 하룻밤이 더 도움이 될 가능성이 크다.",
      "한마디로 잠은 배움에서 쉬는 시간이 아니라 배움의 꼭 필요한 부분이다."
    ],
    gl: { improve: "나아지게 하다", suggests: "시사하다, 보여 주다", backfire: "역효과를 내다", replays: "다시 재생하다", transfer: "옮기다", recalled: "기억해 냈다", reduces: "줄이다", surprisingly: "놀랄 만큼", deprives: "빼앗다(deprive A of B)", advise: "조언하다" },
    ctp: { at: 2, wrong: [
      "Many students prefer coffee to tea when they study.",
      "Textbooks are often more expensive than novels."
    ], ev: [10, 12], why: "저녁에 복습하라(앞)는 까닭이 「밤사이 뇌가 계속 다루기 때문」(빈칸)이고, 뒤 문장이 시험 전날의 잠으로 이어져요." },
    hl: [
      { q: "What does the brain do during deep sleep?", qko: "깊은 잠을 자는 동안 뇌는 무엇을 하나요?", a: "replays information learned during the day" },
      { q: "How do experts recommend studying?", qko: "전문가들은 어떻게 공부하라고 권하나요?", a: "in shorter sessions spread over several days" }
    ],
    idea: { a: "Sleep helps the brain store what we learn, so staying up all night can hurt exam results.", wrong: [
      "Students who stay awake remember more words the next day.",
      "Naps are always harmful to memory.",
      "The brain stops working completely during sleep."
    ], ev: [1, 3, 7, 13], why: "잠이 기억을 옮기고(넷째 문장) 밤샘은 그 시간을 빼앗는다(여덟째 문장)는 내용이에요. 실험에서는 잔 학생이 더 많이 기억했어요." },
    title: { a: "Learning While You Sleep", wrong: [
      "The Best Coffee for Students",
      "How to Write a Good Textbook",
      "Exercises That Help You Fall Asleep",
      "A History of School Exams"
    ], ev: [3, 13], why: "잠자는 동안에도 배움이 이어진다는 글의 중심을 담았어요." }
  }
);
