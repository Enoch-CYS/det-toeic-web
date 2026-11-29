// Read and Select 문제은행 (1판, 2026-11-28) — Claude가 새로 정리한 단어 목록입니다(교재 문제 아님).
// 진짜 단어: [단어, 난이도, 한글 뜻]   난이도 1 쉬움(B1~B2) · 2 보통(B2~C1) · 3 어려움(C1~C2, 목표 130 이상)
// 가짜 단어: [단어, 난이도, 헷갈리는 진짜 단어(있으면)]
//   쉬움 = 영어처럼 소리 나지만 없는 단어 / 보통 = 진짜 접두사·접미사 + 없는 뿌리 / 어려움 = 자주 틀리는 철자
// 나중에 교재 분석 단어를 같은 모양으로 더합니다. 문제 번호는 단어로 정하므로 순서를 바꿔도 기록이 유지됩니다.
window.DET = window.DET || {};
DET.packs = DET.packs || {};
DET.packs.readSelect = {
  id: "rs",
  version: 2, // 2판(2026-11-28): 진짜 변화형 30 + 문법상 불가능한 꼴 30 추가(교재 분석)
  real: [
    // ── 쉬움 ──
    ["harvest", 1, "수확"], ["ancient", 1, "고대의"], ["borrow", 1, "빌리다"], ["decade", 1, "10년"],
    ["journey", 1, "여행, 여정"], ["nervous", 1, "긴장한"], ["rescue", 1, "구조하다"], ["neighbor", 1, "이웃"],
    ["honest", 1, "정직한"], ["opinion", 1, "의견"], ["polite", 1, "공손한"], ["schedule", 1, "일정"],
    ["shelter", 1, "피난처"], ["receipt", 1, "영수증"], ["wander", 1, "거닐다"], ["gather", 1, "모으다"],
    ["ordinary", 1, "평범한"], ["temperature", 1, "온도"], ["appointment", 1, "약속, 예약"], ["curious", 1, "호기심 많은"],
    ["describe", 1, "묘사하다"], ["disappear", 1, "사라지다"], ["environment", 1, "환경"], ["equipment", 1, "장비"],
    ["familiar", 1, "익숙한"], ["frighten", 1, "겁주다"], ["generous", 1, "너그러운"], ["habit", 1, "습관"],
    ["improve", 1, "향상시키다"], ["invite", 1, "초대하다"], ["knowledge", 1, "지식"], ["lend", 1, "빌려주다"],
    ["medicine", 1, "약"], ["narrow", 1, "좁은"], ["offer", 1, "제안하다"], ["patient", 1, "참을성 있는; 환자"],
    ["quarter", 1, "4분의 1"], ["recipe", 1, "요리법"], ["silence", 1, "침묵"], ["swallow", 1, "삼키다"],
    ["tidy", 1, "깔끔한"], ["upset", 1, "속상한"], ["valley", 1, "골짜기"], ["wealthy", 1, "부유한"],
    ["cough", 1, "기침"], ["ceiling", 1, "천장"], ["bargain", 1, "싸게 산 물건"], ["festival", 1, "축제"],
    ["instrument", 1, "악기; 도구"], ["support", 1, "지지하다"],
    // ── 보통 ──
    ["reluctant", 2, "꺼리는"], ["abundant", 2, "풍부한"], ["convince", 2, "확신시키다"], ["deliberate", 2, "의도적인"],
    ["emerge", 2, "나타나다"], ["fragile", 2, "깨지기 쉬운"], ["genuine", 2, "진짜의"], ["hesitate", 2, "망설이다"],
    ["inevitable", 2, "피할 수 없는"], ["justify", 2, "정당화하다"], ["legitimate", 2, "정당한"], ["moderate", 2, "적당한"],
    ["negotiate", 2, "협상하다"], ["obstacle", 2, "장애물"], ["subtle", 2, "미묘한"], ["precise", 2, "정확한"],
    ["reinforce", 2, "강화하다"], ["scarce", 2, "부족한"], ["tremendous", 2, "엄청난"], ["vulnerable", 2, "취약한"],
    ["yield", 2, "산출하다; 양보하다"], ["accommodate", 2, "수용하다"], ["anticipate", 2, "예상하다"], ["coherent", 2, "일관성 있는"],
    ["contradict", 2, "반박하다, 모순되다"], ["diminish", 2, "줄어들다"], ["elaborate", 2, "정교한"], ["endure", 2, "견디다"],
    ["exaggerate", 2, "과장하다"], ["feasible", 2, "실현 가능한"], ["hostile", 2, "적대적인"], ["inherit", 2, "물려받다"],
    ["intrigue", 2, "흥미를 끌다"], ["linger", 2, "오래 머무르다"], ["mediate", 2, "중재하다"], ["notorious", 2, "악명 높은"],
    ["overwhelm", 2, "압도하다"], ["plausible", 2, "그럴듯한"], ["prosper", 2, "번영하다"], ["refrain", 2, "삼가다"],
    ["resemble", 2, "닮다"], ["sustain", 2, "지속하다"], ["thrive", 2, "번창하다"], ["undermine", 2, "약화시키다"],
    ["versatile", 2, "다재다능한"], ["withdraw", 2, "물러나다; 인출하다"], ["ambiguous", 2, "모호한"], ["compel", 2, "강요하다"],
    ["dense", 2, "빽빽한"], ["ethical", 2, "윤리적인"],
    // ── 어려움 ──
    ["meticulous", 3, "꼼꼼한"], ["ubiquitous", 3, "어디에나 있는"], ["ephemeral", 3, "덧없는, 잠깐의"], ["candid", 3, "솔직한"],
    ["alleviate", 3, "완화하다"], ["benevolent", 3, "자비로운"], ["cumbersome", 3, "거추장스러운"], ["discern", 3, "분별하다"],
    ["eloquent", 3, "유창한"], ["frugal", 3, "검소한"], ["gregarious", 3, "사교적인"], ["impetuous", 3, "성급한"],
    ["lucid", 3, "명쾌한"], ["pragmatic", 3, "실용적인"], ["nonchalant", 3, "태연한"], ["obsolete", 3, "구식의"],
    ["pervasive", 3, "널리 퍼진"], ["quell", 3, "진압하다"], ["rescind", 3, "철회하다"], ["scrutinize", 3, "면밀히 살피다"],
    ["tenacious", 3, "끈질긴"], ["unprecedented", 3, "전례 없는"], ["venerable", 3, "존경할 만한"], ["wary", 3, "경계하는"],
    ["zealous", 3, "열성적인"], ["acquiesce", 3, "마지못해 따르다"], ["belligerent", 3, "호전적인"], ["conundrum", 3, "난제"],
    ["dexterous", 3, "손재주 좋은"], ["exacerbate", 3, "악화시키다"], ["fastidious", 3, "까다로운"], ["garrulous", 3, "수다스러운"],
    ["idiosyncrasy", 3, "특이한 성향"], ["innocuous", 3, "무해한"], ["jeopardize", 3, "위태롭게 하다"], ["laconic", 3, "말수가 적은"],
    ["magnanimous", 3, "관대한"], ["nuance", 3, "미묘한 차이"], ["ostensible", 3, "표면상의"], ["paradigm", 3, "사고의 틀"],
    ["quintessential", 3, "전형적인"], ["reticent", 3, "말을 아끼는"], ["sporadic", 3, "산발적인"], ["tangible", 3, "실체가 있는"],
    ["unequivocal", 3, "명백한"], ["vindicate", 3, "정당성을 입증하다"], ["wane", 3, "약해지다"], ["conspicuous", 3, "눈에 띄는"],
    ["ameliorate", 3, "개선하다"], ["pernicious", 3, "해로운"],
    // ── 2판: 변화형도 진짜 단어(과거형·과거분사·복수형·-ing) — 교재 분석 반영 ──
    ["children", 1, "아이들 (child의 복수)"], ["women", 1, "여자들 (woman의 복수)"], ["taught", 1, "가르쳤다 (teach의 과거)"],
    ["caught", 1, "잡았다 (catch의 과거)"], ["bought", 1, "샀다 (buy의 과거)"], ["thought", 1, "생각했다 (think의 과거)"],
    ["written", 1, "쓰인 (write의 과거분사)"], ["chosen", 1, "선택된 (choose의 과거분사)"], ["knives", 1, "칼들 (knife의 복수)"],
    ["leaves", 1, "나뭇잎들 (leaf의 복수)"],
    ["wandered", 2, "거닐었다 (wander의 과거)"], ["forgotten", 2, "잊힌 (forget의 과거분사)"], ["frozen", 2, "얼어붙은 (freeze의 과거분사)"],
    ["bitten", 2, "물린 (bite의 과거분사)"], ["geese", 2, "거위들 (goose의 복수)"], ["mice", 2, "쥐들 (mouse의 복수)"],
    ["sought", 2, "찾았다 (seek의 과거)"], ["thriving", 2, "번창하는 (thrive의 -ing)"], ["swum", 2, "헤엄친 (swim의 과거분사)"],
    ["lying", 2, "누워 있는·거짓말하는 (lie의 -ing)"],
    ["criteria", 3, "기준들 (criterion의 복수)"], ["phenomena", 3, "현상들 (phenomenon의 복수)"], ["analyses", 3, "분석들 (analysis의 복수)"],
    ["arisen", 3, "생겨난 (arise의 과거분사)"], ["oxen", 3, "황소들 (ox의 복수)"], ["hypotheses", 3, "가설들 (hypothesis의 복수)"],
    ["forbade", 3, "금지했다 (forbid의 과거)"], ["dwelt", 3, "살았다 (dwell의 과거)"], ["foregone", 3, "이미 정해진 (forego의 과거분사)"],
    ["undertaken", 3, "착수된 (undertake의 과거분사)"]
  ],
  fake: [
    // ── 쉬움: 영어처럼 소리 나지만 없는 단어 ──
    ["blorpen", 1], ["frastle", 1], ["plontish", 1], ["sharvel", 1], ["threnk", 1], ["vorbish", 1], ["crindle", 1],
    ["drostic", 1], ["glemp", 1], ["snarbit", 1], ["throffle", 1], ["quindle", 1], ["brastow", 1], ["klimber", 1],
    ["marpish", 1], ["nosterel", 1], ["pludge", 1], ["scrandle", 1], ["tremp", 1], ["wolsh", 1], ["yarnish", 1],
    ["zimble", 1], ["clorvet", 1], ["fendrick", 1], ["grushen", 1], ["hoplin", 1], ["jastery", 1], ["lunderk", 1],
    ["mibble", 1], ["obblin", 1], ["prastic", 1], ["quolter", 1], ["rendish", 1], ["spluff", 1], ["tarnick", 1],
    ["umbrisk", 1], ["vellow", 1], ["wintrel", 1], ["brummet", 1], ["cradish", 1], ["dwindrop", 1], ["frellow", 1],
    ["glistrum", 1], ["harnet", 1], ["plosket", 1], ["sprindle", 1], ["trockle", 1], ["wemblet", 1], ["skorvish", 1],
    ["flintow", 1],
    // ── 보통: 진짜 접두사·접미사 + 없는 뿌리 ──
    ["abundity", 2, "abundance"], ["preliction", 2, "prediction"], ["contemplish", 2, "contemplate"], ["refortitude", 2, "fortitude"],
    ["misplendid", 2, "splendid"], ["overbrastic", 2], ["unflenching", 2, "unflinching"], ["imprevity", 2, "brevity"],
    ["delumberate", 2, "deliberate"], ["transtorm", 2, "transform"], ["subvistant", 2], ["enthrastic", 2, "enthusiastic"],
    ["forbishment", 2, "furnishment"], ["hesitory", 2, "hesitate"], ["reclumate", 2], ["voracle", 2, "oracle"],
    ["lamentory", 2, "lament"], ["mendacle", 2, "mendacity"], ["gradiment", 2, "gradient"], ["consolute", 2, "console"],
    ["tremulate", 2, "tremulous"], ["serenify", 2, "serene"], ["fortilous", 2], ["brevitude", 2, "brevity"],
    ["inclemize", 2, "inclement"], ["obsculent", 2, "obscure"], ["pervitude", 2], ["reclarate", 2, "declare"],
    ["sublumate", 2, "sublimate"], ["vigilous", 2, "vigilant"], ["amplitate", 2, "amplify"], ["decrestive", 2],
    ["elusionary", 2, "elusive"], ["fluctate", 2, "fluctuate"], ["harmonify", 2, "harmonize"], ["indolate", 2, "indolent"],
    ["juvenate", 2, "rejuvenate"], ["lucrify", 2, "lucrative"], ["magnitive", 2, "magnitude"], ["nebulish", 2, "nebulous"],
    ["opulate", 2, "opulent"], ["placidate", 2, "placid"], ["radiaster", 2], ["sanctitive", 2, "sanctity"],
    ["tenaciate", 2, "tenacious"], ["umbrative", 2], ["verbosify", 2, "verbose"], ["wistfulty", 2, "wistful"],
    ["ardentry", 2, "ardent"], ["candorous", 2, "candor"],
    // ── 어려움: 자주 틀리는 철자 ──
    ["acknowlage", 3, "acknowledge"], ["recieve", 3, "receive"], ["occurence", 3, "occurrence"], ["seperate", 3, "separate"],
    ["definately", 3, "definitely"], ["accomodate", 3, "accommodate"], ["embarass", 3, "embarrass"], ["neccessary", 3, "necessary"],
    ["persistance", 3, "persistence"], ["independant", 3, "independent"], ["recomend", 3, "recommend"], ["begining", 3, "beginning"],
    ["untill", 3, "until"], ["wierd", 3, "weird"], ["tommorow", 3, "tomorrow"], ["beleive", 3, "believe"],
    ["enviroment", 3, "environment"], ["goverment", 3, "government"], ["calender", 3, "calendar"], ["existance", 3, "existence"],
    ["relevent", 3, "relevant"], ["maintainance", 3, "maintenance"], ["privelege", 3, "privilege"], ["arguement", 3, "argument"],
    ["rythm", 3, "rhythm"], ["tendancy", 3, "tendency"], ["concious", 3, "conscious"], ["fourty", 3, "forty"],
    ["grammer", 3, "grammar"], ["harrass", 3, "harass"], ["millenium", 3, "millennium"], ["noticable", 3, "noticeable"],
    ["occassion", 3, "occasion"], ["posession", 3, "possession"], ["succesful", 3, "successful"], ["suprise", 3, "surprise"],
    ["threshhold", 3, "threshold"], ["vaccum", 3, "vacuum"], ["visable", 3, "visible"], ["adress", 3, "address"],
    ["apparantly", 3, "apparently"], ["commited", 3, "committed"], ["dilemna", 3, "dilemma"], ["hygeine", 3, "hygiene"],
    ["liason", 3, "liaison"], ["mischievious", 3, "mischievous"], ["perseverence", 3, "perseverance"], ["resistence", 3, "resistance"],
    ["sieze", 3, "seize"], ["unforseen", 3, "unforeseen"],
    // ── 2판: 문법상 불가능한 꼴(잘못된 과거형·복수형) — 교재 분석 반영. [단어, 난이도, 바른 꼴, "form"] ──
    ["goed", 1, "went", "form"], ["buyed", 1, "bought", "form"], ["childs", 1, "children", "form"], ["mans", 1, "men", "form"],
    ["runned", 1, "ran", "form"], ["teached", 1, "taught", "form"], ["foots", 1, "feet", "form"], ["thinked", 1, "thought", "form"],
    ["catched", 1, "caught", "form"], ["swimmed", 1, "swam", "form"],
    ["gaved", 2, "gave", "form"], ["writed", 2, "wrote", "form"], ["choosed", 2, "chose", "form"], ["breaked", 2, "broke", "form"],
    ["speaked", 2, "spoke", "form"], ["tooths", 2, "teeth", "form"], ["mouses", 2, "mice", "form"], ["sheeps", 2, "sheep", "form"],
    ["feeled", 2, "felt", "form"], ["drinked", 2, "drank", "form"],
    ["informations", 3, "information (셀 수 없음)", "form"], ["advices", 3, "advice (셀 수 없음)", "form"],
    ["furnitures", 3, "furniture (셀 수 없음)", "form"], ["equipments", 3, "equipment (셀 수 없음)", "form"],
    ["knowledges", 3, "knowledge (셀 수 없음)", "form"], ["homeworks", 3, "homework (셀 수 없음)", "form"],
    ["criterias", 3, "criteria (이미 복수)", "form"], ["phenomenons", 3, "phenomena", "form"], ["moneys", 3, "money (셀 수 없음)", "form"],
    ["forbidded", 3, "forbade", "form"]
  ]
};
