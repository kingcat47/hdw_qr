// 모델별 최종 판정과 가격. 요약 페이지와 같은 데이터(brief.ts의 dropReasons)를 써서 서로 어긋나지 않아요.
import { dropReasons, funnelLast, funnelOrder } from "@/data/brief";
import { type Currency, original, toKrw, won } from "@/data/fx";

export type FinalStatus = "final" | "spare" | "out";

export interface FinalVerdict {
  status: FinalStatus;
  step: number; // 몇 번째 기준까지 갔는지 (정렬용, 클수록 오래 남음)
  code?: string; // 탈락한 기준
  label: string;
  why: string;
}

export const finalTone = { final: "success", spare: "brand", out: "danger" } as const;

const finalWhy: Record<string, string> = {
  "bk3-31": "필수 기준 8개 통과. 무선은 옵션으로도 없어요.",
  "srp-350iii": "필수 기준 8개 통과. 통과한 단독형 중 가장 싸요.",
  "tm-t88vii": "NFC(근거리 무선)를 허용하면 통과예요. 셋 중 가장 빨라요.",
};

export function finalOf(id: string): FinalVerdict {
  const d = dropReasons[id];
  if (!d) return { status: "final", step: 99, label: "최종 후보", why: finalWhy[id] };
  if (d.code === funnelLast.code) {
    return { status: "spare", step: 50, label: "예비 후보", why: `${d.why}했어요.` };
  }
  const i = funnelOrder.findIndex((f) => f.code === d.code);
  return { status: "out", step: i, code: d.code, label: `탈락 · ${d.code} ${funnelOrder[i].label}`, why: d.why };
}

export interface Shop {
  name: string;
  url: string;
  state: string; // 2026-12-19~21에 열어본 상태
}

export interface Price {
  kr?: number; // 국내가 (원)
  abroad?: { amount: number; cur: Currency }; // 해외가 (원화로 환산해서 보여줘요)
  from?: boolean; // 시작가
  note?: string;
  shops: Shop[];
}

export const SHOP_CHECKED = "2026-12-19~21";

export const priceText = (p?: Price) => {
  if (!p || (!p.kr && !p.abroad)) return null;
  const tail = p.from ? "부터" : "";
  return p.kr ? won(p.kr) + tail : `약 ${won(toKrw(p.abroad!.amount, p.abroad!.cur))}${tail}`;
};
// 국내가와 환산한 해외가를 섞어서 정렬할 때 써요
export const priceNum = (p?: Price) => p?.kr ?? (p?.abroad ? toKrw(p.abroad.amount, p.abroad.cur) : Infinity);
export const originalText = (p: Price) => (p.abroad && !p.kr ? original(p.abroad.amount, p.abroad.cur) : null);

const BLOCKED = "접속 확인 화면 때문에 값을 다시 못 봤음";

// 국내가가 있으면 국내가를, 없으면 해외가를 원화로 환산해서 보여줘요. 링크는 전부 판매 페이지예요.
export const prices: Record<string, Price> = {
  "bk3-31": {
    kr: 228000,
    note: "USB 기본형. 이더넷형은 해외 약 30~67만 원대",
    shops: [
      { name: "에누리", url: "https://price.enuri.com/catalog/98481655", state: "G마켓 최저가, 무료배송" },
      { name: "다나와", url: "https://prod.danawa.com/info/?pcode=17580554", state: "G마켓·옥션, 무료배송" },
    ],
  },
  "srp-350iii": {
    kr: 170180,
    note: "USB형. 유선 랜 포함은 283,200원",
    shops: [
      { name: "다나와 (USB)", url: "https://prod.danawa.com/info/?pcode=2891359", state: "최저가 170,180원" },
      { name: "다나와 (USB+랜)", url: "https://prod.danawa.com/info/?pcode=10450899", state: "최저가 283,200원" },
    ],
  },
  "srp-350v": {
    kr: 187000,
    note: "USB+시리얼형. 유선 랜 포함은 320,000원",
    shops: [
      { name: "아이포스몰 (USB)", url: "https://iposmall.com/goods/goods_view.php?goodsNo=1000001575", state: "187,000원, 무료배송" },
      { name: "아이포스몰 (USB+랜)", url: "https://iposmall.com/goods/goods_view.php?goodsNo=1000001574", state: "320,000원" },
    ],
  },
  "slk-ts400": { kr: 103000, note: "USB+시리얼형", shops: [{ name: "다나와", url: "https://prod.danawa.com/info/?pcode=11131011", state: "최저가" }] },
  "tm-t83iii": { kr: 157550, note: "USB+시리얼형", shops: [{ name: "다나와", url: "https://prod.danawa.com/info/?pcode=9643014", state: "최저가" }] },
  "srp-352v": {
    abroad: { amount: 164.02, cur: "EUR" },
    note: "VAT 포함, 배송비 약 73,000원 별도. 이더넷형 가격은 미확인",
    shops: [{ name: "Industry-Electronics", url: "https://industry-electronics.de/bixolon/srp-352vk-beg-352v-usb-vi-sensor-lieske_1310040.htm", state: "독일, 재고 4대" }],
  },
  "tm-m30iii": {
    kr: 352000,
    note: "이더넷 포함 가격. 주문할 때 옵션에서 이더넷 선택",
    shops: [{ name: "코스모스몰", url: "https://www.cosmosmall.co.kr/shop.php?g_code=20200408141312337&goPage=GoodDetail", state: "무료배송" }],
  },
  "srp-352plusv": {
    abroad: { amount: 193.59, cur: "EUR" },
    note: "이더넷 포함 가격, VAT 포함",
    shops: [{ name: "RISolutions", url: "https://www.risolutions.eu/en/srp-352plusvsk-beg.html", state: "유럽, 재고 13대" }],
  },
  "srp-330iii": { kr: 129000, shops: [{ name: "다나와 검색", url: "https://search.danawa.com/dsearch.php?query=SRP-330III", state: "쿠팡 등 판매 중" }] },
  "tm-t20iv": { abroad: { amount: 212.99, cur: "USD" }, shops: [{ name: "CDW", url: "https://www.cdw.com/product/epson-tm-t20iv-receipt-printer-b-w-thermal-line/8304483", state: "미국, 주문 가능" }] },
  "tm-t88vii": { kr: 295500, note: "USB+패러럴+유선랜 모델", shops: [{ name: "다나와", url: "https://prod.danawa.com/info/?pcode=18445052", state: "하이하이몰 최저가, 무료배송" }] },
  tsp143iv: { abroad: { amount: 319, cur: "USD" }, shops: [{ name: "Square Shop", url: "https://squareup.com/shop/hardware/us/en/products/receipt-printer-usb-ethernet", state: "미국" }] },
  "ct-s310ii": { abroad: { amount: 164.99, cur: "USD" }, note: "예전 국내가는 390,100원(조사 ⑤)", shops: [{ name: "Spartan POS", url: "https://spartanpos.com/products/ct-s310ii-u-bk", state: "미국, 주문 가능" }] },
  "slk-cb125": { abroad: { amount: 147.72, cur: "USD" }, from: true, shops: [{ name: "Barcodes Inc.", url: "https://www.barcodesinc.com/sewoo/cb125.htm", state: "미국, 일부 모델 재고 있음" }] },
  "bk3-21": { abroad: { amount: 137.25, cur: "USD" }, from: true, shops: [{ name: "Barcode Factory", url: "https://www.barcodefactory.com/kiosk-printer", state: "미국, 목록에서 BK3-21BA" }] },
  "bk5-31": {
    kr: 332500,
    note: "BK5-31 전용 가격비교 페이지는 없어요. 에누리 BK3-31 페이지 안에 한 판매자가 올린 상품 가격이에요. KC 등록은 못 찾았어요",
    shops: [{ name: "에누리 (BK3-31 페이지)", url: "https://price.enuri.com/catalog/98481655", state: "판매자 1곳, 2026-12-21 확인" }],
  },
  "eu-m30": { abroad: { amount: 249.41, cur: "GBP" }, note: "VAT 포함, 전원·케이블 별도", shops: [{ name: "Epson UK", url: "https://www.epson.co.uk/en_GB/products/printers/pos-printers/pos-printers/kiosk-printers-%26-mechanisms/epson-eu-m30-%28002%29%3A-usb-%2B-serial%2C-nes%2C-black%2C-no-psu%2C-no-cable/p/32772", state: "영국" }] },
  vkp80iii: { abroad: { amount: 480.47, cur: "EUR" }, shops: [{ name: "DistriNode", url: "https://distrinode.it/custom-stampante-vkp80iii-usb-rs232-connettore-posteriore-915dx011700300", state: "이탈리아, 주문 가능" }] },
  "sk1-311": { abroad: { amount: 346, cur: "USD" }, shops: [{ name: "Scan Technology", url: "https://www.scantec.com/p/star-micronics-37963784", state: "미국, 재고 32대" }] },
  pmu3300: { abroad: { amount: 274.79, cur: "GBP" }, note: "VAT 포함, 전원 별도", shops: [{ name: "The Barcode Warehouse", url: "https://www.thebarcodewarehouse.co.uk/barcode-printers-label-printers/kiosk-printers/citizen-pmu3300u3uxxx/", state: "영국, 2~5일 배송" }] },
  smk3s: { abroad: { amount: 287.65, cur: "USD" }, shops: [{ name: "Barcodes Inc.", url: "https://www.barcodesinc.com/sewoo/part-smk3s-h120.htm", state: "미국, 재고 있음" }] },
  "imin-d4-pro": { abroad: { amount: 772.27, cur: "EUR" }, note: "가격은 조사 ⑤ 값", shops: [{ name: "wlw (MagicPOS)", url: "https://www.wlw.at/en/company/magicpos-kassen-it-fachhandel-gmbh-1825847/products/156-zoll-android-imin-d4-pro-touch-kassenhardware-mit-gms-80mm-thermobondrucker-38834194", state: BLOCKED }] },
  swan2: { abroad: { amount: 571.68, cur: "GBP" }, from: true, note: "VAT 포함. 58mm·80mm 모델 중 최저가", shops: [{ name: "Posso", url: "https://www.posso.co.uk/shop/android-pos", state: "영국, 목록에서 Swan 2 Printer" }] },
  "swan2-pro": { abroad: { amount: 732.96, cur: "GBP" }, from: true, note: "VAT 포함", shops: [{ name: "Posso", url: "https://www.posso.co.uk/shop/android-pos", state: "영국, 목록에서 Swan 2 Pro Printer" }] },
  "t3-pro-max": { abroad: { amount: 1650.88, cur: "EUR" }, shops: [{ name: "Shop NFC", url: "https://shopnfc.com/en/sunmi-nfc-terminals/608-sunmi-t3-pro-max-desktop-pos-one-screen-156.html?SubmitCurrency=1&id_currency=1", state: "유럽, 품절" }] },
  t2s: { abroad: { amount: 716.1, cur: "USD" }, note: "가격은 조사 ③ 값", shops: [{ name: "POSGlobal", url: "https://www.posglobal.com/SUN-P01224009.html", state: BLOCKED }] },
  "d3-mini": { abroad: { amount: 389.43, cur: "USD" }, from: true, note: "58mm·80mm 모델 중 최저가", shops: [{ name: "Barcodes Inc.", url: "https://www.barcodesinc.com/sunmi/d3-mini.htm", state: "미국, 입고 대기" }] },
  k2: { abroad: { amount: 1500, cur: "EUR" }, from: true, note: "벽걸이형 24인치", shops: [{ name: "Jarltech", url: "https://jarltech.com/en/sunmi-k2", state: "독일 도매, 재고 0" }] },
  "k-215r2": { kr: 3146000, note: "2024년 소비자가, 설치비 포함", shops: [{ name: "가격 안내 글", url: "https://blog.naver.com/PostView.naver?blogId=wise4pos&logNo=223403349638", state: "판매 페이지가 아니라 안내 글" }] },
  "tm-t88vi-dt2": { abroad: { amount: 2122.71, cur: "USD" }, shops: [{ name: "Barcode Hero", url: "https://barcodehero.com/c31ch64a9521", state: "미국, 품절" }] },
};
