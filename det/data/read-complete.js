// Read and Complete 문제은행 (1판, 2026-11-28) — Claude가 새로 지은 문단입니다(교재 문제 아님).
// [제목, 난이도, 한 줄 요약(한국어), [문장, 문장, ...]]
// {단어|한글 뜻}은 힌트용 뜻 표시입니다. 빈칸 자체는 앱이 C-test 규칙으로 자동으로 만듭니다(js/read-complete.js):
//   둘째 문장 ~ 끝에서 둘째 문장의 소문자 단어를 하나 걸러 하나씩(최대 20칸) · 첫·끝 문장은 빈칸 없음(공식 2026)
//   · 고유명사·숫자·한 글자 단어는 건너뜀 → 빈칸끼리 붙지 않음
// 화면에는 단어의 앞 절반만 보여 주고(홀수면 뒤를 더 지움) 나머지를 쓰게 합니다. 빈칸마다 따로 채점.
// 교재 분석 뒤에는 같은 모양으로 문단을 더합니다(문제 번호 = 제목).
window.DET = window.DET || {};
DET.packs = DET.packs || {};
DET.packs.readComplete = {
  id: "rc",
  version: 2, // 2판(2026-11-28): 빈칸을 C-test 규칙으로 자동 생성(교재 분석 반영). {단어|뜻}은 힌트용 뜻 표시로만 씀
  // 빈칸이 될 수 있는 내용어의 뜻(힌트용). 기능어 뜻은 js/read-complete.js의 FUNC에 있습니다.
  glossary: {
    group: "무리", bus: "버스", library: "도서관", wheels: "바퀴", town: "마을", week: "주", newspapers: "신문",
    brain: "뇌", learned: "배운", body: "몸", ready: "준비된", morning: "아침", hours: "시간", sleep: "잠",
    tomatoes: "토마토", rows: "줄", plants: "식물", class: "수업", vegetables: "채소", kitchen: "부엌", paper: "종이",
    bins: "통", few: "몇몇의", dinosaur: "공룡", lived: "살았다", ago: "~전에", old: "오래된", moving: "움직이는",
    took: "데려갔다", bake: "굽다", cookies: "쿠키", home: "집", expected: "예상했다", inside: "안에서", stories: "이야기",
    habits: "습관들", years: "해", habit: "습관", replace: "대체하다", flower: "꽃", produce: "생산하다", food: "음식",
    eat: "먹다", process: "과정", bee: "벌", countries: "나라들", disease: "질병", writing: "쓰기", memory: "기억",
    students: "학생들", ideas: "생각들", own: "자신의", extra: "추가의", seems: "~인 것 같다", understand: "이해하다",
    material: "자료", happens: "일어나다", roads: "도로", buildings: "건물", heat: "열", night: "밤", trees: "나무",
    provide: "제공하다", cities: "도시들", white: "흰", spaces: "공간", study: "공부", rules: "규칙", quickly: "빨리",
    practice: "연습", clay: "점토", skin: "가죽", rivers: "강", always: "항상", information: "정보", often: "자주",
    feeling: "느끼는 것", skills: "기술", possible: "가능한", weeks: "주", called: "~라고 불리는", fashion: "패션",
    people: "사람들", buy: "사다", away: "멀리", sooner: "더 빨리", huge: "엄청난", waste: "쓰레기", landfills: "매립지",
    year: "해", patients: "환자들", symptoms: "증상", placebo: "위약", strongly: "강하게", influence: "영향을 주다",
    therefore: "그러므로", whether: "~인지", truly: "정말로", farms: "농장", needed: "필요한", however: "그러나",
    urban: "도시의", cannot: "~할 수 없다", traditional: "전통적인", pieces: "조각", witnesses: "목격자들", same: "같은",
    suggest: "시사하다", short: "짧은", mental: "정신적인", affect: "영향을 주다", antibiotics: "항생제", early: "일찍",
    warn: "경고하다", threat: "위협", small: "작은", owned: "소유했다", press: "인쇄기", major: "주요한", offers: "주다",
    encourages: "부추기다", again: "다시", task: "일, 과제", screen: "화면", off: "꺼진", entirely: "완전히", half: "절반",
    dies: "죽다, 사라지다", way: "방식", world: "세계", elderly: "나이 든"
  },
  items: [
    // ── 쉬움 ──
    ["A Library on Wheels", 1, "도서관이 없는 마을을 찾아가는 버스 도서관 이야기", [
      "In some small towns, there is no public library.",
      "To solve this {problem|문제}, a group of {volunteers|자원봉사자} turned an old bus {into|~으로} a library on wheels.",
      "The bus {visits|방문하다} a different town {every|매} week and {stays|머무르다} for the whole {afternoon|오후}.",
      "Children can {borrow|빌리다} books, and adults can {read|읽다} newspapers {inside|안에서}.",
      "Many people say the bus has become the most welcome visitor in their town."]],
    ["Why We Need Sleep", 1, "잠이 뇌와 몸에 하는 일, 청소년에게 필요한 잠", [
      "Sleep is as important for our health as food and water.",
      "While we {rest|쉬다}, our brain {stores|저장하다} what we learned {during|~동안} the day.",
      "Our body also {repairs|고치다} itself and {gets|~하게 되다} ready for the {next|다음의} morning.",
      "Teenagers {need|필요하다} about nine hours of sleep, {but|그러나} many get much {less|더 적게}.",
      "Turning off phones an hour before bed is one simple way to sleep better."]],
    ["The School Garden", 1, "반 친구들과 학교 텃밭을 가꾼 경험", [
      "Last spring, our class started a small garden behind the school.",
      "We {planted|심었다} tomatoes, beans, and {flowers|꽃} in long rows.",
      "Every {morning|아침}, two students {watered|물을 주었다} the plants {before|~전에} class.",
      "By {summer|여름}, the tomatoes were red and {ready|준비된} to {eat|먹다}.",
      "We {shared|나누었다} the vegetables with the {lunch|점심} kitchen.",
      "Working together in the garden taught us patience and teamwork."]],
    ["Recycling at Home", 1, "집에서 분리수거하는 방법과 그 효과", [
      "Recycling helps keep our cities clean.",
      "At {home|집}, we {separate|분리하다} paper, plastic, and {glass|유리} into {different|서로 다른} bins.",
      "Old {bottles|병} can be {made|만들어진} into new ones, and paper can {become|~이 되다} new books.",
      "It {takes|(시간이) 걸리다} only a few {minutes|분} each day.",
      "If every family does a little, the result can be very large."]],
    ["A Trip to the Museum", 1, "과학 수업 박물관 견학에서 본 공룡 뼈와 화석", [
      "On Friday, our science class took a trip to the city museum.",
      "We saw the {bones|뼈} of a huge dinosaur {that|~인(관계사)} lived millions of {years|해} ago.",
      "A guide {explained|설명했다} how {scientists|과학자} find and {clean|닦다} old fossils.",
      "My {favorite|가장 좋아하는} part was a room {full|가득 찬} of moving {models|모형}.",
      "I want to go back with my family next month."]],
    ["Learning to Swim", 1, "물을 무서워하던 아이가 수영을 배운 이야기", [
      "When I was ten, I was afraid of water.",
      "My {father|아버지} took me to a {pool|수영장} every weekend to {practice|연습하다}.",
      "At {first|처음에}, I could only {float|(물에) 뜨다} for a few {seconds|초}.",
      "Slowly, I {learned|배웠다} to kick my legs and {move|움직이다} my arms {together|함께}.",
      "Now swimming is one of my favorite sports."]],
    ["The Bake Sale", 1, "동아리가 빵 판매로 동물 보호소 기금을 모은 일", [
      "Our club wanted to raise money for a local animal shelter.",
      "We {decided|결정했다} to {hold|열다} a bake sale {after|~후에} school.",
      "Each {member|회원} baked cookies or {cakes|케이크} at home the {night|밤} before.",
      "We {sold|팔았다} everything in two hours and {raised|모았다} more {than|~보다} we expected.",
      "The shelter used the money to buy food and blankets for the dogs."]],
    ["A Rainy Day", 1, "소풍이 취소된 비 오는 날을 즐겁게 보낸 이야기", [
      "The forecast said it would be sunny, but it rained all day.",
      "We had to {cancel|취소하다} our {picnic|소풍} and {stay|머무르다} inside.",
      "Instead, my {sister|여동생, 언니} and I {built|만들었다} a tent out of {blankets|담요}.",
      "We {read|읽었다} stories with a {flashlight|손전등} and {ate|먹었다} snacks.",
      "In the end, it was one of the best days of the summer."]],
    // ── 보통 ──
    ["The Power of Habits", 2, "습관의 세 부분과 나쁜 습관을 바꾸는 방법", [
      "Most of what we do each day is not the result of careful decisions.",
      "Instead, it {comes|오다} from habits that we {formed|형성했다} over many years.",
      "Researchers {believe|믿다} that a habit has three {parts|부분}: a signal, an action, and a {reward|보상}.",
      "To {change|바꾸다} a bad habit, it is often {easier|더 쉬운} to replace the {routine|일상적 행동} than to remove it {completely|완전히}.",
      "Small, steady changes can lead to large results over time."]],
    ["Bees and Our Food", 2, "꿀벌이 식량에 하는 역할과 줄어드는 꿀벌", [
      "Bees do much more than make honey.",
      "As they {travel|이동하다} from flower to flower, they {carry|나르다} pollen that plants {need|필요하다} to produce fruit.",
      "About one third of the food we eat {depends|의존하다} on this process.",
      "In {recent|최근의} years, however, bee {populations|개체 수} have {declined|감소했다} in many countries.",
      "Scientists {point|가리키다} to pesticides, disease, and the {loss|상실} of wild flowers as possible causes.",
      "Protecting bees is therefore important for farmers and for everyone who eats."]],
    ["Writing by Hand", 2, "손으로 필기하면 기억에 도움이 되는 까닭", [
      "Many students today take notes on laptops instead of paper.",
      "It is {faster|더 빠른}, but some studies {suggest|시사하다} that writing by {hand|손} helps memory.",
      "Because {handwriting|손글씨} is slow, students must {choose|고르다} the most important ideas and {express|표현하다} them in their own words.",
      "This extra {effort|노력} seems to {help|돕다} them understand the material more {deeply|깊이}.",
      "Perhaps the best method is to use both tools for different purposes."]],
    ["Cities and Heat", 2, "도시가 더 더운 까닭과 온도를 낮추는 방법", [
      "Cities are often several degrees warmer than the countryside around them.",
      "This {effect|효과} happens because roads and buildings {absorb|흡수하다} heat during the {day|낮} and {release|방출하다} it at night.",
      "There are also {fewer|더 적은} trees to provide {shade|그늘} and cool the air.",
      "Some cities now {paint|칠하다} roofs white or {create|만들다} green spaces to {lower|낮추다} temperatures.",
      "These simple changes can make summers safer for millions of people."]],
    ["Learning a Second Language", 2, "어른도 외국어를 잘 배울 수 있는 까닭", [
      "Children seem to learn new languages with little effort.",
      "However, {adults|어른} have some {advantages|이점} as {well|또한}.",
      "They {usually|보통} have better study {skills|기술} and can {understand|이해하다} grammar rules more quickly.",
      "What {matters|중요하다} most is not age but the {amount|양} of practice and {exposure|노출} to the language.",
      "Anyone who listens, speaks, and reads every day can make real progress."]],
    ["The First Maps", 2, "옛 지도의 재료와 점점 정확해진 과정", [
      "Long before satellites, people drew maps to find their way.",
      "Early {ones|것들(지도들)} were often {drawn|그려진} on clay, animal skin, or {wood|나무}.",
      "They {showed|보여 주었다} rivers, {mountains|산}, and roads, but they were not always {accurate|정확한}.",
      "Sailors {added|더했다} new information {after|~후에} each journey, so maps {slowly|천천히} became more detailed.",
      "Today, we carry the whole world in our pockets."]],
    ["Volunteering", 2, "봉사 활동이 봉사자 자신에게 주는 유익", [
      "Volunteering is good not only for the community but also for the volunteer.",
      "People who {help|돕다} others often {report|말하다, 보고하다} feeling happier and less {stressed|스트레스 받는}.",
      "Volunteering can also {build|기르다} skills such as {leadership|리더십} and {communication|소통}.",
      "For {students|학생}, it is a chance to {explore|탐색하다} possible careers and {meet|만나다} new people.",
      "Even one hour a week can make a meaningful difference."]],
    ["Fast Fashion", 2, "빨리 바뀌는 유행 옷과 섬유 쓰레기 문제", [
      "Clothes have never been cheaper than they are today.",
      "Many {companies|회사} now {produce|생산하다} new {styles|스타일} every few weeks.",
      "This {model|방식}, called fast fashion, {encourages|부추기다} people to buy more and {throw|버리다} away clothes sooner.",
      "As a {result|결과}, huge amounts of {textile|섬유} waste end up in landfills {each|매} year.",
      "Buying fewer but better clothes is one way to reduce this problem."]],
    // ── 어려움 ──
    ["The Placebo Effect", 3, "가짜 약에도 증상이 나아지는 위약 효과", [
      "In medical research, some patients receive a pill that contains no active medicine.",
      "Surprisingly, many of {these|이(것들)} patients {report|보고하다} that their symptoms {improve|나아지다}.",
      "This {phenomenon|현상}, known as the placebo effect, {demonstrates|보여 주다} how strongly our {expectations|기대} can influence the body.",
      "Researchers {must|~해야 한다} therefore compare new {treatments|치료법} with placebos to {determine|판단하다} whether a drug truly works.",
      "The placebo effect reminds us that the mind and body are deeply connected."]],
    ["Urban Farming", 3, "도시 농업의 장점과 한계", [
      "As cities grow, some residents are finding creative ways to produce their own food.",
      "Rooftop {gardens|정원} and indoor farms {allow|가능하게 하다} vegetables to be grown {close|가까이} to the people who eat them.",
      "This {reduces|줄이다} the energy needed for {transport|운송} and {provides|제공하다} fresher produce.",
      "Critics {argue|주장하다}, however, that urban farms cannot {replace|대체하다} traditional agriculture on a large {scale|규모}.",
      "Most experts agree that both approaches will be needed in the future."]],
    ["Memory Is Not a Recording", 3, "기억은 녹화가 아니라 떠올릴 때마다 다시 만들어진다", [
      "We often imagine that memory works like a video camera.",
      "In {reality|실제로는}, each time we {recall|떠올리다} an event, the brain {rebuilds|재구성하다} it from scattered pieces.",
      "During this {process|과정}, details can be {lost|잃어버린}, changed, or even {invented|지어낸}.",
      "This {explains|설명하다} why two witnesses may {describe|묘사하다} the same accident in very {different|다른} ways.",
      "Understanding these limits can make us more humble about what we remember."]],
    ["The Value of Boredom", 3, "지루함이 창의성에 주는 뜻밖의 유익", [
      "Most people try to avoid boredom at all costs.",
      "Yet {psychologists|심리학자} suggest that short {periods|기간} of boredom may {benefit|이롭게 하다} the mind.",
      "When we are not {busy|바쁜}, our thoughts {wander|떠돌다}, and this freedom can {lead|이끌다} to creative ideas.",
      "Constant {entertainment|오락} from screens may {prevent|막다} this useful mental {rest|휴식}.",
      "Occasionally doing nothing at all might be worth the discomfort."]],
    ["Antibiotic Resistance", 3, "항생제 내성이 생기는 까닭과 바르게 쓰는 책임", [
      "Antibiotics have saved millions of lives since they were first discovered.",
      "However, {bacteria|세균} can {evolve|진화하다} so that these drugs no {longer|더 이상} affect them.",
      "This {happens|일어나다} more quickly when antibiotics are {used|사용된} too often or {stopped|중단된} too early.",
      "Health {officials|관계자} warn that {resistant|내성이 있는} infections could become a {major|주요한} global threat.",
      "Using these medicines wisely is a responsibility shared by doctors and patients alike."]],
    ["The Printing Press", 3, "인쇄기의 발명이 바꾼 지식의 확산", [
      "Before the fifteenth century, books in Europe were copied by hand.",
      "This {process|과정} was slow and {expensive|비싼}, so only a small {number|수} of people owned books.",
      "The {invention|발명} of the printing press {changed|바꾸었다} this situation {dramatically|극적으로}.",
      "Ideas could now {spread|퍼지다} quickly across {borders|국경}, which {contributed|기여했다} to major changes in science and religion.",
      "Some historians compare its impact to that of the internet today."]],
    ["Social Media and Attention", 3, "알림이 집중력에 미치는 영향과 되찾는 노력", [
      "Social media platforms are designed to capture as much of our attention as possible.",
      "Each {notification|알림} offers a small {reward|보상} that encourages us to {check|확인하다} our phones again.",
      "Over {time|시간}, this pattern may {weaken|약화시키다} our ability to {focus|집중하다} on a single task.",
      "Some {users|사용자} now {limit|제한하다} their daily screen use or turn off {alerts|알림} entirely.",
      "Regaining control of our attention may require deliberate effort."]],
    ["Language Extinction", 3, "사라져 가는 언어와 지키려는 노력", [
      "Around seven thousand languages are spoken in the world today.",
      "Experts {estimate|추정하다} that nearly half of them could {disappear|사라지다} by the end of this {century|세기}.",
      "When a {language|언어} dies, a unique way of {understanding|이해하는 것} the world is often {lost|잃어버린} with it.",
      "Communities are {working|애쓰는} to record elderly {speakers|사용자, 화자} and teach {younger|더 어린} generations.",
      "Such efforts show that a fading tongue can survive when people value it."]]
  ]
};
