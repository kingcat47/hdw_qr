## 1. 요약
형태 A 추천: Epson TM-T20IV (C31CL47001, USB+시리얼 모델). 필수 기준 M1~M6가 모두 공식 자료로 확인됩니다. 센서 상태도 ESC/POS DLE EOT 명령으로 조회할 수 있다고 공식 문서에 나옵니다.
형태 B 추천: Epson EU-m30 (C31CK01002, USB+시리얼 모델). M1~M6가 공식 자료로 확인됩니다. 다만 용지 부족 센서는 종이를 앞으로 내보내는 설정일 때만 작동합니다.
형태 C: 추천할 모델이 없습니다. 조사한 Android 단말은 모두 Wi-Fi가 기본으로 들어 있고 무선 없는 SKU를 찾지 못했습니다(M5). 무선이 없을 수 있는 Windows 일체형 Epson TM-T88VI-DT2는 180dpi라서 M1에서 떨어집니다.
모든 후보의 KC 인증번호(M8)를 확인하지 못했습니다. 그래서 "통과"는 모두 조건부 통과(M8 확인 필요) 로 적었습니다.
고급형으로 알려진 Epson TM-T88VII은 해상도가 180dpi라서 탈락입니다.
판정 표기: 조건부 통과 = M1~M6 확인됨, M8 확인 필요 / 보류 = 필수 기준 중 ❓가 있음 / 탈락 = 미충족이 확인됨

## 2. 후보 표
### 형태 A: 단독 영수증 프린터 + USB 연결
| 기준 | Epson TM-T20IV | Epson TM-m30III (일반 모델) | Bixolon SRP-352V | Star TSP143IVUE | Epson TM-T88VII |
|---|---|---|---|---|---|
| M1 해상도 | 203dpi ✅[2] | 203dpi ✅[4] | 203dpi ✅[5] (180dpi인 SRP-350V와 다른 모델) | 203dpi ✅[8] | 180dpi ✅[9] |
| M2 자동 커터 | 있음 ✅[2] | 있음, 부분/완전 절단 ✅[3] | 있음 ✅[6]🟡 | 있음, 부분 절단만 ✅[8] | 있음 ✅[9] |
| M3 센서 / SW 조회 | 용지 없음·용지 부족(설정 시)·커버 열림 ✅[2] / DLE EOT ✅[10] | 용지 부족 기본, 용지 없음·커버 열림 ✅[3][4] / DLE EOT ✅[10] | 용지 없음·용지 부족·커버 열림 ✅[5] / SW 조회 ❓ | 용지 없음·커버 열림 ✅, 용지 부족 미기재 ❓[8] / ❓ | 3종 모두 ✅[9] / DLE EOT ✅[10] |
| M4 USB | ✅[1] | ✅ 전 모델 유선 ✅[3] | USB 기본 ✅[7] | USB-C·USB-A ✅[8] | ✅[9] |
| M5 무선 없는 SKU | C31CL47001 (USB+시리얼). Wi-Fi는 별매 동글 ✅[1] | "일반 모델"과 "Wi-Fi+BT 모델" 구분 ✅[3]. 일반 모델에 무선이 전혀 없는지는 🟡 | 옵션에 무선 자체가 없음(시리얼·패러렐·이더넷만) ✅[7] | UE 모델 = USB+LAN ✅[8] | 기본 USB+이더넷, Wi-Fi는 별매 동글 ✅[9] |
| M6 속도 | 250mm/s ✅[1] | 300mm/s ✅[3] (2D 코드는 100mm/s 🟡[3]) | 270mm/s ✅[5] | 250mm/s ✅[8] | 500mm/s ✅[9] |
| M7 최대 롤 직경 | 83mm 🟡[1] ("최대" 표기 없이 용지 규격란에 나옴) | 83mm ✅[4] | 83mm ✅[5] | 83mm ✅[8] | 83mm ✅[9] |
| M8 KC | ❓ | ❓ | ❓ | ❓ | ❓ |
| C1 헤드 / 커터 / MCBF | 150km / 200만 컷 / 6,000만 행 ✅[2] | 150km / 부분 220만·완전 150만 컷 / 6,500만 행 ✅[3] | 150km / 200만 컷 ✅[6]🟡 / MCBF ❓ | 100km / 200만 컷 / 6,000만 행 ✅[8] | 200km / 300만 컷 / 7,000만 행 ✅[9] |
| C2 크기·무게 | 140×199×146mm, 1.7kg ✅[1] (기술문서는 폭 146mm[2]) | 127×127×130mm, 약 1.3kg ✅[3] | 145×204×146mm, 1.6kg ✅[5] | 140×123×169mm(축 순서 🟡), 1.3kg ✅[8] | 145×195×148mm, 1.7kg ✅[9] |
| C3 용지 폭 | 80 / 58mm ✅[1] | 80 / 58mm ✅[3] | 80mm (58mm 옵션) ✅[5] | 80mm, 가이드 쓰면 58mm ✅[8] | 80 / 58mm ✅[9] |
| C4 ESC/POS / SDK | ESC/POS ✅[10] / ePOS SDK, Windows·Linux CUPS·macOS 드라이버, iOS·Android ✅[1] | ESC/POS ✅[10] / ePOS SDK Android·iOS, Windows 유틸 ✅[3] | ESC/POS 명시 ❓ / Android·iOS·Windows·Linux SDK ✅[5] | ESC/POS 미지원(Star Graphics/StarPRNT 방식) ✅[8] / StarPRNT SDK iOS·Android·Windows ✅[8] | ESC/POS ✅[9] / iOS·Android·Windows ✅[9] |
| C5 가격 | 국내 ❓ / 미국 212.99달러(CDW) 🟡[36], 미국 권장가 295달러 🟡[37] | ❓ | ❓ | ❓ | ❓ |
| C6 A/S / 나라장터 | 한국엡손 A/S ✅[34] / ❓ | 한국엡손 A/S ✅[34] / ❓ | 국내 제조사. 공식 서비스센터는 우주사무기라는 판매처 주장 🟡[39] / ❓ | ❓ / ❓ | 한국엡손 ✅[34] / ❓ |
| C7 보안 | CVE-2026-23767 (네트워크 9100 포트 ESC/POS 무인증) ✅[31][32], CVE-2025-35970 🟡[33] / 펌웨어 서명 ❓ | 같음 ✅[31][32], 🟡[33] / ❓ | 공개 CVE 찾지 못함 ❓ / ❓ | ❓ / ❓ | CVE-2026-23767 ✅[32] / ❓ |
| C8 장기보존 감열지 | ❓ | ❓ | 권장지 목록(TF50KS-E·PD150R·PD160R·P350 등)에 장기보존 등급 표기 없음 ❓[6] | ❓ | 지정지(PD160R 등)에 장기보존 표기 없음 ❓ |
| 판정 | 조건부 통과 | 조건부 통과 (M5 🟡) | 보류 (M3 SW 조회 ❓) | 보류 (M3 용지 부족 ❓) | 탈락 (M1) |

### 형태 B: 키오스크 함체 내장형 모듈
| 기준 | Epson EU-m30 | Bixolon BK3-31 | Custom VKP80III | Star SK1-311 | Hengstler eXtendo X-80 |
|---|---|---|---|---|---|
| M1 해상도 | 203dpi ✅[11] | 203dpi ✅[14] | "200dpi (8dots/mm)"로 표기 ✅[17] | 203dpi ✅[18] | 203dpi 🟡[22] |
| M2 자동 커터 | 있음 ✅[11] | 완전/부분 절단 ✅[14] | 완전 절단 ✅[17] | 완전/부분 ✅[18] | 있음 🟡[22] |
| M3 센서 / SW 조회 | 용지 부족(앞 배출 설정일 때만)·용지 없음·커버 열림 ✅[12] / DLE EOT ✅[10] | 용지 없음·용지 부족·커버 열림 ✅[15] / SW 조회 ❓ | 커버 열림·용지 입출력 ✅, 용지 부족은 옵션 ✅[17] / Status Monitor 도구 ✅[17] | 용지 부족·용지 없음 ✅, 커버 열림 미기재 ❓[18] / ❓ | ❓ (용지 걸림 감지만 옵션으로 확인 🟡) |
| M4 USB | USB+시리얼 ✅[13] | USB+시리얼 ✅[16] | USB ✅[17] | USB+시리얼 기본 ✅[18] | USB+RS232 🟡[22] |
| M5 무선 없는 SKU | C31CK01002 = USB+시리얼 ✅[13] | 무선 옵션 없음(이더넷만 옵션) ✅[16] | 무선 없음 ✅[17] | 무선 없음 ✅[18] | 무선 기재 없음 🟡 |
| M6 속도 | 250mm/s ✅[11] | 250mm/s ✅[14] | 250mm/s 초과 ✅[17] | 250mm/s ✅[18] | 24V에서 350mm/s 🟡[20] |
| M7 최대 롤 직경 | 83mm ✅[11] | 80/102/120/150mm 구성, 최대 150mm ✅[15] | 150mm, 옵션 홀더 쓰면 250mm ✅[17] | 기본 120mm, 옵션 200mm ✅[18] | 150mm 🟡[21] (2010년 자료) |
| M8 KC | ❓ | ❓ | ❓ | ❓ | ❓ |
| C1 헤드 / 커터 / MCBF | 150km / 150만 컷 / 6,500만 행 ✅[11][12] | 100km / 150만 컷 ✅[16] / MCBF ❓ | 200km / 100만 컷 ✅[17] / ❓ | ❓ (자료마다 100km·150km로 다름) / 200만 컷 / 6,000만 행 ✅[18] | 100km 🟡[22] / ❓ / ❓ |
| C2 크기·무게 | 127×127×131.2mm, 1.3kg ✅[13] | 롤 Ø80 기준 130×130×91mm, 0.7kg ✅[15] (다른 자료는 780g[16]) | 143.5×116×76.4mm, 0.8kg ✅[17] | 120mm 홀더 기준 127×145.5×85.4mm, 630g ✅[18] | 132×92×120mm 🟡[22] / 무게 ❓ |
| C3 용지 폭 | 80 / 58mm ✅[12] | 83/80/60/58mm ✅[14] | 50~82.5mm ✅[17] | 58/60/80/83mm ✅[18] | 60~86mm 🟡[21] |
| C4 ESC/POS / SDK | ESC/POS ✅[12] / SDK ❓ | "BXL/POS" 에뮬레이션(ESC/POS 명시 ❓) / Android·Windows·Linux SDK ✅[16] | ESC/POS 아님(CUSTOM/POS 방식) / Windows·Linux·Android·iOS 드라이버 ✅[17] | ESC/POS 🟡 / ❓ | ❓ / Windows·Linux CUPS 🟡[20] |
| C5 가격 | ❓ | 228,000원 (다나와 최저가, 조회 시점 불명) 🟡[35] | 국내 ❓ / 미국 623.99~754.99달러 🟡[38] | ❓ | ❓ |
| C6 A/S / 나라장터 | 한국엡손에서 이 모델을 파는지 ❓ / ❓ | 국내 제조사 / ❓ | ❓ / ❓ | ❓ / ❓ | ❓ / ❓ |
| C7 보안 | CVE-2026-23767 대상 목록에 없음 ✅[32] / 펌웨어 서명 ❓ | ❓ / ❓ | ❓ / ❓ | ❓ / ❓ | ❓ / ❓ |
| C8 장기보존 감열지 | ❓ | ❓ | ❓ | ❓ | ❓ |
| 판정 | 조건부 통과 (앞 배출로 설치해야 함) | 보류 (M3 SW 조회 ❓) | 보류 (M1 표기 해석 필요, 용지 부족 센서는 옵션) | 보류 (M3 커버 열림 ❓) | 보류 (M3 ❓, 대부분 🟡) |

### 형태 C: 프린터 일체형 단말
| 기준 | Sunmi T3 PRO MAX | Sunmi K2 | iMin D4 | iMin Swan 2 (80mm) | Epson TM-T88VI-DT2 |
|---|---|---|---|---|---|
| M1 해상도 | ❓ | ❓ | ❓ | ❓ | 180dpi ✅[29] |
| M2 자동 커터 | 있음 🟡[23][24] | 있음 ✅[26] | 있음 🟡[28] | 있음 ✅[27] | ❓ |
| M3 센서 | ❓ | ❓ | ❓ | ❓ | ❓ |
| M4 USB | 단말 내장이라 해당 없음. 외부 USB 포트 다수 🟡 | 해당 없음. USB-A 5개 ✅[44] | 해당 없음. USB 2.0 5개 🟡[28] | 해당 없음 | 해당 없음. USB 3.0 6개 등 ✅[30] |
| M5 무선 없는 SKU | Wi-Fi 6E·BT 5.2 기본 탑재, 무선 없는 SKU 찾지 못함 🟡[24] | Wi-Fi 기본 탑재 ✅[44] | Wi-Fi·BT 기본 탑재 🟡[28] | Wi-Fi 6 기본 탑재 🟡 | ❓ |
| M6 속도 | 250mm/s 🟡[23] | 250mm/s ✅[26] | 250mm/s 🟡[28] | 250mm/s ✅[27] | 350mm/s ✅[29] |
| M7 최대 롤 직경 | 80mm 🟡[23] | 80mm ✅[26] | 80mm 🟡[28] | 80mm ✅[27] | ❓ |
| M8 KC | ❓ | ❓ | ❓ | ❓ | ❓ |
| C1 헤드 / 커터 / MCBF | 150km 🟡[24] / ❓ / ❓ | ❓ | ❓ | ❓ | ❓ |
| C2 크기·무게 | 298×371.5×170mm, 3.3kg 🟡[23] | 벽걸이형 394×171×1017mm, 16.5kg ✅[44] | 382×195×407mm, 7kg 🟡[28] | 365×190×391mm 🟡 / 무게 ❓ | ❓ |
| C3 용지 폭 | 80mm 🟡 | 80mm (58mm 옵션) ✅[26] | 58 / 80mm 🟡 | 58 / 80mm ✅[27] | 80 / 58mm ✅[29] |
| C4 OS / SDK | Android 13 ✅[23] / ❓ | Android 7.1 ✅[44] / ❓ | Android 🟡 / ❓ | Android 13 🟡 / ❓ | Windows 10 IoT ✅[29] / ❓ |
| C5~C8 | ❓ | ❓ | ❓ | ❓ | ❓ |
| 판정 | 탈락 (M5) | 탈락 (M5) | 탈락 (M5) | 탈락 (M5) | 탈락 (M1) |

## 3. 탈락 사유
- Epson TM-T88VII: M1 미충족. 공식 사양서에 "Print Resolution 180 dpi"로 나옵니다[9].
- Epson TM-T88VI-DT2: M1 미충족. 기술문서에 180×180dpi로 나옵니다[29].
- Sunmi T3 PRO MAX, Sunmi K2, iMin D4, iMin Swan 2: M5 미충족. Wi-Fi(와 BT)가 기본으로 들어 있고 무선 없는 SKU를 찾지 못했습니다[24][44][28]. 제조사가 무선 없는 SKU를 확인해 주면 다시 검토할 수 있습니다. 그래도 M1·M3는 ❓로 남습니다.
- (사전 탈락) Sewoo SLK-TS400: M1 미충족(180dpi)이고, 용지 부족 센서도 사양에 없습니다[40].
- (사전 탈락) Bixolon SRP-350V: 180dpi입니다. 같은 계열의 203dpi 모델 SRP-352V를 대신 후보로 넣었습니다[5].

## 4. 감열식 외 대안
열전사·잉크젯 같은 다른 인쇄 방식이 이 용도에서 감열식보다 낫다는 근거는 찾지 못했습니다(❓). 대신 보존성은 프린터가 아니라 용지로 높일 수 있습니다.
- Koehler Blue4est: 화학 발색제를 쓰지 않는 감열지입니다. 제조사 자료에 따르면 최소 35년 동안 이미지가 바래지 않고, 일반 감열 POS 프린터와 호환됩니다. 다만 프린터 설정은 프린터 제조사 권장대로 맞춰야 합니다 🟡[41].
- 위 후보 중 Blue4est나 장기보존지를 공식 권장지 목록에 올린 모델은 찾지 못했습니다. 실제로 도입하려면 실물 출력 테스트로 농도와 QR 인식률을 확인해야 합니다.

## 5. 확인 못 한 것
- 전 후보 / M8 KC 인증번호: 국립전파연구원 적합성평가 검색(rra.go.kr)이나 소비자24에서 모델명으로 조회하면 됩니다. 판매 페이지에는 대부분 "판매 사이트 문의"로만 나옵니다. 빅솔론 번호는 MSIP-REM-BIK-… 형식인 사례가 있습니다[42].
- Bixolon SRP-352V·BK3-31 / M3 소프트웨어 상태 조회, ESC/POS 호환 범위: 빅솔론 국내 영업이나 기술지원에 명령어 매뉴얼(DLE EOT 지원 여부)을 요청하면 됩니다.
- Star TSP143IVUE / M3 용지 부족 센서: Star Micronics 기술지원이나 국내 대리점에 문의해야 합니다. 국내 대리점은 확인하지 못했습니다.
- Star SK1-311 / M3 커버 열림 센서, Hengstler X-80 / M3 전체: 각 제조사 기술지원에 문의하면 됩니다.
- Epson TM-m30III / M5: 일반 모델에 BT까지 없는지는 한국엡손에 확인해야 합니다. 국내에서 파는 TM-m30III-701/702가 각각 어떤 구성인지도 함께 물어보면 됩니다.
- Custom VKP80III / M1: "200dpi(8dots/mm)" 표기는 실제로는 약 203dpi와 같은 밀도입니다. 다만 조달 문구상 통과로 볼지는 발주처가 정해야 합니다.
- 전 후보 / C5 국내가, C6 나라장터 등록: 조달청 나라장터 종합쇼핑몰에서 검색하거나 한국엡손·빅솔론 B2B 영업에 견적을 요청하면 됩니다.
- 전 후보 / C7 펌웨어 서명 검증: 공개 자료에서 찾지 못했습니다. 각 제조사 보안 담당에 문의해야 합니다. 빅솔론은 취약점 공개 정책 페이지가 있습니다[45].
- 전 후보 / C8 장기보존 감열지 호환: 제조사에 공식 인증 용지 목록을 요청하면 됩니다.
- EU-m30 / SDK OS, 국내 판매 여부: 한국엡손에 문의하면 됩니다.
- 단종 여부: Epson 모델은 현행 판매 페이지가 있어 단종이 아닌 것으로 보입니다 🟡. 나머지는 제조사 확인이 필요합니다.

참고: CVE-2026-23767은 네트워크(9100 포트)로 받는 ESC/POS 명령에 인증이 없다는 문제입니다[31][32]. USB로만 연결하고 이더넷을 쓰지 않으면 이 경로는 막힙니다.

## 6. 출처
[1] https://mediaserver.goepson.com/ImConvServlet/imconv/a0aff6db0ad8ef460da07b3014c5a276ab34fd7c/original?assetDescr=TM-T20IV_Thermal_Printer_Specification_Sheet_CPD-65478.pdf — Epson TM-T20IV 사양서
[2] https://download4.epson.biz/sec_pubs/bs/pdf/TM-T20IV_trg_en_revD.pdf — TM-T20IV 기술참조문서(TRG) rev D
[3] https://files.support.epson.com/pdf/pos/bulk/tm-m30iii_trg_en_revb.pdf — TM-m30III TRG rev B
[4] https://mediaserver.goepson.com/ImConvServlet/imconv/430e3674d351b5c529e64b0c90ab1c1568ef528a/original?assetDescr=TM-m30III-Thermal-Receipt-Printer-Specification-Sheet-CPD-62919-Final.pdf — TM-m30III 사양서
[5] https://www.bixolon.com/pdf/BR_GUIDE_SEP24_KR_V1_Small.pdf — 빅솔론 제품 가이드(2024.09)
[6] https://www.pwks.de/website/downloads/srp-350-v-handbuch.pdf — SRP-350V/352V 사용자 매뉴얼(유통사가 올린 빅솔론 원본)
[7] https://www.bixolon.com/_upload/product/SS_SRP-350V_EN_JAN25_V1.pdf — SRP-350V 사양서(검색 결과 요약으로만 확인, 현재 404)
[8] https://starmicronics.com/product/tsp143iv-thermal-receipt-printer — Star TSP143IV 제품 페이지
[9] https://mediaserver.goepson.com/ImConvServlet/imconv/93938a326f949a1b2bc0a47bb18db8b1518999dd/original?assetDescr=OmniLink_TM-T88VII_Specification_Sheet_CPD-61180R1.pdf — TM-T88VII 사양서
[10] https://download4.epson.biz/sec_pubs/pos/reference_en/escpos/dle_eot.html — Epson ESC/POS DLE EOT(실시간 상태 전송) 명령 문서
[11] https://mediaserver.goepson.com/ImConvServlet/imconv/a49673bb7806264e89a488aca2ee5ef75d67ec57/original?assetDescr=EU-m30_Kiosk_Thermal_Receipt_Printer_Specification_Sheet_CPD-61326R1.pdf — EU-m30 사양서
[12] https://download4.epson.biz/sec_pubs/bs/pdf/EU-m30_dg_en_revD.pdf — EU-m30 개발자 가이드
[13] https://www.epson.com.my/For-Work/Printers/POS-Printers/Epson-EU-m30-Kiosk-POS-Receipt-Printer/p/C31CK01002 — Epson 말레이시아 EU-m30
[14] https://www.bixolon.com/_upload/manual/Manual_User_BK3-31_ENG_V1.15.pdf — BK3-31 매뉴얼
[15] https://www.bixolon.com/_upload/product/SS_KioskMechanism_EN_FEB25_V2.pdf — 빅솔론 키오스크 사양서
[16] https://bixoloneu.com/wp-content/uploads/2021/03/BR_BK3Series_EN_MAR21_V1.pdf — BK3 시리즈 브로셔
[17] https://www.custom.biz/en/products/kiosk-printers/vkp80iii — Custom VKP80III 기술 시트
[18] https://star-emea.com/products/sk1-311-series/ — Star EMEA SK1-311
[20] https://docs.rs-online.com/0155/0900766b814413d0.pdf — Hengstler eXtendo 매뉴얼
[21] https://www.payprint.it/en/printers/kiosk-printer-paper-width-80-mm/hengstler-extendo-x80-dettagli.html — X-80 유통사 페이지
[22] http://greentechvn.com/en/extendo-x-80-hengstler-extendo-x-80-thermal-printers-may-in-nhiet-hengstler-extendo-x-80-625986.html — X-80 유통사 페이지
[23] https://sunmi.com.hk/products/t3-pro/ — Sunmi T3 PRO
[24] https://blog.rospertech.com/t3-pro-vs-t3-pro-max-built-in-printer/ — T3 PRO와 PRO MAX 비교(비공식)
[26] https://file.cdn.sunmi.com/newebsite/products/k2/specs/k2.pdf — Sunmi K2 사양
[27] https://www.imin.com/product/swan-2-printer/ — iMin Swan 2
[28] https://www.iminpos.eu/imin-d4.html — iMin D4(유럽 유통사)
[29] https://download4.epson.biz/sec_pubs/bs/pdf/TM-T88VI-DT2_trg_en_revG.pdf — TM-T88VI-DT2 TRG
[30] https://epson.com/For-Work/Printers/POS/OmniLink-TM-T88VI-DT2-Thermal-POS-Printer-with-Integrated-PC/p/C31CH64A9671 — TM-T88VI-DT2 제품 페이지
[31] https://nvd.nist.gov/vuln/detail/CVE-2026-23767 — NVD CVE-2026-23767
[32] https://epson.com/Support/wa00977 — Epson POS 프린터 명령 실행 취약점 공지
[33] https://epson.com/support/wa00965 — Epson CVE-2025-35970 공지
[34] https://www.epson.co.kr/cs_as — 한국엡손 A/S 센터
[35] https://prod.danawa.com/info/?pcode=17580554&cate=11336903 — 다나와 BK3-31
[36] https://www.cdw.com/product/epson-tm-t20iv-receipt-printer-b-w-thermal-line/8304483 — CDW TM-T20IV
[37] https://www.shi.com/product/49703514/Epson-TM-T20IV-Receipt-printer — SHI TM-T20IV
[38] https://www.cdw.com/product/custom-vkp80iii-receipt-printer-b-w-thermal-transfer/8083983 — CDW VKP80III
[39] https://info.woojuoa.co.kr/products/printers/srp-s300ii/ — 우주사무기(빅솔론 서비스센터라고 표기)
[40] http://qr-sewoo.com/files/52f3e5ba-20e4-429f-92bd-6c89fe70c3cc/downloads/SEWOOSLK-TS400SeriesUSERMANUAL_ENG.pdf — SLK-TS400 매뉴얼
[41] https://b2dglobal.com/wp-content/uploads/2024/01/Blue4est_48_52_GB.pdf — Koehler Blue4est 데이터시트
[42] https://www.11st.co.kr/products/4668722446 — 11번가 SRP-330II(빅솔론 KC 번호 형식 사례)
[44] https://file.cdn.sunmi.com/newebsite/downloads/specs/en/k2.pdf — Sunmi K2 사양서(영문)
[45] https://bixoloneu.com/the-cyber-resilience-act/ — 빅솔론 EU 취약점 공개 정책

출처 번호 [19][25][43]은 쓰지 않았습니다.
