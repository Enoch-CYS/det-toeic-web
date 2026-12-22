// 실전 모의고사 전용 세트(2026-12-02) — Claude가 새로 지은 IR 6 + IL 6(교재 지문 아님). mock: true 는 훈련(오늘의 세트)에는 나오지 않고
//  모의고사에서 먼저 쓰입니다(그 뒤에는 모의고사에서 다시 나올 수 있음). 모양은 interactive-reading.js·interactive-listening.js 머리말과 같음.
//  난이도마다 2세트. IR 빈칸 = 쉬움 5 · 보통 7 · 어려움 9, 보기 5개(정답이 맨 앞) / IL = 빈칸 4 + 대답 5(첫째 = 내가 여는 말), 보기 5개
window.DET = window.DET || {};
DET.packs = DET.packs || {};
DET.packs.interactiveReading.items.push(
  {
    key: "mock-bike-repair", lv: 1, genre: "story", min: 8, mock: true,
    p1: [
      "Every Saturday, Mina helps her grandfather at his small bicycle repair shop.",
      "Her job is to [[clean|cleans|cleaned|cleaning|cleaner]] the chains and pump up the flat tires.",
      "At first, she was [[afraid|afraidly|fear|fearing|frighten]] of breaking something expensive.",
      "Her grandfather told her that every mechanic makes [[mistakes|mistake|mistaken|mistaking|mistook]] when learning.",
      "Slowly, Mina learned to [[repair|repairs|repaired|repairing|repairable]] brakes and replace broken lights.",
      "Now she can fix most bikes [[without|within|beside|among|across]] any help."
    ],
    p2: [
      "Last month, a boy from her school brought in a rusty bike that had belonged to his late father.",
      "He wanted to ride it again, but no other shop had been willing to repair such an old model.",
      "Mina and her grandfather spent three weekends searching for the right parts and rebuilding it.",
      "When the boy finally rode the bike down the street, he could not stop smiling.",
      "Mina realized that fixing bikes was really about helping people keep the things they love."
    ],
    ko1: [
      "토요일마다 미나는 할아버지의 작은 자전거 수리점에서 일을 돕는다.",
      "그녀의 일은 체인을 닦고 바람 빠진 타이어에 바람을 넣는 것이다.",
      "처음에 그녀는 비싼 것을 망가뜨릴까 봐 두려웠다.",
      "할아버지는 모든 정비사가 배우는 동안 실수를 한다고 말해 주었다.",
      "미나는 천천히 브레이크를 고치고 깨진 전등을 바꾸는 법을 배웠다.",
      "이제 그녀는 대부분의 자전거를 아무 도움 없이 고칠 수 있다."
    ],
    ko2: [
      "지난달, 같은 학교의 한 남학생이 돌아가신 아버지의 것이었던 녹슨 자전거를 가져왔다.",
      "그는 그 자전거를 다시 타고 싶었지만, 다른 어떤 가게도 그렇게 오래된 모델을 고쳐 주려 하지 않았다.",
      "미나와 할아버지는 맞는 부품을 찾아 자전거를 다시 조립하는 데 세 번의 주말을 썼다.",
      "마침내 그 남학생이 자전거를 타고 거리를 달릴 때, 그는 미소를 멈출 수 없었다.",
      "미나는 자전거를 고치는 일이 사실은 사람들이 아끼는 것을 지키도록 돕는 일이라는 것을 깨달았다."
    ],
    gl: { clean: "닦다, 청소하다", afraid: "두려워하는", mistakes: "실수들", repair: "수리하다", without: "~없이" },
    ctp: { at: 2, wrong: [
      "Mina's favorite color for bicycles has always been bright red.",
      "Bicycles were first invented more than two hundred years ago."
    ], ev: [7, 9], why: "아무도 고쳐 주지 않았다(앞 문장) → 미나와 할아버지가 고쳤다 → 소년이 그 자전거를 탔다(뒤 문장)로 이어져야 해요." },
    hl: [
      { q: "What is Mina's job at the shop?", qko: "가게에서 미나의 일은 무엇인가요?", a: "clean the chains and pump up the flat tires" },
      { q: "Who did the rusty bike belong to before?", qko: "녹슨 자전거는 전에 누구의 것이었나요?", a: "his late father" }
    ],
    idea: { a: "Mina learned that repairing bikes can help people hold on to things that matter to them.", wrong: [
      "Mina's grandfather refused to let her touch expensive bikes.",
      "The boy sold his father's bike because it was too old.",
      "Mina stopped working at the shop after she made a mistake."
    ], ev: [10], why: "마지막 문장이 이야기의 깨달음(아끼는 것을 지키도록 돕는 일)을 말해요." },
    title: { a: "More Than Fixing Bikes", wrong: [
      "How to Choose a New Bicycle",
      "The History of the Bicycle",
      "A Boy Who Lost His Bike",
      "Shopping for Bicycle Parts"
    ], ev: [0, 10], why: "자전거 수리를 배우며 사람을 돕는 의미를 알게 된 미나의 이야기 전체를 담았어요." }
  },
  {
    key: "mock-library-of-things", lv: 1, genre: "info", min: 7, mock: true,
    p1: [
      "Some public libraries now lend more than books.",
      "In a library of things, people can [[borrow|borrows|borrowed|borrowing|borrower]] tools, games, and even sewing machines.",
      "This idea is [[useful|use|usefully|usefulness|user]] for people who need an item only once or twice.",
      "For example, a family may need a ladder to [[paint|paints|painted|painting|painter]] a ceiling.",
      "Buying a new ladder would be [[expensive|expense|expensively|expend|expenses]], and it would take up space at home.",
      "Borrowing one also helps to [[reduce|reduces|reduced|reducing|reduction]] waste, because fewer things are made and thrown away."
    ],
    p2: [
      "Libraries that offer this service usually ask borrowers to return items within one or two weeks.",
      "Staff members check each item when it comes back to make sure it still works safely.",
      "If something is broken, volunteers with repair skills often fix it for free.",
      "Many users say the program has helped them meet neighbors who share similar hobbies.",
      "In this way, a library of things builds a stronger community as well as saving money."
    ],
    ko1: [
      "요즘 몇몇 공공 도서관은 책 말고도 더 많은 것을 빌려준다.",
      "「물건 도서관」에서는 사람들이 공구, 게임, 심지어 재봉틀까지 빌릴 수 있다.",
      "이 아이디어는 어떤 물건이 한두 번만 필요한 사람들에게 유용하다.",
      "예를 들어, 한 가족이 천장을 칠하려고 사다리가 필요할 수 있다.",
      "새 사다리를 사는 것은 비싸고, 집에서 자리도 차지할 것이다.",
      "빌려 쓰는 것은 물건이 덜 만들어지고 덜 버려지기 때문에 쓰레기를 줄이는 데도 도움이 된다."
    ],
    ko2: [
      "이 서비스를 하는 도서관은 보통 빌린 사람에게 1~2주 안에 물건을 돌려 달라고 한다.",
      "직원들은 물건이 돌아올 때마다 여전히 안전하게 작동하는지 하나하나 점검한다.",
      "무언가 고장 나 있으면, 수리 기술이 있는 자원봉사자들이 흔히 무료로 고쳐 준다.",
      "많은 이용자가 이 프로그램 덕분에 비슷한 취미를 가진 이웃을 만났다고 말한다.",
      "이렇게 물건 도서관은 돈을 아낄 뿐 아니라 더 튼튼한 공동체를 만든다."
    ],
    gl: { borrow: "빌리다", useful: "유용한", paint: "칠하다", expensive: "비싼", reduce: "줄이다" },
    ctp: { at: 1, wrong: [
      "Most libraries close early on public holidays.",
      "Ladders come in many different sizes and colors."
    ], ev: [6, 8], why: "물건을 돌려받으면(앞 문장) → 점검하고 → 고장 난 것은 고친다(뒤 문장)의 순서예요." },
    hl: [
      { q: "What can people borrow in a library of things?", qko: "물건 도서관에서 무엇을 빌릴 수 있나요?", a: "tools, games, and even sewing machines" },
      { q: "Who often fixes broken items?", qko: "고장 난 물건은 주로 누가 고치나요?", a: "volunteers with repair skills" }
    ],
    idea: { a: "Lending everyday items at libraries saves money and brings neighbors together.", wrong: [
      "Libraries have stopped lending books in order to lend tools.",
      "People must buy a ladder before they can borrow one.",
      "Broken items can never be returned to the library."
    ], ev: [4, 10], why: "돈을 아끼고(넷째 문장) 이웃을 잇는다(마지막 문장)는 두 내용이 모두 들어 있어요." },
    title: { a: "Borrowing More Than Books", wrong: [
      "How to Paint a Ceiling",
      "Why Libraries Are Closing",
      "The Best Hobbies for Neighbors",
      "Rules for Returning Books Late"
    ], ev: [0, 1], why: "책 말고 물건을 빌려주는 도서관이라는 글 전체의 주제예요." }
  },
  {
    key: "mock-night-market", lv: 2, genre: "story", min: 8, mock: true,
    p1: [
      "Every Friday evening, Daniel helps his aunt run a small dumpling stall at the night market.",
      "At first, he only [[carried|carry|carries|carrying|carrier]] boxes and washed the steamers.",
      "However, one night his aunt felt [[ill|illness|illy|ills|illegal]] and asked him to take [[charge|charged|charging|chargeable|charges]] of the stall.",
      "Daniel was [[nervous|nerve|nervously|nervousness|nerves]] because he had never handled money or spoken to so many customers.",
      "He quickly noticed that a long line made people [[impatient|patient|patience|impatiently|impatience]], so he began preparing orders in advance.",
      "He also wrote the prices on a large sign so that customers could [[decide|decision|decided|decisive|decides]] [[before|after|until|unless|although]] they reached the front."
    ],
    p2: [
      "By the end of the night, the stall had sold out an hour earlier than usual.",
      "When his aunt heard the news, she laughed and said he was a natural businessman.",
      "Daniel, however, was most proud of something else.",
      "An elderly customer had thanked him for being so patient while she counted her coins.",
      "He realized that good service was not only about speed but also about kindness."
    ],
    ko1: [
      "금요일 저녁마다 대니얼은 이모가 야시장에서 작은 만두 가판대를 운영하는 것을 돕는다.",
      "처음에 그는 상자를 나르고 찜기를 씻기만 했다.",
      "그런데 어느 날 밤 이모가 몸이 아파서 그에게 가판대를 맡아 달라고 부탁했다.",
      "대니얼은 돈을 다뤄 본 적도, 그렇게 많은 손님과 이야기해 본 적도 없어서 긴장했다.",
      "그는 줄이 길면 사람들이 조급해한다는 것을 금방 알아차리고, 주문을 미리 준비하기 시작했다.",
      "그는 또 손님들이 앞에 오기 전에 정할 수 있도록 큰 판에 가격을 적었다."
    ],
    ko2: [
      "그날 밤이 끝날 무렵, 가판대는 평소보다 한 시간 일찍 다 팔렸다.",
      "그 소식을 들은 이모는 웃으며 그가 타고난 장사꾼이라고 말했다.",
      "하지만 대니얼이 가장 자랑스러워한 것은 다른 일이었다.",
      "한 할머니 손님이 동전을 세는 동안 참을성 있게 기다려 줘서 고맙다고 말했던 것이다.",
      "그는 좋은 서비스가 빠르기만이 아니라 친절함이기도 하다는 것을 깨달았다."
    ],
    gl: { carried: "날랐다", ill: "아픈", charge: "책임(take charge of = ~을 맡다)", nervous: "긴장한", impatient: "조급한", decide: "정하다", before: "~하기 전에" },
    ctp: { at: 3, wrong: [
      "The night market is famous for its colorful lights and loud music.",
      "Dumplings are usually made with flour, water, and different fillings."
    ], ev: [8, 10], why: "「다른 것이 가장 자랑스러웠다」(앞 문장) 다음에 그 「다른 것」이 무엇인지 나와야 하고, 마지막 문장의 「친절」로 이어져요." },
    hl: [
      { q: "Why was Daniel nervous?", qko: "대니얼은 왜 긴장했나요?", a: "he had never handled money or spoken to so many customers" },
      { q: "What did Daniel write on a large sign?", qko: "대니얼은 큰 판에 무엇을 적었나요?", a: "the prices" }
    ],
    idea: { a: "Daniel discovered that kindness matters as much as speed in serving customers.", wrong: [
      "Daniel's aunt decided to close the stall because she was ill.",
      "Customers complained that the dumplings sold out too early.",
      "Daniel was proud because he earned more money than his aunt."
    ], ev: [9, 10], why: "할머니의 감사(넷째 문장)와 마지막 깨달음이 근거예요. 「돈을 더 벌어서」는 지문에 없어요." },
    title: { a: "A Lesson at the Night Market", wrong: [
      "How to Make Perfect Dumplings",
      "The Busiest Market in the City",
      "Why Lines Make People Angry",
      "Daniel's Plan to Become Rich"
    ], ev: [0, 10], why: "야시장에서 하룻밤 일하며 얻은 깨달음이라는 이야기 전체를 담았어요." }
  },
  {
    key: "mock-why-we-yawn", lv: 2, genre: "info", min: 7, mock: true,
    p1: [
      "Almost every animal with a backbone yawns, from fish to humans.",
      "For a long time, people [[believed|believe|belief|believable|believing]] that yawning brought more oxygen into the body.",
      "However, [[experiments|experiment|experimental|experimented|experimentally]] have shown that breathing extra oxygen does not reduce yawning.",
      "A newer theory [[suggests|suggest|suggestion|suggesting|suggestive]] that yawning helps to cool the brain.",
      "When we yawn, cool air flows in and blood moves [[quickly|quick|quicken|quickness|quickest]] through the head.",
      "This may explain why people tend to yawn [[less|least|fewer|little|lesser]] in very hot [[weather|whether|wetter|weathers|wither]], when the outside air cannot [[cool|cools|cooled|cooling|coolness]] anything down."
    ],
    p2: [
      "Yawning is also famously contagious.",
      "Seeing, hearing, or even reading about a yawn can make a person yawn too.",
      "Studies show that this happens more often between family members and close friends than between strangers.",
      "Some researchers think this pattern is linked to empathy, our ability to share others' feelings.",
      "Even so, scientists admit that many questions about this everyday action remain unanswered."
    ],
    ko1: [
      "물고기부터 사람까지, 등뼈가 있는 거의 모든 동물은 하품을 한다.",
      "오랫동안 사람들은 하품이 몸에 산소를 더 들여온다고 믿었다.",
      "그러나 실험들은 산소를 더 들이마셔도 하품이 줄지 않는다는 것을 보여 주었다.",
      "더 새로운 이론은 하품이 뇌를 식히는 데 도움이 된다고 말한다.",
      "하품을 하면 시원한 공기가 들어오고 피가 머리를 빠르게 지나간다.",
      "이것은 바깥 공기가 아무것도 식혀 주지 못하는 아주 더운 날씨에 사람들이 하품을 덜 하는 까닭을 설명해 줄지도 모른다."
    ],
    ko2: [
      "하품은 옮는 것으로도 유명하다.",
      "하품하는 것을 보거나 듣거나, 심지어 하품에 대해 읽기만 해도 따라 하품을 할 수 있다.",
      "연구에 따르면 이런 일은 낯선 사람 사이보다 가족이나 친한 친구 사이에서 더 자주 일어난다.",
      "일부 연구자들은 이 양상이 다른 사람의 감정을 함께 느끼는 능력인 공감과 관련 있다고 생각한다.",
      "그렇더라도 과학자들은 이 일상적인 행동에 대해 아직 풀리지 않은 질문이 많다고 인정한다."
    ],
    gl: { believed: "믿었다", experiments: "실험들", suggests: "시사하다, 말하다", quickly: "빠르게", less: "덜", weather: "날씨", cool: "식히다" },
    ctp: { at: 2, wrong: [
      "Fish live in both fresh water and salt water.",
      "Hot weather can make it difficult to sleep at night."
    ], ev: [7, 9], why: "하품이 옮는다(앞 문장) → 누구 사이에서 더 잘 옮나 → 그 「양상」이 공감과 관련(뒤 문장)으로 이어져요." },
    hl: [
      { q: "What does the newer theory say yawning does?", qko: "새로운 이론은 하품이 무엇을 한다고 말하나요?", a: "helps to cool the brain" },
      { q: "What is empathy, according to the passage?", qko: "지문에 따르면 공감이란 무엇인가요?", a: "our ability to share others' feelings" }
    ],
    idea: { a: "Yawning may help cool the brain, and catching yawns may be connected to empathy.", wrong: [
      "Scientists have proven that yawning brings extra oxygen to the body.",
      "People yawn more in hot weather because they feel tired.",
      "Only humans and their close relatives are able to yawn."
    ], ev: [3, 9], why: "첫 문단의 「뇌 식히기」 이론과 둘째 문단의 「공감」이 모두 들어 있어요. 산소 이론은 실험으로 부정되었어요." },
    title: { a: "The Mystery Behind a Yawn", wrong: [
      "How to Stay Awake in Class",
      "Animals Without Backbones",
      "Breathing Exercises for Hot Weather",
      "Why Friends Share Secrets"
    ], ev: [0, 10], why: "하품의 까닭에 대한 여러 이론과 아직 남은 질문을 다룬 글이에요." }
  },
  {
    key: "mock-ice-cores", lv: 3, genre: "info", min: 8, mock: true,
    p1: [
      "Deep inside the ice sheets of Antarctica lies a remarkable record of Earth's past climate.",
      "As snow falls year after year, it is [[gradually|gradual|graduate|gradation|gradualism]] pressed into solid ice, trapping tiny [[bubbles|bubble|bubbly|bubbled|bubbling]] of air.",
      "Scientists are able to [[extract|extracts|extraction|extracted|extractive]] long cylinders of this ice, known as cores, by drilling [[thousands|thousand|thousandth|thousandths|thousandfold]] of meters downward.",
      "Each layer can be [[dated|date|dating|dates|datable]] much like the rings of a tree, revealing [[what|which|whom|whose|where]] the climate was like when it formed.",
      "By analyzing the trapped air, researchers can measure how much carbon dioxide was [[present|presently|presence|presenting|presents]] in the ancient [[atmosphere|atmospheric|atmospherically|atmospheres|atmosphered]].",
      "These measurements make it [[possible|possibly|possibility|possess|position]] for scientists to compare today's climate with conditions from hundreds of thousands of years ago."
    ],
    p2: [
      "The records show that carbon dioxide levels and temperatures have risen and fallen together over long periods.",
      "However, the current level of carbon dioxide is higher than at any point found in the oldest cores.",
      "This finding is one reason many scientists are concerned about the speed of modern climate change.",
      "Because ice cores are so valuable, some are stored in special freezers so that future researchers can study them with better tools.",
      "In a sense, these frozen archives allow us to read a history that no human was alive to write."
    ],
    ko1: [
      "남극 빙상 깊은 곳에는 지구의 옛 기후에 대한 놀라운 기록이 놓여 있다.",
      "해마다 눈이 내리면서 눈은 점점 눌려 단단한 얼음이 되고, 그 안에 작은 공기 방울을 가둔다.",
      "과학자들은 수천 미터 아래로 구멍을 뚫어 「코어」라고 불리는 이 얼음의 긴 원기둥을 꺼낼 수 있다.",
      "각 층은 나무의 나이테처럼 연대를 알아낼 수 있어서, 그 층이 생길 때 기후가 어땠는지를 보여 준다.",
      "갇힌 공기를 분석하여 연구자들은 옛 대기에 이산화탄소가 얼마나 있었는지 잴 수 있다.",
      "이 측정값 덕분에 과학자들은 오늘날의 기후를 수십만 년 전의 상태와 비교할 수 있다."
    ],
    ko2: [
      "기록은 이산화탄소 농도와 기온이 오랜 기간에 걸쳐 함께 오르내렸음을 보여 준다.",
      "그러나 현재의 이산화탄소 농도는 가장 오래된 코어에서 발견된 어느 시점보다도 높다.",
      "이 발견은 많은 과학자들이 오늘날 기후 변화의 속도를 걱정하는 한 가지 이유이다.",
      "얼음 코어는 매우 귀하기 때문에, 일부는 미래의 연구자들이 더 나은 도구로 연구할 수 있도록 특수 냉동고에 보관된다.",
      "어떤 의미에서, 이 얼어붙은 기록 보관소는 어떤 사람도 살아서 쓸 수 없었던 역사를 우리가 읽게 해 준다."
    ],
    gl: { gradually: "점점", bubbles: "방울들", extract: "뽑아내다", thousands: "수천", dated: "연대가 매겨진", what: "무엇(what ~ like = 어떠한지)", present: "존재하는", atmosphere: "대기", possible: "가능한" },
    ctp: { at: 1, wrong: [
      "Antarctica is the coldest and windiest continent on Earth.",
      "Tree rings can also show whether a year was wet or dry."
    ], ev: [6, 8], why: "함께 오르내렸다(앞 문장) → However, 지금은 어느 때보다 높다 → 「이 발견」이 걱정의 이유(뒤 문장)로 이어져요." },
    hl: [
      { q: "What is trapped inside the ice as snow is pressed down?", qko: "눈이 눌릴 때 얼음 안에 무엇이 갇히나요?", a: "tiny bubbles of air" },
      { q: "Why are some ice cores stored in special freezers?", qko: "왜 일부 얼음 코어를 특수 냉동고에 보관하나요?", a: "so that future researchers can study them with better tools" }
    ],
    idea: { a: "Ice cores preserve evidence of past climate, which helps scientists judge today's changes.", wrong: [
      "Ice cores show that carbon dioxide levels have never changed in the past.",
      "Scientists drill ice cores mainly to find drinking water in Antarctica.",
      "The oldest ice cores contain more carbon dioxide than the air today."
    ], ev: [0, 5, 8], why: "옛 기후의 기록(첫 문장)으로 오늘과 비교한다(여섯째 문장), 그래서 지금의 변화를 걱정한다(둘째 문단)는 흐름이에요." },
    title: { a: "Reading History in Ice", wrong: [
      "How Snow Turns Into Rain",
      "Life in an Antarctic Research Station",
      "Why Trees Have Rings",
      "Building Better Freezers"
    ], ev: [0, 10], why: "얼음 속에서 지구의 역사를 읽어 낸다는 글 전체를 담았어요(마지막 문장과 같은 뜻)." }
  },
  {
    key: "mock-restorers-choice", lv: 3, genre: "story", min: 8, mock: true,
    p1: [
      "When the old church in Clara's town flooded, its painted ceiling was badly damaged.",
      "Clara, a young art restorer, was [[assigned|assign|assignment|assigning|assigns]] to repair the faded scenes [[above|across|among|along|beneath]] the altar.",
      "Her supervisor [[encouraged|encourage|encouragement|encouraging|courage]] her to make the colors bright and new again, [[since|unless|whereas|although|despite]] visitors would be pleased.",
      "Clara, however, [[hesitated|hesitate|hesitation|hesitant|hesitating]], because adding too much new paint could [[hide|hides|hid|hidden|hiding]] the work of the original artist.",
      "She spent weeks [[studying|study|studied|studies|student]] old photographs and tiny samples of the paint.",
      "In the end, she decided to clean and [[stabilize|stable|stability|stabilized|stabilizing]] the ceiling rather than [[repaint|repainted|repaints|painter|repaintable]] it completely."
    ],
    p2: [
      "When the church reopened, some visitors were surprised that the ceiling still looked old.",
      "A few even complained that the colors were too pale.",
      "Clara invited them to look closely at the faces, where the artist's original brushstrokes were now clearly visible.",
      "Slowly, people began to appreciate that they were seeing the painting as it had been made centuries ago.",
      "Clara learned that respecting the past sometimes means resisting the desire to make everything perfect."
    ],
    ko1: [
      "클라라가 사는 마을의 오래된 교회가 물에 잠겼을 때, 그림이 그려진 천장이 심하게 손상되었다.",
      "젊은 미술 복원가 클라라는 제단 위의 빛바랜 장면들을 고치는 일을 맡았다.",
      "그녀의 상사는 방문객들이 좋아할 테니 색을 다시 밝고 새것처럼 만들라고 권했다.",
      "하지만 클라라는 망설였다. 새 물감을 너무 많이 더하면 원래 화가의 작품을 가려 버릴 수 있었기 때문이다.",
      "그녀는 몇 주 동안 옛 사진들과 아주 작은 물감 표본들을 연구했다.",
      "결국 그녀는 천장을 완전히 다시 칠하는 대신 깨끗이 닦고 더 상하지 않게 안정시키기로 했다."
    ],
    ko2: [
      "교회가 다시 문을 열었을 때, 일부 방문객들은 천장이 여전히 낡아 보여서 놀랐다.",
      "몇몇은 색이 너무 흐리다고 불평하기까지 했다.",
      "클라라는 그들에게 얼굴 부분을 가까이 보라고 권했는데, 그곳에는 이제 화가의 원래 붓 자국이 또렷이 보였다.",
      "사람들은 차츰 자신들이 몇 세기 전 만들어진 그대로의 그림을 보고 있다는 것을 귀하게 여기게 되었다.",
      "클라라는 과거를 존중하는 일이 때로는 모든 것을 완벽하게 만들고 싶은 마음을 참는 것임을 배웠다."
    ],
    gl: { assigned: "맡겨진", above: "~위의", encouraged: "권했다", since: "~이므로", hesitated: "망설였다", hide: "가리다", studying: "연구하는", stabilize: "안정시키다", repaint: "다시 칠하다" },
    ctp: { at: 2, wrong: [
      "The church was built on a hill to protect it from future floods.",
      "Many young artists dream of opening their own galleries."
    ], ev: [7, 9], why: "색이 흐리다는 불평(앞 문장)에 클라라가 원래 붓 자국을 보여 주고 → 사람들이 차츰 그 가치를 알게 된다(뒤 문장)로 이어져요." },
    hl: [
      { q: "What did Clara study for weeks?", qko: "클라라는 몇 주 동안 무엇을 연구했나요?", a: "old photographs and tiny samples of the paint" },
      { q: "What did people realize they were seeing?", qko: "사람들은 자신들이 무엇을 보고 있다고 깨달았나요?", a: "the painting as it had been made centuries ago" }
    ],
    idea: { a: "Clara chose to protect the original artwork even though it disappointed some visitors at first.", wrong: [
      "Clara repainted the ceiling with brighter colors to please visitors.",
      "The supervisor refused to let Clara work on the ceiling.",
      "Visitors immediately loved the ceiling because it looked brand new."
    ], ev: [5, 7, 9], why: "다시 칠하지 않기로 한 결정(여섯째 문장), 처음의 불평(둘째 문단 둘째 문장), 차츰 이해한 사람들(넷째 문장)이 근거예요." },
    title: { a: "The Restorer's Choice", wrong: [
      "How Floods Damage Buildings",
      "A New Ceiling for a New Church",
      "Choosing the Brightest Colors",
      "Famous Painters of the Past"
    ], ev: [5, 10], why: "원작을 지킬지 새로 칠할지 고민한 복원가의 선택이 이야기의 중심이에요." }
  }
);

DET.packs.interactiveListening.items.push(
  {
    key: "mock-class-pet", lv: 1, kind: "peer", topic: "교실 햄스터 주말 돌보기", mock: true, them: { name: "Ellie", sex: "f" },
    scen: [
      "This weekend, you are taking the class hamster home for the first time.",
      "Your classmate Ellie looked after the hamster last weekend.",
      "You are worried because you don't know what the hamster eats.",
      "You meet Ellie in the library after lunch to ask for advice."
    ],
    scenKo: [
      "이번 주말, 당신은 처음으로 반 햄스터를 집에 데려간다.",
      "같은 반 친구 엘리는 지난 주말에 햄스터를 돌봤다.",
      "당신은 햄스터가 무엇을 먹는지 몰라서 걱정이다.",
      "조언을 얻으려고 점심 뒤 도서관에서 엘리를 만난다."
    ],
    lc: [
      { q: "What are you taking home this weekend?", pre: "I am taking home the", a: "class hamster", post: ".", ko: "나는 반 햄스터를 집에 데려간다." },
      { q: "When did Ellie look after the hamster?", pre: "She looked after it", a: "last weekend", post: ".", ko: "그녀는 지난 주말에 그것을 돌봤다." },
      { q: "What don't you know?", pre: "I don't know what the hamster", a: "eats", post: ".", ko: "나는 햄스터가 무엇을 먹는지 모른다." },
      { q: "Where do you meet Ellie?", pre: "I meet her in the", a: "library", post: " after lunch.", ko: "나는 점심 뒤 도서관에서 그녀를 만난다." }
    ],
    talk: [
      { open: true, opts: ["Hi, Ellie! Can I ask you about taking care of the class hamster?", "Hi, Ellie. I don't want to take the hamster home.", "Ellie, have you finished your science report?", "Hey! Is the library open on Sundays?", "Hi, Ellie! Would you like some advice about feeding the class hamster?"],
        oko: "안녕, 엘리! 반 햄스터 돌보는 것에 대해 물어봐도 돼?", why: "조언을 구하러 온 목적(햄스터 돌보기)으로 대화를 열어요." },
      { t: "Of course! Is it your turn this weekend?", ko: "물론이지! 이번 주말이 네 차례야?",
        opts: ["Yes, and I'm not sure what to feed it.", "No, I took it home last month.", "I usually go shopping on weekends.", "The library is very quiet today.", "No, I took the hamster home last weekend, so it's your turn."],
        oko: "응, 그런데 뭘 먹여야 할지 잘 모르겠어.", why: "차례가 맞다고 답하며 걱정(먹이)을 꺼내요." },
      { t: "Don't worry. Just give it a spoonful of seeds and a small piece of carrot every evening.", ko: "걱정 마. 매일 저녁 씨앗 한 숟가락이랑 당근 작은 조각 하나만 주면 돼.",
        opts: ["That sounds easy. Does it need anything else?", "Carrots are orange because of the sun.", "That sounds hard. Where can I buy a whole pizza every evening?", "My spoon is in the kitchen.", "Every evening is too often for me to eat."],
        oko: "쉽네. 다른 건 더 필요 없어?", why: "먹이 설명을 듣고 더 필요한 것이 있는지 물어요." },
      { t: "Make sure its water bottle is full, and keep the cage away from the window.", ko: "물병이 가득 차 있는지 확인하고, 우리를 창문에서 멀리 둬.",
        opts: ["Good tip. Is that because it gets too cold or too sunny there?", "I don't have any windows at home.", "Water bottles are bad for the environment.", "Can you carry the cage to my house?", "Good tip. I'll put the cage right next to the window so it can see outside."],
        oko: "좋은 팁이다. 거기가 너무 춥거나 햇볕이 강해서 그런 거야?", why: "조언을 받아들이며 그 까닭을 물어 대화를 이어 가요." },
      { t: "Exactly. Hamsters don't like sudden changes in temperature.", ko: "맞아. 햄스터는 갑작스러운 온도 변화를 싫어하거든.",
        opts: ["Thanks, Ellie. I feel much more confident now.", "Then I'll keep it in the freezer.", "Temperature is measured in degrees.", "Sorry, I wasn't listening at all.", "I think hamsters should live in the library."],
        oko: "고마워, 엘리. 이제 훨씬 자신 있어.", why: "설명을 듣고 고마움을 표하며 대화를 마무리해요." }
    ],
    end: { t: "You're welcome! Send me a picture of it this weekend.", ko: "천만에! 주말에 햄스터 사진 보내 줘." },
    sum: {
      model: "In this conversation, I asked my classmate Ellie for advice because I am taking care of the class hamster this weekend for the first time. She explained that I should give it some seeds and a small piece of carrot each evening and keep its water bottle full. She also told me to keep the cage away from the window, since hamsters dislike sudden temperature changes, so now I feel ready.",
      ko: "이 대화에서 나는 이번 주말 처음으로 반 햄스터를 돌보게 되어 같은 반 친구 엘리에게 조언을 구했다. 엘리는 매일 저녁 씨앗과 당근 작은 조각을 주고 물병을 가득 채워 두라고 설명했다. 또 햄스터는 갑작스러운 온도 변화를 싫어하니 우리를 창문에서 멀리 두라고 알려 주어서, 이제 나는 준비가 되었다고 느낀다.",
      keys: [
        { k: ["hamster"], ko: "반 햄스터 돌보기" },
        { k: ["seeds", "seed", "carrot"], ko: "씨앗·당근 먹이" },
        { k: ["water"], ko: "물병 채우기" },
        { k: ["window"], ko: "창문에서 멀리" },
        { k: ["temperature", "cold", "changes"], ko: "온도 변화" }
      ]
    }
  },
  {
    key: "mock-presentation-date", lv: 1, kind: "prof", topic: "발표 날짜 바꾸기", mock: true, them: { name: "Professor Grant", sex: "m" },
    scen: [
      "You are supposed to give a presentation in your biology class next Friday.",
      "However, your sister is getting married on that day in another city.",
      "You want to ask if you can present on a different day.",
      "You visit Professor Grant during his office hours on Tuesday."
    ],
    scenKo: [
      "당신은 다음 주 금요일 생물학 수업에서 발표를 하기로 되어 있다.",
      "그런데 그날 언니(누나)가 다른 도시에서 결혼식을 올린다.",
      "당신은 다른 날 발표할 수 있는지 묻고 싶다.",
      "화요일 면담 시간에 그랜트 교수님을 찾아간다."
    ],
    lc: [
      { q: "In which class do you have a presentation?", pre: "I have a presentation in my", a: "biology class", post: ".", ko: "나는 생물학 수업에서 발표가 있다." },
      { q: "Why can't you present on Friday?", pre: "My sister is", a: "getting married", post: " on that day.", ko: "그날 언니가 결혼한다." },
      { q: "What do you want to ask?", pre: "I want to present on a", a: "different day", post: ".", ko: "나는 다른 날 발표하고 싶다." },
      { q: "When do you visit Professor Grant?", pre: "I visit him during his", a: "office hours", post: " on Tuesday.", ko: "나는 화요일 면담 시간에 교수님을 찾아간다." }
    ],
    talk: [
      { open: true, opts: ["Good afternoon, Professor Grant. Do you have a moment to talk about my presentation?", "Hello, Professor. I don't think presentations are useful.", "Professor Grant, where is the cafeteria?", "Hi! Can you give me the answers to the next test?", "Good afternoon, Professor Grant. I'm here to give my biology presentation a few days early."],
        oko: "안녕하세요, 그랜트 교수님. 제 발표에 대해 잠깐 말씀 나눌 수 있을까요?", why: "교수님께 예의 있게 용건(발표)을 밝히며 대화를 열어요." },
      { t: "Of course. You're scheduled for next Friday, right?", ko: "그럼요. 다음 주 금요일로 잡혀 있죠?",
        opts: ["Yes, but my sister's wedding is on that day. Could I present on another day?", "No, I'm scheduled for last Friday.", "Fridays are my favorite day of the week.", "Yes, and my sister is coming to class that day to watch me give my presentation.", "My sister is studying biology too."],
        oko: "네, 그런데 그날 언니 결혼식이 있어요. 다른 날 발표해도 될까요?", why: "일정을 확인해 주신 데 답하며 사정과 부탁을 말해요." },
      { t: "Congratulations to your sister! I could move you to the following Monday or Wednesday.", ko: "언니 결혼 축하해요! 그다음 월요일이나 수요일로 옮겨 줄 수 있어요.",
        opts: ["Thank you! Wednesday would give me more time to prepare.", "I don't like Mondays or Wednesdays.", "My sister will give the presentation for me.", "Can we have the wedding in class instead?", "Thank you! Friday would be perfect, because the wedding is on Wednesday."],
        oko: "감사합니다! 수요일이면 준비할 시간이 더 생겨요.", why: "제안에 감사하며 두 날 중 하나를 이유와 함께 골라요." },
      { t: "Wednesday it is. Just remember the slides are due the day before.", ko: "수요일로 하죠. 슬라이드는 그 전날까지 내야 한다는 것만 기억하세요.",
        opts: ["I'll send them to you by Tuesday evening.", "I don't think I need any slides.", "Tuesday is the day after Wednesday.", "Can you make the slides for me?", "I'll send them to you on Thursday, after I present."],
        oko: "화요일 저녁까지 보내 드릴게요.", why: "마감(전날)에 맞춰 언제 보낼지 약속해요." },
      { t: "Perfect. I hope the wedding goes well.", ko: "좋아요. 결혼식 잘 치르길 바라요.",
        opts: ["Thank you so much for understanding, Professor.", "Weddings are usually very expensive.", "I hope your wedding goes well, too.", "Why are you talking about the wedding?", "I'll tell my sister to call you."],
        oko: "이해해 주셔서 정말 감사합니다, 교수님.", why: "배려에 감사하며 대화를 마무리해요." }
    ],
    end: { t: "My pleasure. See you in class.", ko: "천만에요. 수업 때 봐요." },
    sum: {
      model: "In this conversation, I visited Professor Grant because my biology presentation was scheduled for the same Friday as my sister's wedding. He kindly offered to move it to the following Monday or Wednesday, and I chose Wednesday so that I would have more time to get ready. He reminded me that the slides must be submitted a day early, so I promised to send them by Tuesday evening.",
      ko: "이 대화에서 나는 생물학 발표가 언니 결혼식과 같은 금요일로 잡혀 있어서 그랜트 교수님을 찾아갔다. 교수님은 친절하게 그다음 월요일이나 수요일로 옮겨 주겠다고 하셨고, 나는 준비할 시간이 더 생기도록 수요일을 골랐다. 교수님이 슬라이드는 하루 전에 내야 한다고 일러 주셔서, 나는 화요일 저녁까지 보내겠다고 약속했다.",
      keys: [
        { k: ["presentation", "present"], ko: "생물학 발표" },
        { k: ["wedding", "married"], ko: "언니 결혼식" },
        { k: ["wednesday"], ko: "수요일로 옮김" },
        { k: ["slides"], ko: "슬라이드" },
        { k: ["tuesday", "day before", "a day early"], ko: "전날까지 제출" }
      ]
    }
  },
  {
    key: "mock-roommate-noise", lv: 2, kind: "peer", topic: "룸메이트와 소음 이야기", mock: true, them: { name: "Sam", sex: "m" },
    scen: [
      "You share a dormitory room with a student named Sam.",
      "Recently, Sam has been playing music late at night while you are trying to sleep.",
      "You have an important exam on Thursday morning, and you have been feeling exhausted.",
      "You decide to talk to Sam politely when he comes back from basketball practice."
    ],
    scenKo: [
      "당신은 샘이라는 학생과 기숙사 방을 함께 쓴다.",
      "최근 샘은 당신이 자려고 할 때 밤늦게 음악을 틀고 있다.",
      "당신은 목요일 아침에 중요한 시험이 있고, 계속 몹시 피곤하다.",
      "샘이 농구 연습을 마치고 돌아오면 정중하게 이야기하기로 한다."
    ],
    lc: [
      { q: "What do you share with Sam?", pre: "I share a", a: "dormitory room", post: " with him.", ko: "나는 그와 기숙사 방을 함께 쓴다." },
      { q: "What has Sam been doing late at night?", pre: "He has been", a: "playing music", post: " late at night.", ko: "그는 밤늦게 음악을 틀고 있다." },
      { q: "When is your important exam?", pre: "My exam is on", a: "Thursday morning", post: ".", ko: "내 시험은 목요일 아침이다." },
      { q: "Where is Sam coming back from?", pre: "He is coming back from", a: "basketball practice", post: ".", ko: "그는 농구 연습에서 돌아오는 중이다." }
    ],
    talk: [
      { open: true, opts: ["Hey, Sam. Do you have a minute? There's something I'd like to talk about.", "Sam, your music is terrible and you need to stop.", "Hey, Sam. I'm sorry that my music kept you awake last night. I'll turn it down.", "Sam, can I borrow your basketball shoes?", "Hi, Sam. I'm moving to another room tomorrow."],
        oko: "샘, 잠깐 시간 돼? 얘기하고 싶은 게 있어.", why: "불편한 이야기일수록 먼저 정중하게 시간을 청하며 대화를 열어요." },
      { t: "Sure, what's up? You look a bit tired.", ko: "그럼, 무슨 일이야? 좀 피곤해 보이네.",
        opts: ["I am, actually. The music late at night has been making it hard for me to sleep.", "No, I'm not tired at all. I sleep twelve hours a day.", "I'm tired because basketball is a boring sport.", "You look tired, too. Let's play music.", "I'm fine. I always sleep well, because you're so quiet when you come back at night."],
        oko: "사실 그래. 밤늦게 음악 소리 때문에 잠들기가 힘들었어.", why: "피곤해 보인다는 말을 받아 문제(늦은 밤 음악)를 솔직하지만 부드럽게 말해요." },
      { t: "Oh, I had no idea. I've been listening to music while I study at night.", ko: "아, 전혀 몰랐어. 밤에 공부하면서 음악을 들었거든.",
        opts: ["I understand. Would you mind using headphones after eleven?", "Studying at night is always a bad idea.", "Then you should stop studying completely.", "I don't mind it at all. Could you play it a little louder after eleven?", "Music helps plants grow faster."],
        oko: "이해해. 11시 이후에는 헤드폰을 써 줄 수 있을까?", why: "상대 사정을 인정하고 구체적인 해결책(시간·헤드폰)을 부탁해요." },
      { t: "That's fair. My headphones are broken, though, so I'll buy new ones this weekend.", ko: "그럴 만하네. 그런데 헤드폰이 고장 나서 이번 주말에 새로 살게.",
        opts: ["Thanks. Until then, could you keep the volume low? My exam is on Thursday.", "This weekend is too late. Buy them right now.", "I don't care about your headphones.", "Great. Then you can play your music out loud until the weekend. My exam is next month.", "Broken headphones can still work if you shake them."],
        oko: "고마워. 그때까지는 소리를 작게 해 줄래? 목요일에 시험이 있거든.", why: "주말 전까지의 해결책을 까닭(목요일 시험)과 함께 부탁해요." },
      { t: "Of course. Good luck on your exam, and tell me if anything else bothers you.", ko: "물론이지. 시험 잘 봐, 그리고 다른 불편한 게 있으면 말해 줘.",
        opts: ["Thanks, Sam. I really appreciate you being so understanding.", "Everything about you bothers me.", "I don't need luck because I'm very smart.", "Let's talk about this again next year.", "Exams are not important to me."],
        oko: "고마워, 샘. 이렇게 이해해 줘서 정말 고마워.", why: "상대의 배려에 감사하며 좋은 관계로 마무리해요." }
    ],
    end: { t: "No problem. That's what roommates are for.", ko: "별말을. 룸메이트가 괜히 있는 게 아니잖아." },
    sum: {
      model: "In this conversation, I spoke politely to my roommate Sam because his late-night music had been keeping me awake before an important exam on Thursday. He said he had not realized it and explained that he listens to music while studying at night. Since his headphones are broken, he agreed to buy new ones this weekend and to keep the volume low until then.",
      ko: "이 대화에서 나는 목요일 중요한 시험을 앞두고 룸메이트 샘의 늦은 밤 음악 때문에 잠을 못 자서 그에게 정중하게 이야기했다. 샘은 그런 줄 몰랐다며 밤에 공부하면서 음악을 듣는다고 설명했다. 헤드폰이 고장 나 있어서, 그는 이번 주말에 새 헤드폰을 사고 그때까지 소리를 작게 하기로 했다.",
      keys: [
        { k: ["roommate", "sam"], ko: "룸메이트 샘" },
        { k: ["music"], ko: "늦은 밤 음악" },
        { k: ["exam", "thursday"], ko: "목요일 시험" },
        { k: ["headphones"], ko: "헤드폰 사기" },
        { k: ["volume", "low", "quiet"], ko: "소리 줄이기" }
      ]
    }
  },
  {
    key: "mock-research-topic", lv: 2, kind: "prof", topic: "너무 넓은 연구 주제 좁히기", mock: true, them: { name: "Professor Diaz", sex: "f" },
    scen: [
      "You are writing a research paper for your environmental science course.",
      "You chose the topic of plastic pollution in the ocean.",
      "Your professor wrote a comment saying that your topic is too broad.",
      "You go to Professor Diaz's office to ask how you can make it more focused."
    ],
    scenKo: [
      "당신은 환경과학 수업의 연구 보고서를 쓰고 있다.",
      "당신은 바다의 플라스틱 오염을 주제로 골랐다.",
      "교수님은 주제가 너무 넓다는 의견을 적어 주셨다.",
      "주제를 어떻게 더 좁힐 수 있는지 묻기 위해 디아즈 교수님 연구실로 간다."
    ],
    lc: [
      { q: "For which course are you writing a paper?", pre: "I am writing a paper for my", a: "environmental science", post: " course.", ko: "나는 환경과학 수업의 보고서를 쓰고 있다." },
      { q: "What topic did you choose?", pre: "I chose the topic of", a: "plastic pollution", post: " in the ocean.", ko: "나는 바다의 플라스틱 오염을 주제로 골랐다." },
      { q: "What did the professor's comment say?", pre: "She said my topic is", a: "too broad", post: ".", ko: "교수님은 내 주제가 너무 넓다고 했다." },
      { q: "What do you want your topic to be?", pre: "I want to make it more", a: "focused", post: ".", ko: "나는 주제를 더 좁히고 싶다." }
    ],
    talk: [
      { open: true, opts: ["Excuse me, Professor Diaz. Could I ask you about the comment on my research topic?", "Excuse me, Professor Diaz. You wrote that my topic was too narrow. Should I make it broader?", "Hello, Professor. Is the ocean really that big?", "Excuse me, can you write my research paper for me?", "Hi, Professor. I've decided to drop your course."],
        oko: "실례합니다, 디아즈 교수님. 제 연구 주제에 남기신 의견에 대해 여쭤봐도 될까요?", why: "교수님의 의견에 대해 배우려는 자세로 정중히 대화를 열어요." },
      { t: "Yes, of course. Plastic pollution is important, but it's a huge subject for a ten-page paper.", ko: "그럼요. 플라스틱 오염은 중요하지만, 10쪽짜리 보고서로는 너무 큰 주제예요.",
        opts: ["I see. Do you think I should focus on one type of plastic or one area?", "Then I'll write a hundred pages instead.", "Plastic is used to make many useful products.", "I see. Then I should write about every kind of pollution in all of the world's oceans.", "I'm not interested in plastic anymore."],
        oko: "그렇군요. 플라스틱 한 종류나 한 지역에 집중해야 할까요?", why: "지적을 받아들이고 좁히는 방향(종류나 지역)을 구체적으로 물어요." },
      { t: "Either could work. For example, you could look only at microplastics in coastal fish.", ko: "둘 다 괜찮아요. 예를 들어 연안 물고기 속의 미세플라스틱만 다룰 수 있겠죠.",
        opts: ["That's interesting. Our city is near the coast, so I could use local research.", "I don't like eating fish.", "Microplastics are too small to see, so they don't matter.", "That won't work, because our city is far from the coast and there is no local research.", "Can I write about something completely different?"],
        oko: "흥미롭네요. 우리 도시가 바닷가 근처라 지역 연구 자료를 쓸 수 있겠어요.", why: "제안을 발전시켜 내 상황(바닷가 도시)과 연결해요." },
      { t: "Excellent idea. The university library has several reports on our local fishing industry.", ko: "아주 좋은 생각이에요. 대학 도서관에 우리 지역 어업에 관한 보고서가 몇 개 있어요.",
        opts: ["Great. I'll look for them this week and send you a revised outline.", "I prefer to use only social media posts.", "The library is closed for the whole semester.", "Fishing is a very old industry.", "I'll wait until the night before the deadline."],
        oko: "좋아요. 이번 주에 찾아보고 고친 개요를 보내 드릴게요.", why: "자료 안내를 받고 다음 할 일(자료 찾기·개요 제출)을 약속해요." },
      { t: "That would be perfect. I'm happy to give you feedback before you start writing.", ko: "그러면 딱 좋겠어요. 쓰기 시작하기 전에 기꺼이 의견을 줄게요.",
        opts: ["Thank you, Professor. This really helps me know where to start.", "I don't need any more feedback.", "Feedback is usually given after writing.", "Can you also give feedback to my friends?", "Thank you, but I finished writing the whole paper before I came here."],
        oko: "감사합니다, 교수님. 어디서부터 시작할지 정말 알게 됐어요.", why: "도움에 감사하며 대화를 마무리해요." }
    ],
    end: { t: "You're welcome. I look forward to reading your outline.", ko: "천만에요. 개요를 기대할게요." },
    sum: {
      model: "In this conversation, I asked Professor Diaz how to narrow down my environmental science research topic, which she had said was too broad for a ten-page paper. She suggested focusing on something specific, such as microplastics found in coastal fish, and I realized I could use research about our own coastal city. She pointed me to library reports on the local fishing industry, so I plan to send her a revised outline this week.",
      ko: "이 대화에서 나는 10쪽 보고서로는 너무 넓다고 하신 환경과학 연구 주제를 어떻게 좁힐지 디아즈 교수님께 여쭈었다. 교수님은 연안 물고기 속 미세플라스틱처럼 구체적인 것에 집중하라고 제안하셨고, 나는 우리 바닷가 도시에 관한 연구를 쓸 수 있겠다고 생각했다. 교수님이 지역 어업에 관한 도서관 보고서를 알려 주셔서, 나는 이번 주에 고친 개요를 보내 드릴 계획이다.",
      keys: [
        { k: ["broad", "narrow", "focus", "focused"], ko: "주제가 넓음 → 좁히기" },
        { k: ["microplastics", "microplastic"], ko: "미세플라스틱" },
        { k: ["fish", "coastal", "coast"], ko: "연안 물고기·지역" },
        { k: ["library", "reports"], ko: "도서관 보고서" },
        { k: ["outline"], ko: "고친 개요 보내기" }
      ]
    }
  },
  {
    key: "mock-reference-letter", lv: 3, kind: "prof", topic: "인턴십 추천서 부탁", mock: true, them: { name: "Professor Kim", sex: "f" },
    scen: [
      "You are applying for a summer internship at a government environmental agency.",
      "The application requires a reference letter from a professor who knows your work well.",
      "You took Professor Kim's statistics seminar last semester and earned one of the highest grades.",
      "The deadline is in ten days, so you visit her to ask whether she would be willing to write one."
    ],
    scenKo: [
      "당신은 정부 환경 기관의 여름 인턴십에 지원하고 있다.",
      "지원서에는 당신의 활동을 잘 아는 교수의 추천서가 필요하다.",
      "당신은 지난 학기 김 교수님의 통계 세미나를 들었고, 가장 높은 성적 가운데 하나를 받았다.",
      "마감이 열흘 남아서, 추천서를 써 주실 수 있는지 여쭤보러 교수님을 찾아간다."
    ],
    lc: [
      { q: "Where are you applying for an internship?", pre: "I am applying to a government", a: "environmental agency", post: ".", ko: "나는 정부 환경 기관에 지원하고 있다." },
      { q: "What does the application require?", pre: "It requires a", a: "reference letter", post: " from a professor.", ko: "추천서가 필요하다." },
      { q: "Which class did you take with Professor Kim?", pre: "I took her", a: "statistics seminar", post: " last semester.", ko: "나는 지난 학기 교수님의 통계 세미나를 들었다." },
      { q: "When is the deadline?", pre: "The deadline is in", a: "ten days", post: ".", ko: "마감은 열흘 뒤다." }
    ],
    talk: [
      { open: true, opts: ["Hello, Professor Kim. I was in your statistics seminar last semester. Could I ask you a favor?", "Professor Kim, you have to write a letter for me by tomorrow.", "Hi, Professor. Do you remember what grade you gave everyone?", "Hello, Professor Kim. I'd like to take your statistics seminar next semester. Is it a difficult course?", "Professor Kim, I'm here to complain about my grade."],
        oko: "안녕하세요, 김 교수님. 지난 학기 통계 세미나를 들은 학생인데요. 부탁을 하나 드려도 될까요?", why: "자신이 누구인지 밝히고 부탁이 있음을 정중하게 알리며 대화를 열어요." },
      { t: "Of course, I remember you. Your final project on air quality data was excellent. What can I do for you?", ko: "그럼요, 기억해요. 대기질 데이터에 관한 기말 프로젝트가 훌륭했죠. 무엇을 도와줄까요?",
        opts: ["Thank you. I'm applying for an internship at an environmental agency, and I was wondering if you could write me a reference letter.", "I want you to change my final grade.", "Air quality is getting worse every year.", "I didn't actually do that project myself.", "Could you tell me what an internship is?"],
        oko: "감사합니다. 환경 기관 인턴십에 지원하는데, 추천서를 써 주실 수 있을지 여쭤보고 싶었어요.", why: "칭찬에 감사하고, 구체적인 용건(인턴십 추천서)을 공손하게 부탁해요." },
      { t: "I'd be glad to. When is the deadline, and is there anything you'd like me to emphasize?", ko: "기꺼이요. 마감이 언제고, 특히 강조했으면 하는 게 있나요?",
        opts: ["The deadline is in ten days. If possible, could you mention my skills in analyzing data?", "The deadline was ten days ago, but I still hope that you can write about my interest in movies.", "Please write that I am the best student in the world.", "I'd like you to emphasize my favorite movies.", "I don't know. Just write anything you like."],
        oko: "마감은 열흘 뒤예요. 가능하시면 데이터 분석 능력을 언급해 주실 수 있을까요?", why: "두 질문(마감·강조점)에 모두 구체적으로 답해요." },
      { t: "That makes sense. It would help me if you sent me your résumé and a short description of the internship.", ko: "그렇군요. 이력서와 인턴십에 대한 짧은 설명을 보내 주면 도움이 되겠어요.",
        opts: ["Certainly. I'll email both to you by tomorrow evening.", "I don't have a résumé, and I won't make one.", "You can find everything about me online.", "Why do you need to know about the internship?", "Certainly. I'll send you both of them after the deadline has passed."],
        oko: "물론이죠. 내일 저녁까지 둘 다 이메일로 보내 드릴게요.", why: "요청받은 자료를 언제까지 보낼지 분명히 약속해요." },
      { t: "Wonderful. I'll have the letter ready a few days before the deadline.", ko: "좋아요. 마감 며칠 전까지 추천서를 준비해 둘게요.",
        opts: ["I really appreciate your time and support, Professor Kim.", "A few days is too long. I need it today.", "Thank you, but I need the letter a few days after the deadline.", "Please don't forget, because you are usually late.", "I hope the internship is not too difficult for you."],
        oko: "시간 내어 도와주셔서 정말 감사합니다, 김 교수님.", why: "시간과 도움에 감사하며 정중하게 마무리해요." }
    ],
    end: { t: "It's my pleasure. Good luck with your application.", ko: "제 기쁨이에요. 지원 잘 되길 바라요." },
    sum: {
      model: "In this conversation, I asked Professor Kim, whose statistics seminar I took last semester, to write a reference letter for my summer internship application at a government environmental agency. She remembered my final project on air quality and gladly agreed, asking about the deadline and what to emphasize, so I told her it was in ten days and mentioned my data analysis skills. She requested my résumé and an internship description, which I promised to email by tomorrow evening.",
      ko: "이 대화에서 나는 지난 학기 통계 세미나를 들은 김 교수님께 정부 환경 기관 여름 인턴십 지원을 위한 추천서를 부탁드렸다. 교수님은 대기질에 관한 내 기말 프로젝트를 기억하시고 기꺼이 승낙하시며 마감과 강조할 점을 물으셨고, 나는 열흘 뒤가 마감이라 말씀드리고 데이터 분석 능력을 언급해 달라고 했다. 교수님이 이력서와 인턴십 설명을 요청하셔서, 나는 내일 저녁까지 이메일로 보내겠다고 약속했다.",
      keys: [
        { k: ["reference", "letter", "recommendation"], ko: "추천서 부탁" },
        { k: ["internship", "agency"], ko: "환경 기관 인턴십" },
        { k: ["ten days", "deadline"], ko: "열흘 뒤 마감" },
        { k: ["data", "analysis", "analyzing"], ko: "데이터 분석 강조" },
        { k: ["resume", "résumé", "email"], ko: "이력서 보내기" }
      ]
    }
  },
  {
    key: "mock-club-budget", lv: 3, kind: "peer", topic: "토론 동아리 예산 삭감", mock: true, them: { name: "Maya", sex: "f" },
    scen: [
      "You are the treasurer of your school's debate club.",
      "The student council has just announced that the club's budget will be cut in half.",
      "Without enough money, the team may not be able to travel to a national competition in April.",
      "You meet Maya, the club president, to discuss possible solutions before the next meeting."
    ],
    scenKo: [
      "당신은 학교 토론 동아리의 회계 담당이다.",
      "학생회가 방금 동아리 예산을 절반으로 줄인다고 발표했다.",
      "돈이 모자라면 팀은 4월 전국 대회에 가지 못할 수도 있다.",
      "다음 모임 전에 해결 방법을 의논하려고 동아리 회장 마야를 만난다."
    ],
    lc: [
      { q: "What is your role in the debate club?", pre: "I am the", a: "treasurer", post: " of the club.", ko: "나는 동아리 회계 담당이다." },
      { q: "What will happen to the club's budget?", pre: "It will be", a: "cut in half", post: ".", ko: "예산이 절반으로 줄어든다." },
      { q: "Where may the team be unable to travel?", pre: "We may not travel to a", a: "national competition", post: " in April.", ko: "우리는 4월 전국 대회에 가지 못할 수도 있다." },
      { q: "Who is Maya?", pre: "Maya is the club", a: "president", post: ".", ko: "마야는 동아리 회장이다." }
    ],
    talk: [
      { open: true, opts: ["Hi, Maya. Have you heard about the budget cut? I think we need a plan before the meeting.", "Hi, Maya. Did you hear that our budget will be doubled? Let's plan how to spend the extra money.", "Hi, Maya. Did you watch the debate on TV last night?", "Maya, I want to quit being treasurer right now.", "Hey, Maya. Let's cancel the debate club."],
        oko: "안녕, 마야. 예산 삭감 소식 들었어? 모임 전에 계획이 필요할 것 같아.", why: "문제(예산 삭감)를 함께 꺼내며 협력하는 태도로 대화를 열어요." },
      { t: "I just found out. I'm worried we won't be able to afford the trip to the national competition.", ko: "방금 알았어. 전국 대회에 갈 비용을 못 댈까 봐 걱정이야.",
        opts: ["Me too. I checked the numbers, and we're short about half of the travel costs.", "Don't worry, the competition isn't important anyway.", "Then let's travel to a different country.", "I didn't check anything because math is boring.", "Don't worry. I checked the numbers, and we have more than enough money for the whole trip."],
        oko: "나도 그래. 계산해 봤는데 여행 경비의 절반 정도가 모자라.", why: "걱정에 공감하고, 회계 담당으로서 구체적인 사실(얼마 모자라는지)을 더해요." },
      { t: "Half is a lot. Do you have any ideas for raising money?", ko: "절반이면 많네. 돈을 모을 아이디어 있어?",
        opts: ["We could hold a public debate night and charge a small entrance fee.", "We could ask the teachers to pay for everything.", "I think raising money is impossible for students.", "Let's just borrow money and never pay it back.", "I have no ideas, so you should decide."],
        oko: "공개 토론의 밤을 열고 입장료를 조금 받을 수 있을 거야.", why: "질문에 실현할 수 있는 구체적인 방법으로 답해요." },
      { t: "That's clever—it would also show people what our club does. But would it be enough?", ko: "좋은 생각이다. 우리 동아리가 뭘 하는지도 보여 줄 수 있고. 그런데 그걸로 충분할까?",
        opts: ["Probably not alone, so we could also ask local businesses to sponsor us.", "Yes, one debate night will easily pay for everything, so we don't need any other ideas.", "It doesn't matter whether it's enough or not.", "People don't like watching debates, so forget it.", "We should spend the money on new uniforms first."],
        oko: "그것만으로는 아마 부족할 테니, 지역 가게들에 후원을 부탁할 수도 있어.", why: "한계를 인정하고 두 번째 방법(지역 업체 후원)을 보태요." },
      { t: "Great. Let's present both ideas at the meeting and ask members to volunteer.", ko: "좋아. 모임에서 두 아이디어를 발표하고 회원들에게 자원해 달라고 하자.",
        opts: ["Sounds good. I'll prepare a simple budget plan to show everyone.", "I'd rather not tell the members anything.", "Volunteering is only for adults.", "Let's present the ideas next year instead.", "Sounds good. You can present them alone, and I'll tell the members not to volunteer."],
        oko: "좋아. 모두에게 보여 줄 간단한 예산 계획을 준비할게.", why: "결정에 동의하고, 회계 담당으로서 맡을 일을 말하며 마무리해요." }
    ],
    end: { t: "Perfect. With a clear plan, I'm sure the members will help.", ko: "완벽해. 분명한 계획이 있으면 회원들도 분명 도와줄 거야." },
    sum: {
      model: "In this conversation, I talked with Maya, the debate club president, after the student council cut our budget in half, which put our trip to the national competition in April at risk. As treasurer, I explained that we were missing about half of the travel costs and suggested holding a public debate night with a small entrance fee. Because that might not be enough, we also decided to ask local businesses for sponsorship, and I will prepare a budget plan for the meeting.",
      ko: "이 대화에서 나는 학생회가 예산을 절반으로 줄여 4월 전국 대회 참가가 어려워진 뒤 토론 동아리 회장 마야와 이야기했다. 회계 담당인 나는 여행 경비의 절반 정도가 모자란다고 설명하고, 입장료를 조금 받는 공개 토론의 밤을 제안했다. 그것만으로는 부족할 수 있어 지역 업체에 후원도 부탁하기로 했고, 나는 모임을 위해 예산 계획을 준비할 것이다.",
      keys: [
        { k: ["budget", "cut", "half"], ko: "예산 절반 삭감" },
        { k: ["competition", "national", "trip"], ko: "전국 대회 참가" },
        { k: ["debate night", "entrance fee", "event"], ko: "공개 토론의 밤·입장료" },
        { k: ["businesses", "sponsor", "sponsorship"], ko: "지역 업체 후원" },
        { k: ["plan", "meeting"], ko: "예산 계획·모임 발표" }
      ]
    }
  }
);
