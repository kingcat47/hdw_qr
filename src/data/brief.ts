// 사수 보고용 요약 데이터.
// "verified"는 2026-12-18에 공식 출처를 직접 열어 확인한 값이에요.
// "report"는 조사 문서(①~⑤)가 공식 스펙시트를 인용한 값으로, 직접 다시 열어보지는 못했어요.

export const CHECKED_AT = "2026-12-18";

export type Level = "verified" | "report" | "warn" | "unknown";

export const levelLabel: Record<Level, string> = {
  verified: "직접 확인",
  report: "조사 문서 기준",
  warn: "주의 · 엇갈림",
  unknown: "못 찾음",
};

export interface Source {
  id: string;
  title: string;
  url: string;
}

export const sources: Source[] = [
  { id: "S1", title: "국립전파연구원 적합성평가: BK3-31 (R-R-WHSS-BK3-31)", url: "https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=202617210000342192" },
  { id: "S2", title: "국립전파연구원 적합성평가: SRP-350V, 파생모델 SRP-352V (R-R-BIK-SRP-350V)", url: "https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=202217210000218045" },
  { id: "S3", title: "국립전파연구원 적합성평가: M374B, 파생모델 TM-m30III M374A (R-R-EKL-BE-M374B)", url: "https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=202217210000246517" },
  { id: "S4", title: "빅솔론 공식 BK3 시리즈 페이지", url: "https://www.bixolon.com/product_view.php?idx=181" },
  { id: "S5", title: "빅솔론 공식 SRP-350V(352V) 페이지", url: "https://www.bixolon.com/product_view.php?idx=333" },
  { id: "S6", title: "한국엡손 공식 TM-m30III-701 네트워크 제품 페이지", url: "https://www.epson.co.kr/%EB%B9%84%EC%A6%88%EB%8B%88%EC%8A%A4%EC%9A%A9-%EC%A0%9C%ED%92%88/POS-%ED%94%84%EB%A6%B0%ED%84%B0/%EB%AA%A8%EB%B0%94%EC%9D%BC-POS-%ED%94%84%EB%A6%B0%ED%84%B0/TM-m30III-701-%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC---%ED%99%94%EC%9D%B4%ED%8A%B8/p/C31CK50701" },
  { id: "S7", title: "에누리 가격비교: 빅솔론 BK3-31", url: "https://price.enuri.com/catalog/98481655" },
  { id: "S8", title: "코스모스몰: Epson TM-M30III", url: "https://www.cosmosmall.co.kr/shop.php?g_code=20200408141312337&goPage=GoodDetail" },
  { id: "S9", title: "쿠팡 검색: SRP-352V (결과는 SRP-350V·350III만 노출)", url: "https://www.coupang.com/np/search?q=SRP-352V" },
  { id: "S10", title: "빅솔론 공식 SRP-350V/352V 스펙시트 (2025-12판, 제품 페이지 Spec Sheet)", url: "https://www.bixolon.com/product_view.php?idx=333" },
  { id: "S11", title: "빅솔론 공식 BK3-21/BK3-31 시리즈 스펙시트 (제품 페이지 Spec Sheet)", url: "https://www.bixolon.com/product_view.php?idx=181" },
  { id: "S12", title: "Industry-Electronics(독일 유통사): SRP-352VK/BEG", url: "https://industry-electronics.de/bixolon/srp-352vk-beg-352v-usb-vi-sensor-lieske_1310040.htm" },
  { id: "S13", title: "아이포스몰: 빅솔론 SRP-350V (USB+시리얼)", url: "https://iposmall.com/goods/goods_view.php?goodsNo=1000001575" },
  { id: "S14", title: "빅솔론 BK3-3 시리즈 명령어 매뉴얼 1.03 (DLE EOT, 15~17쪽)", url: "https://www.bixolon.com/_upload/manual/Manual_BK3-3_Command_ENG_V1.03.pdf" },
  { id: "S15", title: "빅솔론 POS 프린터 명령어 매뉴얼 1.02 (지원 모델 4쪽, DLE EOT 14~15쪽)", url: "https://www.bixolon.com/_upload/manual/Manual_Command_Thermal_POS_Printer_ENG_V1.02%5B31%5D.pdf" },
  { id: "S16", title: "빅솔론 BK3-31 사용자 매뉴얼 1.11", url: "https://itgstore.ro/download/manual/31690.pdf" },
  { id: "S17", title: "빅솔론 SRP-350V/352V 사용자 매뉴얼 1.02", url: "https://www.bixolon.com/_upload/manual/Manual_User_SRP-350352V_ENG_V1.02.pdf" },
  { id: "S18", title: "Epson TM-m30III 기술참조문서 Rev.B", url: "https://files.support.epson.com/pdf/pos/bulk/tm-m30iii_trg_en_revb.pdf" },
  { id: "S19", title: "Mitsubishi HiTec 감열지 등급표 2025-05 (P5047 보존 12년)", url: "https://www.mitsubishi-paper.com/fileadmin/user_upload/downloads/Thermoscript/thermoscript_grade_overview_5_2025.pdf" },
  { id: "S20", title: "국립전파연구원 적합성평가: SRP-350plusV, 파생모델 SRP-352plusV", url: "https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=202217210000222133" },
  { id: "S21", title: "국립전파연구원 적합성평가: SRP-380II, 파생모델 SRP-382plus", url: "https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=202317210000118279" },
  { id: "S22", title: "BarCodeSite: SRP-352plusVK/BEG (USB+이더넷)", url: "https://www.barcodesite.eu/bixolon-srp-350plusv-srp-352plusvk-beg.html" },
  { id: "S23", title: "RISolutions: SRP-352plusVSK/BEG (USB+시리얼+이더넷)", url: "https://www.risolutions.eu/en/srp-352plusvsk-beg.html" },
];

export interface Cell {
  value: string;
  level: Level;
  src?: string[]; // 직접 확인한 출처 id (S1…) 또는 조사 문서 표시(①…)
  note?: string;
}

export interface Candidate {
  id: string; // models.ts id (사진용)
  name: string;
  maker: string;
  form: string;
  formName: string;
  rank: string;
  tone: "success" | "brand" | "warning";
  summary: string;
  reasons: string[];
  cautions: string[];
}

export const candidates: Candidate[] = [
  {
    id: "bk3-31",
    name: "BK3-31",
    maker: "빅솔론",
    form: "B",
    formName: "키오스크 내장형",
    rank: "내장형 1순위",
    tone: "success",
    summary: "키오스크 함체 안에 넣는 프린터 모듈이에요.",
    reasons: [
      "조사 5개가 모두 후보로 넣었고, 필수 기준 8개를 다 넘었어요.",
      "무선은 옵션으로도 없어요. 연결은 USB와 시리얼이에요.",
      "롤을 지름 150mm까지 넣을 수 있어서 하루 버티기에 가장 유리해요.",
      "국내 최저가 228,000원이에요.",
    ],
    cautions: [
      "KC 인증이 빅솔론이 아니라 판매사(더블에이치솔루션) 이름으로 등록돼 있어요. 살 때 같은 경로인지 확인해야 해요.",
      "부품 형태라 함체, 전원, 앞판(베젤)을 따로 준비해야 해요.",
    ],
  },
  {
    id: "srp-352v",
    name: "SRP-352V",
    maker: "빅솔론",
    form: "A",
    formName: "단독 영수증 프린터",
    rank: "단독형 1순위",
    tone: "success",
    summary: "기표소 선반에 따로 올려두는 일반 영수증 프린터예요.",
    reasons: [
      "KC 인증을 빅솔론이 직접 받았어요 (SRP-350V의 파생모델).",
      "공식 옵션이 시리얼, 패러렐, 이더넷뿐이라 무선이 없어요.",
      "국내 제조사라 A/S 받기 쉬워요.",
    ],
    cautions: [
      "국내 판매처가 없어요. 해외 판매가는 약 236,000원(€164.02, VAT 포함)이라서 빅솔론이나 대리점에 직접 문의해야 해요.",
      "이름이 비슷한 SRP-350V는 180dpi라서 안 돼요. 끝자리 352를 꼭 확인해야 해요.",
    ],
  },
  {
    id: "tm-m30iii",
    name: "TM-m30III-701/702",
    maker: "엡손",
    form: "A",
    formName: "단독 영수증 프린터",
    rank: "단독형 대안",
    tone: "warning",
    summary: "작고 빠른 단독형이지만, 확인해보니 NFC가 달려 있어요.",
    reasons: [
      "KC 인증이 있고, 가격(352,000원)이 확인돼요.",
      "300mm/s로 셋 중 가장 빨라요.",
      "용지 부족 센서가 기본으로 달려 있어요.",
    ],
    cautions: [
      "한국엡손 공식 페이지에 'NFC: Yes'로 나와 있어요. 폰으로 프린터 정보를 읽는 태그이고 거리는 약 10mm지만, 무선은 맞아요. 유선만 쓰는 기준(M5)에 걸리는지 정해야 해요.",
      "Wi-Fi는 USB 동글을 꽂으면 생겨요. 동글을 못 꽂게 관리해야 해요.",
      "QR 같은 2D 코드는 최대 100mm/s로 찍힌다고 해요 (조사 ④).",
    ],
  },
];

export interface Row {
  code: string;
  label: string;
  cells: Record<string, Cell>; // candidate id → 값
}

export const rows: Row[] = [
  {
    code: "M1",
    label: "해상도",
    cells: {
      "bk3-31": { value: "203dpi", level: "verified", src: ["S4"] },
      "srp-352v": { value: "203dpi", level: "verified", src: ["S5"], note: "공식 페이지는 시리즈 전체를 '180 또는 203dpi'로 표기해요. 352V가 203dpi예요 (매뉴얼, 조사 ②)." },
      "tm-m30iii": { value: "203dpi", level: "verified", src: ["S6"] },
    },
  },
  {
    code: "M6",
    label: "출력 속도",
    cells: {
      "bk3-31": { value: "250mm/s", level: "verified", src: ["S4"] },
      "srp-352v": { value: "270mm/s", level: "verified", src: ["S10"], note: "공식 스펙시트에 SRP-350V 300mm/s, SRP-352V 270mm/s로 따로 적혀 있어요." },
      "tm-m30iii": { value: "300mm/s", level: "verified", src: ["S6"], note: "QR 같은 2D 코드는 100mm/s까지만 나온다는 자료가 있어요 (조사 ④)." },
    },
  },
  {
    code: "M2",
    label: "자동 커터",
    cells: {
      "bk3-31": { value: "있음 (완전·부분 절단)", level: "verified", src: ["S16"], note: "티켓 모델은 완전 절단만 돼요." },
      "srp-352v": { value: "있음", level: "verified", src: ["S17"] },
      "tm-m30iii": { value: "있음 (완전·부분 절단)", level: "verified", src: ["S18"] },
    },
  },
  {
    code: "M3",
    label: "상태 센서",
    cells: {
      "bk3-31": { value: "용지 없음 · 용지 부족 · 커버 열림", level: "verified", src: ["S14"], note: "앱에서 DLE EOT 명령으로 세 상태를 각각 읽을 수 있어요." },
      "srp-352v": { value: "용지 없음 · 용지 부족 · 커버 열림", level: "verified", src: ["S15"], note: "앱에서 DLE EOT 명령으로 세 상태를 각각 읽을 수 있어요." },
      "tm-m30iii": { value: "용지 없음 · 용지 부족 · 커버 열림", level: "verified", src: ["S6", "②③④"], note: "용지 부족 센서는 공식 페이지에서 확인했어요." },
    },
  },
  {
    code: "M4",
    label: "연결",
    cells: {
      "bk3-31": { value: "USB + 시리얼", level: "verified", src: ["S11"] },
      "srp-352v": { value: "USB (옵션: 시리얼·패러렐·이더넷)", level: "verified", src: ["S5"] },
      "tm-m30iii": { value: "USB + 이더넷", level: "verified", src: ["S6"] },
    },
  },
  {
    code: "M5",
    label: "무선",
    cells: {
      "bk3-31": { value: "없음 (옵션도 없음)", level: "verified", src: ["S11"] },
      "srp-352v": { value: "없음", level: "verified", src: ["S5"], note: "조사 ②는 무선 옵션이 있다고 했지만, 공식 페이지 옵션에는 무선이 없어요." },
      "tm-m30iii": { value: "NFC 있음 · Wi-Fi 동글 옵션", level: "warn", src: ["S6"], note: "조사 ②는 '무선 없음'이라고 했는데, 공식 페이지에 'NFC: Yes'가 있어요. 매뉴얼에서 끄는 설정은 못 찾았어요." },
    },
  },
  {
    code: "M7",
    label: "최대 롤 지름",
    cells: {
      "bk3-31": { value: "150mm", level: "verified", src: ["S11"], note: "공식 스펙시트: 80/102/120/150mm 중 선택." },
      "srp-352v": { value: "83mm", level: "verified", src: ["S10"] },
      "tm-m30iii": { value: "83mm", level: "verified", src: ["S6"] },
    },
  },
  {
    code: "M8",
    label: "KC 인증",
    cells: {
      "bk3-31": { value: "R-R-WHSS-BK3-31", level: "verified", src: ["S1"], note: "신청자 더블에이치솔루션, 제조자 빅솔론, 2026-09-03 등록." },
      "srp-352v": { value: "R-R-BIK-SRP-350V", level: "verified", src: ["S2"], note: "빅솔론 등록, SRP-352V가 파생모델로 들어가 있어요. 2022-07-15." },
      "tm-m30iii": { value: "R-R-EKL-BE-M374B", level: "verified", src: ["S3"], note: "한국엡손 등록, 2022-08-16. 등록 모델명이 M374B(파생 TM-m30III M374A)라서 701/702가 어느 쪽인지는 엡손 확인이 필요해요." },
    },
  },
  {
    code: "C2",
    label: "크기",
    cells: {
      "bk3-31": { value: "130×160×105mm (롤 150mm 구성)", level: "verified", src: ["S11"], note: "롤 80mm 구성은 130×130×91mm." },
      "srp-352v": { value: "145×204×146mm", level: "verified", src: ["S10"] },
      "tm-m30iii": { value: "127×127×130mm", level: "verified", src: ["S6"] },
    },
  },
  {
    code: "C1",
    label: "내구성",
    cells: {
      "bk3-31": { value: "헤드 100km · 커터 150만 컷", level: "verified", src: ["S16"], note: "티켓 모델은 헤드 50km, 커터 30만 컷으로 짧아요." },
      "srp-352v": { value: "헤드 150km · 커터 200만 컷", level: "verified", src: ["S17"] },
      "tm-m30iii": { value: "헤드 150km · 커터 150만~220만 컷", level: "verified", src: ["S6", "S18"], note: "완전 절단 150만, 부분 절단 220만 컷." },
    },
  },
  {
    code: "C5",
    label: "가격",
    cells: {
      "bk3-31": { value: "228,000원", level: "verified", src: ["S7"], note: "에누리 최저가, 2026-12-18 조회." },
      "srp-352v": { value: "약 236,000원 (해외)", level: "warn", src: ["S12", "S9", "S13"], note: "국내 판매처 없음(다나와·쿠팡·컴퓨존·아이포스몰 검색). 독일 유통사 €164.02, VAT 포함, 배송비 별도. 국내 유통 형제 모델 SRP-350V(180dpi)는 187,000원." },
      "tm-m30iii": { value: "352,000원", level: "verified", src: ["S8"], note: "코스모스몰 판매가 (정상가 450,000원). 701/702 표기는 없어요." },
    },
  },
  {
    code: "C8",
    label: "장기보존 용지",
    cells: {
      "bk3-31": { value: "12년 보존 용지 사용 가능", level: "verified", src: ["S16", "S19"], note: "권장 용지 P5047 기준. 실제 보존은 온도·습도·빛에 따라 달라져요." },
      "srp-352v": { value: "12년 보존 용지 사용 가능", level: "verified", src: ["S17", "S19"], note: "권장 용지 P5047 기준." },
      "tm-m30iii": { value: "12년 보존 용지 사용 가능", level: "verified", src: ["S18", "S19"], note: "지정 용지 P5047 기준." },
    },
  },
];

// 깔때기: 필수 기준을 M1부터 M8까지 순서대로 적용해요.
// 미충족이거나 확인이 안 되면 그 단계에서 빠지고, 여러 기준에 걸려도 처음 걸린 단계에서 한 번만 세요.
// 조사 문서 ①~⑤의 표에 재조사(recheck.ts)를 반영한 판정이에요. 국내 판매 여부는 필수 기준이 아니라서 쓰지 않아요.
export const funnelOrder = [
  { code: "M1", label: "해상도", line: "203dpi 이상" },
  { code: "M2", label: "자동 커터", line: "있음" },
  { code: "M3", label: "상태 센서", line: "용지 없음·부족·커버 열림" },
  { code: "M4", label: "연결", line: "유선 USB" },
  { code: "M5", label: "무선", line: "Wi-Fi·블루투스 미탑재" },
  { code: "M6", label: "출력 속도", line: "150mm/s 이상 (안)" },
  { code: "M7", label: "하루 용지", line: "최대 롤 83mm 이상 (안)" },
  { code: "M8", label: "KC 인증", line: "등록 확인" },
];

export const dropReasons: Record<string, { code: string; why: string }> = {
  "srp-330iii": { code: "M1", why: "180dpi" },
  "tm-t88vii": { code: "M1", why: "180dpi" },
  "tm-t88vi-dt2": { code: "M1", why: "180dpi" },
  "k-215r2": { code: "M1", why: "해상도 미공개" },
  k2: { code: "M1", why: "해상도 미공개 (Wi-Fi도 기본 탑재)" },
  tsp143iv: { code: "M3", why: "용지 부족 센서 없음" },
  "ct-s310ii": { code: "M3", why: "용지 부족 센서 없음" },
  vkp80iii: { code: "M3", why: "용지 부족 센서가 별매 옵션" },
  pmu3300: { code: "M3", why: "용지 부족 센서가 별매 옵션" },
  "x-80": { code: "M3", why: "용지 부족 센서가 별매 옵션" },
  "slk-cb125": { code: "M3", why: "용지 부족을 앱에서 읽는 명령 미확인" },
  smk3s: { code: "M3", why: "센서 상태를 앱에서 읽는 명령 미확인" },
  "imin-d4-pro": { code: "M3", why: "개발 문서에 용지 부족 값 없음 (Wi-Fi도 기본 탑재)" },
  swan2: { code: "M3", why: "개발 문서에 용지 부족 값 없음 (Wi-Fi도 기본 탑재)" },
  "swan2-pro": { code: "M3", why: "용지 부족 조회 미확인 (Wi-Fi도 기본 탑재)" },
  "t3-pro-max": { code: "M3", why: "개발 문서에 용지 부족 값 없음 (Wi-Fi도 기본 탑재)" },
  t2s: { code: "M3", why: "개발 문서에 용지 부족 값 없음 (Wi-Fi도 기본 탑재)" },
  "d3-mini": { code: "M3", why: "개발 문서에 용지 부족 값 없음 (Wi-Fi도 기본 탑재)" },
  "imin-d4": { code: "M5", why: "Wi-Fi·블루투스 기본 탑재" },
  "tm-t20iv": { code: "M8", why: "KC 등록부 검색 결과 없음" },
  "bk3-21": { code: "M8", why: "KC 등록부 검색 결과 없음" },
  "bk5-31": { code: "M8", why: "KC 등록부 검색 결과 없음" },
  "eu-m30": { code: "M8", why: "KC 등록부 검색 결과 없음" },
  "sk1-311": { code: "M8", why: "KC 등록부 검색 결과 없음" },
  // 필수 기준은 통과. 같은 빅솔론 단독형이라 확인된 가격이 가장 낮은 SRP-352V로 대표 비교
  "srp-352plusv": { code: "대표", why: "필수 기준 통과, SRP-352V로 대표 비교" },
  "srp-382plus": { code: "대표", why: "필수 기준 통과, SRP-352V로 대표 비교" },
};

export const funnelLast = { code: "대표", label: "모델 선정", line: "빅솔론 단독형은 최저가 1개만" };

export const decisions: { q: string; why: string }[] = [
  { q: "어떤 형태로 갈까요? 키오스크 함체에 넣는 내장형(B), 아니면 기표소에 따로 두는 단독형(A)", why: "형태가 정해져야 후보가 하나로 줄어요. 내장형은 함체를 따로 만들어야 해요." },
  { q: "영수증을 얼마나 오래 보관해야 하나요?", why: "감열지는 시간이 지나면 바래요. 후보 3개 모두 12년 보존 등급 용지(P5047)를 권장 용지로 인정해요." },
  { q: "투표소 한 곳의 하루 투표자 수 기준은 얼마로 볼까요?", why: "롤 지름 83mm(단독형)로 하루를 버틸 수 있는지가 여기서 정해져요." },
  { q: "NFC처럼 가까이 대야만 되는 무선도 탈락으로 볼까요?", why: "TM-m30III를 대안으로 남길지가 여기서 갈려요." },
];

export const askMakers: { to: string; items: string[] }[] = [
  { to: "빅솔론", items: ["판매사 이름으로 된 KC와 빅솔론에서 직접 사는 제품이 같은지", "SRP-352V 국내 판매가와 조달 등록 여부"] },
  { to: "한국엡손", items: ["TM-m30III-701/702가 KC 등록 모델 M374A, M374B 중 어느 쪽인지", "NFC가 없는 모델이 있는지, 끌 수 있는지, 태그 내용을 밖에서 바꿀 수 있는지"] },
  { to: "공통", items: ["실물을 빌려 QR 영수증 한 장 출력 시간을 직접 재보기"] },
];

export const checks: { item: string; src: string; before: string; after: string; result: "same" | "diff" | "new" }[] = [
  { item: "BK3-31 KC", src: "S1", before: "R-R-WHSS-BK3-31 (②⑤)", after: "같은 번호. 신청자 더블에이치솔루션, 제조자 빅솔론", result: "same" },
  { item: "SRP-352V KC", src: "S2", before: "R-R-BIK-SRP-350V 파생 SRP-352V (②)", after: "같음", result: "same" },
  { item: "TM-m30III KC", src: "S3", before: "R-R-EKL-BE-M374B (②)", after: "같은 번호. 등록 모델명은 M374B / 파생 TM-m30III M374A", result: "same" },
  { item: "BK3-31 해상도·속도", src: "S11", before: "203dpi · 250mm/s", after: "203dpi · 250mm/s", result: "same" },
  { item: "BK3-31 롤 지름", src: "S11", before: "150mm (③만 120mm)", after: "80/102/120/150mm 선택, 최대 150mm", result: "same" },
  { item: "SRP-352V 속도", src: "S10", before: "270mm/s", after: "270mm/s (300mm/s는 SRP-350V 값)", result: "same" },
  { item: "SRP-352V 무선", src: "S10", before: "② 무선 옵션 있음 / ④ 없음", after: "옵션은 시리얼·패러렐·이더넷뿐. ④가 맞아요", result: "diff" },
  { item: "TM-m30III 무선", src: "S6", before: "② 701/702는 무선 없음", after: "NFC: Yes, Wi-Fi는 USB 동글 옵션", result: "new" },
  { item: "TM-m30III 해상도·속도·롤", src: "S6", before: "203dpi · 300mm/s · 83mm", after: "같음", result: "same" },
  { item: "BK3-31 가격", src: "S7", before: "228,000원", after: "228,000원", result: "same" },
  { item: "TM-m30III 가격", src: "S8", before: "352,000원", after: "352,000원 (정상가 450,000원)", result: "same" },
  { item: "SRP-352V 가격", src: "S12", before: "국내가 못 찾음", after: "국내 판매처 없음. 해외 약 236,000원 (€164.02, VAT 포함)", result: "new" },
  { item: "BK3-31 상태 조회", src: "S14", before: "③④ 앱에서 읽는 방법 못 찾음", after: "DLE EOT 명령으로 용지 없음·부족·커버 열림 조회 가능", result: "new" },
  { item: "SRP-352V 상태 조회", src: "S15", before: "④ 못 찾음", after: "DLE EOT 명령으로 용지 없음·부족·커버 열림 조회 가능", result: "new" },
  { item: "장기보존 용지", src: "S19", before: "대부분 못 찾음", after: "후보 3개의 권장 용지 P5047이 보존 12년 등급", result: "new" },
  { item: "SRP-352plusV KC", src: "S20", before: "번호 못 찾음 (①은 탈락)", after: "R-R-BIK-SRP-350plusV 파생모델로 등록", result: "new" },
  { item: "SRP-382plus KC", src: "S21", before: "번호 못 찾음 (①은 탈락)", after: "R-R-BIK-SRP-380II 파생모델로 등록", result: "new" },
];

export const limits = [
  "실물로 출력해보지는 않았어요. 특히 QR 출력 시간은 실측이 필요해요.",
  "BK3-31과 SRP-352V는 빅솔론 공식 스펙시트를 직접 열어 확인했어요. ○로 표시한 값은 조사 문서가 인용한 값이에요.",
  "재조사한 값은 대부분 제조사 자료 하나에서 확인했어요. 같은 값을 제조사 밖 자료로 한 번 더 맞춰본 건 일부예요.",
  "못 찾은 값: SRP-352V 국내 판매가, 나라장터 등록 여부, 펌웨어 서명 검증.",
  "가격은 조회한 날 기준이라 바뀔 수 있어요.",
];
