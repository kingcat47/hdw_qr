// 사수 보고용 요약 데이터.
// "verified"는 2026-12-18~21에 공식 출처를 직접 열어 확인한 값이에요.
// "report"는 조사 문서(①~⑤)가 공식 스펙시트를 인용한 값으로, 직접 다시 열어보지는 못했어요.

export const CHECKED_AT = "2026-12-18~21";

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
  { id: "S24", title: "빅솔론 공식 SRP-350III 브로슈어", url: "https://cdn.shopify.com/s/files/1/0919/5020/files/SRP-350III.pdf" },
  { id: "S25", title: "빅솔론 SRP-350/352III 사용자 매뉴얼 1.04 (17, 23쪽)", url: "https://www.koncept-l.pl/file/44381/srp-350iii_manual_eng.pdf" },
  { id: "S26", title: "국립전파연구원 적합성평가: SRP-350III", url: "https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=201317100000193050" },
  { id: "S27", title: "다나와: SRP-350III USB", url: "https://prod.danawa.com/info/?pcode=2891359" },
  { id: "S28", title: "다나와: SRP-350III USB+유선랜", url: "https://prod.danawa.com/info/?pcode=10450899" },
  { id: "S29", title: "Epson TM-T88VII 기술참조문서 Rev.A", url: "https://files.support.epson.com/pdf/pos/bulk/tm-t88vii_trg_en_reva.pdf" },
  { id: "S30", title: "국립전파연구원 적합성평가: M371A, 파생모델 TM-T88VII (R-R-EKL-BE-M371A)", url: "https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=202117210000597692" },
  { id: "S31", title: "다나와: TM-T88VII USB+패러럴+유선랜", url: "https://prod.danawa.com/info/?pcode=18445052" },
  { id: "S32", title: "엡손 DLE EOT 명령 설명 (지원 모델 목록)", url: "https://download4.epson.biz/sec_pubs/pos/reference_en/escpos/dle_eot.html" },
  { id: "S33", title: "아이포스몰: 빅솔론 SRP-350V (USB+이더넷)", url: "https://iposmall.com/goods/goods_view.php?goodsNo=1000001574" },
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
    id: "srp-350iii",
    name: "SRP-350III",
    maker: "빅솔론",
    form: "A",
    formName: "단독 영수증 프린터",
    rank: "단독형 1순위",
    tone: "success",
    summary: "기표소 선반에 따로 올려두는 일반 영수증 프린터예요.",
    reasons: [
      "통과한 단독형 중 가장 싸요. USB 170,180원, 유선 랜 포함 283,200원이에요.",
      "국내에서 바로 살 수 있고 KC 인증도 빅솔론 이름이에요.",
      "무선이 없고, 빅솔론이 iOS와 Android용 개발 도구를 줘요.",
    ],
    cautions: [
      "180dpi예요. 우리 QR을 실제로 뽑아서 잘 읽히는지 꼭 시험해야 해요.",
      "2013년에 KC를 받은 오래된 모델이에요. 언제까지 파는지 빅솔론에 물어봐야 해요. 새 모델은 SRP-350V(187,000원)예요.",
    ],
  },
  {
    id: "tm-t88vii",
    name: "TM-T88VII",
    maker: "엡손",
    form: "A",
    formName: "단독 영수증 프린터",
    rank: "단독형 대안",
    tone: "warning",
    summary: "셋 중 가장 빠르고 튼튼하지만 NFC가 달려 있어요.",
    reasons: [
      "500mm/s로 셋 중 가장 빨라요.",
      "유선 랜이 들어간 구성이 295,500원이에요. TM-m30III(352,000원)보다 싸요.",
      "헤드 200km, 커터 300만 컷으로 수명이 가장 길어요.",
    ],
    cautions: [
      "NFC 태그가 들어 있어요. 유선만 쓰는 기준(M5)에 걸리는지 정해야 해요.",
      "블루투스가 들어간 모델도 있어서, 살 때 구성을 꼭 확인해야 해요.",
      "180dpi라서 QR 인쇄 시험이 필요해요.",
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
      "srp-350iii": { value: "180dpi", level: "verified", src: ["S24", "S25"], note: "QR 실물 인쇄 시험이 필요해요." },
      "tm-t88vii": { value: "180dpi", level: "verified", src: ["S29"], note: "QR 실물 인쇄 시험이 필요해요." },
    },
  },
  {
    code: "M6",
    label: "출력 속도",
    cells: {
      "bk3-31": { value: "250mm/s", level: "verified", src: ["S4"] },
      "srp-350iii": { value: "250mm/s", level: "verified", src: ["S24", "S25"] },
      "tm-t88vii": { value: "500mm/s", level: "verified", src: ["S29"], note: "QR을 찍을 때는 더 느릴 수 있어서 실물로 재봐야 해요." },
    },
  },
  {
    code: "M2",
    label: "자동 커터",
    cells: {
      "bk3-31": { value: "있음 (완전·부분 절단)", level: "verified", src: ["S16"], note: "티켓 모델은 완전 절단만 돼요." },
      "srp-350iii": { value: "있음", level: "verified", src: ["S24"] },
      "tm-t88vii": { value: "있음 (부분 절단)", level: "verified", src: ["S29"] },
    },
  },
  {
    code: "M3",
    label: "상태 센서",
    cells: {
      "bk3-31": { value: "용지 없음 · 용지 부족 · 커버 열림", level: "verified", src: ["S14"], note: "앱에서 DLE EOT 명령으로 세 상태를 각각 읽을 수 있어요." },
      "srp-350iii": { value: "용지 없음 · 용지 부족 · 커버 열림", level: "verified", src: ["S24", "S15"], note: "앱에서 DLE EOT 명령으로 세 상태를 각각 읽을 수 있어요." },
      "tm-t88vii": { value: "용지 없음 · 용지 부족 · 커버 열림", level: "verified", src: ["S29", "S32"], note: "DLE EOT 명령 지원 모델이에요." },
    },
  },
  {
    code: "M4",
    label: "연결",
    cells: {
      "bk3-31": { value: "USB + 시리얼", level: "verified", src: ["S11"] },
      "srp-350iii": { value: "USB (옵션: 시리얼·패러렐·이더넷)", level: "verified", src: ["S24"] },
      "tm-t88vii": { value: "USB + 이더넷 + 패러렐", level: "verified", src: ["S31"], note: "모델마다 구성이 달라요." },
    },
  },
  {
    code: "M5",
    label: "무선",
    cells: {
      "bk3-31": { value: "없음 (옵션도 없음)", level: "verified", src: ["S11"] },
      "srp-350iii": { value: "없음", level: "verified", src: ["S24"] },
      "tm-t88vii": { value: "NFC 있음 · Wi-Fi 옵션", level: "warn", src: ["S29"], note: "블루투스가 들어간 모델도 있어요." },
    },
  },
  {
    code: "M7",
    label: "최대 롤 지름",
    cells: {
      "bk3-31": { value: "150mm", level: "verified", src: ["S11"], note: "공식 스펙시트: 80/102/120/150mm 중 선택." },
      "srp-350iii": { value: "83mm", level: "verified", src: ["S24"] },
      "tm-t88vii": { value: "83mm", level: "verified", src: ["S29"] },
    },
  },
  {
    code: "M8",
    label: "KC 인증",
    cells: {
      "bk3-31": { value: "R-R-WHSS-BK3-31", level: "verified", src: ["S1"], note: "신청자 더블에이치솔루션, 제조자 빅솔론, 2026-09-03 등록." },
      "srp-350iii": { value: "MSIP-REM-BIK-SRP-350III", level: "verified", src: ["S26"], note: "빅솔론 등록, 2013-10-22." },
      "tm-t88vii": { value: "R-R-EKL-BE-M371A", level: "verified", src: ["S30"], note: "한국엡손 등록, TM-T88VII가 파생모델로 들어가 있어요. 2021-09-02." },
    },
  },
  {
    code: "C2",
    label: "크기",
    cells: {
      "bk3-31": { value: "130×160×105mm (롤 150mm 구성)", level: "verified", src: ["S11"], note: "롤 80mm 구성은 130×130×91mm." },
      "srp-350iii": { value: "145×204×146mm", level: "verified", src: ["S24"] },
      "tm-t88vii": { value: "145×195×148mm", level: "verified", src: ["S29"] },
    },
  },
  {
    code: "C1",
    label: "내구성",
    cells: {
      "bk3-31": { value: "헤드 100km · 커터 150만 컷", level: "verified", src: ["S16"], note: "티켓 모델은 헤드 50km, 커터 30만 컷으로 짧아요." },
      "srp-350iii": { value: "헤드 150km · 커터 180만 컷", level: "verified", src: ["S24"] },
      "tm-t88vii": { value: "헤드 200km · 커터 300만 컷", level: "verified", src: ["S29"] },
    },
  },
  {
    code: "C5",
    label: "가격",
    cells: {
      "bk3-31": { value: "228,000원", level: "verified", src: ["S7"], note: "에누리 최저가, 2026-12-18 조회." },
      "srp-350iii": { value: "170,180원 (랜 포함 283,200원)", level: "verified", src: ["S27", "S28"], note: "다나와 최저가, 2026-12-21 조회." },
      "tm-t88vii": { value: "295,500원 (랜 포함)", level: "verified", src: ["S31"], note: "다나와 최저가, 2026-12-21 조회." },
    },
  },
  {
    code: "C8",
    label: "장기보존 용지",
    cells: {
      "bk3-31": { value: "12년 보존 용지 사용 가능", level: "verified", src: ["S16", "S19"], note: "권장 용지 P5047 기준. 실제 보존은 온도·습도·빛에 따라 달라져요." },
      "srp-350iii": { value: "보존 연수 미확인", level: "unknown", src: ["S25"], note: "권장 용지(TF50KS-E 등)는 나오지만 몇 년 보존되는지는 못 찾았어요. 새 모델 SRP-350V는 12년 용지 P5047이 권장 목록에 있어요." },
      "tm-t88vii": { value: "12년 보존 용지 사용 가능", level: "verified", src: ["S29", "S19"], note: "지정 용지 P5047 기준." },
    },
  },
];

// 깔때기: 필수 기준을 M1부터 M8까지 순서대로 적용해요.
// 미충족이거나 확인이 안 되면 그 단계에서 빠지고, 여러 기준에 걸려도 처음 걸린 단계에서 한 번만 세요.
// 조사 문서 ①~⑤의 표에 재조사(recheck.ts)를 반영한 판정이에요. 국내 판매 여부는 필수 기준이 아니라서 쓰지 않아요.
export const funnelOrder = [
  { code: "M1", label: "해상도", line: "180dpi 이상" },
  { code: "M2", label: "자동 커터", line: "있음" },
  { code: "M3", label: "상태 센서", line: "용지 없음·부족·커버 열림" },
  { code: "M4", label: "연결", line: "유선 USB" },
  { code: "M5", label: "무선", line: "Wi-Fi·블루투스 미탑재" },
  { code: "M6", label: "출력 속도", line: "150mm/s 이상 (안)" },
  { code: "M7", label: "하루 용지", line: "최대 롤 83mm 이상 (안)" },
  { code: "M8", label: "KC 인증", line: "등록 확인" },
];

export const dropReasons: Record<string, { code: string; why: string }> = {
  "k-215r2": { code: "M1", why: "해상도 미공개" },
  k2: { code: "M1", why: "해상도 미공개 (Wi-Fi도 기본 탑재)" },
  "srp-330iii": { code: "M3", why: "용지 부족 센서 없음" },
  "srp-q300": { code: "M3", why: "용지 부족 센서 없음" },
  "slk-ts400": { code: "M3", why: "용지 부족 센서 없음" },
  "tm-t83iii": { code: "M3", why: "용지 부족 센서 없음" },
  "tm-t88vi-dt2": { code: "M3", why: "용지 부족 센서 미확인 (KC에 DT2 이름도 없음)" },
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
  // 필수 기준은 통과. 같은 제조사의 단독형이라 확인된 가격이 가장 낮은 모델로 대표 비교
  "srp-350v": { code: "대표", why: "필수 기준 통과, 더 싼 SRP-350III로 대표 비교" },
  "srp-352v": { code: "대표", why: "필수 기준 통과, 더 싼 SRP-350III로 대표 비교" },
  "srp-352plusv": { code: "대표", why: "필수 기준 통과, 더 싼 SRP-350III로 대표 비교" },
  "srp-382plus": { code: "대표", why: "필수 기준 통과, 더 싼 SRP-350III로 대표 비교" },
  "tm-m30iii": { code: "대표", why: "NFC를 허용하면 통과, 더 싼 TM-T88VII로 대표 비교" },
};

export const funnelLast = { code: "대표", label: "모델 선정", line: "같은 제조사 단독형은 최저가 1개만" };

export const decisions: { q: string; why: string }[] = [
  { q: "어떤 형태로 갈까요? 키오스크 함체에 넣는 내장형(B), 아니면 기표소에 따로 두는 단독형(A)", why: "형태가 정해져야 후보가 하나로 줄어요. 내장형은 함체를 따로 만들어야 해요." },
  { q: "영수증을 얼마나 오래 보관해야 하나요?", why: "감열지는 시간이 지나면 바래요. BK3-31과 TM-T88VII는 12년 보존 용지(P5047)가 권장 목록에 있어요. SRP-350III는 확인이 필요해요." },
  { q: "투표소 한 곳의 하루 투표자 수 기준은 얼마로 볼까요?", why: "롤 지름 83mm(단독형)로 하루를 버틸 수 있는지가 여기서 정해져요." },
  { q: "NFC처럼 가까이 대야만 되는 무선도 탈락으로 볼까요?", why: "엡손 TM-T88VII를 대안으로 남길지가 여기서 갈려요." },
];

export const askMakers: { to: string; items: string[] }[] = [
  { to: "빅솔론", items: ["판매사 이름으로 된 KC와 빅솔론에서 직접 사는 제품이 같은지", "SRP-350III를 언제까지 파는지, 새 모델 SRP-350V로 바로 바꿀 수 있는지", "SRP-350III에 쓸 수 있는 장기보존 용지"] },
  { to: "한국엡손", items: ["TM-T88VII 중 블루투스가 없는 모델 번호", "NFC가 없는 모델이 있는지, 끌 수 있는지, 태그 내용을 밖에서 바꿀 수 있는지"] },
  { to: "공통", items: ["실물을 빌려 우리 QR을 뽑아보고, 잘 읽히는지와 한 장 출력 시간을 재보기"] },
];
