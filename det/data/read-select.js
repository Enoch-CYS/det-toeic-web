// Read and Select 문제은행 (1판, 2026-11-28) — Claude가 새로 정리한 단어 목록입니다(교재 문제 아님).
// 진짜 단어: [단어, 난이도, 한글 뜻]   난이도 1 쉬움(B1~B2) · 2 보통(B2~C1) · 3 어려움(C1 중심 + C2 15% 이하, 목표 130 이상)
// 가짜 단어: [단어, 난이도, 헷갈리는 진짜 단어(있으면)]
//   쉬움 = 영어처럼 소리 나지만 없는 단어 / 보통 = 진짜 접두사·접미사 + 없는 뿌리 / 어려움 = 어려움 진짜 단어의 어근 + 붙지 않는 어미(3판)
// 나중에 교재 분석 단어를 같은 모양으로 더합니다. 문제 번호는 단어로 정하므로 순서를 바꿔도 기록이 유지됩니다.
window.DET = window.DET || {};
DET.packs = DET.packs || {};
DET.packs.readSelect = {
  id: "rs",
  version: 3, // 3판(2026-12-02): 어려움 진짜 80(C1 학술 48·C1 일반 20·C2 12) + 가짜 80(같은 단계 어근). 2판(2026-11-28): 진짜 변화형 30 + 문법상 불가능한 꼴 30 추가(교재 분석)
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
    // ── 어려움(3판, 2026-12-02 단어 보강: 영단어 기준 3-8) ──
    //    C1 학술(Oxford 5000 C1 + AWL·NAWL)
    ["accumulation", 3, "축적, 쌓임"], ["allocate", 3, "할당하다, 배분하다"], ["autonomy", 3, "자율성, 자치"], ["cognitive", 3, "인지의, 인식의"],
    ["coincide", 3, "동시에 일어나다, 일치하다"], ["comparable", 3, "비슷한, 비교할 만한"], ["consensus", 3, "합의, 일치된 의견"], ["constraint", 3, "제약, 제한"],
    ["credibility", 3, "신뢰성"], ["depict", 3, "묘사하다, 그리다"], ["diagnose", 3, "진단하다"], ["distinction", 3, "구별, 차이; 뛰어남"],
    ["facilitate", 3, "쉽게 하다, 촉진하다"], ["hierarchy", 3, "계층, 위계"], ["ideology", 3, "이념, 사상"], ["inherent", 3, "타고난, 내재하는"],
    ["induce", 3, "유도하다, 일으키다"], ["legislation", 3, "법률, 법 제정"], ["magnitude", 3, "크기, 규모, 중요도"], ["precedent", 3, "선례, 전례"],
    ["prejudice", 3, "편견"], ["retrieve", 3, "되찾다, (정보를) 불러오다"], ["stereotype", 3, "고정관념"], ["threshold", 3, "문턱, 기준점"],
    ["accelerate", 3, "가속하다, 빨라지다"], ["adjacent", 3, "인접한, 바로 옆의"], ["advocate", 3, "옹호하다; 옹호자"], ["aesthetic", 3, "미적인, 심미적인"],
    ["analogy", 3, "비유, 유사점"], ["articulate", 3, "분명히 표현하다; 말을 잘하는"], ["attain", 3, "이루다, 달성하다"], ["attribute", 3, "~의 탓(덕)으로 보다; 특성"],
    ["chronic", 3, "만성적인"], ["clarity", 3, "명료함, 명확성"], ["commodity", 3, "상품, 원자재"], ["constitute", 3, "구성하다, ~이 되다"],
    ["correlate", 3, "상관관계가 있다"], ["deficiency", 3, "결핍, 부족"], ["differentiate", 3, "구별하다, 차별화하다"], ["explicit", 3, "명시적인, 분명한"],
    ["implementation", 3, "실행, 시행"], ["indigenous", 3, "토착의, 원주민의"], ["inhibit", 3, "억제하다, 방해하다"], ["integrity", 3, "정직, 진실성; 온전함"],
    ["methodology", 3, "연구 방법론"], ["prevalence", 3, "널리 퍼짐, 유병률"], ["rhetoric", 3, "수사법, 미사여구"], ["viable", 3, "실행 가능한, 성공할 수 있는"],
    //    C1 일반(Oxford 5000 C1)
    ["abundance", 3, "풍부함"], ["aftermath", 3, "(사건의) 여파, 후유증"], ["boundary", 3, "경계"], ["compassion", 3, "연민, 동정심"],
    ["dignity", 3, "존엄, 품위"], ["flourish", 3, "번성하다, 잘 자라다"], ["heritage", 3, "유산, 전통"], ["humble", 3, "겸손한; 소박한"],
    ["resilience", 3, "회복력, 끈기"], ["renowned", 3, "유명한, 명성 있는"], ["compelling", 3, "설득력 있는, 강렬한"], ["fierce", 3, "사나운, 치열한"],
    ["vibrant", 3, "활기찬, (색이) 선명한"], ["striking", 3, "눈에 띄는, 두드러진"], ["scrutiny", 3, "정밀 조사, 면밀한 검토"], ["substantial", 3, "상당한, 많은"],
    ["robust", 3, "튼튼한, 탄탄한"], ["imminent", 3, "곧 일어날, 임박한"], ["intriguing", 3, "아주 흥미로운"], ["worthwhile", 3, "할 가치가 있는, 보람 있는"],
    //    C2 도전(Oxford 5000 밖, 15% 이하)
    ["meticulous", 3, "꼼꼼한"], ["ubiquitous", 3, "어디에나 있는"], ["pragmatic", 3, "실용적인"], ["paradigm", 3, "사고의 틀"],
    ["nuance", 3, "미묘한 차이"], ["tangible", 3, "실체가 있는"], ["exacerbate", 3, "악화시키다"], ["alleviate", 3, "완화하다"],
    ["pervasive", 3, "널리 퍼진"], ["discern", 3, "분별하다"], ["obsolete", 3, "구식의"], ["jeopardize", 3, "위태롭게 하다"],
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
    ["lamentish", 2, "lament"], ["mendacle", 2, "mendacity"], ["gradiment", 2, "gradient"], ["consolitude", 2, "console"],
    ["tremulify", 2, "tremulous"], ["serenitous", 2, "serene"], ["fortilous", 2], ["brevitude", 2, "brevity"],
    ["inclemize", 2, "inclement"], ["obsculent", 2, "obscure"], ["pervitude", 2], ["reclarate", 2, "declare"],
    ["sublumate", 2, "sublimate"], ["vigilous", 2, "vigilant"], ["amplitate", 2, "amplify"], ["decrestive", 2],
    ["elusionary", 2, "elusive"], ["fluctate", 2, "fluctuate"], ["harmonify", 2, "harmonize"], ["indolate", 2, "indolent"],
    ["juvenify", 2, "rejuvenate"], ["lucritous", 2, "lucrative"], ["magnitive", 2, "magnitude"], ["nebulish", 2, "nebulous"],
    ["opulate", 2, "opulent"], ["placidate", 2, "placid"], ["radiaster", 2], ["sanctitive", 2, "sanctity"],
    ["tenaciate", 2, "tenacious"], ["umbrative", 2], ["verbosify", 2, "verbose"], ["wistfulty", 2, "wistful"],
    ["ardentry", 2, "ardent"], ["candorous", 2, "candor"],
    // ── 어려움(3판, 2026-12-02): 같은 어려움 진짜 단어를 어근으로 — ② 진짜 어근 + 붙지 않는 어미, ③ 끝을 잘라 다른 어미 ──
    //    맞춤법 실수형 50개는 단어장 「철자 연습」(data/spelling.js)으로 옮김. 점검: 큰 영어 단어 목록에 없음·한 글자 차이 없음·평균 길이 차이 1글자 이하
    ["allocish", 3, "allocate"], ["accumulancy", 3, "accumulation"], ["autonomate", 3, "autonomy"], ["cognitary", 3, "cognitive"],
    ["coincidal", 3, "coincide"], ["comparitous", 3, "comparable"], ["consensitude", 3, "consensus"], ["constraintal", 3, "constraint"],
    ["credibilate", 3, "credibility"], ["depictal", 3, "depict"], ["diagnosal", 3, "diagnose"], ["distinctate", 3, "distinction"],
    ["facilitous", 3, "facilitate"], ["hierarchous", 3, "hierarchy"], ["ideolate", 3, "ideology"], ["inherious", 3, "inherent"],
    ["inducitous", 3, "induce"], ["legislancy", 3, "legislation"], ["magnitual", 3, "magnitude"], ["precedal", 3, "precedent"],
    ["prejudify", 3, "prejudice"], ["retrievous", 3, "retrieve"], ["stereotypal", 3, "stereotype"], ["threshify", 3, "threshold"],
    ["accelerous", 3, "accelerate"], ["adjacify", 3, "adjacent"], ["advocish", 3, "advocate"], ["aesthetify", 3, "aesthetic"],
    ["analogify", 3, "analogy"], ["articulish", 3, "articulate"], ["attainal", 3, "attain"], ["attributous", 3, "attribute"],
    ["chronify", 3, "chronic"], ["clarital", 3, "clarity"], ["commodital", 3, "commodity"], ["constitous", 3, "constitute"],
    ["correlous", 3, "correlate"], ["deficitous", 3, "deficiency"], ["differentify", 3, "differentiate"], ["explicify", 3, "explicit"],
    ["implementure", 3, "implementation"], ["indigenary", 3, "indigenous"], ["inhibical", 3, "inhibit"], ["integritate", 3, "integrity"],
    ["methodolous", 3, "methodology"], ["prevality", 3, "prevalence"], ["rhetorous", 3, "rhetoric"], ["viablish", 3, "viable"],
    ["abundify", 3, "abundance"], ["aftermatic", 3, "aftermath"], ["boundous", 3, "boundary"], ["compassify", 3, "compassion"],
    ["dignitous", 3, "dignity"], ["flourity", 3, "flourish"], ["heritive", 3, "heritage"], ["humblant", 3, "humble"],
    ["resilitude", 3, "resilience"], ["renownish", 3, "renowned"], ["compellive", 3, "compelling"], ["fiercify", 3, "fierce"],
    ["vibrantic", 3, "vibrant"], ["strikitude", 3, "striking"], ["scrutinal", 3, "scrutiny"], ["substantary", 3, "substantial"],
    ["robustal", 3, "robust"], ["imminous", 3, "imminent"], ["intriguous", 3, "intriguing"], ["worthwise", 3, "worthwhile"],
    ["meticulize", 3, "meticulous"], ["ubiquitize", 3, "ubiquitous"], ["pragmatous", 3, "pragmatic"], ["paradigmal", 3, "paradigm"],
    ["nuancify", 3, "nuance"], ["tangiful", 3, "tangible"], ["exacerbous", 3, "exacerbate"], ["alleviary", 3, "alleviate"],
    ["pervasity", 3, "pervasive"], ["discernal", 3, "discern"], ["obsolous", 3, "obsolete"], ["jeopardify", 3, "jeopardize"],
    // ── 2판: 문법상 불가능한 꼴(잘못된 과거형·복수형) — 교재 분석 반영. [단어, 난이도, 바른 꼴, "form"] ──
    ["goed", 1, "went", "form"], ["buyed", 1, "bought", "form"], ["childs", 1, "children", "form"],
    ["runned", 1, "ran", "form"], ["teached", 1, "taught", "form"], ["thinked", 1, "thought", "form"],
    ["catched", 1, "caught", "form"], ["swimmed", 1, "swam", "form"],
    ["gaved", 2, "gave", "form"], ["writed", 2, "wrote", "form"], ["choosed", 2, "chose", "form"], ["breaked", 2, "broke", "form"],
    ["speaked", 2, "spoke", "form"], ["tooths", 2, "teeth", "form"], ["sheeps", 2, "sheep", "form"],
    ["feeled", 2, "felt", "form"], ["drinked", 2, "drank", "form"],
    ["informations", 3, "information (셀 수 없음)", "form"],
    ["furnitures", 3, "furniture (셀 수 없음)", "form"], ["equipments", 3, "equipment (셀 수 없음)", "form"],
    ["knowledges", 3, "knowledge (셀 수 없음)", "form"], ["homeworks", 3, "homework (셀 수 없음)", "form"],
    ["criterias", 3, "criteria (이미 복수)", "form"],
    ["forbidded", 3, "forbade", "form"]
  ]
};
