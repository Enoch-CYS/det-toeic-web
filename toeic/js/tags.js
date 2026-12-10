// Ascend TOEIC 유형 묶음(2026-12-09) — 책 해설집의 「유형 이름표」(OCR로 깨지고 띄어쓰기가 제각각)를 앱에서 정리
//  카드 결정: Part 5·6 = 큰 묶음 8개(+ Part 6 문장 고르기), Part 3·4 = 질문 종류 8묶음, 정리는 앱에서 바로(꾸러미는 그대로 →
//            지난 기록의 이름표·앞으로 넣을 1000제에도 같은 규칙), 해설은 「묶음 · 세부」로, 기록 탭에 유형별 실력
//  Part 1(묘사 종류)·Part 2(질문 종류)·Part 7(질문 종류)은 책 이름표가 이미 깔끔해 그대로 묶음으로 씀
//  of(part, 책 이름표) → { group: 큰 묶음, sub: 작은 유형, label: 화면에 보일 이름 }
(function () {
  const TOEIC = (window.TOEIC = window.TOEIC || {});
  const GROUPS = {
    5: ["어휘", "품사 자리", "동사 형태", "준동사", "대명사", "접속사·전치사", "관계사", "비교", "기타"],
    6: ["문장 고르기", "어휘", "품사 자리", "동사 형태", "준동사", "대명사", "접속사·전치사", "관계사", "비교", "기타"],
    3: ["주제·목적", "장소·직업", "요청·제안", "다음 할 일", "문제·이유", "기타 세부 사항", "화자 의도", "시각 정보"],
    4: ["주제·목적", "장소·직업", "요청·제안", "다음 할 일", "문제·이유", "기타 세부 사항", "화자 의도", "시각 정보"],
    1: ["사람의 동작 묘사", "사람의 상태 묘사", "사람 또는 사물 중심 묘사", "사물의 위치·상태 묘사", "기타"],
    2: ["Who", "What", "When", "Where", "Why", "How", "Which", "Yes/No", "부정 의문문", "부가 의문문", "선택 의문문", "간접 의문문", "요청·제안", "평서문", "기타"],
    7: ["주제/목적", "세부 사항", "사실 관계 확인", "추론/암시", "동의어 찾기", "문장 삽입", "의도 파악", "연계", "기타"]
  };

  // 해설집 OCR에서 자주 깨진 글자(책 6권 이름표에서 본 꼴). 규칙이라 새 책에도 같이 적용됨
  const FIX = [
    [/전[^가-힣]{1,6}[사싸]/g, "전치사"], [/추어/g, "주어"], [/추격/g, "주격"], [/채귀/g, "재귀"], [/춘동사/g, "준동사"],
    [/부시절/g, "부사절"], [/판용/g, "관용"], [/초동사/g, "조동사"], [/강초/g, "강조"], [/동사어명/g, "동사어형"],
    [/동사어후\S*/g, "동사어휘"], [/뿌\S*\s*자리/g, "부사 자리"], [/to부정[^사\s-]+/g, "to부정사"],
    [/호\}\s*자/g, "화자"], [/화지/g, "화자"], [/[칭정]자(?=[들의이에가])/g, "청자"], [/(세부|요청|변경된?|관한|권고)\s?사[할랑힐함향]/g, "$1 사항"], [/표빼/g, "대해"], [/히는/g, "하는"],
    [/요[칭정](?=\s*사|하)/g, "요청"], [/니중/g, "나중"], [/디음/g, "다음"], [/문제접/g, "문제점"], [/언계/g, "연계"], [/웰시이트|템사이트/g, "웹사이트"],
    // 1000제 1·2(2026-12-10)에서 더 본 꼴
    [/자(?:a1|c\.j)/g, "자리"], [/접촉/g, "접속"], [/수로병용사/g, "수량형용사"], [/수일jl/g, "수일치"],
    [/(?:m|t낼|to\s*-\s*)부?정사/g, "to부정사"]
  ];
  function clean(s) {
    let t = String(s || "").trim();
    FIX.forEach(([re, to]) => { t = t.replace(re, to); });
    return t.replace(/\s+/g, " ").trim();
  }
  // 세부 이름에 깨진 글자가 남아 있으면 숨김(묶음 이름만 보임)
  const tidy = (d) => (d && /^[가-힣A-Za-z0-9 .,·?()'"~+/-]+$/.test(d) && !/(^|[가-힣])[A-Za-z](?=[가-힣]|$)/.test(d) ? d : "");

  function grammar(part, c) {
    // c = 띄어쓰기를 뺀 이름표
    if (part === 6 && /문장/.test(c)) return ["문장 고르기", "문장 고르기"];
    let m;
    if (/관용/.test(c)) return ["어휘", "관용 표현"];
    if ((m = /(명사|동사|형용사|부사|전치사|접속사)어휘/.exec(c))) return ["어휘", m[1] + " 어휘"];
    if (/어휘/.test(c)) return ["어휘", "어휘"];
    if (/관계/.test(c)) return ["관계사", /부사/.test(c) ? "관계부사" : "관계대명사"];
    if (/대명사/.test(c)) return ["대명사", /인칭/.test(c) ? "인칭대명사의 격" : /재귀/.test(c) ? "재귀대명사" : /지시/.test(c) ? "지시대명사" : /부정대명사/.test(c) ? "부정대명사" : "대명사"];
    if (/접속부사/.test(c)) return ["접속사·전치사", "접속부사"];
    if (/수량형용사/.test(c)) return ["품사 자리", "수량 형용사"];
    if (/절접속사/.test(c)) return ["접속사·전치사", /명사절/.test(c) ? "명사절 접속사" : "부사절 접속사"];
    if (/접속사/.test(c)) return ["접속사·전치사", "접속사 자리"];
    if (/^전치사/.test(c)) return ["접속사·전치사", "전치사 자리"];
    if (/시제/.test(c)) return ["동사 형태", "시제"];
    if (/태구분|어형-?태|-태$/.test(c)) return ["동사 형태", "태(능동·수동)"];
    if (/수일치/.test(c)) return ["동사 형태", "수 일치"];
    if (/조동사/.test(c)) return ["동사 형태", "조동사"];
    if (/동사어형/.test(c)) return ["동사 형태", "동사 형태"];
    if ((m = /^(명사|형용사|부사|동사)자리/.exec(c))) return ["품사 자리", m[1] + " 자리"];
    if (/복합명사/.test(c)) return ["품사 자리", "복합명사"];
    if (/to부정사/.test(c)) return ["준동사", "to부정사"];
    if (/동명사/.test(c)) return ["준동사", "동명사"];
    if (/분사/.test(c)) return ["준동사", "분사"];
    if (/원급/.test(c)) return ["비교", "원급"];
    if (/비교/.test(c)) return ["비교", "비교급"];
    if (/최상급/.test(c)) return ["비교", "최상급"];
    return ["기타", ""];
  }
  function listening(c, d) {
    if (/시각/.test(c)) return "시각 정보";
    if (/의도/.test(c)) return "화자 의도";
    const x = d.replace(/\s+/g, "");
    if (/주제|목적|전화(를)?(건|한|하는)|방송의|발표의내용|논의사항|논의되고|광고/.test(x)) return "주제·목적";
    if (/장소|근무지|신분|직업|직장|부서|업종|업계|사업체|전문(분야|영역)|담화의대상|제조하는|판매상품/.test(x)) return "장소·직업";
    if (/요청|요구|제안|권하|권유|권고|부탁|상기/.test(x)) return "요청·제안";
    if (/할일|할행동|다음|앞으로|있을일|예정|후에|시작될|할것|결정할/.test(x)) return "다음 할 일";
    if (/문제|우려|걱정|이유|원인|사과/.test(x)) return "문제·이유";
    if (/전체/.test(c)) return "주제·목적"; // 「전체 내용 관련」인데 위에 안 걸린 것 = 대화·담화 전체의 요지
    return "기타 세부 사항";
  }

  const memo = {};
  function of(part, raw) {
    const k = part + "|" + (raw || "");
    if (memo[k]) return memo[k];
    const t = clean(raw);
    let r;
    if (part === 5 || part === 6) {
      const [head, ...rest] = t.split(/\s+-\s+/);
      const [group, sub] = grammar(part, t.replace(/\s+/g, ""));
      const d = tidy(rest.join(" - "));
      // 세부(괄호)는 뜻을 더할 때만: 문장 고르기·동사 형태(시제 빼고)는 「태」「수일치」처럼 같은 말이라 뺌
      const showD = d && group !== "문장 고르기" && !(group === "동사 형태" && sub !== "시제");
      r = { group, sub: sub || tidy(head) || group, label: group === "기타" ? (tidy(t) || "기타") : sub === group ? group : `${group} · ${sub}${showD ? ` (${d})` : ""}` };
    } else if (part === 3 || part === 4) {
      const i = t.indexOf("-"), head = i < 0 ? t : t.slice(0, i), d = i < 0 ? "" : t.slice(i + 1).trim();
      const group = listening(head.replace(/\s+/g, ""), d), dd = tidy(d);
      r = { group, sub: dd || group, label: dd ? `${group} · ${dd}` : group };
    } else if (part === 1) {
      const p = t.split(/\s+·\s+/), kind = p[p.length - 1] || "";
      r = { group: GROUPS[1].includes(kind) ? kind : "기타", sub: t, label: t || "사진 묘사" };
    } else {
      const g = t && t !== "(없음)" ? t : "기타";
      r = { group: GROUPS[part] && GROUPS[part].includes(g) ? g : g || "기타", sub: g, label: g };
    }
    return (memo[k] = r);
  }
  const label = (it) => (it && it.tag ? of(it.part, it.tag).label : "");
  const groupOf = (it) => of(it.part, it.tag).group;

  TOEIC.tags = { GROUPS, of, label, groupOf, clean };
})();
