// 슬라이드 전용 문구. 보고서 개조식(결론 먼저, 한 줄 한 내용, 명사형·~함/~임 종결, 숫자 앞세우기)으로 통일.

export const aiTools = ["Claude", "GPT", "Gemini", "Pikle", "Muse"];

export const methodText: { t: string; items: string[] }[] = [
  { t: "조건 설정", items: ["필수 기준 8개 (미충족 시 탈락)", "비교 기준 8개", "단독형·내장형·일체형 조사"] },
  { t: "AI 5개 조사", items: ["Claude, GPT, Gemini, Pikle, Muse", "같은 기준표로 각자 조사", "모델 29개 수집"] },
  { t: "Claude 종합", items: ["결과 5건 교차 비교", "일치·불일치 항목 구분", "탈락 사유별 후보 압축"] },
  { t: "공식 출처 확인", items: ["KC: 국립전파연구원 조회", "사양: 제조사 매뉴얼", "가격: 판매처 페이지"] },
];

export interface FinalItem {
  id: string;
  tag: string;
  specs: [string, string][];
  pros: string;
  cons: string;
}

export const finalText: FinalItem[] = [
  {
    id: "bk3-31",
    tag: "내장형",
    specs: [["속도", "250mm/s"], ["최대 롤", "150mm"], ["무선", "없음"], ["국내가", "228,000원"], ["해외가", "-"]],
    pros: "롤 지름 최대, 무선 옵션 없음",
    cons: "함체·전원 별도, KC 명의가 판매사",
  },
  {
    id: "srp-352v",
    tag: "단독형",
    specs: [["속도", "270mm/s"], ["최대 롤", "83mm"], ["무선", "없음"], ["국내가", "미확인"], ["해외가", "약 236,000원"]],
    pros: "빅솔론 명의 KC, 함체 불필요",
    cons: "국내 견적 필요 (해외가는 참고용)",
  },
  {
    id: "tm-m30iii",
    tag: "단독형",
    specs: [["속도", "300mm/s"], ["최대 롤", "83mm"], ["무선", "NFC 탑재"], ["국내가", "352,000원"], ["해외가", "-"]],
    pros: "이더넷 기본 탑재, iOS SDK 제공",
    cons: "NFC(약 10mm) 허용 여부 결정 필요",
  },
];

// 두 경우에서 달라지는 것
export const caseRows: { k: string; ipad: string; android: string }[] = [
  { k: "USB 직결", ipad: "MFi 칩 탑재 프린터 + 네이티브 앱만 가능", android: "일반 USB 프린터 바로 연결" },
  { k: "웹 연결", ipad: "Safari WebUSB 미지원, USB 불가", android: "Chrome WebUSB 사용 가능" },
  { k: "유선 랜", ipad: "이더넷 모델 + USB-C 어댑터", android: "가능 (USB 사용 시 불필요)" },
  { k: "승인 절차", ipad: "USB 직결 시 PPID 발급·심사 2~3주, 연 약 13만 원", android: "없음" },
  { k: "보안", ipad: "랜 사용 시 CVE-2026-23767 대응 필요", android: "USB만 사용, 랜 포트 취약점 회피" },
  { k: "추가 구매", ipad: "없음 (보유 iPad 사용)", android: "태블릿 또는 미니PC, 잠금(MDM) 재설정" },
];

export interface CaseInfo {
  title: string;
  rows: { name: string; how: string; price: string; cond: string; best?: boolean }[];
  pros: string[];
  cons: string[];
  source: string;
}

export const caseIpad: CaseInfo = {
  title: "경우 1. iPad 고정: 국내가 확인 모델 중 TM-m30III 유리",
  rows: [
    { name: "TM-m30III", how: "유선 랜 또는 USB 직결", price: "352,000원 (추가금 없음)", cond: "NFC 허용 필요, USB용 PPID 발급 여부 엡손 확인", best: true },
    { name: "BK3-31", how: "이더넷 옵션 + 유선 랜", price: "해외 약 30~67만 원대", cond: "국내 견적, iOS SDK 지원 여부 빅솔론 확인" },
    { name: "SRP-352V", how: "이더넷 모델 + 유선 랜", price: "국내가·해외가 미확인", cond: "참고: SRP-350V 이더넷 추가금 133,000원" },
    { name: "SRP-352plusV (예비)", how: "이더넷 기본 탑재 + 유선 랜", price: "해외 약 279,000원", cond: "무선 없는 기본형, 국내 견적 필요. 해외 재고 13대" },
  ],
  pros: ["단말 구매비 없음", "보유 기기와 잠금 설정 유지"],
  cons: ["빅솔론 이더넷형은 국내가 미확인, 견적 필요", "랜 사용 시 취약점 대응, USB 사용 시 승인 2~3주"],
  source: "코스모스몰, koncept-l.pl(BK3-31ZC), 아이포스몰(SRP-350V), 엡손 iOS 앱 승인 절차, RISolutions(€193.59 환산, VAT 포함)",
};

export const caseAndroid: CaseInfo = {
  title: "경우 2. Android 전환: BK3-31 기본형 228,000원, USB 직결",
  rows: [
    { name: "BK3-31", how: "기본형 USB 직결", price: "228,000원", cond: "함체·전원 별도 준비", best: true },
    { name: "SRP-352V", how: "기본형 USB 직결", price: "국내가 미확인 (해외 약 236,000원)", cond: "국내 견적 필요, 해외가는 참고용" },
    { name: "TM-m30III", how: "USB 직결", price: "352,000원", cond: "NFC 허용 필요" },
  ],
  pros: ["이더넷 추가금과 Apple 승인 불필요", "USB만 사용해 랜 포트 취약점 회피"],
  cons: ["단말 구매비 추가 (태블릿 참고가 368,500원)", "키오스크 잠금(MDM) 재설정"],
  source: "에누리, Industry-Electronics(€164.02 환산), 코스모스몰, 디지털데일리(갤럭시 탭 A9+ 출시가)",
};

export const priceRows: { name: string; ipad: string; android: string; diff: string; best?: "ipad" | "android" }[] = [
  { name: "TM-m30III", ipad: "352,000원", android: "720,500원", diff: "동일 (352,000원)", best: "ipad" },
  { name: "BK3-31", ipad: "해외 약 30~67만 원대", android: "596,500원", diff: "Android가 약 7만~44만 원 저렴", best: "android" },
  { name: "SRP-352V", ipad: "미확인 (견적 필요)", android: "약 604,500원 (해외가 기준)", diff: "견적 후 비교" },
];

// 공식 출처로 확정한 값 (출처 id는 brief.ts sources)
export const confirmedText: { item: string; value: string; src: string }[] = [
  { item: "BK3-31 KC", value: "R-R-WHSS-BK3-31 (제조 빅솔론, 2026-09-03 등록)", src: "S1" },
  { item: "BK3-31 해상도·속도", value: "203dpi · 250mm/s", src: "S11" },
  { item: "BK3-31 롤 지름", value: "80/102/120/150mm 선택, 최대 150mm", src: "S11" },
  { item: "BK3-31 인터페이스", value: "USB + 시리얼 (옵션 이더넷), 무선 없음", src: "S11" },
  { item: "BK3-31 가격", value: "228,000원 (에누리 최저가)", src: "S7" },
  { item: "SRP-352V KC", value: "R-R-BIK-SRP-350V 파생모델 (2022-07-15)", src: "S2" },
  { item: "SRP-352V 해상도·속도", value: "203dpi · 270mm/s", src: "S10" },
  { item: "SRP-352V 인터페이스", value: "USB + 시리얼·패러렐·이더넷 중 택1, 무선 없음", src: "S10" },
  { item: "SRP-352V 가격", value: "국내 판매처 없음 / 해외 약 236,000원 (VAT 포함)", src: "S12" },
  { item: "TM-m30III KC", value: "R-R-EKL-BE-M374B (파생 TM-m30III M374A)", src: "S3" },
  { item: "TM-m30III 사양", value: "203dpi · 300mm/s · 롤 83mm", src: "S6" },
  { item: "TM-m30III 무선", value: "NFC 탑재, Wi-Fi는 USB 동글 옵션", src: "S6" },
  { item: "TM-m30III 가격", value: "352,000원 (정상가 450,000원)", src: "S8" },
];

export const decisionText: { q: string; why: string }[] = [
  { q: "단말 방향: iPad 고정 / Android 전환", why: "추천 모델과 비용 구조 결정" },
  { q: "형태: 내장형 / 단독형", why: "내장형 선택 시 함체 별도 제작 필요" },
  { q: "영수증 보존 기간", why: "후보 3개 모두 보존 12년 등급 용지(P5047) 권장 목록에 포함" },
  { q: "투표소별 일일 투표자 수 기준", why: "단독형 롤 지름 83mm 충분 여부 판단 근거" },
  { q: "NFC(근거리 무선) 허용 여부", why: "불허 시 TM-m30III 제외" },
];

export const nextText = [
  "엡손 확인: TM-m30III USB용 PPID 발급, NFC 비활성화 가능 여부",
  "빅솔론 확인: SRP-352V·352plusV와 이더넷 모델 국내 견적, BK3-31 iOS SDK 지원 여부",
  "실물 대여 후 QR 영수증 출력 시간 측정 (목표 1매 2초 이내)",
  "일일 투표자 수 기준 롤 교체 필요 여부 산정",
  "최종 1개 확정 및 조달 경로 확인",
];

export const criteriaWhy: Record<string, string> = {
  M1: "180dpi 이하 시 QR 판독 불량",
  M2: "수동 절단 시 QR 훼손·영수증 겹침",
  M3: "용지 소진 미감지 시 영수증 미발급",
  M4: "무선 연결 끊김·페어링 해제 위험",
  M5: "외부 접속을 통한 열람·변조 경로 차단",
  M6: "출력 지연 시 투표 대기 증가",
  M7: "롤 교체 위한 기표소 출입은 비밀투표 저해",
  M8: "미보유 시 공공 납품 불가",
};

// 구매처. 2026-12-19에 열어본 판매 페이지
export const shopRows: { name: string; type: string; price: string; state: string; shop: string; url: string }[] = [
  { name: "BK3-31", type: "USB 기본형", price: "228,000원", state: "국내, 무료배송", shop: "에누리 (G마켓)", url: "https://price.enuri.com/catalog/98481655" },
  { name: "BK3-31ZC", type: "이더넷형", price: "약 466,000원", state: "폴란드, 재고 0 (주문 문의)", shop: "koncept-l.pl", url: "https://www.koncept-l.pl/en/kiosk-printer-bixolon-bk3-31zc-3-usb-serial-ether/3-153-39836" },
  { name: "SRP-352V", type: "USB형", price: "약 236,000원", state: "독일, 재고 4대, 배송비 약 73,000원", shop: "Industry-Electronics", url: "https://industry-electronics.de/bixolon/srp-352vk-beg-352v-usb-vi-sensor-lieske_1310040.htm" },
  { name: "TM-m30III", type: "이더넷 포함", price: "352,000원", state: "국내, 무료배송", shop: "코스모스몰", url: "https://www.cosmosmall.co.kr/shop.php?g_code=20200408141312337&goPage=GoodDetail" },
  { name: "SRP-352plusV (예비)", type: "이더넷 포함", price: "약 279,000원", state: "유럽, 재고 13대", shop: "RISolutions", url: "https://www.risolutions.eu/en/srp-352plusvsk-beg.html" },
];
