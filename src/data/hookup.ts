// 필수 기준을 통과한 8개 모델의 연결 방식별 정보 (2026-12-21 확인).
// iPad에서 USB로 바로 쓰려면 프린터에 Apple MFi 칩이 있어야 해요. 유선 랜으로 쓰면 MFi는 필요 없어요.
// 탈락 모델은 살 일이 없어서 조사하지 않았어요.

export type Mark = "yes" | "no" | "unknown";

export interface Hookup {
  ios: Mark; // iOS(iPad)용 제조사 SDK
  android: Mark; // Android용 제조사 SDK
  mfi: Mark; // iPad USB 직결용 MFi
  mfiNote: string;
  usb: string; // USB로 쓸 때 프린터 가격
  lan: string; // 유선 랜으로 쓸 때 프린터 가격
  note?: string;
  links: { title: string; url: string }[];
}

export const markText: Record<Mark, string> = { yes: "있음", no: "없음", unknown: "못 찾음" };

const L = {
  bk3: { title: "빅솔론 BK3 시리즈 브로슈어", url: "https://www.advanced-automationinc.com/content/product_downloads/other/Bixolon%20BK3%20Series%20Kiosk%20Printer%20Brochure.pdf" },
  bk3z: { title: "BK3-31ZC (이더넷형) 판매 페이지", url: "https://www.koncept-l.pl/en/kiosk-printer-bixolon-bk3-31zc-3-usb-serial-ether/3-153-39836" },
  iii: { title: "SRP-350III 브로슈어", url: "https://cdn.shopify.com/s/files/1/0919/5020/files/SRP-350III.pdf" },
  v350: { title: "SRP-350V/352V 스펙시트", url: "https://bixoloneu.com/wp-content/uploads/2025/04/SS_SRP-350V_EN_JAN25_V1.pdf" },
  plusV: { title: "SRP-350plusV/352plusV 브로슈어", url: "https://www.bixolon.com/_upload/product/BR_SRP-350plusV_EN_MAR23_V1[2].pdf" },
  p380: { title: "빅솔론 유럽 SRP-380plus 페이지", url: "https://bixoloneu.com/product/srp-380plus/" },
  t88: { title: "TM-T88VII 기술참조문서", url: "https://files.support.epson.com/pdf/pos/bulk/tm-t88vii_trg_en_reva.pdf" },
  m30: { title: "TM-m30III 기술참조문서", url: "https://files.support.epson.com/pdf/pos/bulk/tm-m30iii_trg_en_revi.pdf" },
  mfi: { title: "엡손 MFi 프린터 목록 (USB는 TM-m30II·TM-m50만)", url: "https://epson.com/Support/wa00791" },
};

const BIX_MFI = "빅솔론 사양서에 MFi 표기가 없어요. iPad에서는 유선 랜으로 연결해요.";
const EPSON_MFI = "엡손 MFi 목록에서 USB 연결은 TM-m30II·TM-m50만 돼요. 이 모델은 목록에 없어요.";

export const hookups: Record<string, Hookup> = {
  "srp-350iii": {
    ios: "yes", android: "yes", mfi: "no", mfiNote: BIX_MFI,
    usb: "170,180원", lan: "283,200원 (USB+유선랜 모델)",
    links: [L.iii],
  },
  "bk3-31": {
    ios: "unknown", android: "yes", mfi: "no", mfiNote: BIX_MFI,
    usb: "228,000원", lan: "해외 약 30~67만 원대 (BK3-31ZC)",
    note: "브로슈어의 SDK는 Android·Windows·Linux예요. iOS SDK가 없어도 랜으로 ESC/POS 명령을 직접 보내면 인쇄는 돼요.",
    links: [L.bk3, L.bk3z],
  },
  "tm-t88vii": {
    ios: "yes", android: "yes", mfi: "no", mfiNote: EPSON_MFI,
    usb: "295,500원", lan: "295,500원 (같은 모델에 랜 포함)",
    links: [L.t88, L.mfi],
  },
  "srp-350v": {
    ios: "yes", android: "yes", mfi: "no", mfiNote: BIX_MFI,
    usb: "187,000원", lan: "320,000원 (USB+이더넷 모델)",
    links: [L.v350],
  },
  "srp-352v": {
    ios: "yes", android: "yes", mfi: "no", mfiNote: BIX_MFI,
    usb: "해외 약 236,000원", lan: "못 찾음",
    links: [L.v350],
  },
  "srp-352plusv": {
    ios: "yes", android: "yes", mfi: "no", mfiNote: BIX_MFI,
    usb: "해외 약 279,000원", lan: "해외 약 279,000원 (이더넷 기본)",
    links: [L.plusV],
  },
  "srp-382plus": {
    ios: "yes", android: "yes", mfi: "no", mfiNote: BIX_MFI,
    usb: "못 찾음", lan: "못 찾음 (이더넷 기본)",
    note: "SDK는 SRP-380plus 시리즈 페이지 기준이에요.",
    links: [L.p380],
  },
  "tm-m30iii": {
    ios: "yes", android: "yes", mfi: "unknown",
    mfiNote: "매뉴얼과 iOS SDK에는 USB 연결이 나오는데, 엡손 MFi 목록에는 없어요. 엡손에 물어봐야 해요.",
    usb: "352,000원", lan: "352,000원 (이더넷 기본)",
    links: [L.m30, L.mfi],
  },
};

// 표에 보여줄 순서 (최종 후보 먼저)
export const hookupOrder = ["srp-350iii", "bk3-31", "tm-t88vii", "srp-350v", "srp-352v", "srp-352plusv", "srp-382plus", "tm-m30iii"];
