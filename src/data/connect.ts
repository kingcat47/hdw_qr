// 단말(iPad / Android) × 연결 방식(USB / 유선 LAN) × 배포 방식(웹 / 앱) 비교.
// 사용자가 정리한 명세를 옮기고, 2026-12-19에 공개 자료와 맞춰봤어요. 자료로 확인 못 한 내용은 check에 적었어요.

export interface Link {
  title: string;
  url: string;
}

const L = {
  caniuse: { title: "caniuse WebUSB", url: "https://caniuse.com/webusb" },
  caniuseSerial: { title: "caniuse Web Serial", url: "https://caniuse.com/web-serial" },
  epsonMfi: { title: "엡손 iOS 앱 승인 절차", url: "https://epson.com/Support/wa00791" },
  apple: { title: "Apple Developer Program", url: "https://developer.apple.com/programs/whats-included/" },
  m30: { title: "TM-m30III 기술참조문서 Rev.I", url: "https://files.support.epson.com/pdf/pos/bulk/tm-m30iii_trg_en_revi.pdf" },
  epsonSdk: { title: "Epson ePOS SDK for iOS 안내", url: "https://download3.ebz.epson.net/dsc/f/03/00/14/80/60/ce1530b7e30c588375132d41f8596bd7a0593105/ov_ePOS_SDK_iOS_v2.24.0a.pdf" },
  bk3: { title: "빅솔론 BK3 시리즈 브로슈어", url: "https://www.advanced-automationinc.com/content/product_downloads/other/Bixolon%20BK3%20Series%20Kiosk%20Printer%20Brochure.pdf" },
  bk3z: { title: "BK3-31ZC 판매 페이지 (koncept-l.pl)", url: "https://www.koncept-l.pl/en/kiosk-printer-bixolon-bk3-31zc-3-usb-serial-ether/3-153-39836" },
  enuri: { title: "에누리 BK3-31", url: "https://price.enuri.com/catalog/98481655" },
  cosmos: { title: "코스모스몰 TM-m30III", url: "https://www.cosmosmall.co.kr/shop.php?g_code=20200408141312337&goPage=GoodDetail" },
  v352: { title: "SRP-352VK/BEG 판매 페이지", url: "https://industry-electronics.de/bixolon/srp-352vk-beg-352v-usb-vi-sensor-lieske_1310040.htm" },
  v350s: { title: "SRP-350V USB+시리얼 (아이포스몰)", url: "https://iposmall.com/goods/goods_view.php?goodsNo=1000001575" },
  v350e: { title: "SRP-350V USB+이더넷 (아이포스몰)", url: "https://iposmall.com/goods/goods_view.php?goodsNo=1000001574" },
  iii: { title: "SRP-350III 브로슈어", url: "https://cdn.shopify.com/s/files/1/0919/5020/files/SRP-350III.pdf" },
  iiiUsb: { title: "다나와 SRP-350III USB", url: "https://prod.danawa.com/info/?pcode=2891359" },
  iiiLan: { title: "다나와 SRP-350III USB+유선랜", url: "https://prod.danawa.com/info/?pcode=10450899" },
  t88: { title: "TM-T88VII 기술참조문서", url: "https://files.support.epson.com/pdf/pos/bulk/tm-t88vii_trg_en_reva.pdf" },
  t88buy: { title: "다나와 TM-T88VII", url: "https://prod.danawa.com/info/?pcode=18445052" },
  cve: { title: "NVD CVE-2026-23767", url: "https://nvd.nist.gov/vuln/detail/CVE-2026-23767" },
} satisfies Record<string, Link>;

export type Fit = "ok" | "cond" | "no";
export const fitLabel: Record<Fit, string> = { ok: "가능", cond: "조건부", no: "불가" };

export interface Combo {
  device: string;
  deploy: string;
  usb: { fit: Fit; text: string };
  lan: { fit: Fit; text: string };
  links: Link[];
}

export const combos: Combo[] = [
  {
    device: "iPad",
    deploy: "웹 (Safari)",
    usb: { fit: "no", text: "iPadOS Safari가 WebUSB와 Web Serial을 지원하지 않아요." },
    lan: { fit: "cond", text: "이더넷이 있는 프린터와 웹용 SDK가 필요해요. 엡손은 JavaScript SDK가 있어요." },
    links: [L.caniuse, L.caniuseSerial, L.m30],
  },
  {
    device: "iPad",
    deploy: "네이티브 앱",
    usb: { fit: "cond", text: "프린터에 Apple MFi 인증 칩이 있어야 해요. 정식 배포할 때는 PPID 승인도 받아야 해요." },
    lan: { fit: "cond", text: "MFi와 PPID가 필요 없어요. 대신 랜 포트 취약점(CVE-2026-23767)을 막아야 해요." },
    links: [L.epsonMfi, L.cve],
  },
  {
    device: "Android · 미니PC",
    deploy: "웹 (Chrome)",
    usb: { fit: "ok", text: "Chrome의 WebUSB로 바로 연결할 수 있어요." },
    lan: { fit: "cond", text: "연결은 되지만, 랜을 쓰면 취약점 대응이 필요해요." },
    links: [L.caniuse, L.cve],
  },
  {
    device: "Android · 미니PC",
    deploy: "네이티브 앱",
    usb: { fit: "ok", text: "USB Host API나 제조사 SDK로 바로 연결할 수 있어요. MFi와 PPID가 필요 없어요." },
    lan: { fit: "cond", text: "연결은 되지만, 랜을 쓰면 취약점 대응이 필요해요." },
    links: [L.bk3, L.cve],
  },
];

export const constraints: { title: string; body: string; check?: string; links: Link[] }[] = [
  {
    title: "MFi 칩은 코드로 우회할 수 없어요",
    body: "iPad 앱에서 USB로 직접 연결하려면 프린터 안에 Apple MFi 인증 칩이 있어야 해요. App Store나 B2B로 정식 배포할 때는 제조사를 통해 Apple PPID 승인을 받아요. 개발용 빌드와 TestFlight에서는 PPID 없이 시험할 수 있어요.",
    check: "TestFlight 예외는 엡손이나 Apple 공식 문서에서 못 찾았어요.",
    links: [L.epsonMfi],
  },
  {
    title: "PPID는 2~3주, 연 약 13만 원 (엡손 기준)",
    body: "PPID 발급 수수료는 따로 없고, Apple Developer Program(연 약 13만 원, $99)이 필요해요. 엡손 접수부터 PPID 발급까지 보통 5영업일, 그다음 App Store 심사가 1~2주 걸려요.",
    check: "엡손 안내에 수수료 얘기는 없어요. 무료라고 적힌 것도 아니에요.",
    links: [L.epsonMfi, L.apple],
  },
  {
    title: "랜 포트(RJ45)와 돈통 포트(RJ11)는 달라요",
    body: "유선 랜은 8핀 RJ45예요. 프린터 뒷면의 RJ11(4~6핀)은 돈통용이라 랜선을 꽂으면 안 돼요. iPad에는 랜 포트가 없어서 USB-C 이더넷 어댑터가 필요해요.",
    links: [],
  },
];

export interface CostRow {
  id: string; // models.ts id
  name: string;
  kind: string;
  ipad: { how: string; cost: string };
  android: { how: string; cost: string };
  notes: string[];
  warn?: string;
  check?: string;
  links: Link[];
}

// 같은 프린터를 USB로 쓸 때와 유선 랜으로 쓸 때의 가격 차이
export const ethernetCost: { name: string; usb: string; lan: string; diff: string; tone: "up" | "same"; links: Link[] }[] = [
  { name: "빅솔론 BK3-31", usb: "228,000원", lan: "약 30~67만 원대 (해외)", diff: "약 7만~44만 원 더 비쌈", tone: "up", links: [L.enuri, L.bk3z] },
  { name: "빅솔론 SRP-350III", usb: "170,180원", lan: "283,200원", diff: "113,020원 더 비쌈", tone: "up", links: [L.iiiUsb, L.iiiLan] },
  { name: "빅솔론 SRP-350V (새 모델)", usb: "187,000원", lan: "320,000원", diff: "133,000원 더 비쌈", tone: "up", links: [L.v350s, L.v350e] },
  { name: "엡손 TM-T88VII", usb: "295,500원", lan: "295,500원", diff: "추가금 없음 (랜 포함 구성)", tone: "same", links: [L.t88buy] },
  { name: "엡손 TM-m30III-701/702", usb: "352,000원", lan: "352,000원", diff: "추가금 없음 (기본 탑재)", tone: "same", links: [L.cosmos] },
];

export const nfc = {
  facts: [
    "프린터에 NFC 태그가 들어 있어요. 13.56MHz 전파를 쓰니까 무선이 맞아요.",
    "폰을 대면 어떤 프린터인지 알려주는 정보를 읽어요. 인쇄 데이터는 NFC가 아니라 네트워크나 블루투스로 보내요.",
    "엡손 매뉴얼에 적힌 통신 거리는 약 10mm예요. 보장하는 값은 아니에요.",
  ],
  todo: [
    "엡손에 물어보기: NFC를 끌 수 있는지, 태그 내용을 밖에서 바꿀 수 있는지, NFC가 없는 모델이 있는지. 매뉴얼에서는 끄는 설정을 못 찾았어요.",
    "끌 수 없으면 NFC 위치를 차폐하거나 손이 안 닿는 함체에 넣는 조건을 걸어요.",
    "근거리 무선도 안 된다고 정하면 엡손 두 모델은 후보에서 빠지고, 빅솔론 SRP-350III나 BK3-31을 쓰면 돼요.",
  ],
  links: [L.m30, L.t88],
};

export const costs: CostRow[] = [
  {
    id: "srp-350iii",
    name: "빅솔론 SRP-350III",
    kind: "단독 완제품",
    ipad: { how: "USB+랜 모델 + 유선 랜", cost: "283,200원" },
    android: { how: "USB 모델 직결", cost: "170,180원" },
    notes: ["iPad에서는 랜이 들어간 모델과 USB-C 이더넷 어댑터가 필요해요.", "빅솔론이 iOS와 Android용 SDK를 줘요.", "무선 기능은 사양에 없어요."],
    warn: "180dpi라서 우리 QR을 실제로 뽑아 읽히는지 먼저 시험해야 해요.",
    check: "2013년에 KC를 받은 모델이라 언제까지 파는지 빅솔론에 물어봐야 해요. 새 모델 SRP-350V는 187,000원, 랜 포함은 320,000원이에요.",
    links: [L.iii, L.iiiUsb, L.iiiLan, L.v350s, L.v350e],
  },
  {
    id: "bk3-31",
    name: "빅솔론 BK3-31",
    kind: "키오스크 내장형 부품",
    ipad: { how: "이더넷 옵션(BK3-31ZC) + 유선 랜", cost: "해외 약 30~67만 원대, 국내는 견적 필요" },
    android: { how: "기본형 USB 직결", cost: "228,000원" },
    notes: [
      "BK3 브로슈어의 SDK는 Android, Windows, Linux용이에요. iOS는 없어요.",
      "그래서 iPad에서는 USB 직결 대신 이더넷 옵션이 필요해요.",
    ],
    warn: "iPad에 연결하면 이더넷 옵션 때문에 더 비싸져서 가격 장점이 거의 사라져요.",
    check: "빅솔론 iOS SDK가 BK3-31을 랜으로 지원하는지는 못 찾았어요. 이더넷 모델을 사기 전에 빅솔론에 물어봐야 해요.",
    links: [L.enuri, L.bk3, L.bk3z],
  },
  {
    id: "tm-t88vii",
    name: "엡손 TM-T88VII",
    kind: "단독 완제품",
    ipad: { how: "유선 랜", cost: "295,500원" },
    android: { how: "USB 직결 또는 유선 랜", cost: "295,500원" },
    notes: ["랜이 들어간 구성이라 iPad에서도 추가금이 없어요.", "Epson ePOS SDK가 iOS와 Android를 지원해요.", "랜을 쓰면 CVE-2026-23767을 막아야 해요."],
    warn: "NFC가 들어 있어서 \"유선만\" 원칙과 부딪힐 수 있어요. 아래 NFC 설명을 봐 주세요.",
    check: "엡손 미국의 iOS 앱 승인 페이지 USB 지원 목록에 TM-T88VII가 없어요. iPad에서 USB로 쓰려면 엡손에 물어봐야 해요.",
    links: [L.t88, L.t88buy, L.epsonMfi],
  },
];

export interface Track {
  no: string;
  title: string;
  when: string;
  options: { name: string; body: string }[];
  good: string[];
  cost: string[];
}

export const tracks: Track[] = [
  {
    no: "트랙 1",
    title: "지금 있는 iPad를 그대로 써요",
    when: "기기를 새로 사기 어려울 때",
    options: [
      { name: "① SRP-350III 랜 모델 연결 (283,200원)", body: "무선이 없는 프린터예요. MFi와 PPID가 필요 없어요. CVE-2026-23767 대응과 USB-C 이더넷 어댑터가 필요해요." },
      { name: "② TM-m30III USB 직결 + 네이티브 앱", body: "랜을 안 써도 돼요. PPID 승인과 심사에 2~3주, 연 약 13만 원이 들어요. TM-m30III가 USB용 PPID를 받을 수 있는지 먼저 엡손에 확인해야 해요." },
    ],
    good: ["단말을 새로 안 사도 돼요."],
    cost: ["웹만으로는 USB 직결이 안 돼요.", "빅솔론은 랜이 들어간 모델을 사야 해서 더 비싸져요. SRP-350III는 113,020원 차이예요.", "엡손을 고르면 NFC(근거리 무선)를 허용할지 정해야 해요."],
  },
  {
    no: "트랙 2",
    title: "Android 태블릿이나 미니PC를 새로 사요",
    when: "보안과 개발 속도가 더 중요할 때",
    options: [
      { name: "일반 USB 프린터 직결", body: "SRP-350III USB형(170,180원)이나 BK3-31 기본형(228,000원)을 바로 꽂아 써요. 앱은 USB Host API, 웹은 Chrome WebUSB로 연결해요." },
    ],
    good: ["빅솔론을 싼 기본형으로 쓸 수 있어요.", "MFi와 PPID가 필요 없어요.", "USB만 쓰니까 랜 포트 취약점을 피해요."],
    cost: ["기기를 사는 비용이 들어요.", "키오스크 잠금(MDM)을 다시 설정해야 해요."],
  },
];
