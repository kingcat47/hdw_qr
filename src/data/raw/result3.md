## 1. 요약 (5줄 이내)
형태 A 추천 — BIXOLON SRP-352plusV: 203dpi·370mm/s·3종 센서·유선 전용 SKU·공식 브로슈어상 KC 보유를 충족하며, 헤드 200km/커터 200만 컷 내구성을 갖춘 유일한 확인 통과 후보(단, M3 SW 조회 명령·M8 인증번호 최종 확인 필요).
형태 B 조건부 추천 — BIXOLON BK3-31 (차선: Epson EU-m30): 203dpi·250mm/s·3종 센서·유선 전용·최대 Ø120mm 대용량 롤을 지원하며(EU-m30은 ESC/POS 상태 조회 명령 공식 확인), 공개 자료에서 KC 인증번호가 미확인되어 인증 확인을 조건으로 추천.
형태 C 추천 없음 (확정 통과 모델 부재): 시판 안드로이드 일체형 단말(SUNMI T2s, iMin D4 Pro)은 Wi-Fi/BT 기본 탑재로 M5 탈락이며, 국내 유선형 키오스크(하나시스 K-215R2)는 내장 프린터 핵심 사양(M1·M2·M3·M6) 및 KC 번호 미공개·대형(48kg)으로 기표소 도입 전 제조사 확인 및 소형화 검토 필수.
인쇄 방식 결론: 기표소 환경(2초 이내·소형·비밀투표)에서는 감열식을 대체할 더 나은 방식이 없으며, 장기보존이 필요하면 감열식 유지 + 고보존성 감열지 조합이 가장 합리적.

## 2. 후보 표 (형태별로 하나씩)
### 형태 A: 단독 영수증 프린터 + 단말 USB 연결
| 기준 | BIXOLON SRP-352plusV | Epson TM-m30III (Standard) | Epson TM-T88VII | Star Micronics TSP143IV (UE) |
|---|---|---|---|---|
| M1 해상도 | 203dpi ✅[1][2] | 203×203dpi ✅[5][6] | 180dpi ✅[9][10] | 203dpi ✅[12] |
| M2 자동 커터 | 있음(Full/Partial 구분 미확인) ✅[2] | 있음(Partial 기본 / Full 지원) ✅[5] | 있음(Partial Cut, 중앙 1점 미절단) ✅[9] | 있음(Guillotine, Full/Partial 미확인) ✅[13] |
| M3 상태 센서 (SW 조회) | Paper End·Near End·Cover Open 탑재 ✅[1] / SW 조회 ❓확인 못 함 | Paper End·Near End·Cover Open 탑재 ✅[5] / SW 조회 ❓확인 못 함 | Paper End·Near End·Cover Open 탑재 ✅[9][11] / SW 조회 ❓확인 못 함 | Paper-Out만 확인 ✅[12] / Near End·Cover Open·SW 조회 ❓확인 못 함 |
| M4 유선 USB | USB 2.0 FS 표준 ✅[1] | USB-C(2.0, 18W PD)·USB-B(2.0 FS)·USB-A ✅[5] | USB 표준 내장 ✅[9] | USB(Type-A/C) ✅[12][13] |
| M5 무선 미탑재/SKU | 유선 전용 SKU 존재(USB+Ethernet, WLAN 미탑재) 🟡[3] | Standard 유선 전용 SKU 존재(C31CK50011/012 등, Wi-Fi/BT 미탑재) ✅[5] | 유선 전용 기본 SKU 존재(C31CJ57712/722, USB+LAN+Serial/Parallel) ✅[9] | TSP143IVUE(USB+LAN, 무선 없음) ✅[13] |
| M6 출력 속도 | 최대 370mm/s ✅[1][2] | 최대 300mm/s ✅[5] | 최대 500mm/s ✅[9] | 250mm/s ✅[13] |
| M7 최대 롤 직경 | 83mm ✅[1] | 83mm ✅[5] | 83mm ✅[10] | 83mm ✅[12] |
| M8 한국 KC 인증 | 공식 브로슈어 "Korea: KC" 표기 ✅[4] / 인증번호 ❓확인 못 함 | ❓확인 못 함 (해외 FCC/ICES/CE만 확인 [5]) | ❓확인 못 함 | ❓확인 못 함 (해외 UL/FCC/CE만 확인 [12]) |
| C1 내구성 (헤드/커터/MCBF) | 200km / 200만 컷 ✅[2] / MCBF ❓확인 못 함 | 1,700만 라인(km 미기재) / 220만 컷 / MCBF 6,500만 라인 ✅[5] | 150~200km / 300만 컷 / MCBF 7,000만 라인 ✅[9] | 100km / 200만 컷 / MCBF 6,000만 라인 ✅[13] |
| C2 크기·무게 | 145×200×146mm / 1.6kg ✅[1] | 127×128×129mm ✅[5] / 무게 ❓확인 못 함 | 145×195×148mm / 1.6kg ✅[9][10] | 140×169×123mm ✅[12] / 무게 ❓확인 못 함 |
| C3 용지 폭 | 80mm (58mm 옵션) ✅[1][2] | 80mm 기본, 58mm 스페이서 포함 ✅[5] | 80mm / 58mm 전환 가능 ✅[9] | 80mm 기본, 58mm 가이드 사용 ✅[12] |
| C4 개발 (ESC/POS·SDK) | ESC/POS 에뮬레이션 / Win·Linux(CUPS)·Android·iOS ✅[1] | ESC/POS 계열 / ePOS SDK(iOS·Android·JS)·OPOS(Win)·JavaPOS(Win·Linux)·CUPS ✅[5] | ESC/POS 기본 / Win·iOS·Android 유틸 확인 ✅[9] | ESC/POS 지원 / Win·iOS·Android 확인 ✅[13] |
| C5 가격 | 해외 £169.99(VAT 별도, 유선 SKU) 🟡[24] / 한국가 ❓확인 못 함 | 한국 352,000원(다나와 최저가, USB+LAN) 🟡[7] | 한국 234,000~319,000원(다나와·컴퓨존) 🟡[25] | 해외 USD 374.99(무선 포함 구성 기준) 🟡[26] / 한국가 ❓확인 못 함 |
| C6 국내 A/S·대리점·나라장터 | 국내 본사 제조사(빅솔론) ✅[2] / 나라장터 등록 ❓확인 못 함 | 한국엡손 유통·판매 확인 🟡[7] / 나라장터 등록 ❓확인 못 함 | 한국엡손 공식 페이지 등록 ✅[8] / 나라장터 ❓확인 못 함 | ❓확인 못 함 |
| C7 보안 (펌웨어 서명·CVE) | 펌웨어 서명·CVE ❓확인 못 함 (EU 취약점 공개 정책만 확인 [27]) | ❓확인 못 함 | ❓확인 못 함 | ❓확인 못 함 |
| C8 장기보존 감열지 호환 | ❓확인 못 함 (매뉴얼에 PD 150R/160R 등 권장용지만 기재 [2]) | ❓확인 못 함 | ❓확인 못 함 | ❓확인 못 함 |
| 판정 | 통과 (조건부: M3 SW조회·M8 번호 확인) | 보류(M8 미확인) (국내 판매 중으로 KC 확인 시 통과 유력) | 탈락(M1) | 탈락(M3·M8 미확인) |

### 형태 B: 키오스크 함체 내장형 프린터 모듈
| 기준 | BIXOLON BK3-31 | Epson EU-m30 | Custom VKP80III |
|---|---|---|---|
| M1 해상도 | 203dpi ✅[14][15] | 203dpi ✅[17] | 203dpi ✅[19] |
| M2 자동 커터 | 있음(Full / Partial 명령 선택, Presenter 모델 BK3P-31 별도) ✅[14][15] | 있음(Full/Partial 구분 미확인) ✅[17] | 있음(자동 Ticket Presenter 내장) ✅[19] |
| M3 상태 센서 (SW 조회) | Paper End·Near End·Cover Open·Black Mark 탑재 ✅[14] / SW 조회 ❓확인 못 함 | Paper End·Near End·Cover Open 탑재 및 ESC/POS GS r SW 조회 확인 ✅[17][18] | Paper End 확인 ✅[19] / Near End·Cover Open·SW 조회 ❓확인 못 함 |
| M4 유선 USB | USB 2.0 FS + Serial 표준 ✅[14][15] | USB + Serial 내장 ✅[17] | USB + RS232 ✅[19] |
| M5 무선 미탑재/SKU | USB+Serial 표준(Ethernet 옵션, 무선 미탑재) ✅[14][15] | USB+Serial 내장(무선 미탑재) ✅[17] | USB+RS232(무선 미탑재) ✅[19] |
| M6 출력 속도 | 최대 250mm/s ✅[14][15] | 최대 250mm/s ✅[17] | 최대 250mm/s 이상(일부 SKU 200mm/s) ✅[19] |
| M7 최대 롤 직경 | 최대 120mm (Φ80/102/120 선택) ✅[14][15] | 최대 83mm ✅[17] | 최대 150mm (옵션 시 250mm) ✅[19] |
| M8 한국 KC 인증 | ❓확인 못 함 (국산 제조사 한국어 승인원 매뉴얼 존재 [15]) | ❓확인 못 함 (해외 FCC/CE/UL/CB만 확인 [17]) | ❓확인 못 함 |
| C1 내구성 (헤드/커터/MCBF) | 100km / 150만 컷 ✅[16] / MCBF ❓확인 못 함 | 150km / 150만 컷 / MCBF 6,500만 라인(MTBF 36만h) ✅[17] | 100~200km(SKU별) / 100만 컷 이상 / MTBF 45만h(MCBF 미확인) ✅[19] |
| C2 크기·무게 | 130×130×91mm(Φ80 기준) / 0.7kg ✅[14][15] | 127×131.2×127mm(베젤 제외) / 1.3kg ✅[17] | 116×143×76mm ✅[19] / 무게 0.8kg 🟡[19] |
| C3 용지 폭 | 83 / 80 / 60 / 58 / 20mm ✅[14] | 80mm / 58mm ✅[17] | 50~82.5mm ✅[19] |
| C4 개발 (ESC/POS·SDK) | BXL/POS 계열(ESC/POS 명시 미확인) / Win·Linux·Android·OPOS ✅[14] | ESC/POS 지원 ✅[18] / 공식 SDK OS 목록 ❓확인 못 함 | CUSTOM/POS(ESC/POS 미확인) / Win·Linux·Android·iOS·OPOS ✅[19] |
| C5 가격 | 해외 9,951 CZK(VAT 별도, 체코) 🟡[28] / 한국가 ❓확인 못 함 | ❓확인 못 함 | 해외 €496.60(이탈리아) 🟡[29] / 한국가 ❓확인 못 함 |
| C6 국내 A/S·대리점·나라장터 | 국내 본사 제조사(빅솔론) ✅[15] / 나라장터 ❓확인 못 함 | ❓확인 못 함 | ❓확인 못 함 |
| C7 보안 (펌웨어 서명·CVE) | ❓확인 못 함 | ❓확인 못 함 | ❓확인 못 함 |
| C8 장기보존 감열지 호환 | ❓확인 못 함 (매뉴얼에 TF50KS-E, PD 150R 권장 기재 [16]) | ❓확인 못 함 | ❓확인 못 함 |
| 판정 | 보류(M8 미확인) (조건부 1순위 추천) | 보류(M8 미확인) (조건부 2순위 추천) | 보류(M3·M8 미확인) |

### 형태 C: 프린터 일체형 단말
| 기준 | SUNMI T2s | iMin D4 Pro | 하나시스(HANASIS) K-215R2 |
|---|---|---|---|
| M1 해상도 | ❓확인 못 함 (공식 스펙시트 dpi 미기재 [20]) | ❓확인 못 함 (공식 페이지 dpi 미기재 [21]) | ❓확인 못 함 (3" 감열 프린터 내장만 표기 [22]) |
| M2 자동 커터 | 있음 ✅[20] | 있음 ✅[21] | ❓확인 못 함 |
| M3 상태 센서 (SW 조회) | ❓확인 못 함 | ❓확인 못 함 | ❓확인 못 함 |
| M4 유선 USB | USB Type-A × 5, LAN, Serial ✅[20] | USB 2.0 × 5, Micro USB, LAN, Serial ✅[21] | USB 3.0 × 4, Gigabit LAN × 2, Serial × 3 ✅[22] |
| M5 무선 미탑재/SKU | 미충족 — Wi-Fi 및 BT 5.0 기본 탑재, 무선 없는 SKU 미확인 ✅[20] | 미충족 — Wi-Fi(a/b/g/n/ac) 및 BT 5.2 기본 탑재, 무선 없는 SKU 미확인 ✅[21] | 기본 스펙상 유선 LAN·USB·Serial만 기재(무선 미기재) ✅[22] / 무선 모듈 미탑재 확정 여부는 제조사 확인 필요 |
| M6 출력 속도 | 최대 250mm/s ✅[20] | 최대 250mm/s ✅[21] | ❓확인 못 함 |
| M7 최대 롤 직경 | 80mm ✅[20] | 80mm ✅[21] | 80mm ✅[22] |
| M8 한국 KC 인증 | ❓확인 못 함 | ❓확인 못 함 (대만 NCC 인증만 확인 [30]) | ❓확인 못 함 |
| C1 내구성 (헤드/커터/MCBF) | 헤드 150km ✅[20] / 커터·MCBF ❓확인 못 함 | ❓확인 못 함 | ❓확인 못 함 |
| C2 크기·무게 | 407×382×232mm / 5.1~7.4kg ✅[20] | 382×195×407mm / 7kg ✅[21] | 530×347×667mm / 48kg ✅[22] (기표소 탁상용으로 과대) |
| C3 용지 폭 | 80mm ✅[20] | 58mm / 80mm 선택 ✅[21] | 80mm ✅[22] |
| C4 개발 (ESC/POS·SDK) | Android 9.0(SUNMI OS) ✅[20] / ESC/POS·SDK ❓확인 못 함 | Android 13 ✅[21] / ESC/POS·SDK ❓확인 못 함 | Windows 10 IoT ✅[22] / 내장 프린터 SDK ❓확인 못 함 |
| C5 가격 | 해외 USD 716.10 🟡[31] / 한국가 ❓확인 못 함 | ❓확인 못 함 | 소비자가 3,146,000원(2024 스마트상점 기준) 🟡[23] |
| C6 국내 A/S·대리점·나라장터 | ❓확인 못 함 | ❓확인 못 함 | 국내 제조사(하나시스) ✅[22] / 나라장터 ❓확인 못 함 |
| C7 보안 (펌웨어 서명·CVE) | ❓확인 못 함 | ❓확인 못 함 | ❓확인 못 함 |
| C8 장기보존 감열지 호환 | ❓확인 못 함 | ❓확인 못 함 | ❓확인 못 함 |
| 판정 | 탈락(M5) (+M1·M3·M8 미확인) | 탈락(M5) (+M1·M3·M8 미확인) | 보류(M1·M2·M3·M6·M8 미확인) |

## 3. 탈락 사유
- Epson TM-T88VII: M1(해상도 203dpi 이상) 미충족 — 공식 사양서상 해상도가 180dpi로 확인되어 탈락[9][10]. (참고: BIXOLON SRP-350plusV 역시 180dpi이므로 반드시 203dpi 파생 모델인 SRP-352plusV로 지정해야 함[1][2].)
- Star Micronics TSP143IV (TSP143IVUE): M3(Near End·Cover Open 센서)·M8(KC 인증) 미확인 — 공식 제품 페이지에 Paper-Out 센서만 명시되어 있고 Near End 센서 및 한국 KC 인증이 확인되지 않아 탈락[12].
- SUNMI T2s: M5(무선 미탑재/무선 없는 SKU) 미충족 — 공식 스펙시트상 Wi-Fi 및 Bluetooth 5.0이 기본 탑재되어 있으며 무선 미탑재 SKU가 확인되지 않아 탈락[20].
- iMin D4 Pro: M5(무선 미탑재/무선 없는 SKU) 미충족 — 공식 스펙상 Wi-Fi(802.11 a/b/g/n/ac) 및 Bluetooth 5.2가 기본 탑재되어 있으며 무선 미탑재 SKU가 확인되지 않아 탈락[21].

## 4. 감열식 외 대안 (있을 때만)
결론: 기표소 1인 1매 QR 영수증 출력(약 2초 이내·소형·무인 관리·비밀투표) 조건에서 감열식보다 우월한 인쇄 방식 대안은 없음.
- 열전사(Thermal Transfer, 리본 사용): 인쇄물 보존기간은 수년 이상으로 감열식(일반 감열지 6~12개월)보다 길지만[32][33], 사용된 리본 필름에 투표자별 QR 영수증 인쇄 역상(잔상)이 그대로 남아 투표 비밀(무기명성) 침해 리스크가 발생하며 리본 교체·걸림 관리 부담도 커져 기표소 환경에 부적합함.
- 장기보존 대안(감열식 유지 + 용지 업그레이드): 영수증의 법정·감사 보존기간이 수년 이상 필요하다면 프린터 방식을 바꾸기보다 감열식 프린터를 유지하고 고보존성(장기보존) 감열지를 채택하는 것이 타당함(해외 제조사 기준 최적 보관 조건 18~25℃·40~60%·암소에서 10년 이상 판독 가능[32]).

## 5. 확인 못 한 것
- 전 모델 공통 / M8(한국 KC 인증번호): 공개 사양서에 인증번호가 기재되지 않음 → **국립전파연구원 적합성평가 조회(rra.go.kr) / 소비자24(consumer.go.kr)**에서 정확한 모델명으로 직접 조회하거나 각 제조사 한국지사에 적합등록필증 사본 요청.
- 전 모델 공통 / C6(나라장터 등록 여부): 공개 검색으로 조달 등록 여부 미확인 → **조달청 나라장터 종합쇼핑몰(shopping.g2b.go.kr)**에서 모델명·제조사 검색 또는 조달 대리점 문의.
- 전 모델 공통 / C7(펌웨어 서명 검증·CVE 이력): 공개 보안 백서·CVE 목록 미확인 → 제조사 본사/한국지사 기술지원팀에 보안 아키텍처 확인서(Signed Firmware·Secure Boot 여부) 요청.
- 전 모델 공통 / C8(장기보존 감열지 호환성): 권장 용지 리스트만 일부 기재되고 고보존성 감열지(국내 한솔제지·무림 등) 공식 호환 여부는 미확인 → 빅솔론·한국엡슨 기술지원팀에 고보존성 감열지(두께·코팅) 사용 시 TPH 수명 보증 여부 문의.
- BIXOLON SRP-352plusV, BK3-31 / M3(SW 상태 조회 명령)·C5(한국 납품가): 센서 탑재는 공식 확인되었으나 ESC/POS 실시간 상태 조회(DLE EOT/GS r 등) 지원 여부와 국내 조달가 미확인 → ㈜빅솔론 국내 영업/기술지원팀에 Command Manual 및 견적 요청.
- Epson TM-m30III / M3(SW 조회 명령)·M5(NFC 태그 비활성화/제거 가능 여부)·C2(무게): Standard 모델에 Wi-Fi/BT는 없으나 NFC 태그 표기가 있어 기표소 무선 차단 정책 저촉 여부 확인 필요 → 한국엡손(주) B2B 영업/기술지원팀 문의.
- 하나시스 K-215R2 / M1·M2·M3·M6(내장 프린터 상세 스펙)·M5(무선 모듈 미탑재 확정)·C1: 일체형 키오스크 내장 프린터의 구체 모델명과 사양이 비공개 → ㈜하나시스에 내장 프린터 모듈 단품 사양서 및 소형 탁상형(기표소 규격) 일체형 모델 존재 여부 문의.

## 6. 출처
[1] https://www.bixolon.com/_upload/product/SS_SRP-350plusV_EN_JAN25_V1.pdf — BIXOLON SRP-350plusV/352plusV 공식 Spec Sheet (2025-01)
[2] https://www.bixolon.com/_upload/manual/Manual_User_SRP-350352plusV_ENG_V1.03.pdf — BIXOLON SRP-350/352plusV 공식 User's Manual Ver. 1.03
[3] https://shop.delfi.com/en/product/bixolon-srp-352plusv-vi-sensor-8-dots-mm-203-dpi-cutter-usb-ethernet-black — Delfi BIXOLON SRP-352plusV 유선 SKU 상품 페이지
[4] https://www.bixolon.com/pdf/BR_GUIDE_SEP24_KR_V1_Small.pdf — BIXOLON 감열식 프린터 공식 국문 브로슈어 (2024-09)
[5] https://mediaserver.goepson.com/ImConvServlet/imconv/430e3674d351b5c529e64b0c90ab1c1568ef528a/original?assetDescr=TM-m30III-Thermal-Receipt-Printer-Specification-Sheet-CPD-62919-Final.pdf — Epson OmniLink TM-m30III 공식 Specification Sheet (CPD-62919)
[6] https://www.epson.co.nz/products/receipt-printers/receipt-printers/TM-M30III/ — Epson NZ TM-m30III 공식 제품 페이지
[7] https://prod.danawa.com/info/?pcode=68242334&cate=11352529 — 다나와 Epson TM-m30III (USB+유선랜) 가격 정보
[8] https://www.epson.co.kr/%EB%B9%84%EC%A6%88%EB%8B%88%EC%8A%A4%EC%9A%A9-%EC%A0%9C%ED%92%88/POS-%ED%94%84%EB%A6%B0%ED%84%B0/%EB%B2%94%EC%9A%A9-%EC%98%81%EC%88%98%EC%A6%9D-%ED%94%84%EB%A6%B0%ED%84%B0/TM-T88VII-822/p/C31CJ57822 — 한국엡손 TM-T88VII-822 공식 제품 페이지
[9] https://mediaserver.goepson.com/ImConvServlet/imconv/93938a326f949a1b2bc0a47bb18db8b1518999dd/original?assetDescr=OmniLink_TM-T88VII_Specification_Sheet_CPD-61180R1.pdf — Epson OmniLink TM-T88VII 공식 Specification Sheet (CPD-61180R1)
[10] https://www.epson.co.nz/products/receipt-printers/receipt-printers/tmt88vii/ — Epson NZ TM-T88VII 공식 사양 페이지
[11] https://h20195.www2.hp.com/v2/getpdf.aspx/c08854784.pdf — HP QuickSpecs Epson TM-T88VII
[12] https://starmicronics.com/product/tsp143iv-thermal-receipt-printer — Star Micronics TSP143IV 공식 제품 페이지
[13] https://www.bluestarinc.com/hubfs/Datasheet%20PDFs/Star-Micronics-TSP143IV_4-20-2022.pdf?hsLang=en-us — Star Micronics TSP143IV 데이터시트
[14] https://bixoloneu.com/product/bk3-31/ — BIXOLON EU BK3-31 공식 제품 페이지
[15] https://www.bixolon.com/_upload/manual/Manual_BK3-31_User_%ED%95%9C%EA%B5%AD%EC%96%B4_Rev_1_07%5B0%5D.pdf — BIXOLON BK3-31 공식 한국어 사용자 설명서 Rev. 1.07
[16] https://www.bixolon.com/_upload/manual/Manual_User_BK3-31_ENG_V1.15.pdf — BIXOLON BK3-31 공식 영문 사용자 설명서 Ver. 1.15
[17] https://mediaserver.goepson.com/ImConvServlet/imconv/a49673bb7806264e89a488aca2ee5ef75d67ec57/original?assetDescr=EU-m30_Kiosk_Thermal_Receipt_Printer_Specification_Sheet_CPD-61326R1.pdf — Epson EU-m30 공식 Specification Sheet (CPD-61326R1)
[18] https://download4.epson.biz/sec_pubs/pos/reference_en/escpos/gs_lr.html — Epson ESC/POS GS r 상태 조회 공식 명령어 레퍼런스
[19] https://www.bluestarinc.com/hubfs/00_BlueStar%20Microsite%20Files/Custom/pdf/VKP80III-datasheet.pdf?hsLang=en-us — Custom VKP80III 공식 데이터시트
[20] https://file.cdn.sunmi.com/newebsite/downloads/specs/en/T2s.pdf — SUNMI T2s 공식 Tech Specs PDF
[21] https://www.iminpos.eu/imin-d4.html — iMin D4 / D4 Pro 제품 사양 페이지
[22] https://www.hanasis.com/ko/product/product_view.aspx?ProductID=727 — 하나시스(HANASIS) K-215R2 공식 제품 페이지
[23] https://blog.naver.com/PostView.naver?blogId=wise4pos&logNo=223403349638 — 2024 스마트상점 기술보급사업 하나시스 K-215R2 가격 자료
[24] https://www.thebarcodewarehouse.co.uk/shop/bixolon/pos-printers/bixolon-srp-352plusvk/ — The Barcode Warehouse BIXOLON SRP-352PLUSVK 해외 판매가
[25] https://prod.danawa.com/info/?pcode=18445052 — 다나와 Epson TM-T88VII 국내 가격 정보
[26] https://www.insight.com/en_US/shop/product/39473710/star%20micronics/39473710/Star-Micronics-TSP143IV-Receipt-Printer-Monochrome-USB-Ethernet-Wi%E2%80%91Fi-Bluetooth-US/ — Insight Star TSP143IV 해외 판매가
[27] https://bixoloneu.com/the-cyber-resilience-act/?lang=fr — BIXOLON EU Cyber Resilience Act(취약점 공개 정책) 안내
[28] https://scanshop.cz/en/products/bixolon-bk3-31-bk3p-31ad — scanshop.cz BIXOLON BK3-31 해외 판매가
[29] https://distrinode.it/custom-stampante-vkp80iii-usb-rs232-connettore-posteriore-915dx011700300 — DistriNode Custom VKP80III 해외 판매가
[30] https://ecpro.tw/cert/CCAH24LP0510T0 — ECPRO iMin D4 대만 NCC 인증 조회
[31] https://www.posglobal.com/SUN-P01224009.html — POSGlobal SUNMI T2s 해외 판매가
[32] https://info.woojuoa.co.kr/column/thermal-label-storage-life/ — 우주사무기 감열지 보관 기간 칼럼
[33] https://info.woojuoa.co.kr/column/thermal-vs-thermal-transfer/ — 우주사무기 감열식·열전사 비교 칼럼
