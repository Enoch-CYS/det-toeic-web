// Interactive Reading 문제은행 3판(2026-12-22, DET 문제 늘리기 2판) — Claude가 새로 지은 18세트(교재·공식 연습 시험 문제 아님).
//  훈련용 12(난이도마다 4) + 모의고사 전용 6(mock: true, 난이도마다 2). 모양은 1판(interactive-reading.js) 머리말과 같음.
//  빈칸 = 쉬움 5 · 보통 7 · 어려움 9, 보기 5개(정답이 맨 앞). 정보글 7분 · 이야기 8분.
//  1판 배열에 push하므로 lazy.js GROUPS의 sets 묶음에서 interactive-reading.js 뒤에 읽습니다.
//  fresh = 「새 문항」 표시를 붙일 key(관리자가 「검수 끝」을 누르면 그 기기에서 표시가 사라짐, 기기 설정 irChecked).
window.DET = window.DET || {};
DET.packs = DET.packs || {};
(function (ir) {
  const list = [
    // ── 쉬움 · 훈련 ──
    {
      key: "guide-dog-school", lv: 1, genre: "info", min: 7,
      p1: [
        "Guide dogs help people who cannot see move around safely.",
        "Most of these dogs begin to [[learn|learns|learned|learning|learner]] simple rules when they are only a few weeks old.",
        "Each puppy lives with a volunteer family for [[about|above|among|across|away]] a year.",
        "The family takes the puppy to shops, parks, and train stations so that it can get used to [[noise|noisy|noisily|noisier|noisiest]].",
        "After that, the young dog goes to a special school and works with a [[trainer|trains|trained|training|trainable]].",
        "It learns to stop at every street corner and walk [[around|among|during|until|since]] holes and other dangers.",
        "A guide dog must also learn when not to obey."
      ],
      p2: [
        "For example, its owner may say \"forward\" when a car is coming.",
        "In that case, the dog must refuse to move, even though it heard a clear order.",
        "This skill is difficult to teach, and not every dog can learn it.",
        "Dogs that do not pass the course often become loving family pets.",
        "Those that pass spend many years as the eyes of their new partner."
      ],
      ko1: [
        "안내견은 앞을 볼 수 없는 사람이 안전하게 다니도록 돕는다.",
        "이 개들은 대부분 태어난 지 몇 주밖에 안 되었을 때 간단한 규칙을 배우기 시작한다.",
        "강아지는 저마다 자원봉사 가정에서 약 1년 동안 산다.",
        "그 가족은 강아지가 시끄러운 소리에 익숙해지도록 가게, 공원, 기차역에 데리고 다닌다.",
        "그다음 어린 개는 특별한 학교에 가서 훈련사와 함께 훈련한다.",
        "개는 길모퉁이마다 멈추고, 구덩이나 다른 위험한 것을 돌아서 걷는 법을 배운다.",
        "안내견은 언제 명령을 따르지 말아야 하는지도 배워야 한다."
      ],
      ko2: [
        "예를 들어, 차가 오고 있는데 주인이 「앞으로」라고 말할 수 있다.",
        "그런 경우 개는 분명한 명령을 들었더라도 움직이기를 거부해야 한다.",
        "이 기술은 가르치기 어렵고, 모든 개가 배울 수 있는 것도 아니다.",
        "과정을 통과하지 못한 개는 흔히 사랑스러운 가정의 반려견이 된다.",
        "통과한 개는 여러 해 동안 새 동반자의 눈이 되어 지낸다."
      ],
      gl: { learn: "배우다", about: "약, 대략", noise: "시끄러운 소리", trainer: "훈련사", around: "~을 돌아서" },
      ctp: { at: 1, wrong: [
        "The dog then runs home as fast as it can to eat dinner with its volunteer family.",
        "Cars are usually faster than buses, so many people like to drive."
      ], ev: [6, 7, 9], why: "「명령을 따르지 말아야 할 때」의 예(차가 오는데 앞으로 가라고 함)에서 개가 무엇을 해야 하는지가 와야 하고, 뒤 문장의 「이 기술」이 바로 그것을 가리켜요." },
      hl: [
        { q: "Why does the family take the puppy to busy places?", qko: "가족은 왜 강아지를 붐비는 곳에 데리고 가나요?", a: "so that it can get used to noise" },
        { q: "What happens to dogs that do not pass the course?", qko: "과정을 통과하지 못한 개는 어떻게 되나요?", a: "often become loving family pets" }
      ],
      idea: { a: "Guide dogs must learn to judge danger as well as to follow orders.", wrong: [
        "Every dog that starts the training at the special school becomes a guide dog.",
        "Guide dogs should always do exactly what their owners say.",
        "Volunteer families work at the special school as trainers."
      ], ev: [5, 6, 8], why: "규칙을 배우는 것(앞 문단)과 위험할 때 명령을 거부하는 것(뒤 문단)을 합친 생각이에요. 모든 개가 통과하지는 못해요." },
      title: { a: "How a Puppy Becomes a Guide Dog", wrong: [
        "Choosing the Best Pet for Your Family",
        "Why Dogs Are Afraid of Cars",
        "Safety Rules for New Drivers",
        "A Day at the Animal Hospital"
      ], ev: [0, 4, 11], why: "강아지 때부터 안내견이 되기까지의 과정을 차례로 설명한 글이에요." }
    },
    {
      key: "kites-at-work", lv: 1, genre: "info", min: 7,
      p1: [
        "Today most people fly kites for fun on windy days.",
        "In the past, however, kites were also [[useful|use|uses|usefully|user]] tools.",
        "People in China made kites more than two thousand years [[ago|age|again|away|along]].",
        "Some kites were used to send [[messages|message|messenger|messaged|massage]] to people who were far away.",
        "In parts of Southeast Asia, fishers tied a line and bait to a kite and [[caught|catch|catches|catching|catcher]] fish far from their boats.",
        "Scientists used kites too, because the wind could [[carry|carries|carried|carrying|carrier]] their tools high into the sky.",
        "In this way, they learned about the temperature of the air."
      ],
      p2: [
        "Kites even helped people learn to fly.",
        "The Wright brothers built a large kite before they built their famous airplane.",
        "By pulling its strings, they could test how to turn the wings in the wind.",
        "What they learned helped them control a real plane a few years later.",
        "So the next time you see a kite, remember that it is more than a simple toy."
      ],
      ko1: [
        "오늘날 대부분의 사람은 바람 부는 날 재미로 연을 날린다.",
        "그러나 옛날에는 연이 쓸모 있는 도구이기도 했다.",
        "중국 사람들은 2천 년도 더 전에 연을 만들었다.",
        "어떤 연은 멀리 있는 사람에게 소식을 보내는 데 쓰였다.",
        "동남아시아 일부 지역에서는 어부들이 연에 낚싯줄과 미끼를 매달아 배에서 멀리 떨어진 곳의 물고기를 잡았다.",
        "과학자들도 연을 썼는데, 바람이 그들의 도구를 하늘 높이 실어 나를 수 있었기 때문이다.",
        "이렇게 하여 그들은 공기의 온도에 대해 알게 되었다."
      ],
      ko2: [
        "연은 사람이 하늘을 나는 법을 배우는 데도 도움을 주었다.",
        "라이트 형제는 유명한 비행기를 만들기 전에 커다란 연을 만들었다.",
        "연줄을 당기면서 그들은 바람 속에서 날개를 어떻게 돌리는지 시험할 수 있었다.",
        "그들이 배운 것은 몇 년 뒤 진짜 비행기를 조종하는 데 도움이 되었다.",
        "그러니 다음에 연을 보거든, 연이 단순한 장난감 이상이라는 것을 기억하자."
      ],
      gl: { useful: "쓸모 있는", ago: "~ 전에", messages: "소식, 메시지들", caught: "잡았다", carry: "실어 나르다" },
      ctp: { at: 2, wrong: [
        "They also owned a shop that sold and repaired bicycles.",
        "Many airplanes today can carry hundreds of passengers."
      ], ev: [8, 10], why: "뒤 문장의 「그들이 배운 것」이 무엇인지 알려 주는 문장, 곧 연으로 날개를 시험했다는 내용이 와야 해요. 자전거 가게 이야기는 비행 조종과 이어지지 않아요." },
      hl: [
        { q: "What did fishers in Southeast Asia tie to a kite?", qko: "동남아시아의 어부들은 연에 무엇을 매달았나요?", a: "a line and bait" },
        { q: "What did scientists learn about by using kites?", qko: "과학자들은 연을 써서 무엇에 대해 알게 되었나요?", a: "the temperature of the air" }
      ],
      idea: { a: "Kites have been used for serious work as well as for play.", wrong: [
        "The Wright brothers were the first people in the world to fly a kite.",
        "Fishers stopped using boats after kites were invented.",
        "Kites were too dangerous for scientists to use."
      ], ev: [1, 4, 5, 11], why: "소식 보내기, 고기잡이, 과학 실험, 비행 연구까지 연이 「도구」로 쓰인 예를 들고, 끝에서 「장난감 이상」이라고 정리해요." },
      title: { a: "More Than a Toy", wrong: [
        "How to Choose a Fishing Boat",
        "The First Airplane Passengers",
        "Making Toys from Paper",
        "Why the Wind Blows"
      ], ev: [1, 11], why: "연이 장난감 이상의 도구였다는 글 전체의 중심을 담았어요." }
    },
    {
      key: "wrong-suitcase", lv: 1, genre: "story", min: 8,
      p1: [
        "After a long flight, Daniel picked up a black suitcase and took a taxi to his hotel.",
        "When he opened the suitcase, he was very [[surprised|surprise|surprising|surprises|surprisingly]].",
        "It was full of small dresses and children's [[books|book|booked|booking|bookish]].",
        "He had taken the [[wrong|wrongly|wrongs|wrongness|wring]] suitcase by mistake.",
        "His own suitcase had his suit for an important job interview the next [[morning|mornings|warning|mourning|more]].",
        "Daniel looked for a name and [[found|find|finds|finding|founded]] a phone number inside the bag.",
        "He called the number right away."
      ],
      p2: [
        "A woman named Rosa answered and said that she had his bag, which looked just like hers.",
        "She was worried because her daughter could not sleep without the stuffed rabbit in the suitcase.",
        "Daniel looked under the dresses and told her that the rabbit was safe.",
        "Then he took a taxi back to the airport, where he and Rosa traded suitcases.",
        "The little girl hugged her rabbit, and Daniel had his suit back in time for the interview."
      ],
      ko1: [
        "긴 비행 끝에 대니얼은 검은 여행 가방을 집어 들고 택시를 타고 호텔로 갔다.",
        "가방을 열었을 때 그는 몹시 놀랐다.",
        "가방은 작은 원피스와 어린이책으로 가득했다.",
        "그는 실수로 다른 가방을 가져온 것이었다.",
        "그의 가방에는 다음 날 아침의 중요한 취업 면접 때 입을 정장이 들어 있었다.",
        "대니얼은 이름을 찾아보다가 가방 안에서 전화번호를 발견했다.",
        "그는 곧바로 그 번호로 전화했다."
      ],
      ko2: [
        "로사라는 여자가 전화를 받아, 자기 것과 똑같이 생긴 그의 가방을 자기가 가지고 있다고 말했다.",
        "그녀는 딸이 여행 가방 속 토끼 인형 없이는 잠을 못 자기 때문에 걱정하고 있었다.",
        "대니얼은 원피스 밑을 살펴보고 토끼가 무사하다고 말해 주었다.",
        "그런 다음 그는 택시를 타고 공항으로 돌아가 로사와 가방을 맞바꾸었다.",
        "어린 딸은 토끼를 꼭 안았고, 대니얼은 면접에 늦지 않게 정장을 되찾았다."
      ],
      gl: { surprised: "놀란", books: "책들", wrong: "잘못된, 다른", morning: "아침", found: "발견했다" },
      ctp: { at: 2, wrong: [
        "Daniel decided to buy a new suit for his interview at a shop near the hotel.",
        "The hotel had a large swimming pool and a nice restaurant."
      ], ev: [8, 10, 11], why: "로사가 토끼 인형을 걱정했으니(앞 문장) 토끼가 무사하다는 대답이 와야 자연스러워요. 대니얼은 자기 정장을 되찾았으므로 새로 사지 않았어요." },
      hl: [
        { q: "What did Daniel need his suit for?", qko: "대니얼은 무엇 때문에 정장이 필요했나요?", a: "an important job interview" },
        { q: "Why was Rosa worried?", qko: "로사는 왜 걱정했나요?", a: "her daughter could not sleep without the stuffed rabbit in the suitcase" }
      ],
      idea: { a: "A quick phone call helped two travelers solve their problem.", wrong: [
        "Daniel missed his job interview because he lost his suit at the airport.",
        "Rosa took Daniel's suitcase on purpose.",
        "A worker at the airport found the owner of the suitcase."
      ], ev: [6, 7, 10], why: "대니얼이 바로 전화한 덕분에 두 사람이 가방을 맞바꿀 수 있었어요. 공항 직원은 나오지 않아요." },
      title: { a: "Two Suitcases That Looked the Same", wrong: [
        "How to Pack for a Long Flight",
        "A Little Girl's First Trip",
        "Tips for a Job Interview",
        "The Kind Taxi Driver"
      ], ev: [3, 7, 10], why: "똑같이 생긴 두 가방이 바뀌어 생긴 이야기예요." }
    },
    {
      key: "school-play-lines", lv: 1, genre: "story", min: 8,
      p1: [
        "Yuna joined the school play because her best friend, Leo, asked her to.",
        "She got a small part as a baker and had only three [[lines|line|lined|lining|liner]] to say.",
        "She [[practiced|practice|practicing|practical|practically]] them in front of a mirror every night.",
        "On the day of the show, the hall was full and her hands were [[shaking|shake|shook|shakes|shakily]].",
        "Yuna said her first two lines [[clearly|clear|clearer|clears|clearing]].",
        "Then she looked at the audience and [[forgot|forget|forgets|forgetting|forgetful]] the last one.",
        "The stage became very quiet."
      ],
      p2: [
        "Leo, who was playing the king, saw that something was wrong.",
        "He picked up a piece of bread and asked, \"Baker, is this bread fresh?\"",
        "The question was not in the play, but it helped Yuna remember her words.",
        "\"I bake it every morning, my king!\" she said, and everyone laughed and clapped.",
        "That night, Yuna learned that good actors help each other when things go wrong."
      ],
      ko1: [
        "유나는 가장 친한 친구 리오가 부탁해서 학교 연극에 참여했다.",
        "유나는 빵집 주인이라는 작은 역을 맡았고 대사는 세 줄뿐이었다.",
        "유나는 매일 밤 거울 앞에서 대사를 연습했다.",
        "공연 날, 강당은 가득 찼고 유나의 손은 떨리고 있었다.",
        "유나는 처음 두 대사를 또렷하게 말했다.",
        "그러다 관객을 바라보고는 마지막 대사를 잊어버렸다.",
        "무대가 아주 조용해졌다."
      ],
      ko2: [
        "왕 역을 맡은 리오는 무언가 잘못되었다는 것을 알아챘다.",
        "그는 빵 한 조각을 집어 들고 물었다. 「빵집 주인, 이 빵은 갓 구운 것이오?」",
        "그 질문은 연극에 없는 것이었지만, 유나가 대사를 떠올리도록 도와주었다.",
        "「매일 아침 제가 굽습니다, 폐하!」 유나가 말하자 모두가 웃으며 손뼉을 쳤다.",
        "그날 밤 유나는 좋은 배우는 일이 잘못될 때 서로 돕는다는 것을 배웠다."
      ],
      gl: { lines: "대사(줄)", practiced: "연습했다", shaking: "떨리는", clearly: "또렷하게", forgot: "잊어버렸다" },
      ctp: { at: 1, wrong: [
        "He left the stage as quickly as he could and went home without his coat.",
        "The play was written by their English teacher last winter."
      ], ev: [7, 9], why: "뒤 문장의 「그 질문」이 가리킬 질문이 나와야 해요. 질문이 들어 있는 문장은 하나뿐이에요." },
      hl: [
        { q: "Why did Yuna join the school play?", qko: "유나는 왜 학교 연극에 참여했나요?", a: "because her best friend, Leo, asked her to" },
        { q: "What did Yuna learn that night?", qko: "그날 밤 유나는 무엇을 배웠나요?", a: "good actors help each other when things go wrong" }
      ],
      idea: { a: "A friend's quick thinking helped Yuna through a difficult moment.", wrong: [
        "Yuna forgot her words because she had not practiced before the show.",
        "Leo was angry because Yuna made a mistake.",
        "The audience left before the play was over."
      ], ev: [7, 8, 9], why: "리오가 재치 있게 질문을 던져 유나를 도왔어요. 유나는 매일 밤 연습했고, 관객은 웃으며 손뼉을 쳤어요." },
      title: { a: "A Little Help on Stage", wrong: [
        "How to Bake Fresh Bread",
        "The King Who Loved Music",
        "Why Mirrors Are Useful",
        "Writing a Play for Children"
      ], ev: [5, 9, 11], why: "무대에서 친구의 도움을 받은 일이 이야기의 중심이에요." }
    },
    // ── 보통 · 훈련 ──
    {
      key: "songs-stuck-in-head", lv: 2, genre: "info", min: 7,
      p1: [
        "Almost everyone has had a song stuck in their head for hours.",
        "Researchers call this [[common|commonly|commons|commonness|community]] experience an \"earworm,\" and surveys suggest that most people have one at least once a week.",
        "Earworms are usually short pieces of music that [[repeat|repeats|repeating|repetition|repeatedly]] again and again in the mind.",
        "Songs with a simple melody and a steady beat are more [[likely|like|alike|unlike|likes]] to get stuck than complicated ones.",
        "Hearing a song many times also [[increases|increase|increasing|increasingly|to increase]] the chance.",
        "Sometimes no music is needed [[at|in|on|by|to]] all, because a word or a place can remind us of a tune.",
        "Earworms often [[appear|appears|appearance|appearing|apparent]] when our minds are free, such as while we are washing dishes or walking home.",
        "Although they can be [[annoying|annoyed|annoy|annoyingly|annoyance]], they are harmless for most people."
      ],
      p2: [
        "Trying hard not to think about the song usually does not work.",
        "In fact, the more people fight an earworm, the longer it tends to stay.",
        "A better method is to listen to the whole song from beginning to end.",
        "Once the brain hears how it finishes, it may stop playing the same part.",
        "Doing a word puzzle or chewing gum can also help, because these activities keep the brain busy."
      ],
      ko1: [
        "거의 모든 사람이 몇 시간 동안 노래가 머릿속에 맴돈 적이 있다.",
        "연구자들은 이 흔한 경험을 「귀벌레」라고 부르며, 설문 조사에 따르면 대부분의 사람이 적어도 일주일에 한 번은 겪는다고 한다.",
        "귀벌레는 보통 마음속에서 거듭 되풀이되는 짧은 음악 조각이다.",
        "가락이 단순하고 박자가 일정한 노래는 복잡한 노래보다 머릿속에 맴돌 가능성이 더 크다.",
        "노래를 여러 번 듣는 것도 그 가능성을 높인다.",
        "때로는 음악이 전혀 필요 없는데, 낱말이나 장소가 가락을 떠올리게 할 수 있기 때문이다.",
        "귀벌레는 설거지를 하거나 집으로 걸어갈 때처럼 마음이 한가할 때 자주 나타난다.",
        "성가실 수는 있지만, 대부분의 사람에게 해롭지 않다."
      ],
      ko2: [
        "그 노래를 생각하지 않으려고 애쓰는 것은 대개 효과가 없다.",
        "사실 귀벌레와 싸울수록 귀벌레는 더 오래 머무르는 경향이 있다.",
        "더 나은 방법은 노래 전체를 처음부터 끝까지 듣는 것이다.",
        "뇌가 노래가 어떻게 끝나는지 듣고 나면 같은 부분을 되풀이하는 것을 멈출 수 있다.",
        "낱말 퍼즐을 하거나 껌을 씹는 것도 도움이 되는데, 이런 활동이 뇌를 바쁘게 하기 때문이다."
      ],
      gl: { common: "흔한", repeat: "되풀이되다", likely: "~할 가능성이 큰(likely to)", increases: "높이다, 늘리다", at: "at all = 전혀(부정문)", appear: "나타나다", annoying: "성가신" },
      ctp: { at: 2, wrong: [
        "Another reason is that people today own better headphones than before.",
        "Some musicians earn a great deal of money from a single popular song."
      ], ev: [9, 11], why: "효과 없는 방법(앞) 다음에 「더 나은 방법」이 오고, 뒤 문장의 「어떻게 끝나는지 듣고 나면」이 노래를 끝까지 듣는 방법을 이어받아요." },
      hl: [
        { q: "What kind of songs are more likely to get stuck in the mind?", qko: "어떤 노래가 머릿속에 더 잘 맴도나요?", a: "Songs with a simple melody and a steady beat" },
        { q: "Why can a word puzzle or chewing gum help?", qko: "낱말 퍼즐이나 껌 씹기는 왜 도움이 되나요?", a: "because these activities keep the brain busy" }
      ],
      idea: { a: "Finishing the song or keeping busy works better than fighting an earworm.", wrong: [
        "Earworms are usually a sign of a serious health problem.",
        "People who rarely hear music have the most earworms.",
        "Difficult melodies stay in the mind longer than simple ones."
      ], ev: [9, 10, 12], why: "둘째 문단의 해결 방법(끝까지 듣기, 뇌를 바쁘게 하기)을 정리한 생각이에요. 나머지는 지문과 반대예요." },
      title: { a: "Why Songs Get Stuck in Your Head", wrong: [
        "How to Write a Hit Song",
        "The Health Benefits of Dancing",
        "Choosing the Right Headphones",
        "Music Lessons for Beginners"
      ], ev: [0, 3, 10], why: "노래가 머릿속에 맴도는 까닭과 벗어나는 방법을 다룬 글이에요." }
    },
    {
      key: "waiting-in-line", lv: 2, genre: "info", min: 7,
      p1: [
        "Nobody enjoys waiting in line, but the length of the wait is only part of the problem.",
        "Psychologists have found that how a wait feels [[matters|matter|mattering|material|to matter]] as much as how long it lasts.",
        "Time seems to pass more [[slowly|slow|slower|slowness|slowest]] when people have nothing to do.",
        "This is why many elevators have mirrors and many clinics [[offer|offers|offering|to offer|offerings]] magazines.",
        "People also feel less stressed when they know [[how|what|which|whom|that]] long they will have to wait.",
        "A sign that says \"fifteen minutes from this point\" can make a line [[seem|seems|seemed|seeming|seemingly]] shorter.",
        "[[Fairness|Fair|Fairly|Fairest|Unfair]] is important as well.",
        "Customers become upset when someone who arrived [[later|latter|latest|lateness|relate]] is served first."
      ],
      p2: [
        "For this reason, many banks and airports use one long line instead of several short ones.",
        "The single line looks longer, so some visitors are worried when they first see it.",
        "However, everyone is served in the order in which they arrived.",
        "No one has to wonder whether they chose the slowest line.",
        "Small changes like these cannot remove waiting, but they can make it much easier to accept."
      ],
      ko1: [
        "줄 서서 기다리는 것을 좋아하는 사람은 없지만, 기다리는 시간의 길이는 문제의 일부일 뿐이다.",
        "심리학자들은 기다림이 어떻게 느껴지는지가 얼마나 오래 걸리는지만큼 중요하다는 것을 알아냈다.",
        "할 일이 없으면 시간은 더 느리게 가는 것 같다.",
        "그래서 많은 승강기에 거울이 있고 많은 병원이 잡지를 둔다.",
        "사람들은 얼마나 오래 기다려야 하는지 알 때도 스트레스를 덜 받는다.",
        "「여기서부터 15분」이라고 적힌 표지판은 줄이 더 짧아 보이게 할 수 있다.",
        "공정함도 중요하다.",
        "더 늦게 온 사람이 먼저 안내받으면 손님들은 속상해한다."
      ],
      ko2: [
        "이런 까닭에 많은 은행과 공항은 짧은 줄 여러 개 대신 긴 줄 하나를 쓴다.",
        "한 줄은 더 길어 보여서, 어떤 방문객은 처음 보고 걱정한다.",
        "그러나 모두가 도착한 순서대로 안내를 받는다.",
        "아무도 자기가 가장 느린 줄을 골랐는지 궁금해할 필요가 없다.",
        "이런 작은 변화가 기다림을 없앨 수는 없지만, 훨씬 받아들이기 쉽게 만들 수는 있다."
      ],
      gl: { matters: "중요하다", slowly: "느리게", offer: "제공하다", how: "how long = 얼마나 오래", seem: "~해 보이다", Fairness: "공정함", later: "더 늦게" },
      ctp: { at: 2, wrong: [
        "Therefore, most people prefer to visit the bank early in the morning.",
        "Airports are also among the largest buildings in many cities."
      ], ev: [7, 9, 11], why: "「길어 보여 걱정한다」를 However로 뒤집어 한 줄의 좋은 점(온 순서대로)을 말해야, 「느린 줄을 골랐는지 궁금해할 필요가 없다」로 이어져요." },
      hl: [
        { q: "When does time seem to pass more slowly?", qko: "시간은 언제 더 느리게 가는 것 같나요?", a: "when people have nothing to do" },
        { q: "What kind of line do many banks and airports use?", qko: "많은 은행과 공항은 어떤 줄을 쓰나요?", a: "one long line instead of several short ones" }
      ],
      idea: { a: "People mind waiting less when it feels fair and predictable.", wrong: [
        "The only way to improve a line is to make it shorter.",
        "Several short lines are always fairer to customers than one long line.",
        "Mirrors were put in elevators to make them move faster."
      ], ev: [4, 6, 10], why: "얼마나 기다릴지 아는 것(예측)과 온 순서대로 안내받는 것(공정함)이 기다림을 덜 힘들게 해요." },
      title: { a: "The Psychology of Standing in Line", wrong: [
        "How Elevators Were Invented",
        "Saving Money at the Bank",
        "Why Flights Are Often Late",
        "Designing Better Magazines"
      ], ev: [1, 12], why: "줄 서서 기다릴 때 사람의 마음이 어떻게 움직이는지를 다룬 글이에요." }
    },
    {
      key: "chess-with-janitor", lv: 2, genre: "story", min: 8,
      p1: [
        "Every afternoon, Theo sat alone in the school library and played chess against a computer.",
        "One day, Mr. Alvarez, the school janitor, stopped to [[look|looks|looked|looking|looker]] at the screen.",
        "\"Your queen is in danger,\" he said [[quietly|quiet|quieter|quietness|quieten]] before going back to work.",
        "Theo moved the queen and, [[for|at|by|in|with]] the first time, won the game.",
        "The next day, he brought a wooden chess set and [[invited|invite|invites|inviting|invitation]] Mr. Alvarez to play.",
        "Mr. Alvarez agreed, but only [[during|while|when|between|among]] his twenty-minute break.",
        "He won every game that week, yet he always [[explained|explain|explaining|explanation|explainable]] the mistake that had cost Theo the match.",
        "Theo began to think three moves ahead [[instead|rather|except|despite|unless]] of hurrying."
      ],
      p2: [
        "In spring, the school announced a chess tournament for students and staff.",
        "Theo signed up at once, but Mr. Alvarez said that nobody wanted to see a janitor play.",
        "So Theo added one more name to the list without telling him.",
        "On the day of the final, the two friends faced each other in front of the whole school.",
        "Theo lost by a single move, and he had never been so proud of a defeat."
      ],
      ko1: [
        "매일 오후 테오는 학교 도서관에 혼자 앉아 컴퓨터와 체스를 두었다.",
        "어느 날 학교 관리인 알바레스 씨가 멈춰 서서 화면을 보았다.",
        "「네 퀸이 위험하구나.」 그는 조용히 말하고 다시 일하러 갔다.",
        "테오는 퀸을 옮겼고, 처음으로 게임에서 이겼다.",
        "다음 날 그는 나무 체스 세트를 가져와 알바레스 씨에게 함께 두자고 청했다.",
        "알바레스 씨는 그러자고 했지만, 20분 쉬는 시간 동안만 가능했다.",
        "그는 그 주의 모든 게임에서 이겼지만, 테오가 지게 된 실수를 늘 설명해 주었다.",
        "테오는 서두르는 대신 세 수 앞을 생각하기 시작했다."
      ],
      ko2: [
        "봄에 학교는 학생과 교직원을 위한 체스 대회를 연다고 알렸다.",
        "테오는 곧바로 신청했지만, 알바레스 씨는 관리인이 체스 두는 것을 보고 싶어 하는 사람은 없다고 말했다.",
        "그래서 테오는 그에게 말하지 않고 명단에 이름 하나를 더 적었다.",
        "결승전 날, 두 친구는 온 학교 앞에서 마주 앉았다.",
        "테오는 단 한 수 차이로 졌지만, 패배가 그렇게 자랑스러웠던 적은 없었다."
      ],
      gl: { look: "보다", quietly: "조용히", for: "for the first time = 처음으로", invited: "청했다, 초대했다", during: "~ 동안", explained: "설명했다", instead: "instead of = ~ 대신" },
      ctp: { at: 2, wrong: [
        "So Theo gave his wooden chess set away and took up basketball instead.",
        "The library also bought several new computers that month."
      ], ev: [9, 11], why: "알바레스 씨는 나가지 않겠다고 했는데(앞) 결승에서 두 친구가 마주 앉았어요(뒤). 그 사이에 테오가 이름을 대신 적었다는 내용이 있어야 해요." },
      hl: [
        { q: "When could Mr. Alvarez play chess with Theo?", qko: "알바레스 씨는 언제 테오와 체스를 둘 수 있었나요?", a: "during his twenty-minute break" },
        { q: "What did Mr. Alvarez always explain to Theo?", qko: "알바레스 씨는 테오에게 늘 무엇을 설명해 주었나요?", a: "the mistake that had cost Theo the match" }
      ],
      idea: { a: "Theo found a great teacher in someone whom others might overlook.", wrong: [
        "Mr. Alvarez learned how to play chess from Theo.",
        "Theo was ashamed because he lost the final game in front of the whole school.",
        "The computer taught Theo to think three moves ahead."
      ], ev: [6, 7, 9], why: "「관리인이 두는 것을 보고 싶어 하는 사람은 없다」던 알바레스 씨가 테오에게는 훌륭한 스승이었어요. 테오는 진 것을 자랑스러워했어요." },
      title: { a: "A Chess Teacher in the Library", wrong: [
        "How to Win at Computer Games",
        "The History of Chess Pieces",
        "A New Library for the School",
        "The Longest Break of the Day"
      ], ev: [1, 6, 11], why: "도서관에서 만난 뜻밖의 체스 스승이 이야기의 중심이에요." }
    },
    {
      key: "old-camera-film", lv: 2, genre: "story", min: 8,
      p1: [
        "Sofia bought an old camera at a secondhand shop because she liked its shape.",
        "At home, she noticed that there was [[still|ever|soon|stilled|stillness]] a roll of film inside.",
        "She was [[curious|curiously|curiosity|curiousness|cure]], so she took the film to a photo studio.",
        "Most of the pictures were too dark, but four of them were surprisingly [[clear|clearly|clearness|clears|clarity]].",
        "They showed a young couple [[standing|stands|to stand|are standing|standings]] in front of a small bakery called Bell's.",
        "Sofia [[wondered|wonder|wondering|wonderful|wonderfully]] who they were and whether they would want the photos back.",
        "She searched online and learned that the bakery had [[closed|close|closing|closes|closure]] in 1987.",
        "However, one [[comment|comments|commented|commenting|commonly]] on an old town website had been written by the owners' son."
      ],
      p2: [
        "Sofia sent him a short message and attached the four pictures.",
        "He replied within an hour and said that the couple were his parents.",
        "They had lost the camera in the week they opened the bakery, and they had no other photos from that time.",
        "The following weekend, Sofia took a train to their town and gave them the prints herself.",
        "The old woman held the pictures for a long time and then asked Sofia to stay for dinner."
      ],
      ko1: [
        "소피아는 모양이 마음에 들어 중고 가게에서 낡은 사진기를 샀다.",
        "집에서 그녀는 안에 필름 한 통이 아직 들어 있다는 것을 알아챘다.",
        "그녀는 궁금해서 필름을 사진관에 가져갔다.",
        "사진은 대부분 너무 어두웠지만, 넉 장은 놀랄 만큼 또렷했다.",
        "사진에는 「벨스」라는 작은 빵집 앞에 서 있는 젊은 부부가 있었다.",
        "소피아는 그들이 누구인지, 사진을 돌려받고 싶어 할지 궁금했다.",
        "그녀는 인터넷을 찾아보고 그 빵집이 1987년에 문을 닫았다는 것을 알게 되었다.",
        "그런데 오래된 마을 누리집의 댓글 하나가 빵집 주인 부부의 아들이 쓴 것이었다."
      ],
      ko2: [
        "소피아는 그에게 짧은 메시지를 보내며 사진 넉 장을 붙였다.",
        "그는 한 시간도 안 되어 답장을 보내, 그 부부가 자기 부모님이라고 말했다.",
        "그들은 빵집을 연 바로 그 주에 사진기를 잃어버렸고, 그 시절의 다른 사진은 없었다.",
        "다음 주말, 소피아는 기차를 타고 그들이 사는 마을로 가서 사진을 직접 전해 주었다.",
        "할머니는 사진을 오랫동안 들고 있다가, 소피아에게 저녁을 먹고 가라고 했다."
      ],
      gl: { still: "아직, 여전히", curious: "궁금한", clear: "또렷한", standing: "서 있는", wondered: "궁금해했다", closed: "문을 닫았다", comment: "댓글, 의견" },
      ctp: { at: 1, wrong: [
        "She then took the camera back to the shop and asked for her money.",
        "Many bakeries open very early in the morning to sell fresh bread."
      ], ev: [8, 10], why: "메시지를 보냈으니(앞) 답장이 와야 하고, 뒤 문장의 「They」가 가리키는 사람(그의 부모님)이 여기서 밝혀져요." },
      hl: [
        { q: "Why did Sofia buy the old camera?", qko: "소피아는 왜 낡은 사진기를 샀나요?", a: "because she liked its shape" },
        { q: "When had the couple lost their camera?", qko: "부부는 언제 사진기를 잃어버렸나요?", a: "in the week they opened the bakery" }
      ],
      idea: { a: "Sofia's curiosity returned a lost memory to the people it belonged to.", wrong: [
        "Sofia bought the camera because she knew the couple.",
        "All of the pictures on the film were too dark to see.",
        "The couple had sold their camera to pay for the bakery."
      ], ev: [2, 10, 11], why: "궁금해서 필름을 맡긴 일(앞 문단)이 부부에게 잃어버린 추억을 돌려주는 일(뒤 문단)로 이어졌어요." },
      title: { a: "Four Photos from the Past", wrong: [
        "How to Repair an Old Camera",
        "Opening a Small Bakery",
        "The Best Websites for Travelers",
        "A Quiet Dinner for Two"
      ], ev: [3, 8, 11], why: "오래된 필름에서 나온 사진 넉 장이 이야기를 끌고 가요." }
    },
    // ── 어려움 · 훈련 ──
    {
      key: "seed-vault", lv: 3, genre: "info", min: 7,
      p1: [
        "On a remote Norwegian island, a long tunnel leads deep into a frozen mountain.",
        "At its end lies the Svalbard Global Seed Vault, which [[stores|store|storing|storage|stories]] more than a million samples of crop seeds from around the world.",
        "The vault was opened in 2008 to [[protect|protects|protected|protection|protective]] the diversity of the plants we eat.",
        "That diversity has been [[shrinking|shrink|shrank|shrinks|shrinkage]] as farmers turn to a small number of high-yield varieties.",
        "If a new disease attacked one of these varieties, an older and less popular plant might [[contain|contains|contained|containing|container]] the gene needed to [[resist|resists|resisted|resistance|resistant]] it.",
        "Countries and research centers send [[copies|copy|copied|copying|copier]] of the seeds they already keep.",
        "The samples still [[belong|belongs|belonging|belongings|along]] to those who deposited them, and nobody else may open the boxes.",
        "The location was chosen [[carefully|careful|care|caring|carefulness]]: the mountain is stable and rises well above sea level.",
        "Even if the cooling system [[failed|fail|failing|failure|failings]], the frozen rock would keep the seeds cold."
      ],
      p2: [
        "The vault is often described as a place prepared for the end of the world.",
        "In reality, it was designed mainly for smaller disasters, such as wars and floods, that can destroy a local collection.",
        "One such loss occurred in Syria, where fighting forced scientists to leave an important seed bank near Aleppo.",
        "Beginning in 2015, they withdrew the copies they had stored in Norway and grew new plants in Lebanon and Morocco.",
        "They later returned fresh seeds to the vault, completing the cycle it had been built to support."
      ],
      ko1: [
        "노르웨이의 외딴섬에 얼어붙은 산속 깊이 이어지는 긴 굴이 있다.",
        "그 끝에 스발바르 세계 종자 저장고가 있는데, 이곳에는 세계 곳곳에서 온 농작물 씨앗 표본이 백만 개 넘게 보관되어 있다.",
        "이 저장고는 우리가 먹는 식물의 다양성을 지키려고 2008년에 문을 열었다.",
        "농부들이 수확량이 많은 몇 안 되는 품종으로 옮겨 가면서 그 다양성은 줄어들고 있다.",
        "새로운 병이 이 품종 가운데 하나를 덮친다면, 오래되고 인기 없는 식물이 그 병을 견디는 데 필요한 유전자를 지니고 있을지도 모른다.",
        "여러 나라와 연구소는 이미 가지고 있는 씨앗의 사본을 보낸다.",
        "표본은 여전히 맡긴 쪽의 것이며, 다른 누구도 상자를 열 수 없다.",
        "장소는 신중하게 골랐다. 그 산은 안정되어 있고 바다보다 훨씬 높이 솟아 있다.",
        "냉각 장치가 고장 나더라도 얼어붙은 바위가 씨앗을 차갑게 지켜 줄 것이다."
      ],
      ko2: [
        "이 저장고는 흔히 세상의 종말에 대비한 곳으로 묘사된다.",
        "사실 이곳은 주로 전쟁이나 홍수처럼 한 지역의 수집품을 망가뜨릴 수 있는 더 작은 재난에 대비해 설계되었다.",
        "그런 손실 가운데 하나가 시리아에서 일어났는데, 전투 때문에 과학자들은 알레포 근처의 중요한 종자 은행을 떠나야 했다.",
        "2015년부터 그들은 노르웨이에 맡겨 둔 사본을 찾아 레바논과 모로코에서 새 식물을 길렀다.",
        "나중에 그들은 새 씨앗을 저장고에 돌려주어, 저장고가 뒷받침하려던 순환을 완성했다."
      ],
      gl: { stores: "보관하다", protect: "지키다, 보호하다", shrinking: "줄어드는", contain: "지니다, 담고 있다", resist: "견디다, 저항하다", copies: "사본들", belong: "~에 속하다, ~의 것이다", carefully: "신중하게", failed: "고장 났다" },
      ctp: { at: 1, wrong: [
        "For that reason, it accepts seeds only from countries that are at war or expect a war to begin soon.",
        "Tourists who visit the island usually come to see its glaciers and wildlife."
      ], ev: [9, 11], why: "「세상의 종말에 대비한 곳」이라는 흔한 생각을 In reality로 바로잡고, 뒤 문장의 「그런 손실 가운데 하나」가 여기 나온 작은 재난을 가리켜요." },
      hl: [
        { q: "What has caused the diversity of crops to shrink?", qko: "농작물의 다양성은 무엇 때문에 줄어들었나요?", a: "farmers turn to a small number of high-yield varieties" },
        { q: "What did the scientists do with the copies from Norway after withdrawing them?", qko: "과학자들은 노르웨이에서 찾은 사본으로 무엇을 했나요?", a: "grew new plants in Lebanon and Morocco" }
      ],
      idea: { a: "The vault serves as a practical backup when local seed collections are lost.", wrong: [
        "The vault will be opened only if a global disaster destroys most of the world's farms.",
        "Norway owns every seed that is stored in the mountain.",
        "Modern farming has increased the variety of crops people grow."
      ], ev: [5, 10, 12], why: "사본을 맡겨 두었다가(여섯째 문장) 지역 저장고를 잃었을 때 되찾아 쓴 시리아의 예가 근거예요. 씨앗은 맡긴 쪽의 것이에요." },
      title: { a: "A Backup Plan for the World's Crops", wrong: [
        "Digging Tunnels in the Frozen North",
        "The Fastest Way to Grow Vegetables",
        "How Norway Became a Farming Nation",
        "Stories About the End of the World"
      ], ev: [1, 2, 13], why: "세계 농작물 씨앗의 「예비 사본」을 지키는 저장고 이야기예요." }
    },
    {
      key: "court-interpreter", lv: 3, genre: "story", min: 8,
      p1: [
        "Amara had worked as a court interpreter for eleven years, and she took pride in being invisible.",
        "Her task was to [[convey|conveys|conveyed|conveying|conveyance]] every word exactly, without adding, explaining, or softening anything.",
        "One winter morning, she was [[assigned|assign|assigning|assignment|assigns]] to the trial of an elderly farmer [[accused|accuse|accusing|accusation|accuses]] of threatening his neighbor.",
        "Speaking in dialect, a witness repeated what the farmer had shouted: \"I will [[break|breaks|broke|broken|breaking]] down your door.\"",
        "Amara's voice remained [[steady|steadily|steadiness|steadying|study]] as she interpreted the sentence, but her mind was racing.",
        "In the farmer's village, the phrase was an old and friendly [[expression|express|expressive|expressed|expressively]] meaning \"I will visit you often.\"",
        "The rules did not [[permit|permits|permitted|permitting|permission]] her to offer opinions while interpreting.",
        "Yet silence, she [[realized|realize|realizing|realization|realistic]], could send an innocent man to prison.",
        "After a moment's [[hesitation|hesitate|hesitant|hesitated|hesitantly]], she raised her hand and asked to address the judge."
      ],
      p2: [
        "The judge, clearly surprised, asked whether there was a problem with the translation.",
        "\"The words are accurate,\" Amara replied, \"but their meaning has been lost.\"",
        "She requested that a language expert be consulted, and the trial was postponed for two days.",
        "The expert confirmed what Amara had suspected, and the charge was eventually dropped.",
        "Amara returned to being invisible, but she no longer believed that accuracy was the same as truth."
      ],
      ko1: [
        "아마라는 11년 동안 법정 통역사로 일했고, 눈에 띄지 않는 것을 자랑으로 여겼다.",
        "그녀의 일은 덧붙이거나 설명하거나 누그러뜨리지 않고 모든 말을 정확히 전하는 것이었다.",
        "어느 겨울 아침, 그녀는 이웃을 위협한 혐의로 고발된 늙은 농부의 재판을 맡게 되었다.",
        "한 증인이 사투리로 농부가 외친 말을 되풀이했다. 「네 집 문을 부숴 버리겠다.」",
        "그 문장을 통역하는 아마라의 목소리는 흔들림이 없었지만, 머릿속은 바쁘게 돌아가고 있었다.",
        "농부의 마을에서 그 말은 「자주 놀러 가겠다」는 뜻의 오래되고 다정한 표현이었다.",
        "규정은 그녀가 통역하는 동안 의견을 내는 것을 허락하지 않았다.",
        "그러나 침묵하면 죄 없는 사람이 감옥에 갈 수도 있다는 것을 그녀는 깨달았다.",
        "잠시 망설인 끝에, 그녀는 손을 들고 판사에게 말할 기회를 청했다."
      ],
      ko2: [
        "판사는 놀란 기색이 뚜렷한 채, 번역에 문제가 있느냐고 물었다.",
        "「낱말은 정확합니다.」 아마라가 대답했다. 「하지만 그 뜻이 사라졌습니다.」",
        "그녀는 언어 전문가의 의견을 들어 달라고 요청했고, 재판은 이틀 미루어졌다.",
        "전문가는 아마라가 짐작한 것이 맞다고 확인했고, 고발은 결국 취하되었다.",
        "아마라는 다시 눈에 띄지 않는 자리로 돌아갔지만, 정확함이 곧 진실이라고는 더 이상 믿지 않았다."
      ],
      gl: { convey: "전하다", assigned: "배정된, 맡은", accused: "고발된(accused of)", break: "부수다(break down)", steady: "흔들림 없는", expression: "표현", permit: "허락하다", realized: "깨달았다", hesitation: "망설임" },
      ctp: { at: 1, wrong: [
        "\"No,\" Amara replied, \"everything I have said is perfectly clear.\"",
        "The farmer had grown wheat and barley on the same land for decades."
      ], ev: [5, 9, 11], why: "판사의 질문에 대한 대답이면서, 뒤에서 언어 전문가를 부르자고 한 까닭(말은 맞지만 뜻이 사라짐)이 되어야 해요." },
      hl: [
        { q: "What did the farmer's phrase actually mean in his village?", qko: "농부의 말은 그의 마을에서 실제로 무슨 뜻이었나요?", a: "I will visit you often" },
        { q: "What could happen if Amara said nothing?", qko: "아마라가 아무 말도 하지 않으면 어떤 일이 생길 수 있었나요?", a: "could send an innocent man to prison" }
      ],
      idea: { a: "A translation can be correct word for word and still mislead people.", wrong: [
        "Interpreters should soften words that might upset the court.",
        "Amara made a mistake because she did not know the farmer's dialect well.",
        "The judge punished Amara for speaking during the trial."
      ], ev: [5, 10, 13], why: "낱말은 정확했지만 뜻이 사라졌다는 아마라의 말과, 「정확함이 곧 진실은 아니다」라는 마지막 문장이 근거예요." },
      title: { a: "Accurate but Untrue", wrong: [
        "A Farmer's Long Winter",
        "How to Become a Judge",
        "The Neighbor's Broken Door",
        "Learning a Dialect in Two Days"
      ], ev: [10, 13], why: "말은 정확해도 진실이 아닐 수 있다는 이야기의 중심을 담았어요. 문은 실제로 부서지지 않았어요." }
    },
    {
      key: "bridge-engineer", lv: 3, genre: "story", min: 8,
      p1: [
        "Ines was the youngest engineer ever chosen to design a bridge for the province.",
        "Her drawings were elegant, her calculations had been [[verified|verify|verifying|verifies|verification]] twice, and construction was due to begin in May.",
        "During a final visit to the site, an old fisherman asked her [[politely|polite|politeness|politer|politest]] why she had placed a support on the eastern bank.",
        "\"That bank moves,\" he said, pointing to a row of [[crooked|crookedly|crook|crooks|crookedness]] trees near the water.",
        "Ines thanked him but privately [[dismissed|dismiss|dismissing|dismissal|dismissive]] the remark, since her soil tests had shown nothing unusual.",
        "That night, however, she could not stop thinking [[about|among|for|at|to]] the trees.",
        "She [[eventually|eventual|event|events|eventuality]] requested the river records, which went back more than eighty years.",
        "They [[revealed|reveals|revealing|revelation|revealingly]] that the bank had shifted by several meters after every [[major|majority|majorly|majors|majored]] flood.",
        "Her tests had been accurate, but they had been [[conducted|conduct|conducting|conductor|conducts]] in a dry year."
      ],
      p2: [
        "Changing the design would delay the project and embarrass her in front of the committee.",
        "Nevertheless, she presented the records and proposed moving the support farther inland.",
        "The committee complained about the cost, but in the end it approved the new plan.",
        "Six years later, the worst flood in decades tore away the eastern bank and left the bridge untouched.",
        "Ines invited the fisherman to the ceremony that followed, and a small sign on the bridge now carries his name beside hers."
      ],
      ko1: [
        "이네스는 그 지방의 다리 설계를 맡은 기술자 가운데 가장 젊었다.",
        "그녀의 도면은 아름다웠고, 계산은 두 번 검증되었으며, 공사는 5월에 시작될 예정이었다.",
        "마지막 현장 방문 때, 한 늙은 어부가 왜 동쪽 강둑에 받침대를 두었느냐고 공손히 물었다.",
        "「저 강둑은 움직입니다.」 그는 물가의 구부러진 나무들을 가리키며 말했다.",
        "이네스는 고맙다고 했지만, 토양 검사에서 별다른 점이 나오지 않았기에 속으로는 그 말을 흘려들었다.",
        "그러나 그날 밤 그녀는 그 나무들 생각을 멈출 수 없었다.",
        "결국 그녀는 80년도 더 거슬러 올라가는 강 기록을 요청했다.",
        "기록은 큰 홍수가 날 때마다 강둑이 몇 미터씩 옮겨 갔다는 사실을 보여 주었다.",
        "그녀의 검사는 정확했지만, 가문 해에 이루어진 것이었다."
      ],
      ko2: [
        "설계를 바꾸면 공사가 늦어지고 위원회 앞에서 부끄러움을 당할 터였다.",
        "그런데도 그녀는 기록을 내놓고 받침대를 더 안쪽 땅으로 옮기자고 제안했다.",
        "위원회는 비용을 두고 불평했지만, 끝내 새 계획을 승인했다.",
        "6년 뒤, 수십 년 만의 가장 큰 홍수가 동쪽 강둑을 휩쓸어 갔지만 다리는 멀쩡했다.",
        "이네스는 뒤이은 기념식에 어부를 초대했고, 이제 다리의 작은 표지판에는 그의 이름이 그녀의 이름 옆에 적혀 있다."
      ],
      gl: { verified: "검증된", politely: "공손히", crooked: "구부러진", dismissed: "흘려들었다, 무시했다", about: "~에 대해", eventually: "결국", revealed: "드러냈다, 보여 주었다", major: "큰, 주요한", conducted: "실시된" },
      ctp: { at: 1, wrong: [
        "Therefore, she kept the original drawings and said nothing about the records to anyone.",
        "Its members met on the second floor of an old government building."
      ], ev: [9, 11], why: "부끄러움을 무릅쓰고(앞) 새 계획을 내놓아야 위원회가 그것을 승인할 수 있어요(뒤). 처음 도면을 그대로 두면 「새 계획」이 나올 수 없어요." },
      hl: [
        { q: "Why did Ines ignore the fisherman's remark at first?", qko: "이네스는 처음에 왜 어부의 말을 흘려들었나요?", a: "her soil tests had shown nothing unusual" },
        { q: "How did the committee react to the cost of the new plan?", qko: "위원회는 새 계획의 비용에 어떻게 반응했나요?", a: "complained about the cost, but in the end it approved the new plan" }
      ],
      idea: { a: "Local experience can reveal risks that careful measurements miss.", wrong: [
        "Ines made an error when she calculated the size of the new bridge.",
        "The fisherman wanted to stop the bridge from being built.",
        "The committee refused to pay for any change to the design."
      ], ev: [3, 7, 8], why: "정확한 검사도 가문 해의 것이라 놓친 위험을, 강가에 사는 어부의 경험이 알려 주었어요." },
      title: { a: "What the Fisherman Knew", wrong: [
        "The Cheapest Way to Build a Bridge",
        "Fishing in Dangerous Waters",
        "A Committee's Secret Records",
        "Planting Trees Along the River"
      ], ev: [3, 12, 13], why: "어부가 알고 있던 사실이 다리를 살린 이야기예요." }
    },
    {
      key: "botanist-sketchbook", lv: 3, genre: "story", min: 8,
      p1: [
        "On the third day of the expedition, Dr. Hale's camera slipped from her hands and vanished into a ravine.",
        "She had planned to [[document|documents|documented|documentary|documentation]] the mountain's orchids with hundreds of photographs.",
        "Now her only [[remaining|remain|remained|remains|remainder]] tools were a pencil and a damp notebook.",
        "Reluctantly, she sat down [[beside|besides|between|aside|into]] the first flower and began to draw.",
        "Her early sketches were [[clumsy|clumsily|clumsiness|clump|clam]], and each one took nearly an hour.",
        "A photograph, by [[contrast|contrasts|contrasted|contrary|contrasting]], would have taken a second.",
        "But drawing forced her to [[examine|examines|examined|examining|examination]] every vein, hair, and fold.",
        "By the end of the week, she had noticed a [[faint|faintly|faintness|fainted|fainting]] ring of hairs inside one flower that no guidebook [[mentioned|mention|mentioning|to mention|mentionable]].",
        "She later [[compared|compare|comparing|comparison|comparable]] it with dried samples at the university, and none of them matched."
      ],
      p2: [
        "Two years later, the plant was recognized as a new species.",
        "While preparing her report, she discovered that other scientists had photographed it at least four times.",
        "None of them had noticed the ring, although it was visible in every picture.",
        "Dr. Hale now asks her students to draw a plant before they are allowed to photograph it.",
        "They complain at first, but most of them admit that they had never really looked at a leaf before."
      ],
      ko1: [
        "탐사 사흘째 되던 날, 헤일 박사의 사진기가 손에서 미끄러져 깊은 골짜기로 사라졌다.",
        "그녀는 그 산의 난초를 사진 수백 장으로 기록할 계획이었다.",
        "이제 남은 도구는 연필 한 자루와 축축한 공책뿐이었다.",
        "마지못해 그녀는 첫 번째 꽃 옆에 앉아 그림을 그리기 시작했다.",
        "처음 그린 그림들은 서툴렀고, 한 장에 한 시간 가까이 걸렸다.",
        "그와 달리 사진이었다면 1초면 되었을 것이다.",
        "그러나 그림을 그리려면 잎맥과 털과 주름을 하나하나 살펴보아야 했다.",
        "그 주가 끝날 무렵, 그녀는 한 꽃의 안쪽에서 어떤 도감에도 나오지 않는 희미한 고리 모양의 털을 알아챘다.",
        "나중에 그녀는 그것을 대학에 있는 말린 표본과 견주어 보았는데, 맞는 것이 하나도 없었다."
      ],
      ko2: [
        "2년 뒤, 그 식물은 새로운 종으로 인정받았다.",
        "보고서를 준비하다가 그녀는 다른 과학자들이 그 식물을 적어도 네 번이나 사진으로 찍었다는 것을 알게 되었다.",
        "그 고리는 모든 사진에 보였지만, 그들 가운데 아무도 알아채지 못했다.",
        "헤일 박사는 이제 학생들에게 식물 사진을 찍기 전에 먼저 그려 보게 한다.",
        "학생들은 처음에는 불평하지만, 대부분은 전에 잎을 제대로 본 적이 없었다고 인정한다."
      ],
      gl: { document: "기록하다", remaining: "남아 있는", beside: "~ 옆에", clumsy: "서투른", contrast: "by contrast = 그와 달리", examine: "자세히 살펴보다", faint: "희미한", mentioned: "언급했다", compared: "견주었다, 비교했다" },
      ctp: { at: 1, wrong: [
        "She celebrated by buying a lighter camera and throwing away the notebook that had slowed her down.",
        "Orchids are popular gifts because their flowers last for a long time."
      ], ev: [9, 11], why: "뒤 문장의 「그들 가운데 아무도」와 「모든 사진」이 가리킬 대상, 곧 전에 그 식물을 찍은 과학자들이 나와야 해요." },
      hl: [
        { q: "What happened to Dr. Hale's camera?", qko: "헤일 박사의 사진기는 어떻게 되었나요?", a: "slipped from her hands and vanished into a ravine" },
        { q: "What does Dr. Hale ask her students to do before taking photographs?", qko: "헤일 박사는 학생들에게 사진을 찍기 전에 무엇을 하게 하나요?", a: "draw a plant" }
      ],
      idea: { a: "Drawing slowly can reveal details that people miss in a photograph.", wrong: [
        "Photographs have no place in scientific research.",
        "Dr. Hale discovered the plant by studying old photographs.",
        "The ring of hairs could not be seen in any photograph."
      ], ev: [6, 7, 11], why: "그림을 그리며 살펴본 덕분에, 사진에도 있었지만 아무도 보지 못한 고리를 찾았어요. 고리는 모든 사진에 보였어요." },
      title: { a: "Learning to Look Closely", wrong: [
        "How to Grow Orchids at Home",
        "Mountain Climbing for Beginners",
        "The Invention of Photography",
        "Keeping Your Camera Safe"
      ], ev: [6, 11, 13], why: "제대로 「보는」 법을 배우게 된 이야기 전체를 담았어요." }
    },
    // ── 모의고사 전용(난이도마다 정보 1 · 이야기 1) ──
    {
      key: "mock-sea-otters", lv: 1, genre: "info", min: 7, mock: true,
      p1: [
        "Sea otters are furry animals that live along the coast of the North Pacific Ocean.",
        "They spend most of their lives in the water and even [[sleep|sleeps|slept|sleeping|sleepy]] on their backs.",
        "Their thick fur [[keeps|keep|keeping|keeper|to keep]] them warm because they do not have a layer of fat like whales.",
        "Sea otters are also very [[smart|smartly|smarter|smartness|smartest]].",
        "They put a flat stone on their stomachs and [[hit|hits|hitting|hitter|height]] shellfish against it until the shells open.",
        "Some otters even carry a stone [[under|until|since|during|while]] one arm when they swim."
      ],
      p2: [
        "Otters are important to the plants in the sea, too.",
        "They eat sea urchins, which are small animals covered with sharp spines.",
        "Without otters, the urchins would eat too much kelp, a kind of tall seaweed.",
        "Many fish need this tall seaweed as a safe home.",
        "So when people protect sea otters, they protect many other animals at the same time."
      ],
      ko1: [
        "해달은 북태평양 바닷가를 따라 사는 털 많은 동물이다.",
        "해달은 삶의 대부분을 물에서 보내며, 잠도 물 위에 등을 대고 누워서 잔다.",
        "해달은 고래와 달리 지방층이 없어서, 두꺼운 털이 몸을 따뜻하게 지켜 준다.",
        "해달은 매우 똑똑하기도 하다.",
        "해달은 배 위에 납작한 돌을 올려놓고 껍데기가 열릴 때까지 조개를 돌에 내리친다.",
        "어떤 해달은 헤엄칠 때 한쪽 팔 밑에 돌을 끼고 다니기까지 한다."
      ],
      ko2: [
        "해달은 바다의 식물에게도 중요하다.",
        "해달은 성게를 먹는데, 성게는 날카로운 가시로 덮인 작은 동물이다.",
        "해달이 없으면 성게가 키 큰 해초인 켈프를 너무 많이 먹어 치울 것이다.",
        "많은 물고기에게는 안전한 집으로 이 키 큰 해초가 필요하다.",
        "그래서 사람들이 해달을 보호하면 다른 많은 동물도 함께 보호하게 된다."
      ],
      gl: { sleep: "자다", keeps: "(어떤 상태로) 지켜 주다", smart: "똑똑한", hit: "치다", under: "~ 밑에" },
      ctp: { at: 2, wrong: [
        "Some restaurants serve sea urchins with rice and lemon.",
        "Whales travel thousands of miles to find warmer water."
      ], ev: [7, 9], why: "뒤 문장의 「이 키 큰 해초」가 처음 나오는 문장이 필요해요. 해달 → 성게 → 해초 → 물고기로 이어져요." },
      hl: [
        { q: "Why do sea otters need thick fur?", qko: "해달에게는 왜 두꺼운 털이 필요한가요?", a: "because they do not have a layer of fat like whales" },
        { q: "What are sea urchins covered with?", qko: "성게는 무엇으로 덮여 있나요?", a: "sharp spines" }
      ],
      idea: { a: "Protecting sea otters also helps other life in the ocean.", wrong: [
        "Sea otters are dangerous to the fish that live in seaweed.",
        "Sea otters stay warm in the ocean because they have a lot of fat.",
        "Sea urchins help the seaweed grow taller."
      ], ev: [8, 9, 10], why: "해달이 성게를 먹어 해초와 물고기까지 지킨다는 뒤 문단의 결론이에요." },
      title: { a: "Small Animals with a Big Job", wrong: [
        "How Whales Stay Warm",
        "Cooking with Seaweed",
        "The Deepest Part of the Ocean",
        "Collecting Stones on the Beach"
      ], ev: [6, 10], why: "작은 해달이 바다 생물 전체에 큰 몫을 한다는 글이에요." }
    },
    {
      key: "mock-video-call-soup", lv: 1, genre: "story", min: 8, mock: true,
      p1: [
        "Last month, Hana's older brother moved to Chile to study.",
        "Their grandmother missed him and wanted to [[see|sees|saw|seeing|seen]] his face.",
        "Hana gave her an old tablet and [[showed|show|showing|shown|showy]] her how to make a video call.",
        "It was not easy, because the letters on the screen were too [[small|smaller|smallest|smallness|smell]] for her.",
        "Hana made the letters bigger and drew the steps [[on|of|at|among|until]] a piece of paper.",
        "Her grandmother practiced every day and never gave [[up|down|by|away|at]]."
      ],
      p2: [
        "One Sunday night, Hana heard laughter in the living room.",
        "Her grandmother was talking with Hana's brother on the tablet, and nobody had helped her.",
        "She was even teaching him how to cook her famous soup.",
        "He held up a pot and asked whether he should add more salt.",
        "Hana smiled, because now her grandmother was the teacher."
      ],
      ko1: [
        "지난달 하나의 오빠가 공부하러 칠레로 떠났다.",
        "할머니는 손자가 그리워 얼굴을 보고 싶어 하셨다.",
        "하나는 할머니께 쓰던 태블릿을 드리고 영상 통화를 하는 법을 보여 드렸다.",
        "화면의 글자가 할머니께 너무 작아서 쉽지 않았다.",
        "하나는 글자를 더 크게 하고 순서를 종이에 그려 드렸다.",
        "할머니는 날마다 연습하셨고 결코 포기하지 않으셨다."
      ],
      ko2: [
        "어느 일요일 밤, 하나는 거실에서 웃음소리를 들었다.",
        "할머니가 태블릿으로 하나의 오빠와 이야기하고 계셨는데, 도와준 사람은 아무도 없었다.",
        "할머니는 자랑거리인 국을 끓이는 법까지 가르쳐 주고 계셨다.",
        "오빠는 냄비를 들어 보이며 소금을 더 넣어야 하는지 물었다.",
        "이제는 할머니가 선생님이었기에 하나는 미소를 지었다."
      ],
      gl: { see: "보다", showed: "보여 주었다", small: "작은", on: "~ 위에", up: "give up = 포기하다" },
      ctp: { at: 2, wrong: [
        "She was tired, so she went to bed before dinner.",
        "Chile is a long, narrow country in South America."
      ], ev: [7, 9, 10], why: "뒤 문장에서 냄비를 들고 소금을 물었고, 끝에서 「할머니가 선생님」이라고 했으니 요리를 가르친다는 문장이 와야 해요." },
      hl: [
        { q: "Why was the video call not easy for the grandmother?", qko: "할머니께 영상 통화가 쉽지 않았던 까닭은?", a: "because the letters on the screen were too small for her" },
        { q: "What did Hana's brother ask?", qko: "하나의 오빠는 무엇을 물었나요?", a: "whether he should add more salt" }
      ],
      idea: { a: "Hana's grandmother worked hard to learn a new way to talk with her family.", wrong: [
        "Hana's brother came home because he missed his grandmother's soup.",
        "Hana made the video call for her grandmother on Sunday night.",
        "The grandmother gave the tablet back because it was too difficult."
      ], ev: [4, 5, 7], why: "날마다 연습해 혼자서 영상 통화를 하게 된 것이 이야기의 중심이에요. 일요일에는 아무도 돕지 않았어요." },
      title: { a: "Grandmother Learns to Call", wrong: [
        "Studying in South America",
        "How to Choose a New Tablet",
        "A Letter to My Brother",
        "Sunday at the Restaurant"
      ], ev: [2, 5, 7], why: "할머니가 영상 통화를 배우는 과정이 이야기 전체예요." }
    },
    {
      key: "mock-six-dots", lv: 2, genre: "info", min: 7, mock: true,
      p1: [
        "Louis Braille was born in a small French town in 1809.",
        "When he was three, he was [[injured|injure|injury|injuring|injures]] by a sharp tool in his father's workshop, and he later became completely blind.",
        "At the age of ten, he [[entered|enter|entering|entrance|entry]] a school for blind children in Paris.",
        "The school had a few books with large raised letters, but they were heavy and [[difficult|difficulty|difficulties|differ|differently]] to read by touch.",
        "Then Louis learned about a system of raised dots that had been [[designed|design|designing|designer|designs]] for soldiers to read at night.",
        "It was a clever idea, but each symbol was too [[large|largely|larger|largest|enlarge]] to feel with one fingertip.",
        "Louis worked for years to make the system [[simpler|simply|simplicity|simplify|simplifies]].",
        "By the time he was fifteen, he had [[created|create|creating|creation|creates]] a code that used only six dots."
      ],
      p2: [
        "Many students at the school liked the new code and quickly began to use it.",
        "Some teachers, however, did not want to replace the old books with it.",
        "The code did not become the official system in France until 1854, two years after Louis had died.",
        "Since then, it has been adapted to many languages and is even used for music and mathematics.",
        "Today, braille can be found on elevator buttons, medicine boxes, and electronic screens whose dots rise and fall."
      ],
      ko1: [
        "루이 브라유는 1809년 프랑스의 작은 마을에서 태어났다.",
        "세 살 때 그는 아버지의 작업장에서 날카로운 연장에 다쳤고, 나중에 앞을 전혀 볼 수 없게 되었다.",
        "열 살 때 그는 파리에 있는 시각 장애 어린이 학교에 들어갔다.",
        "학교에는 크게 돋을새김한 글자로 된 책이 몇 권 있었지만, 무겁고 손끝으로 읽기 어려웠다.",
        "그러다 루이는 군인이 밤에 읽을 수 있도록 고안된 볼록한 점 체계를 알게 되었다.",
        "그것은 훌륭한 생각이었지만, 기호 하나하나가 손가락 끝 하나로 느끼기에는 너무 컸다.",
        "루이는 그 체계를 더 단순하게 만들려고 여러 해 동안 애썼다.",
        "열다섯 살이 되었을 때 그는 점 여섯 개만 쓰는 부호를 만들어 냈다."
      ],
      ko2: [
        "학교의 많은 학생이 새 부호를 좋아했고 곧 쓰기 시작했다.",
        "그러나 어떤 교사들은 옛 책을 그것으로 바꾸고 싶어 하지 않았다.",
        "그 부호는 루이가 죽은 지 2년 뒤인 1854년에야 프랑스의 공식 체계가 되었다.",
        "그 뒤로 그것은 여러 언어에 맞게 고쳐졌고, 음악과 수학에도 쓰인다.",
        "오늘날 점자는 승강기 단추, 약 상자, 그리고 점이 오르내리는 전자 화면에서 볼 수 있다."
      ],
      gl: { injured: "다친", entered: "들어갔다", difficult: "어려운", designed: "고안된, 설계된", large: "큰", simpler: "더 단순한", created: "만들어 냈다" },
      ctp: { at: 1, wrong: [
        "As a result, soldiers stopped using maps at night.",
        "The school stood near a large park in the center of Paris."
      ], ev: [8, 10], why: "학생들은 좋아했지만(앞) 공식 체계가 되기까지 오래 걸렸어요(뒤). 그 사이에 반대한 사람들이 나와야 자연스러워요." },
      hl: [
        { q: "Why was the system for soldiers hard for blind readers to use?", qko: "군인용 체계는 왜 시각 장애 독자가 쓰기 어려웠나요?", a: "each symbol was too large to feel with one fingertip" },
        { q: "Where can braille be found today?", qko: "오늘날 점자는 어디에서 볼 수 있나요?", a: "on elevator buttons, medicine boxes, and electronic screens" }
      ],
      idea: { a: "A student improved an existing idea and gave blind people a better way to read.", wrong: [
        "Louis Braille created his code to help soldiers communicate.",
        "The code became official while Louis was still at school.",
        "Electronic screens have made braille unnecessary."
      ], ev: [4, 6, 7], why: "군인용 점 체계라는 이미 있던 생각을 학생 루이가 단순하게 고쳐 만들었어요. 공식 체계가 된 것은 그가 죽은 뒤예요." },
      title: { a: "The Boy Behind the Six Dots", wrong: [
        "Life as a Soldier in France",
        "The Oldest School in Paris",
        "Making Tools in a Workshop",
        "How Books Became Cheaper"
      ], ev: [0, 7, 10], why: "여섯 점 부호를 만든 소년 루이의 이야기예요." }
    },
    {
      key: "mock-stopped-train", lv: 2, genre: "story", min: 8, mock: true,
      p1: [
        "Heavy snow stopped the last train of the evening at a tiny station in the mountains.",
        "At first, the passengers sat in [[silence|silent|silently|silencing|silenced]] and stared at their phones.",
        "Then the heating failed, and a small boy began to [[cry|cries|cried|crier|crying]].",
        "An old woman took a ball of red string out of her bag and showed him how to [[make|makes|made|making|maker]] a star with it.",
        "A student offered everyone tea [[from|since|until|above|among]] a large flask she was carrying.",
        "[[Before|Below|During|Despite|Beyond]] long, people who had never met were sharing sandwiches and stories.",
        "A man who had been [[complaining|complain|complaint|complained|complains]] loudly about the delay took out a guitar.",
        "He played badly, but [[nobody|anybody|anyone|nothing|anything]] cared."
      ],
      p2: [
        "When the train finally moved at four in the morning, people looked almost disappointed.",
        "The student passed around a notebook so that everyone could write down their address.",
        "Nobody really expected to use it.",
        "The following winter, however, twelve of the passengers met at the same tiny station.",
        "They have returned every year since then, and they always hope for snow."
      ],
      ko1: [
        "폭설 때문에 그날 저녁 마지막 기차가 산속의 아주 작은 역에 멈추었다.",
        "처음에 승객들은 말없이 앉아 휴대 전화만 들여다보았다.",
        "그러다 난방이 꺼졌고, 한 어린 소년이 울기 시작했다.",
        "한 할머니가 가방에서 빨간 실 뭉치를 꺼내 실로 별을 만드는 법을 보여 주었다.",
        "한 학생은 가지고 있던 커다란 보온병의 차를 모두에게 권했다.",
        "오래지 않아, 만난 적 없던 사람들이 샌드위치와 이야기를 나누고 있었다.",
        "기차가 늦는다고 큰 소리로 불평하던 남자가 기타를 꺼냈다.",
        "그는 서툴게 연주했지만 아무도 신경 쓰지 않았다."
      ],
      ko2: [
        "마침내 새벽 네 시에 기차가 움직였을 때, 사람들은 거의 아쉬워하는 듯 보였다.",
        "학생은 모두가 주소를 적을 수 있도록 공책을 돌렸다.",
        "그것을 정말 쓰게 되리라고 생각한 사람은 없었다.",
        "그러나 이듬해 겨울, 승객 가운데 열두 명이 그 작은 역에서 다시 만났다.",
        "그 뒤로 그들은 해마다 다시 오며, 늘 눈이 오기를 바란다."
      ],
      gl: { silence: "침묵(in silence = 말없이)", cry: "울다", make: "만들다", from: "~에서 (나온)", Before: "before long = 오래지 않아", complaining: "불평하는", nobody: "아무도 ~ 않다" },
      ctp: { at: 2, wrong: [
        "She had used the notebook to prepare for her final exams.",
        "Trains in the mountains are usually painted in bright colors."
      ], ev: [9, 11], why: "주소를 적은 공책(앞)을 쓸 일이 없으리라 여겼는데 「however」 다시 만났다(뒤)로 뒤집혀요." },
      hl: [
        { q: "What did the old woman take out of her bag?", qko: "할머니는 가방에서 무엇을 꺼냈나요?", a: "a ball of red string" },
        { q: "Why did the student pass around a notebook?", qko: "학생은 왜 공책을 돌렸나요?", a: "so that everyone could write down their address" }
      ],
      idea: { a: "An unpleasant delay turned strangers into friends.", wrong: [
        "The passengers asked the man to stop playing the guitar.",
        "The passengers never saw one another again after that night.",
        "The old woman was angry about the noise on the train."
      ], ev: [5, 11, 12], why: "만난 적 없던 사람들이 음식을 나누고, 해마다 다시 만나는 사이가 되었어요." },
      title: { a: "The Night the Train Stood Still", wrong: [
        "How to Play the Guitar",
        "Safe Driving in the Snow",
        "A Student's Travel Notebook",
        "The Fastest Train in the Mountains"
      ], ev: [0, 8, 12], why: "기차가 멈춘 하룻밤이 모든 일의 시작이에요." }
    },
    {
      key: "mock-sunk-cost", lv: 3, genre: "info", min: 7, mock: true,
      p1: [
        "Imagine that you have paid for a concert ticket, but on the day of the show you feel ill and a storm is approaching.",
        "Many people would go anyway, [[simply|simple|simplify|simplicity|simpler]] because they do not want to waste the money.",
        "Economists call this [[tendency|tend|tends|tended|tending]] the sunk cost fallacy.",
        "A sunk cost is money, time, or effort that has already been spent and cannot be [[recovered|recover|recovery|recovering|recovers]].",
        "[[Logically|Logical|Logic|Logician|Illogical]], such costs should have no influence on a decision, since they remain the same whatever we choose.",
        "In practice, however, they [[affect|affects|effect|affection|affecting]] us strongly.",
        "Students stay in courses they dislike, and companies continue to [[fund|funds|funded|funding|founder]] projects that are clearly failing.",
        "One [[explanation|explain|explanatory|explained|explaining]] is that stopping feels like admitting a mistake.",
        "Another is that losses are more [[painful|painfully|pain|pained|pains]] to us than gains of [[equal|equally|equality|equals|equalize]] size are pleasant."
      ],
      p2: [
        "Experts suggest a simple question that can weaken the effect.",
        "Instead of asking how much has been spent, ask whether you would start the same project today.",
        "If the answer is no, continuing is probably a mistake, no matter how much has been invested.",
        "Some organizations go further and set conditions for ending a project before it even begins.",
        "Of course, giving up is not always wise, but the decision should depend on the future rather than the past."
      ],
      ko1: [
        "공연 표를 샀는데, 공연 날 몸이 아프고 폭풍우가 다가오고 있다고 상상해 보자.",
        "많은 사람은 단지 돈을 낭비하고 싶지 않다는 이유로 그래도 갈 것이다.",
        "경제학자들은 이런 경향을 「매몰 비용 오류」라고 부른다.",
        "매몰 비용은 이미 써 버려서 되찾을 수 없는 돈, 시간, 노력이다.",
        "논리적으로 보면 이런 비용은 결정에 영향을 주지 않아야 한다. 무엇을 고르든 그대로이기 때문이다.",
        "그러나 실제로는 우리에게 큰 영향을 준다.",
        "학생들은 싫어하는 강의를 계속 듣고, 회사들은 분명히 실패하고 있는 사업에 계속 돈을 댄다.",
        "한 가지 설명은, 그만두는 것이 실수를 인정하는 것처럼 느껴진다는 것이다.",
        "또 하나는, 같은 크기의 이익이 주는 기쁨보다 손실이 주는 아픔이 더 크다는 것이다."
      ],
      ko2: [
        "전문가들은 이 영향을 줄일 수 있는 간단한 질문을 권한다.",
        "얼마나 썼는지 묻는 대신, 오늘이라면 같은 일을 시작하겠는지 물어보라는 것이다.",
        "답이 「아니요」라면, 얼마를 들였든 계속하는 것은 아마도 실수일 것이다.",
        "어떤 조직은 한 걸음 더 나아가, 일이 시작되기도 전에 그만둘 조건을 정해 둔다.",
        "물론 포기가 늘 지혜로운 것은 아니지만, 결정은 과거가 아니라 미래에 달려 있어야 한다."
      ],
      gl: { simply: "단지", tendency: "경향", recovered: "되찾은", Logically: "논리적으로", affect: "영향을 주다", fund: "돈을 대다", explanation: "설명", painful: "고통스러운", equal: "같은, 동등한" },
      ctp: { at: 1, wrong: [
        "Most successful companies have never abandoned a single project, even one that was losing money.",
        "It is also helpful to buy tickets early, because prices usually rise."
      ], ev: [9, 11], why: "앞 문장의 「간단한 질문」이 무엇인지 나와야 하고, 뒤 문장의 「답이 아니요라면」이 그 질문을 이어받아요." },
      hl: [
        { q: "Why would many people still go to the concert?", qko: "많은 사람은 왜 그래도 공연에 갈까요?", a: "because they do not want to waste the money" },
        { q: "What do some organizations do before a project begins?", qko: "어떤 조직은 일이 시작되기 전에 무엇을 하나요?", a: "set conditions for ending a project" }
      ],
      idea: { a: "Decisions should be based on what lies ahead, not on what has been spent.", wrong: [
        "People should always finish the projects they have started.",
        "Losing something hurts less than most people expect.",
        "Sunk costs can be recovered if people are patient enough."
      ], ev: [4, 10, 13], why: "마지막 문장 「과거가 아니라 미래」를 다른 말로 바꾼 생각이에요. 매몰 비용은 되찾을 수 없는 비용이에요." },
      title: { a: "When Letting Go Makes Sense", wrong: [
        "How to Get Cheap Concert Tickets",
        "Why Storms Are Hard to Predict",
        "Choosing the Right University Course",
        "The Secrets of Rich Companies"
      ], ev: [2, 11, 13], why: "이미 쓴 비용에 매이지 않고 그만두는 것이 옳을 때를 다룬 글이에요." }
    },
    {
      key: "mock-referee-apology", lv: 3, genre: "story", min: 8, mock: true,
      p1: [
        "With one minute left in the final, the referee, Tomas Weil, blew his whistle and pointed to the penalty spot.",
        "He was [[certain|certainly|certainty|certify|ascertain]] that he had seen a defender push the striker.",
        "The penalty was scored, the match ended, and half of the stadium [[erupted|erupt|erupting|eruption|eruptive]] in joy.",
        "Later, alone in the changing room, Tomas [[watched|watch|watching|watchful|watcher]] the replay on his phone.",
        "The striker had [[tripped|trip|tripping|trips|to trip]] over his own foot; nobody had touched him.",
        "According to the rules, the result could not be [[altered|alter|altering|alters|alteration]], and no referee was required to comment.",
        "His colleagues [[advised|advises|advising|advice|adviser]] him to say nothing, since the anger would fade within days.",
        "[[Despite|Although|However|Because|Unless]] their warning, he walked to the losing team's bus.",
        "Standing at the open door, he [[apologized|apology|apologizing|apologetic|apologize]] to the players and described [[exactly|exact|exactness|exacting|exacted]] what he had missed."
      ],
      p2: [
        "The bus was silent for several seconds, and Tomas prepared himself for insults.",
        "Instead, the defender he had punished stood up and shook his hand.",
        "\"I told my son that I didn't push anyone,\" the player said, \"and now he will believe me.\"",
        "The newspapers criticized Tomas for a week, and some demanded that he retire.",
        "He refereed for nine more seasons, however, and players argued with him less than with anyone else."
      ],
      ko1: [
        "결승전이 1분 남았을 때, 심판 토마스 바일은 호루라기를 불고 페널티 지점을 가리켰다.",
        "그는 수비수가 공격수를 미는 것을 보았다고 확신했다.",
        "페널티 킥이 들어가고 경기가 끝나자, 경기장의 절반이 기쁨으로 들끓었다.",
        "나중에 탈의실에 혼자 남은 토마스는 휴대 전화로 다시 보기를 보았다.",
        "공격수는 자기 발에 걸려 넘어진 것이었고, 아무도 그를 건드리지 않았다.",
        "규정에 따르면 결과는 바꿀 수 없었고, 심판이 해명할 의무도 없었다.",
        "동료들은 분노가 며칠이면 가라앉을 테니 아무 말도 하지 말라고 조언했다.",
        "그들의 만류에도 그는 진 팀의 버스로 걸어갔다.",
        "열린 문 앞에 서서 그는 선수들에게 사과하고, 자기가 무엇을 놓쳤는지 정확히 설명했다."
      ],
      ko2: [
        "버스 안은 몇 초 동안 조용했고, 토마스는 욕을 들을 각오를 했다.",
        "그런데 그가 벌을 준 수비수가 일어나 그의 손을 잡았다.",
        "「아들에게 저는 아무도 밀지 않았다고 말했어요.」 선수가 말했다. 「이제 아들이 저를 믿을 겁니다.」",
        "신문들은 일주일 동안 토마스를 비판했고, 어떤 신문은 은퇴하라고 요구했다.",
        "그러나 그는 아홉 시즌을 더 심판으로 뛰었고, 선수들은 다른 누구보다 그에게 덜 항의했다."
      ],
      gl: { certain: "확신하는", erupted: "터져 나왔다, 들끓었다", watched: "보았다", tripped: "발이 걸렸다", altered: "바뀐", advised: "조언했다", Despite: "~에도 불구하고", apologized: "사과했다", exactly: "정확히" },
      ctp: { at: 1, wrong: [
        "Then the driver closed the door, started the engine, and left for the airport.",
        "The stadium had been repaired only a few months before the final."
      ], ev: [9, 11], why: "욕을 들을 각오를 했는데(앞) Instead로 뜻밖의 일이 일어나고, 뒤 문장의 「그 선수」가 바로 이 수비수예요." },
      hl: [
        { q: "Why had the striker actually fallen?", qko: "공격수는 실제로 왜 넘어졌나요?", a: "tripped over his own foot" },
        { q: "Why did the colleagues tell Tomas to say nothing?", qko: "동료들은 왜 토마스에게 아무 말도 하지 말라고 했나요?", a: "since the anger would fade within days" }
      ],
      idea: { a: "Admitting an error openly can earn more respect than hiding it.", wrong: [
        "The result of the final was changed after Tomas apologized to the players.",
        "Tomas gave the penalty because he wanted one team to win.",
        "Tomas lost his job because the newspapers criticized him."
      ], ev: [8, 10, 13], why: "숨길 수 있었던 실수를 사과한 뒤, 선수들이 그에게 덜 항의했다는 마지막 문장이 근거예요. 결과는 바꿀 수 없었어요." },
      title: { a: "A Referee's Honest Apology", wrong: [
        "How to Score a Penalty",
        "The Stadium's Final Season",
        "A Father's Advice to His Son",
        "Rules Every Defender Should Know"
      ], ev: [8, 10, 13], why: "심판이 자기 실수를 솔직히 사과한 일이 이야기의 중심이에요." }
    }
  ];
  ir.version = 3;
  ir.items.push(...list);
  ir.fresh = (ir.fresh || []).concat(list.map((x) => x.key));
})(DET.packs.interactiveReading);
