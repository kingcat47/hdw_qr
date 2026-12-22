// 시연(사내 테스트)용 데이터. 실제 선거용 판정(brief.ts, final.ts)과는 기준이 달라서 따로 둬요.
// 가격과 링크는 2026-12-22에 페이지를 직접 열어 확인했어요.
import type { BadgeTone } from "@/components/ui/badge";

export const DEMO_CHECKED = "2026-12-22";

export interface DemoLink {
  title: string;
  url: string;
}

export interface DemoPrinter {
  name: string;
  maker: string;
  verdict: string;
  tone: BadgeTone;
  why: string;
  usb: string;
  lan: string;
  spec: string;
  sdk: string;
  kc: string;
  links: DemoLink[];
}

export const demoPrinters: DemoPrinter[] = [
  {
    name: "XP-80T",
    maker: "엑스프린터 · 중국",
    verdict: "사내 테스트 추천",
    tone: "success",
    why: "랜 모델이 5만 원이 안 돼서 가볍게 찍어 보기 좋아요.",
    usb: "45,250원",
    lan: "48,980원",
    spec: "203dpi, 200mm/s, 자동 커터 (판매처 표기)",
    sdk: "Android 3.5.8, iOS 3.2.2. XP-80T를 지원하는지는 적혀 있지 않아요",
    kc: "2022~2026년 등록부에서 모델명으로 못 찾음",
    links: [
      { title: "11번가", url: "https://www.11st.co.kr/products/9845721483" },
      { title: "엑스프린터 SDK", url: "https://www.xprintertech.com/sdk.html" },
    ],
  },
  {
    name: "SRP-350III",
    maker: "빅솔론 · 한국",
    verdict: "외부 시연 추천",
    tone: "brand",
    why: "KC가 있고 필수 기준 8개를 통과했어요. XP-80T가 안 되면 이걸 써요.",
    usb: "170,460원",
    lan: "283,200원 (12-21 조회)",
    spec: "180dpi, 250mm/s, 자동 커터",
    sdk: "Android, iOS",
    kc: "있음 (MSIP-REM-BIK-SRP-350III)",
    links: [
      { title: "다나와 USB", url: "https://prod.danawa.com/info/?pcode=2891359" },
      { title: "다나와 USB+랜", url: "https://prod.danawa.com/info/?pcode=10450899" },
    ],
  },
  {
    name: "RP332 등 80mm 제품",
    maker: "롱타 · 중국",
    verdict: "살 이유 적음",
    tone: "neutral",
    why: "국내 판매가가 SRP-350III와 비슷해서 싸다는 장점이 없어요.",
    usb: "145,270~247,370원 (연결 방식 섞임)",
    lan: "RP332 148,230원 (해외 배송)",
    spec: "자동 커터 (판매처 표기)",
    sdk: "RP337S 공식 페이지에는 Android, iOS가 있어요. RP332는 못 찾음",
    kc: "확인 안 함",
    links: [{ title: "다나와 검색", url: "https://search.danawa.com/dsearch.php?query=Rongta+영수증프린터+80mm" }],
  },
  {
    name: "TP808",
    maker: "HPRT · 중국",
    verdict: "다나와에 판매 없음",
    tone: "neutral",
    why: "사양은 넷 중 가장 자세히 공개돼 있어요. 다나와 검색에는 이 모델이 안 나와요.",
    usb: "국내 가격 못 찾음",
    lan: "국내 가격 못 찾음",
    spec: "203dpi, 최대 260mm/s, 자동 커터, 용지 부족 센서",
    sdk: "Android, iOS",
    kc: "확인 안 함",
    links: [{ title: "HPRT 공식 사양", url: "https://www.hprt.com/Product/3-inch-Thermal-POS-Printer-TP808.html" }],
  },
];

export const buyChecks: string[] = [
  "11번가 옵션에서 ‘80T USB LAN’을 골라요. USB만 있는 모델은 iPad에 연결하기 어려워요.",
  "전원 플러그가 한국 220V용인지, KC 번호가 있는지 판매자에게 물어봐요.",
  "XP-80T의 정식 사양서는 못 찾았어요. 용지 부족을 앱에서 읽을 수 있는지도 몰라요.",
];

export const printReasons: { title: string; body: string }[] = [
  { title: "손으로 옮기기 어려운 값이에요", body: "거래 주소만 66자이고, QR에 들어가는 전체 값은 약 180~250자예요(예시값 기준)." },
  { title: "앱이 이미 QR을 만들고 있어요", body: "투표 앱 결과 화면의 QR을 그대로 종이에 옮기면 돼요. 새로 만들 게 적어요." },
  { title: "영수증 프린터에 들어가는 크기예요", body: "QR 한 칸을 점 4개로 찍으면 한 변이 203dpi에서 약 31~37mm, 180dpi에서 약 34~41mm예요. 인쇄 폭은 72mm예요." },
  { title: "종이에서 검증까지 이어져요", body: "출력한 종이를 스캔해서 블록체인에 기록된 표를 확인하는 장면까지 보여 줄 수 있어요." },
];

export const printConclusion = "위의 사유로 인해 QR로 출력하는 것이 용이하다고 판단했어요.";

export const qrLimit =
  "지금 QR은 찍으면 누구를 뽑았는지 보여요. 가상의 후보로 하는 시연에서는 괜찮지만, 실제 선거에 쓰려면 QR에 넣는 내용을 바꿔야 해요.";

export const kcCases: { when: string; answer: string; tone: BadgeTone; body: string }[] = [
  { when: "국내에서 KC 제품을 사서 사내 테스트", answer: "할 일 없음", tone: "success", body: "KC는 만들거나 팔거나 수입하는 쪽이 받아요. 사서 쓰는 쪽이 받는 게 아니에요." },
  { when: "KC 없는 제품을 해외에서 직접 들여와 테스트", answer: "먼저 문의", tone: "warning", body: "수입에 해당해요. 시험·연구·전시용은 면제될 수 있지만 자동은 아니에요. 국립전파연구원 면제 담당은 031-644-7533이에요." },
  { when: "판매하거나 공공기관에 납품", answer: "KC 필요", tone: "danger", body: "이때는 평가 기준 M8을 그대로 적용해요. XP-80T는 후보에서 빠져요." },
];

export const kcLink: DemoLink = { title: "전파법 제58조의2, 제58조의3", url: "https://www.law.go.kr/법령/전파법" };

export const demoSteps: { title: string; body: string }[] = [
  { title: "프린터를 공유기에 랜선으로 꽂아요", body: "iPad를 같은 공유기의 Wi-Fi에 연결하면 어댑터 없이 시험할 수 있어요. 시연용으로만 쓰는 방법이에요. 실제 투표에서는 무선을 쓰지 않아요." },
  { title: "결과 화면의 영수증을 이미지로 보내요", body: "글자 대신 이미지를 보내면 프린터에 한글 글꼴이 없어도 돼요." },
  { title: "‘다시 인쇄’ 버튼을 둬요", body: "인쇄가 실패해도 화면의 QR로 시연을 이어 갈 수 있어요." },
];

export const demoChecks: { id: string; what: string; how: string; pass: string }[] = [
  { id: "content", what: "내용", how: "화면과 종이를 비교", pass: "글자와 QR이 같고 한글이 안 깨짐" },
  { id: "scan", what: "QR 판독", how: "출력 20장을 스캔", pass: "20장 모두 한 번에 읽힘" },
  { id: "time", what: "출력 시간", how: "투표 완료부터 종이가 잘릴 때까지", pass: "5초 이내" },
  { id: "error", what: "오류 처리", how: "용지를 빼거나 커버를 열고 인쇄", pass: "앱이 알려 주고, 고친 뒤 다시 인쇄됨" },
  { id: "repeat", what: "반복", how: "50장 연속 출력", pass: "걸림과 빈 종이 0건" },
];
