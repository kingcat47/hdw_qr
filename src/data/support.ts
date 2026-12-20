// 2026-12-20 재조사에서 나온 구매 지원 제도와 새 모델.
// checked: 링크한 페이지를 열어 내용을 확인했는지. 세금 항목의 링크는 정부 페이지가 아니라 해설 글이에요.

export interface Support {
  name: string;
  who: string;
  amount: string;
  fit: string;
  tone: "success" | "warning" | "danger";
  fitLabel: string;
  checked: boolean;
  link?: { title: string; url: string };
}

export const SUPPORT_CHECKED = "2026-12-21";

export const supports: Support[] = [
  {
    name: "혁신제품 지정 + 조달청 시범구매",
    who: "공공기관이 살 때",
    amount: "조달청 예산으로 구매 가능, 지정 후 3년 동안 수의계약 가능",
    fit: "시판 프린터 하나로는 어렵고, 투표 단말·앱·프린터를 묶은 시스템으로 신청하는 쪽이 현실적으로 보여요. 심사를 통과해야 해요.",
    tone: "warning",
    fitLabel: "심사 필요",
    checked: true,
    link: { title: "조달청 혁신제품 안내", url: "https://www.pps.go.kr/kor/content.do?key=00648" },
  },
  {
    name: "부가세 매입세액 공제",
    who: "회사가 살 때",
    amount: "가격에 포함된 부가세만큼 (예: 228,000원이면 약 20,700원)",
    fit: "일반과세자이고 세금계산서나 카드전표가 있으면 돼요.",
    tone: "success",
    fitLabel: "가능",
    checked: false,
  },
  {
    name: "산 해에 전액 비용 처리",
    who: "회사가 살 때",
    amount: "할인은 아니고, 구입비를 그해 비용으로 한 번에 처리",
    fit: "‘개인용 컴퓨터와 그 주변기기’는 금액과 상관없이 돼요. 영수증 프린터도 여기에 드는지는 세무사 확인이 필요해요.",
    tone: "warning",
    fitLabel: "세무사 확인",
    checked: true,
    link: {
      title: "코워크시티 해설",
      url: "https://k-incorp.org/qa/cost/법인이-100만원-이하-소액-비품을-구입하면-즉시-비용으로-처리할-수-있나요",
    },
  },
  {
    name: "연구·인력개발비 세액공제",
    who: "회사가 빌릴 때",
    amount: "중소기업 25% (당기분 기준)",
    fit: "장비를 사는 돈은 안 되고, 연구용으로 빌린 장비의 이용료와 시제품 재료비가 대상이에요. 인정받은 기업부설연구소나 전담부서가 있어야 해요.",
    tone: "warning",
    fitLabel: "조건 있음",
    checked: true,
    link: { title: "taxguide 해설", url: "https://taxguide.im/blog/research-and-hrd-tax-credit" },
  },
  {
    name: "통합투자세액공제",
    who: "회사가 살 때",
    amount: "중소기업 기본 10%",
    fit: "새로 산 생산기계 기준이에요. 프린터가 대상인지는 못 찾았어요.",
    tone: "warning",
    fitLabel: "세무사 확인",
    checked: true,
    link: { title: "택스메디센터 해설", url: "https://guide.taxmedicenter.com/integrated-investment-tax-credit-closing/" },
  },
  {
    name: "소상공인 스마트상점",
    who: "가게가 살 때",
    amount: "스마트기술 도입비 최대 70%",
    fit: "실제로 영업하는 소상공인 점포만 받을 수 있어요.",
    tone: "danger",
    fitLabel: "해당 없음",
    checked: true,
    link: { title: "MTN 기사", url: "https://news.mtn.co.kr/news-detail/2026082609104540592" },
  },
];

export const newFindings: { title: string; body: string; links: { title: string; url: string }[] }[] = [
  {
    title: "엡손 TM-T83III: 157,550원, 하지만 M3 미충족",
    body: "203dpi이고 국내에서 바로 살 수 있어요(USB+시리얼, 다나와 최저가). 그런데 한국엡손 공식 사양의 용지 센서는 ‘용지 없음, 커버 열림’뿐이고 용지 부족이 없어요. 지금 기준으로는 탈락이고, M3를 풀어주면 다시 볼 만해요. 무선과 최대 롤 지름은 아직 확인하지 못했어요.",
    links: [
      { title: "한국엡손 공식 사양", url: "https://www.epson.co.kr/TM-T83III" },
      { title: "다나와", url: "https://prod.danawa.com/info/?pcode=9643014" },
    ],
  },
  {
    title: "나라장터 쇼핑몰에는 단독 영수증 프린터가 없어요",
    body: "‘영수증프린터’로 검색하면 29건이 나오는데 모두 도서관리시스템, 증명발급기, 주차요금계산기 같은 완제품이에요. 프린터만 사려면 입찰이나 수의계약 같은 다른 방법을 알아봐야 해요.",
    links: [{ title: "나라장터 쇼핑몰", url: "https://shop.g2b.go.kr/" }],
  },
  {
    title: "BK3-31을 함체에 넣으면 KC를 다시 받을 수도 있어요",
    body: "지금 KC는 키오스크 업체(더블에이치솔루션) 이름으로 돼 있어요. 우리가 만든 함체에 넣은 완제품도 따로 인증받아야 하는지 국립전파연구원에 물어봐야 해요.",
    links: [{ title: "BK3-31 KC 등록", url: "https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=202617210000342192" }],
  },
];
