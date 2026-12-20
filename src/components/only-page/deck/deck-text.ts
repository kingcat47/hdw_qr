// 슬라이드 전용 문구. 보고서 개조식(결론 먼저, 한 줄 한 내용, 명사형·~함/~임 종결, 숫자 앞세우기)으로 통일.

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
    specs: [["속도", "250mm/s"], ["최대 롤", "150mm"], ["무선", "없음"], ["USB형", "228,000원"], ["랜 포함", "해외 약 30~67만 원대"]],
    pros: "롤 지름 최대, 무선 옵션 없음",
    cons: "함체·전원 별도, KC 명의가 판매사",
  },
  {
    id: "srp-350iii",
    tag: "단독형",
    specs: [["속도", "250mm/s"], ["최대 롤", "83mm"], ["무선", "없음"], ["USB형", "170,180원"], ["랜 포함", "283,200원"]],
    pros: "단독형 최저가, 빅솔론 명의 KC",
    cons: "180dpi QR 실물 시험, 판매 종료 시점",
  },
  {
    id: "tm-t88vii",
    tag: "단독형",
    specs: [["속도", "500mm/s"], ["최대 롤", "83mm"], ["무선", "NFC 탑재"], ["USB형", "295,500원"], ["랜 포함", "295,500원"]],
    pros: "속도·수명 최고, 랜 추가금 없음",
    cons: "NFC 허용 여부, 180dpi QR 실물 시험",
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
  title: "경우 1. iPad 고정: SRP-350III 랜 모델 283,200원으로 최저",
  rows: [
    { name: "SRP-350III", how: "USB+랜 모델, 유선 랜", price: "283,200원", cond: "QR 실물 시험 필요, 무선 없음", best: true },
    { name: "TM-T88VII", how: "유선 랜 (기본 포함 구성)", price: "295,500원", cond: "NFC 허용 필요, QR 실물 시험 필요" },
    { name: "SRP-350V (예비)", how: "USB+랜 모델, 유선 랜", price: "320,000원", cond: "SRP-350III 단종 시 대체" },
    { name: "BK3-31", how: "이더넷 옵션 + 유선 랜", price: "해외 약 30~67만 원대", cond: "국내 견적, iOS SDK 지원 여부 빅솔론 확인" },
  ],
  pros: ["단말 구매비 없음", "보유 기기와 잠금 설정 유지", "무선 없는 프린터로 구성 가능"],
  cons: ["USB-C 이더넷 어댑터 필요", "랜 사용에 따른 CVE-2026-23767 대응 필요"],
  source: "다나와, 아이포스몰, koncept-l.pl(BK3-31ZC), 빅솔론 SRP-350III 브로슈어, Epson TM-T88VII 기술참조문서",
};

export const caseAndroid: CaseInfo = {
  title: "경우 2. Android 전환: SRP-350III 170,180원, USB 직결",
  rows: [
    { name: "SRP-350III", how: "USB 모델 직결", price: "170,180원", cond: "QR 실물 시험 필요", best: true },
    { name: "SRP-350V (예비)", how: "USB 모델 직결", price: "187,000원", cond: "SRP-350III 단종 시 대체" },
    { name: "BK3-31", how: "기본형 USB 직결", price: "228,000원", cond: "내장형. 함체·전원 별도 준비" },
    { name: "TM-T88VII", how: "USB 직결", price: "295,500원", cond: "NFC 허용 필요, QR 실물 시험 필요" },
  ],
  pros: ["이더넷 추가금과 Apple 승인 불필요", "USB만 사용해 랜 포트 취약점 회피"],
  cons: ["단말 구매비 추가 (태블릿 참고가 368,500원)", "키오스크 잠금(MDM) 재설정"],
  source: "다나와, 아이포스몰, 에누리, 디지털데일리(갤럭시 탭 A9+ 출시가)",
};

export const priceRows: { name: string; ipad: string; android: string; diff: string; best?: "ipad" | "android" | "both" }[] = [
  { name: "SRP-350III", ipad: "283,200원", android: "538,680원", diff: "Android용이 113,020원 저렴", best: "both" },
  { name: "TM-T88VII", ipad: "295,500원", android: "664,000원", diff: "동일 (295,500원)" },
  { name: "BK3-31", ipad: "해외 약 30~67만 원대", android: "596,500원", diff: "Android용이 약 7만~44만 원 저렴" },
];

// 공식 출처로 확정한 값 (출처 id는 brief.ts sources)
export const confirmedText: { item: string; value: string; src: string }[] = [
  { item: "BK3-31 KC", value: "R-R-WHSS-BK3-31 (제조 빅솔론, 2026-09-03 등록)", src: "S1" },
  { item: "BK3-31 해상도·속도", value: "203dpi · 250mm/s", src: "S11" },
  { item: "BK3-31 롤 지름", value: "80/102/120/150mm 선택, 최대 150mm", src: "S11" },
  { item: "BK3-31 인터페이스", value: "USB + 시리얼 (옵션 이더넷), 무선 없음", src: "S11" },
  { item: "BK3-31 가격", value: "228,000원 (에누리 최저가)", src: "S7" },
  { item: "SRP-350III KC", value: "MSIP-REM-BIK-SRP-350III (빅솔론, 2013-10-22 등록)", src: "S26" },
  { item: "SRP-350III 사양", value: "180dpi · 250mm/s · 롤 83mm", src: "S24" },
  { item: "SRP-350III 인터페이스", value: "USB + 시리얼·패러렐·이더넷 중 택1, 무선 없음", src: "S24" },
  { item: "SRP-350III 가격", value: "USB 170,180원 / USB+유선랜 283,200원", src: "S27" },
  { item: "TM-T88VII KC", value: "R-R-EKL-BE-M371A (2021-09-02 등록)", src: "S30" },
  { item: "TM-T88VII 사양", value: "180dpi · 500mm/s · 롤 83mm", src: "S29" },
  { item: "TM-T88VII 무선", value: "NFC 탑재, Wi-Fi는 별매 옵션", src: "S29" },
  { item: "TM-T88VII 가격", value: "USB+패러럴+유선랜 295,500원", src: "S31" },
];

export const decisionText: { q: string; why: string }[] = [
  { q: "단말 방향: iPad 고정 / Android 전환", why: "추천 모델과 비용 구조 결정" },
  { q: "형태: 내장형 / 단독형", why: "내장형 선택 시 함체 별도 제작 필요" },
  { q: "영수증 보존 기간", why: "BK3-31·TM-T88VII는 보존 12년 용지(P5047) 권장. SRP-350III는 확인 필요" },
  { q: "투표소별 일일 투표자 수 기준", why: "단독형 롤 지름 83mm 충분 여부 판단 근거" },
  { q: "NFC(근거리 무선) 허용 여부", why: "불허 시 TM-T88VII 제외" },
];

export const nextText = [
  "실물 대여 후 180dpi QR 인쇄·판독 시험 (1순위), 출력 시간 측정 (목표 1매 2초 이내)",
  "빅솔론 확인: SRP-350III 판매 종료 시점, 장기보존 용지, BK3-31 iOS SDK 지원 여부",
  "엡손 확인: TM-T88VII NFC 비활성화 가능 여부",
  "일일 투표자 수 기준 롤 교체 필요 여부 산정",
  "최종 1개 확정 및 조달 경로 확인",
];

export const criteriaWhy: Record<string, string> = {
  M1: "해상도 부족 시 QR 판독 불량. 실물 시험 전제",
  M2: "수동 절단 시 QR 훼손·영수증 겹침",
  M3: "용지 소진 미감지 시 영수증 미발급",
  M4: "무선 연결 끊김·페어링 해제 위험",
  M5: "외부 접속을 통한 열람·변조 경로 차단",
  M6: "출력 지연 시 투표 대기 증가",
  M7: "롤 교체 위한 기표소 출입은 비밀투표 저해",
  M8: "미보유 시 공공 납품 불가",
};

// 구매처. 2026-12-19~21에 열어본 판매 페이지
export const shopRows: { name: string; type: string; price: string; state: string; shop: string; url: string }[] = [
  { name: "BK3-31", type: "USB 기본형", price: "228,000원", state: "국내, 무료배송", shop: "에누리 (G마켓)", url: "https://price.enuri.com/catalog/98481655" },
  { name: "BK3-31ZC", type: "이더넷형", price: "약 466,000원", state: "폴란드, 재고 0 (주문 문의)", shop: "koncept-l.pl", url: "https://www.koncept-l.pl/en/kiosk-printer-bixolon-bk3-31zc-3-usb-serial-ether/3-153-39836" },
  { name: "SRP-350III", type: "USB형", price: "170,180원", state: "국내", shop: "다나와", url: "https://prod.danawa.com/info/?pcode=2891359" },
  { name: "SRP-350III 랜", type: "USB+유선랜", price: "283,200원", state: "국내", shop: "다나와", url: "https://prod.danawa.com/info/?pcode=10450899" },
  { name: "TM-T88VII", type: "USB+패러럴+유선랜", price: "295,500원", state: "국내, 무료배송", shop: "다나와 (하이하이몰)", url: "https://prod.danawa.com/info/?pcode=18445052" },
  { name: "SRP-350V (예비)", type: "USB+시리얼", price: "187,000원", state: "국내, 무료배송", shop: "아이포스몰", url: "https://iposmall.com/goods/goods_view.php?goodsNo=1000001575" },
];
