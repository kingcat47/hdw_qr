import type { CriteriaCode } from "@/data/models";

// 2026-12-18 재조사. 조사 문서 ①~⑤에서 ❓·빨강·간접 근거로 남은 값을 다시 찾은 결과예요.
// 원문(raw/*.md)은 그대로 두고, 화면에는 원문 아래에 "재조사" 줄로 따로 보여줘요.
// found   : 공식 자료(정부 등록부·제조사 문서)를 직접 열어 확인
// partial : 공식 자료에 일부만 있거나 계산으로 짐작한 값
// absent  : 찾아봤고, 없다는 것(또는 검색 결과 0건)을 확인

export type RecheckStatus = "found" | "partial" | "absent";

export const recheckLabel: Record<RecheckStatus, string> = {
  found: "확인됨",
  partial: "일부만 확인",
  absent: "검색 결과 없음",
};

export interface Link {
  title: string;
  url: string;
}

export interface Recheck {
  model: string; // models.ts id
  code: CriteriaCode;
  status: RecheckStatus;
  value: string;
  links: Link[];
}

const kc = (no: string): Link => ({ title: "국립전파연구원 등록부", url: `https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=${no}` });
const kcSearch: Link = { title: "국립전파연구원 적합성평가 검색", url: "https://www.rra.go.kr/ko/license/A_c_search.do" };

const L = {
  bk3cmd: { title: "빅솔론 BK3-3 명령어 매뉴얼 1.03 (15~17쪽)", url: "https://www.bixolon.com/_upload/manual/Manual_BK3-3_Command_ENG_V1.03.pdf" },
  poscmd: { title: "빅솔론 POS 프린터 명령어 매뉴얼 1.02 (4, 14~15쪽)", url: "https://www.bixolon.com/_upload/manual/Manual_Command_Thermal_POS_Printer_ENG_V1.02%5B31%5D.pdf" },
  bk31: { title: "BK3-31 사용자 매뉴얼 1.11", url: "https://itgstore.ro/download/manual/31690.pdf" },
  bk21: { title: "BK3-21 사용자 매뉴얼 1.04", url: "https://www.bixolon.com/_upload/manual/Manual_User_BK3-21_ENG_V1.04.pdf" },
  bk51: { title: "BK5-31 사용자 매뉴얼 1.03", url: "https://www.bixolon.com/_upload/manual/Manual_User_BK5-31_ENG_V1.03.pdf" },
  v352: { title: "SRP-350V/352V 사용자 매뉴얼 1.02 (38쪽)", url: "https://www.bixolon.com/_upload/manual/Manual_User_SRP-350352V_ENG_V1.02.pdf" },
  vp352: { title: "SRP-350/352plusV 사용자 매뉴얼 1.03", url: "https://www.bixolon.com/_upload/manual/Manual_User_SRP-350352plusV_ENG_V1.03.pdf" },
  m30: { title: "Epson TM-m30III 기술참조문서 Rev.B", url: "https://files.support.epson.com/pdf/pos/bulk/tm-m30iii_trg_en_revb.pdf" },
  t20: { title: "Epson TM-T20IV 기술참조문서 Rev.D (86~89쪽)", url: "https://files.support.epson.com/pdf/pos/bulk/tm-t20iv_trg_en_rev_d.pdf" },
  p5047: { title: "Mitsubishi HiTec 감열지 등급표 2025-05 (4쪽)", url: "https://www.mitsubishi-paper.com/fileadmin/user_upload/downloads/Thermoscript/thermoscript_grade_overview_5_2025.pdf" },
  koehler: { title: "Koehler 감열지 인쇄 보존 확인서", url: "https://mirabg.com/wp-content/uploads/2021/02/Thermo-Image-Stability_GB.pdf" },
  enuri: { title: "에누리 BK3-31", url: "https://price.enuri.com/catalog/98481655" },
  cosmos: { title: "코스모스몰 TM-m30III", url: "https://www.cosmosmall.co.kr/shop.php?g_code=20200408141312337&goPage=GoodDetail" },
  ie: { title: "Industry-Electronics SRP-352VK", url: "https://industry-electronics.de/bixolon/srp-352vk-beg-352v-usb-vi-sensor-lieske_1310040.htm" },
  ris: { title: "RISolutions SRP-352plusV", url: "https://www.risolutions.eu/en/srp-352plusvsk-beg.html" },
  nvd: { title: "미국 취약점 데이터베이스(NVD) CVE-2026-23767", url: "https://nvd.nist.gov/vuln/detail/CVE-2026-23767" },
  vkp: { title: "Custom VKP80III 사양서", url: "https://www.barcodesinc.com/media/pdf/POS-X/vkp80iii.pdf" },
  x80: { title: "Hengstler X-80 사양서", url: "https://www.curcomp.com/wp-content/uploads/2023/06/CCI_X-80.pdf" },
  x80m: { title: "Hengstler eXtendo 사용 설명서 (3.6.2절)", url: "https://docs.rs-online.com/0155/0900766b814413d0.pdf" },
  tspUs: { title: "Star 미국 제품 페이지", url: "https://starmicronics.com/product/tsp143iv-thermal-receipt-printer/" },
  tspEu: { title: "Star 유럽 사양서", url: "https://star-emea.com/wp-content/uploads/2025/02/tsp143iv-x4-en.pdf" },
  cts: { title: "Citizen CT-S310II 사양서", url: "https://www.citizen-systems.com/resource/support/generated/printer/ct-s310ii/datasheet-ct-s310ii-en_us.pdf" },
  eum: { title: "Epson EU-m30 공식 브로슈어", url: "https://download.epson.com.sg/product_brochures/pos/EIN/EN/Epson_EU-m30.pdf" },
  sunmi: { title: "SUNMI 데스크톱 단말 공식 브로슈어", url: "https://file.cdn.sunmi.com/newebsite/support/material/data/desktop-en-new.pdf" },
  sunmiDev: { title: "SUNMI 내장 프린터 개발 문서", url: "https://cdn.sunmi.com/public/generalfile/mgt-document/841c6680d673447ba9c5d9b1e1131d01.pdf" },
  k2Dev: { title: "SUNMI K2 프린트 개발 문서", url: "https://file.cdn.sunmi.com/SUNMIDOCS/Sunmi-k2-Print-Service-Development-Documentation.pdf" },
  imin1: { title: "iMin 프린터 SDK 문서 1.8", url: "https://oss-sg.imin.sg/docs/en/PrinterSDK.html" },
  imin2: { title: "iMin 프린터 SDK 2.0 문서", url: "https://imin-sg-resources.oss-ap-southeast-1.aliyuncs.com/docs/demo/iMinPrinterSDK2.0%20Developer%20Documentation.pdf" },
  iii: { title: "SRP-350III 공식 브로슈어", url: "https://cdn.shopify.com/s/files/1/0919/5020/files/SRP-350III.pdf" },
  iiiMan: { title: "SRP-350/352III 사용자 매뉴얼 1.04 (17, 23쪽)", url: "https://www.koncept-l.pl/file/44381/srp-350iii_manual_eng.pdf" },
  iiiUsb: { title: "다나와 SRP-350III USB", url: "https://prod.danawa.com/info/?pcode=2891359" },
  iiiLan: { title: "다나와 SRP-350III USB+유선랜", url: "https://prod.danawa.com/info/?pcode=10450899" },
  v350ss: { title: "빅솔론 SRP-350V/352V 스펙시트", url: "https://bixoloneu.com/wp-content/uploads/2025/04/SS_SRP-350V_EN_JAN25_V1.pdf" },
  v350s: { title: "아이포스몰 SRP-350V USB+시리얼", url: "https://iposmall.com/goods/goods_view.php?goodsNo=1000001575" },
  v350e: { title: "아이포스몰 SRP-350V USB+이더넷", url: "https://iposmall.com/goods/goods_view.php?goodsNo=1000001574" },
  q300: { title: "빅솔론 SRP-Q300 시리즈 스펙시트", url: "https://bixoloneu.com/wp-content/uploads/2025/04/SS_SRP-Q300Series_EN_FEB25_V2.pdf" },
  ts400: { title: "SLK-TS400 사용설명서 (25쪽)", url: "http://qr-sewoo.com/files/702aa472-3fff-4a80-a6e1-5f1582e1e12f/downloads/SEWOO_SLK-TS400_Series_USERS_MANUAL_KOR_202508.pdf" },
  t83: { title: "한국엡손 TM-T83III", url: "https://www.epson.co.kr/TM-T83III" },
  t88: { title: "Epson TM-T88VII 기술참조문서 Rev.A", url: "https://files.support.epson.com/pdf/pos/bulk/tm-t88vii_trg_en_reva.pdf" },
  dleEot: { title: "엡손 DLE EOT 명령 (지원 모델 목록)", url: "https://download4.epson.biz/sec_pubs/pos/reference_en/escpos/dle_eot.html" },
} satisfies Record<string, Link>;

const paper12 = "제조사 권장 용지에 P5047이 있고, 이 용지는 12년 보존 등급이에요 (용지 제조사 자료).";
const cve = "제조사 이름으로 NVD 검색 0건. 다만 CVE-2026-23767은 ESC/POS 방식을 쓰는 제품 공통이에요. 펌웨어 서명 검증은 못 찾았어요.";

const each = (ids: string[], code: CriteriaCode, status: RecheckStatus, value: string, links: Link[]): Recheck[] =>
  ids.map((model) => ({ model, code, status, value, links }));

const spec = (model: string, links: Link[], vals: Partial<Record<CriteriaCode, string>>): Recheck[] =>
  Object.entries(vals).map(([code, value]) => ({ model, code: code as CriteriaCode, status: "found", value: value!, links }));

export const rechecks: Recheck[] = [
  // ---------- 2026-12-21: M1을 180dpi로 낮추면서 다시 본 모델 ----------
  ...spec("srp-350iii", [L.iii], {
    M1: "180dpi", M2: "있음 (수명 180만 컷)", M4: "USB 2.0 기본, 시리얼·패러렐·이더넷 중 하나 추가", M5: "사양에 무선이 없어요.", M6: "250mm/s", M7: "83mm",
    C1: "헤드 150km, 커터 180만 컷, MCBF 7,000만 줄", C2: "145×204×146mm, 1.55kg", C4: "iOS·Android SDK 있음",
  }),
  { model: "srp-350iii", code: "M3", status: "found", value: "용지 없음, 용지 부족, 커버 열림 센서가 다 있고, 앱에서 읽는 DLE EOT 명령의 지원 모델이에요.", links: [L.iii, L.poscmd] },
  { model: "srp-350iii", code: "M8", status: "found", value: "적합등록 확인 (빅솔론, 2013-10-22). 번호는 MSIP-REM-BIK-SRP-350III.", links: [kc("201317100000193050")] },
  { model: "srp-350iii", code: "C5", status: "found", value: "USB 170,180원, USB+유선랜 283,200원 (다나와 최저가, 2026-12-21).", links: [L.iiiUsb, L.iiiLan] },
  { model: "srp-350iii", code: "C8", status: "partial", value: "권장 용지는 TF50KS-E, PD 160R, P350이에요. 몇 년 보존되는 용지인지는 못 찾았어요.", links: [L.iiiMan] },
  ...spec("srp-350v", [L.v350ss], {
    M1: "180dpi", M4: "USB 2.0 기본, 시리얼·패러렐·이더넷 중 하나 추가", M5: "사양에 무선이 없어요.", M6: "300mm/s", M7: "83mm", C2: "145×204×146mm, 1.6kg", C4: "iOS·Android·웹 SDK 있음",
  }),
  { model: "srp-350v", code: "M2", status: "found", value: "있음 (SRP-352V와 같은 매뉴얼)", links: [L.v352] },
  { model: "srp-350v", code: "M3", status: "found", value: "용지 없음, 용지 부족, 커버 열림 센서가 다 있고, 앱에서 읽는 DLE EOT 명령의 지원 모델이에요.", links: [L.v350ss, L.poscmd] },
  { model: "srp-350v", code: "M8", status: "found", value: "R-R-BIK-SRP-350V (빅솔론, 2022-07-15).", links: [kc("202217210000218045")] },
  { model: "srp-350v", code: "C5", status: "found", value: "USB+시리얼 187,000원, USB+이더넷 320,000원 (2026-12-21).", links: [L.v350s, L.v350e] },
  ...spec("srp-q300", [L.q300], { M1: "180dpi", M3: "용지 없음과 커버 열림뿐이에요. 용지 부족 센서가 없어요.", M6: "220mm/s", M7: "80mm" }),
  ...spec("slk-ts400", [L.ts400], { M1: "180dpi", M3: "용지 없음과 커버 열림뿐이에요. 용지 부족 센서가 없어요.", M4: "USB+시리얼", M6: "220mm/s", M7: "83mm" }),
  ...spec("tm-t83iii", [L.t83], { M1: "203dpi", M2: "있음 (부분 절단)", M3: "용지 없음과 커버 열림뿐이에요. 용지 부족 센서가 없어요.", M4: "USB+시리얼 또는 이더넷 전용", M6: "200mm/s", C1: "헤드 100km, 커터 150만 컷, MCBF 6,000만 줄" }),
  { model: "tm-t88vii", code: "M3", status: "found", value: "용지 부족 센서가 있고, 앱에서 읽는 DLE EOT 명령의 지원 모델이에요.", links: [L.t88, L.dleEot] },
  { model: "tm-t88vii", code: "M5", status: "found", value: "NFC 태그가 들어 있어요. Wi-Fi는 따로 꽂는 옵션이고, 블루투스가 들어간 모델도 있어서 살 때 구성을 확인해야 해요.", links: [L.t88] },

  // ---------- M8 KC ----------
  { model: "srp-352plusv", code: "M8", status: "found", value: "R-R-BIK-SRP-350plusV. 파생모델에 SRP-352plusV가 적혀 있어요 (빅솔론, 2022-07-20).", links: [kc("202217210000222133")] },
  { model: "srp-382plus", code: "M8", status: "found", value: "R-R-BIK-SRP-380II. 파생모델에 SRP-382plus가 적혀 있어요 (빅솔론, 2023-04-11).", links: [kc("202317210000118279")] },
  { model: "srp-330iii", code: "M8", status: "found", value: "R-R-BIK-SRP-330III. 203dpi인 SRP-332III도 파생모델이에요 (빅솔론, 2022-07-15).", links: [kc("202217210000217432")] },
  { model: "tm-t88vii", code: "M8", status: "found", value: "R-R-EKL-BE-M371A. 파생모델에 TM-T88VII (한국엡손, 2021-09-02).", links: [kc("202117210000597692")] },
  { model: "tsp143iv", code: "M8", status: "found", value: "R-R-IBS-TSP143IV-UE (아이비로시스템, 2024-01-10).", links: [kc("202417210000017308")] },
  { model: "slk-cb125", code: "M8", status: "found", value: "R-R-SWP-SLK-CB125BW. 기본모델 이름이 SLK-CB125예요. 파생모델은 125B·125BW·125W (에이루트, 2024-07-04).", links: [kc("202417210000218379")] },
  { model: "t2s", code: "M8", status: "found", value: "R-C-Zw8-T2S. 모델명 L1563, 파생 L1561·L1562로, SUNMI 브로슈어의 T2s 모델명과 같아요 (2021-04-15).", links: [kc("202117210000452526"), L.sunmi] },
  { model: "d3-mini", code: "M8", status: "found", value: "R-R-WD0-D3MINI (발트루스트, 2024-07-19). 58mm형과 80mm형 중 어느 쪽인지는 안 적혀 있어요.", links: [kc("202417210000235684")] },
  { model: "k-215r2", code: "M8", status: "found", value: "R-R-HS7-K-215R2 (하나시스, 2022-03-04).", links: [kc("202217210000062735")] },
  { model: "eu-m30", code: "M8", status: "absent", value: "2008년~2026-12-18 전 기간을 모델명으로 검색해도 0건이에요. 조사 ②가 비워둔 2021년 하반기도 포함했어요.", links: [kcSearch] },
  { model: "bk5-31", code: "M8", status: "absent", value: "2026-12-21에 모델명 BK5-31, BK5-3으로 다시 찾아도 등록이 안 나와요. 국내 판매 글은 있지만 KC 번호는 없어요.", links: [kcSearch] },
  ...each(["tm-t20iv", "ct-s310ii", "bk3-21", "bk5-31", "vkp80iii", "sk1-311", "pmu3300", "smk3s"], "M8", "absent", "2008년~2026-12-18 등록부를 모델명으로 검색해도 이 제품이 안 나와요.", [kcSearch]),
  ...each(["imin-d4-pro", "imin-d4", "swan2", "swan2-pro"], "M8", "absent", "등록부에서 신청자 iMin으로 검색해도 이 회사 제품이 안 나와요.", [kcSearch]),
  { model: "x-80", code: "M8", status: "absent", value: "등록부에서 제조사 Hengstler로 검색해도 0건이에요.", links: [kcSearch] },
  { model: "t3-pro-max", code: "M8", status: "absent", value: "브로슈어의 모델명 L15A1과 제품명 어느 쪽으로 검색해도 이 제품이 안 나와요.", links: [kcSearch, L.sunmi] },
  { model: "tm-t88vi-dt2", code: "M8", status: "partial", value: "프린터 TM-T88VI는 MSIP-REI-EKL-BE-M338A로 등록돼 있어요. PC가 들어간 DT2 이름은 등록에 안 보여요.", links: [kc("201717100000099028")] },

  // ---------- M1 해상도 ----------
  { model: "x-80", code: "M1", status: "found", value: "203dpi (8dots/mm)", links: [L.x80, L.x80m] },
  { model: "vkp80iii", code: "M1", status: "found", value: "사양표에 203dpi로 적혀 있어요. 같은 문서 소개 문구는 200dpi예요.", links: [L.vkp] },
  ...each(["t3-pro-max", "t2s", "d3-mini"], "M1", "partial", "dpi 표기는 없어요. 개발 문서에 80mm 용지 폭이 576픽셀로 나와서 203dpi급으로 짐작돼요.", [L.sunmiDev]),
  ...each(["imin-d4", "imin-d4-pro", "swan2", "swan2-pro"], "M1", "partial", "dpi 표기는 없어요. SDK 문서에 80mm 프린터 인쇄 폭이 576으로 나와서 203dpi급으로 짐작돼요.", [L.imin1]),

  // ---------- M2~M7 ----------
  { model: "x-80", code: "M2", status: "found", value: "커터 있음 (전체·부분 절단, 또는 회전식)", links: [L.x80] },
  { model: "x-80", code: "M4", status: "found", value: "USB 1.1 또는 RS-232 중 하나", links: [L.x80] },
  { model: "x-80", code: "M6", status: "found", value: "24V에서 최대 350mm/s (12V는 130mm/s)", links: [L.x80] },
  { model: "x-80", code: "M7", status: "found", value: "150mm (성능을 낮추면 300mm까지)", links: [L.x80] },

  // ---------- M5 무선, C5 가격 ----------
  { model: "tm-m30iii", code: "M5", status: "found", value: "Wi-Fi·블루투스는 없지만 NFC 태그(약 10mm)가 들어 있어요. 허용할지 정해야 해요.", links: [L.m30] },
  { model: "bk3-31", code: "C5", status: "partial", value: "기본형 국내 228,000원. 이더넷형은 국내가를 못 찾았고 해외 약 30~67만 원대예요.", links: [L.enuri] },
  { model: "srp-352v", code: "C5", status: "partial", value: "국내 판매처를 못 찾았어요. 해외 약 236,000원 (€164.02, VAT 포함).", links: [L.ie] },
  { model: "srp-352plusv", code: "C5", status: "partial", value: "국내 판매처를 못 찾았어요. 이더넷 포함 해외 약 279,000원 (€193.59, VAT 포함), 2026-12-19 기준 재고 13대.", links: [L.ris] },
  { model: "tm-m30iii", code: "C5", status: "found", value: "352,000원. 이더넷이 기본이라 추가금이 없어요.", links: [L.cosmos] },

  // ---------- M3 센서 ----------
  { model: "bk3-31", code: "M3", status: "found", value: "앱에서 DLE EOT 명령으로 용지 없음, 용지 부족, 커버 열림을 각각 읽을 수 있어요.", links: [L.bk3cmd] },
  ...each(["srp-352v", "srp-352plusv"], "M3", "found", "앱에서 DLE EOT 명령으로 용지 없음, 용지 부족, 커버 열림을 각각 읽을 수 있어요. 지원 모델 목록에 이 모델이 있어요.", [L.poscmd]),
  { model: "tsp143iv", code: "M3", status: "found", value: "센서는 용지 없음과 커버 열림뿐이에요. 용지 부족 센서는 미국·유럽 사양 모두에 없어요.", links: [L.tspUs, L.tspEu] },
  { model: "vkp80iii", code: "M3", status: "partial", value: "용지 없음, 커버 열림, 용지 부족(외부 롤 거치대) 센서가 사양에 있어요. 앱에서 읽는 명령은 못 찾았어요.", links: [L.vkp] },
  { model: "eu-m30", code: "M3", status: "partial", value: "공식 브로슈어의 센서는 용지 없음과 용지 부족이에요. 커버 열림 센서는 안 적혀 있어요.", links: [L.eum] },
  { model: "x-80", code: "M3", status: "partial", value: "용지 부족 센서는 따로 주문하는 옵션이에요. 커버 열림 센서는 설명서에서 못 찾았어요.", links: [L.x80m] },
  { model: "k2", code: "M3", status: "found", value: "상태 조회 값에 커버 열림(1), 용지 없음(2), 용지 부족(3)이 다 있어요.", links: [L.k2Dev] },
  ...each(["t3-pro-max", "t2s", "d3-mini"], "M3", "partial", "SUNMI 공통 문서의 상태 값은 용지 없음(4)과 커버 열림(6)이에요. 용지 부족 값은 없어요.", [L.sunmiDev]),
  { model: "imin-d4", code: "M3", status: "found", value: "SDK 상태 값에 헤드 열림(3), 용지 없음(7), 용지 부족(8)이 있어요. USB 방식 대상에 D4가 적혀 있어요.", links: [L.imin1] },
  ...each(["imin-d4-pro", "swan2"], "M3", "partial", "SDK 2.0 상태 값은 커버 열림(3)과 용지 없음(7)이에요. 용지 부족 값은 없어요.", [L.imin2]),

  // ---------- C1 내구성 ----------
  { model: "tm-t20iv", code: "C1", status: "found", value: "헤드 150km, 커터 200만 컷, MCBF 6,000만 줄", links: [L.t20] },
  { model: "ct-s310ii", code: "C1", status: "found", value: "헤드 150km, 커터 200만 컷. MCBF는 사양서에 없어요.", links: [L.cts] },
  { model: "x-80", code: "C1", status: "partial", value: "헤드 100km. 커터 수명과 MCBF는 사양서에 없어요.", links: [L.x80] },
  { model: "d3-mini", code: "C1", status: "partial", value: "80mm형 프린터 수명 150km. 커터 수명은 안 적혀 있어요.", links: [L.sunmi] },

  // ---------- C2 크기 ----------
  { model: "x-80", code: "C2", status: "partial", value: "사양서마다 달라요. 이 사양서는 약 125×100×100mm이고, 무게는 없어요.", links: [L.x80] },

  // ---------- C7 보안 ----------
  ...each(["srp-352v", "srp-352plusv", "srp-382plus", "srp-330iii", "bk3-31", "bk3-21", "bk5-31", "tsp143iv", "sk1-311", "ct-s310ii", "pmu3300", "slk-cb125", "smk3s", "t3-pro-max", "t2s", "d3-mini", "k2", "x-80"], "C7", "partial", cve, [L.nvd]),
  ...each(["tm-m30iii", "tm-t20iv", "tm-t88vii", "eu-m30", "tm-t88vi-dt2"], "C7", "partial", "CVE-2026-23767은 ESC/POS 방식을 쓰는 제품 공통 취약점이에요. 펌웨어 서명 검증은 못 찾았어요.", [L.nvd]),

  // ---------- C8 장기보존 용지 ----------
  { model: "bk3-31", code: "C8", status: "found", value: paper12, links: [L.bk31, L.p5047] },
  { model: "bk3-21", code: "C8", status: "found", value: paper12, links: [L.bk21, L.p5047] },
  { model: "bk5-31", code: "C8", status: "found", value: paper12, links: [L.bk51, L.p5047] },
  { model: "srp-352v", code: "C8", status: "found", value: paper12, links: [L.v352, L.p5047] },
  { model: "srp-352plusv", code: "C8", status: "found", value: paper12, links: [L.vp352, L.p5047] },
  ...([["tm-m30iii", L.m30], ["tm-t20iv", L.t20], ["tm-t88vii", L.t88]] as const).map(([model, doc]): Recheck => ({
    model, code: "C8", status: "found",
    value: "지정 용지에 P5047(12년)과 Koehler KT FA·KT PF 계열(최소 10년)이 있어요 (용지 제조사 자료).",
    links: [doc, L.p5047, L.koehler],
  })),
];

const byKey = new Map(rechecks.map((r) => [`${r.model}/${r.code}`, r]));
export const recheckOf = (model: string, code: CriteriaCode) => byKey.get(`${model}/${code}`);
