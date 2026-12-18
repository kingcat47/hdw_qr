# 투표소 QR 영수증 프린터·단말 조달 리서치

조사일: 2026-12-18 (KST) · 조사 범위: 한국 시장에서 실제 조달 가능한 현행 모델
신뢰도 표기: ✅확인(제조사 공식 사양서·공식 기관) / 🟡간접(비공식 출처·유사 모델·판매처 표기) / ❓확인 못 함(추측하지 않음)

---

## 1. 요약

1. **형태 A 추천: Epson TM-m30III (네트워크 모델 701/702)** — 203dpi·300mm/s·근접센서 표준·USB 표준·무선 미탑재 SKU·국내 KC(R-R-EKL-BE-M374B)까지 6개 필수 기준이 모두 국내에서 확인되는 유일한 조합.[5][6][7][8]
2. **형태 B 추천: BIXOLON BK3-31** — 203dpi·250mm/s·용지없음/부족/커버열림 센서 표준·USB+시리얼 표준·무선 옵션 없음·KC(R-R-WHSS-BK3-31)·국내 22.8만원.[19][20][21]
3. **형태 C: 통과 모델 없음** — 프린터 일체형 단말(선미 T3 PRO MAX·T2s·D3 MINI, 아임인 D4)은 전부 Wi-Fi/BT 기본 탑재로 M5에서 탈락하며, 프린터 해상도·근접센서 값 자체를 공개하지 않는다.[42][43][44][45]
4. 형태 C가 꼭 필요하면 "함체 + BK3-31" 형태 B 구성이 같은 기능(기표소 내 1매 출력)을 충족하므로, 형태 C를 억지로 통과시키지 말고 B로 설계하는 편이 안전하다.
5. 국내 유통 3인치 영수증 프린터의 다수가 180dpi(SRP-350plusIII, TM-T88VII, SLK-TS400, GIANT-100)여서 M1에서 먼저 탈락한다 — 모델명이 아니라 뒤에 붙은 숫자(350/352, 330/332, T88VII)까지 확인해야 한다.[1][2][9][30][51]

---

## 2. 후보 표

판정 규칙: M1~M6·M8 중 하나라도 **명시적으로 미충족**이면 탈락, 근거를 못 찾은 값은 ❓로 두고 "보류"로 표기했다(미확인을 탈락으로도 통과로도 쓰지 않았다). 가격은 2026-12-18 조회 기준이다.

### 2-1. 형태 A — 단독 영수증 프린터 + 단말 USB 연결

| 기준 | SRP-352V (BIXOLON) | TM-m30III 네트워크 (Epson) | TM-T20IV (Epson) | TSP143IV-UE (Star) |
|---|---|---|---|---|
| M1 해상도 | 203dpi ✅[2][3] | 203dpi ✅[5] | 203dpi ✅[36] | 203dpi ✅[33][34] |
| M2 자동 커터 | 자동커터 200만 컷 ✅[3] | 부분/완전 절단 선택 ✅[5] | 부분 절단 ✅[36][37] | 길로틴 부분 절단 ✅[33][34] |
| M3 센서(용지없음/부족/커버) | 용지없음·용지부족·커버열림 + VI센서 ✅[2] | 용지없음·커버열림·**근접센서 표준** ✅[5][6] | 용지없음·근접(메모리스위치로 활성, 수평설치만) ✅[36][37] | 용지없음·커버열림만 — **근접센서 없음** ❌[33][34] |
| M4 유선 USB | USB 2.0 FS 표준 ✅[2][3] | USB-A/B/C 표준 ✅[5] | USB Type-B 표준 ✅[36] | USB-C/A 표준 ✅[33] |
| M5 무선 미탑재 SKU | 무선은 옵션(WLAN/BT 별도) ✅[2] | 네트워크 모델(701/702)은 무선 없음, Wi-Fi는 옵션 동글로만 ✅[5][7] | 표준 모델 무선 없음, Wi-Fi는 OT-WL06 동글 옵션 ✅[36] | UE 모델 무선 없음(UEWB는 WLAN+BT 탑재) ✅[33][34] |
| M6 속도 | 270mm/s ✅[2][3] | 300mm/s ✅[5] | 250mm/s ✅[36] | 250mm/s ✅[33] |
| M7 롤 최대 직경 | 83mm ✅[2] | 83mm ✅[5] | 83mm ✅[36] | 83mm ✅[33] |
| M8 KC 인증 | R-R-BIK-SRP-350V (파생모델 SRP-352V) ✅[4] | R-R-EKL-BE-M374B ✅[8] | ❓ 국내 등록·유통 확인 못 함 | ❓ 국내 등록 확인 못 함 |
| C1 내구성 | 헤드 150km·커터 200만 컷 ✅[3], MCBF ❓ | 헤드/커터/MCBF ❓ (스펙시트 미기재) | 헤드/커터/MCBF ❓ | 커터 200만 컷 ✅[35], 헤드·MCBF ❓ |
| C2 크기·무게 | 145×200×146mm / 1.56kg ✅[2] | 127×127×127mm / 1.3kg 🟡[41] | ❓ | 140×169×123mm / 1.3kg ✅[33][34] |
| C3 용지 폭 | 80mm(58mm 파티션 옵션) ✅[2] | 80 / 58mm ✅[5] | 80 / 58mm ✅[36] | 80 / 58mm(가이드) ✅[33] |
| C4 개발 | BXL/POS(ESC/POS 계열) 🟡[2], Windows/OPOS/JPOS/CUPS ✅[2], Android/iOS SDK ❓ | ESC/POS·ePOS-Print ✅[5][6], ePOS SDK iOS/Android/Windows ✅[5] | ESC/POS ✅[36], ePOS SDK ❓ | StarPRNT(자사 명령), ESC/POS 비표준 🟡[34], SDK iOS/Android/Windows ✅[35] |
| C5 가격(국내) | 국내 신품 판매처 ❓, 해외 €164.02(VAT포함) 🟡[17] (참고: 180dpi SRP-350V 국내 171,700~187,000원[15][16]) | 352,000원(솔바텍/코스모스몰) ✅[40], 다나와 최저가 일시품절 🟡[41] | ❓ | ❓ |
| C6 국내 A/S·유통 | 에버린트 080-218-8080 ✅[14], 우주사무기 공식 서비스센터 ✅[18], 나라장터 ❓ | 한국엡손(주) KC·국내 유통 ✅[7][8], 나라장터 ❓ | ❓ | ❓ |
| C7 보안 | 공개 CVE 0건 ✅[48], 취약점 신고정책 공개 ✅[47], 펌웨어 서명검증 ❓ | CVE-2025-66635 영향모델·수정펌웨어 배포 ✅[11][12], ESC/POS/TCP9100 무인증 설계 공개 ✅[13] | Epson 공통 CVE(T20IV도 영향목록) ✅[13] | ❓ |
| C8 장기보존 감열지 | 지정 감열지 목록만 공개(TF50KS-E 등) 🟡[50], 장기보존 등급 호환 ❓ | Epson 지정지 목록 🟡[9], 장기보존 등급 호환 ❓ | ❓ | ❓ |
| **판정** | **통과** (M1~M6·M8 충족, 단 국내 신품 재고·가격 미확인) | **통과** (전 항목 국내 확인) | **보류** (스펙은 충족, 국내 유통·KC 미확인) | **탈락(M3)** |

> M6 주의: 제조사 TRG는 **2차원 심볼·래더 바코드 인쇄 시 최대 100mm/s**, 래스터(멀티톤) 그래픽은 70mm/s로 제한된다고 명시한다[9][10][36][37]. 즉 "150mm/s 이상"은 텍스트 기준이며, QR을 이미지로 보내면 100mm짜리 영수증 1장에 1.4~2초가 걸릴 수 있다. BIXOLON은 이러한 2D 인쇄 속도 제한을 공개하지 않았다(❓).

### 2-2. 형태 B — 키오스크 함체 내장형 프린터 모듈

| 기준 | BK3-31 (BIXOLON) | BK5-31 (BIXOLON) | EU-m30 (Epson) | VKP80III (Custom) |
|---|---|---|---|---|
| M1 해상도 | 203dpi ✅[19] | 203dpi ✅[22][23] | 203dpi ✅[25][26] | 203dpi ✅[28][29] |
| M2 자동 커터 | 자동커터 내장 ✅[19] | 완전 절단 ✅[23] | 자동커터 150만 컷 ✅[25] | 완전 절단, 100만 컷 ✅[28][29] |
| M3 센서 | 용지없음·커버열림·**근접(다단)**·블랙마크 ✅[19] | 용지없음·커버열림·**근접**·블랙마크·갭 ✅[22][23] | 용지없음·**근접** ✅[25][26] | 용지없음·커버열림·**근접은 옵션(외부 롤홀더 조건)** ❌[28][29] |
| M4 유선 USB | USB 2.0 FS + 시리얼 표준 ✅[19] | USB 2.0 FS + 시리얼 표준 ✅[22][23] | USB + 시리얼 ✅[25] | USB + RS-232 ✅[28] |
| M5 무선 미탑재 SKU | 무선 옵션 자체 없음(이더넷까지 유선) ✅[19] | 무선 옵션 없음 ✅[22] | 무선 옵션 없음 ✅[25] | 무선 옵션 없음(ETH까지 유선) ✅[28][29] |
| M6 속도 | 250mm/s ✅[19] | 150mm/s (경계값 충족) ✅[22] | 250mm/s ✅[25] | 250mm/s 초과 ✅[28] |
| M7 롤 최대 직경 | 150mm (80/102/120/150) ✅[19] | 150mm (130/150) ✅[22] | 83mm ✅[25] | 180mm(옵션 롤홀더 250mm) ✅[28] |
| M8 KC 인증 | R-R-WHSS-BK3-31 ✅[20] | ❓ 확인 못 함 | **국내 적합성평가 등록 검색 결과 0건** (2018-01-01~2021-07-14, 2021-12-19~2026-12-18) ❌[27] | ❓ 확인 못 함 |
| C1 내구성 | 헤드·커터 수명 ❓ (스펙시트 미기재) | 헤드 50km, 커터 30만 컷(티켓)/150만 컷(라벨) ✅[23] | 헤드 150km·커터 150만 컷·MCBF 6,500만 라인 ✅[25] | 헤드 200km·커터 100만 컷·MTBF 45만 시간 ✅[29] |
| C2 크기·무게 | 130×130×91mm(Φ80롤) / 0.7kg ✅[19] | 130×181×123mm(Φ130) / 780g ✅[22][23] | 127×131.2×127mm / 1.3kg ✅[25] | 143.5×116×76.4mm / 0.8kg ✅[28] |
| C3 용지 폭 | 83/80/60/58/20mm ✅[19] | 83/80/60/58/20mm ✅[22] | 80 / 58mm ✅[25] | 50~82.5mm 가변 ✅[28] |
| C4 개발 | BXL/POS 🟡, Windows/OPOS/CUPS 드라이버 ✅, Android/Windows/Linux SDK ✅[19] | BXL/POS 🟡, Android/Windows/Linux SDK ✅[22][18] | ESC/POS ✅, OPOS/JavaPOS/Android SDK ✅[25][26] | CUSTOM/POS(ESC/POS 계열 아님) 🟡, Windows/Linux/OPOS/Android/iOS 드라이버 ✅[28] |
| C5 가격(국내) | 228,000원 ✅[21] | 332,500원 🟡[24] | ❓ (국내 유통 없음) | ❓ |
| C6 국내 A/S·유통 | KC 등록 수입사 더블에이치솔루션 ✅[20], 국내 판매·빅솔론 A/S ✅[21], 나라장터 ❓ | 국내 판매처 유통 ✅[24], KC·A/S 주체 ❓, 나라장터 ❓ | 국내 정식 유통·KC 없음 ❌[27] | 국내 총판·A/S ❓ |
| C7 보안 | 공개 CVE 0건 ✅[48], 신고정책 공개 ✅[47] | 동일(빅솔론 공통) ✅[47][48] | Epson 공통 CVE(WebConfig 계열), EU-m30은 영향목록 미기재 🟡[11][12] | ❓ |
| C8 장기보존 감열지 | 지정 감열지 목록 공개 🟡[19], 장기보존 등급 ❓ | 지정 감열지 목록(TF50KS-E 등) ✅[23], 장기보존 등급 ❓ | Epson 지정지 🟡[9], 장기보존 등급 ❓ | 60~110g/㎡·두께 60~110µm 범위로 폭넓게 수용 ✅[28], 장기보존 등급 ❓ |
| **판정** | **통과** | **보류(M8 미확인)** | **탈락(M8)** | **탈락(M3)** |

### 2-3. 형태 C — 프린터 일체형 단말

| 기준 | T3 PRO MAX (Sunmi) | T2s (Sunmi) | D3 MINI 80mm (Sunmi) | D4-503 (iMin) |
|---|---|---|---|---|
| M1 해상도 | ❓ (프린터 dpi 미공개) | ❓ | ❓ | ❓ |
| M2 자동 커터 | 자동커터 탑재 ✅[42] | 자동커터 탑재 ✅[43] | 자동커터 탑재 ✅[43] | 자동커터 탑재 ✅[44][45] |
| M3 센서 | ❓ (용지없음/부족/커버 조회 API 미공개) | ❓ | ❓ | ❓ |
| M4 유선 USB | 외장 USB-A 포트 O, **내장 프린터는 내부 인터페이스** 🟡[42] | 동일 🟡[43] | 동일 🟡[43] | 동일 🟡[44] |
| M5 무선 미탑재 SKU | **Wi-Fi 6E + BT 5.2 기본** ❌[42] | **Wi-Fi 2.4/5GHz + BT 기본** ❌[43] | **Wi-Fi 기본** ❌[43] | **Wi-Fi 802.11ac + BT 5.0 기본** ❌[44][45] |
| M6 속도 | 250mm/s ✅[42] | 250mm/s ✅[43] | 250mm/s ✅[43] | 250mm/s ✅[44] |
| M7 롤 최대 직경 | 80mm ✅[42] | 80mm ✅[43] | 60mm ✅[43] | 80mm ✅[44] |
| M8 KC 인증 | ❓ (모델명 부분일치로 식별 불가) | ❓ | ❓ | ❓ (참고: 선미 제조 토스터미널2는 R-R-Tp0-PLT20WH로 등록[56]) |
| C1 내구성 | 프린터 수명 150km ✅[42], 커터 수명 ❓ | ❓ | 수명 150km(80mm) ✅[43] | ❓ |
| C2 크기·무게 | 390×371.5×200mm / 5.5kg ✅[42] | ❓ | 250×231×108mm / 1.4kg ✅[43] | 382×195×407mm / 7kg ✅[44] |
| C3 용지 폭 | 80mm ✅[42] | 80mm ✅[43] | 80mm ✅[43] | 58 / 80mm ✅[44] |
| C4 개발 | Android(SUNMI OS) 전용 SDK 🟡[42] | Android 전용 🟡[43] | Android 전용 🟡[43] | Android(iMin UI) 전용 🟡[44] |
| C5 가격(국내) | ❓ | ❓ (중고 15만원대만 확인[42_r]) | ❓ | ❓ |
| C6 국내 A/S·유통 | 선미 한국사무소 개소(2026-07) ✅[42_s], 나라장터 ❓ | ❓ | ❓ | ❓ |
| C7 보안 | ❓ (Android 기반, 단말 보안문서 미공개) | ❓ | ❓ | ❓ |
| C8 장기보존 감열지 | ❓ | ❓ | ❓ | ❓ |
| **판정** | **탈락(M5)** | **탈락(M5)** | **탈락(M5)** | **탈락(M5)** |

> 형태 C 참고: Sunmi "T3 PRO"·"D3 PRO"는 **프린터가 없는 단말**이라 애초에 형태 C 후보가 아니다(프린터 일체형은 T3 PRO MAX·D3 MINI·T2s)[42][43][46]. 이름이 비슷한 PRO/MAX를 혼동하면 안 된다.

---

## 3. 탈락 사유

**형태 A/B/C 표 안의 탈락**
- Star TSP143IV-UE: 근접센서(near-end) 없음 — 센서는 용지없음·커버열림·헤드온도·커터홈만 공개[33][34]. M3 미충족.
- Epson EU-m30: 국립전파연구원 적합성평가 등록 0건(2018~2026 두 구간 검색) — 국내 KC 미보유·국내 정식 유통 없음[27]. M8 미충족.
- Custom VKP80III: 근접센서가 **옵션**(외부 롤홀더 장착 시)이라 기본 구성으로는 용지 부족을 조회할 수 없음[28][29]. M3 미충족.
- Sunmi T3 PRO MAX / T2s / D3 MINI, iMin D4: Wi-Fi·BT 기본 탑재, 무선 없는 SKU 없음[42][43][44][45]. M5 미충족.

**조사 팁의 예시 모델 중 검토 후 제외(모델명 혼동 방지용)**
- BIXOLON **SRP-350plusIII**: 180dpi(203dpi는 형제 모델 SRP-352plusIII) — M1 미충족[1].
- BIXOLON **SRP-350V**: 180dpi(203dpi는 SRP-352V) — M1 미충족[2][3][18].
- BIXOLON **SRP-Q300/Q302**: 센서가 용지없음·커버열림뿐, 근접센서 없음 — M3 미충족[49].
- BIXOLON **SRP-330II/332II**: 센서가 용지없음·커버열림뿐(M3 미충족)이며 **2024년 7월 단종**, 후속 SRP-330III[50].
- Epson **TM-T88VII**: 180dpi — M1 미충족(속도 500mm/s·커터 300만 컷·헤드 200km로 C1은 우수)[9][10].
- Epson **TM-T20III**: 203dpi·근접센서로 스펙은 통과하나 **단종**(Epson US 단종 표기, 후속 TM-T20IV)[38] → 후보 표에는 후속 모델 TM-T20IV를 넣었다.
- Sewoo **SLK-TS400**: 180dpi·220mm/s, 센서는 용지없음·커버열림 — M1·M3 미충족[30][53].
- Sewoo **SLK-TE202II**: 203dpi 옵션·용지부족(Paper Low) 센서는 있으나[31][32], 국내 유통 SKU가 180dpi로 표기되고 KC 인증번호를 확인하지 못해 후보 표에서 제외(M1·M8 미확인).
- SAM4S **GIANT-100**: 180dpi(용지부족 센서는 옵션) — M1 미충족[51].
- Sunmi **T3 PRO / D3 PRO**: 프린터 미탑재 단말[42][46] — 형태 C 후보 아님.

---

## 4. 감열식 외 대안

1. **열전사(Thermal Transfer) 방식**: 리본을 써서 보존성이 감열보다 훨씬 좋지만, 기표소처럼 좁고 무인인 공간에서는 리본 교체·소모품 관리·장비 부피가 문제가 된다. 이번 조사에서 **80mm 영수증 롤 + 자동커터 + 근접센서를 갖춘 소형 열전사 영수증기는 확인하지 못했다(❓)**. 검토하려면 Zebra·BIXOLON 라벨 프린터 라인에 커터를 붙이는 별도 견적이 필요하다.
2. **감열지 등급 상향(가장 현실적)**: 같은 감열 프린터로도 용지를 바꾸면 보존 기간이 크게 늘어난다 — 쾰러(Koehler) 감열지는 인쇄 후 10년 판독, 현색제를 쓰지 않는 쾰러 Blue4est는 35년 이상, 미쓰비시하이텍 thermoscript PURE는 최적 보관 시 40년 수준으로 안내된다[52]. 단, 이는 용지 원단 기준이며 BIXOLON·Epson의 **권장 용지 목록에는 이런 장기보존 등급이 들어 있지 않다**[19][23][50] → 프린터 제조사에 "권장지 외 사용 시 TPH 보증"을 서면 확인해야 한다.
3. **전자적 대체(인쇄 실패 대비)**: 투표 요청은 나갔는데 출력만 실패하는 경우를 막기 위해 화면 QR·모바일 전송을 2차 경로로 두고, 프린터 Status로 용지없음/부족/커버열림을 받아 재출력·관리자 호출 흐름을 설계하는 편이 종이 단가를 올리는 것보다 효과적이다(프린터 센서 항목이 M3인 이유이기도 하다).

---

## 4-1. 조달 실행 시 확인할 것(권고)

- **형태 A**: TM-m30III는 국내 SKU가 4종(701/702 네트워크, 741/742 블루투스)이므로 **701/702만 발주**해야 M5가 유지된다[7]. SRP-352V는 국내 판매처가 확인되지 않아 빅솔론(에버린트 080-218-8080)에 203dpi 사양 견적을 요청해야 한다[14][18].
- **형태 B**: BK3-31은 228,000원에 국내 재고가 있고, KC 등록 수입사가 더블에이치솔루션으로 확인된다[20][21]. BK5-31은 332,500원이지만 KC 등록 주체가 확인되지 않았다[24].
- 두 형태 모두 **나라장터(종합쇼핑몰·디지털서비스몰) 등록 여부는 확인하지 못했다** → 조달청 등록은 별도 확인 필요(5절).

---

## 5. 확인 못 한 것

| 모델 | 기준 | 문의처 |
|---|---|---|
| SRP-352V | 국내 신품 가격·재고, MCBF, Android/iOS SDK, 장기보존 감열지 호환 | (주)빅솔론 / 에버린트(주) 080-218-8080[14] |
| TM-m30III | 헤드 수명·커터 수명·MCBF, 장기보존 감열지 호환 | 한국엡손(주) POS 사업부 |
| TM-T20IV | 국내 판매·KC 등록, 크기·무게, 내구성 값 | 한국엡손(주) (Epson Korea POS 라인업에 미표기)[7] |
| TSP143IV-UE | 국내 가격·유통·A/S·KC, 공개 CVE, 장기보존지 호환 | Star Micronics 국내 총판 |
| BK5-31 | KC 인증번호 | 빅솔론 고객지원 |
| BK3-31 | 헤드·커터 수명(스펙시트 미기재) | 빅솔론 기술지원 |
| EU-m30 | (국내 KC·유통 없음이 확인되어 탈락 판정) | 한국엡손(주) |
| VKP80III | 국내 총판·KC, 근접센서 옵션 단독 구매 가능 여부 | Custom S.p.A. / 국내 대리점 |
| 선미 T3 PRO MAX·T2s·D3 MINI, iMin D4 | 프린터 해상도(dpi), 근접센서 조회 API, KC 인증번호, 국내 가격·A/S | 선미테크놀로지 한국사무소[42_s] / iMin 국내 총판 |
| 전 모델 공통 | 나라장터(종합쇼핑몰·디지털서비스몰) 등록 여부 | 조달청 / 각 제조사 조달 담당 |
| 전 모델 공통 | 펌웨어 서명 검증 여부(BIXOLON·Epson 모두 공개 문서 없음) | 각 제조사 PSIRT (BIXOLON: psirt@bixolon.com[47]) |

---

## 6. 출처

[1] https://bixoloneu.com/wp-content/uploads/2025/04/SS_SRP-350plusIII_EN_JAN25_V1.pdf — BIXOLON SRP-350plusIII 스펙시트 (180dpi/203dpi는 SRP-352plusIII, 센서 Paper End/Near End/Cover Open)
[2] https://bixoloneu.com/wp-content/uploads/2025/04/SS_SRP-350V_EN_JAN25_V1.pdf — BIXOLON SRP-350V 스펙시트 (SRP-350V 180dpi·300mm/s, SRP-352V 203dpi·270mm/s, USB 표준·WLAN/BT 옵션, 83mm 롤, 145×200×146mm/1.56kg)
[3] https://www.bixolon.com/_upload/manual/Manual_User_SRP-350352V_KOR_V1.01.pdf — BIXOLON SRP-350V/352V 사용자 매뉴얼 (203dpi, 커터 200만 컷, 헤드 150km, USB/이더넷/시리얼)
[4] https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=202217210000218045 — 국립전파연구원 적합성평가: 주식회사 빅솔론, 모델 SRP-350V, 파생모델 SRP-352V, 인증번호 R-R-BIK-SRP-350V (2022-07-15)
[5] https://mediaserver.goepson.com/ImConvServlet/imconv/430e3674d351b5c529e64b0c90ab1c1568ef528a/original?assetDescr=TM-m30III-Thermal-Receipt-Printer-Specification-Sheet-CPD-62919-Final.pdf — Epson TM-m30III 스펙시트 (203dpi/300mm/s, 부분·완전 절단, Paper End·Cover Open·Near-End Sensor, USB-A/B/C+Ethernet 표준)
[6] https://files.support.epson.com/pdf/pos/bulk/tm-m30iii_trg_en_revb.pdf — Epson TM-m30III Technical Reference Guide (근접 검출기 표준, 모델별 무선 유무)
[7] https://www.epson.co.kr/비즈니스용-제품/POS-프린터/c/b85 — Epson Korea POS 프린터 라인업 (TM-m30III-701/702 네트워크, 741/742 블루투스)
[8] https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=202217210000246517 — RRA 적합성평가: 한국엡손(주), 모델 M374B(TM-m30III), 인증번호 R-R-EKL-BE-M374B (2022-08-16)
[9] https://files.support.epson.com/pdf/pos/bulk/tm-t88vii_trg_en_reva.pdf — Epson TM-T88VII TRG (180dpi, 500mm/s, 2D 심볼 100mm/s·래스터 70mm/s 제한)
[10] https://mediaserver.goepson.com/ImConvServlet/imconv/12096d662aa335ed971be199dc7d6665655735d5/original?assetDescr=TM-T88VII+March+2025+copy.pdf — Epson TM-T88VII 스펙(2025-03) (180dpi, 커터 300만 컷, 헤드 200km, MCBF 7,000만 라인, 145×195×148mm/1.7kg)
[11] https://epson.com/support/epson-security-notifications — Epson 보안 공지 목록 (CVE-2025-66635, CVE-2025-35970, CVE-2024-47295, CVE-2017-6443 등)
[12] https://www.epson.com.au/Common/Downloads/security/Affected-Products-Action-and-Firmware_POS.pdf — Epson POS 프린터 취약점 영향/대응 목록 (TM-m30III 포함, 수정 펌웨어)
[13] https://epson.com/support/command-execution-pos-network-printers-vulnerability — Epson POS 네트워크 프린터 명령 실행 취약점 공지 (ESC/POS·TCP9100 무인증, 영향모델에 TM-m30III·TM-T88VII·TM-T20IV 포함)
[14] https://iposmall.com/goods/goods_view.php?goodsNo=1000001575 — 아이포스몰 SRP-350V 상품정보 (인증번호 BIK-SRP-350V, A/S 에버린트(주) 080-218-8080, 187,000원)
[15] https://www.compuzone.co.kr/product/product_detail.htm?ProductNo=1350021 — 컴퓨존 SRP-350V (시리얼 180,000원 / 이더넷 309,000원)
[16] https://www.imarket.co.kr/p/G10061298 — 아이마켓 SRP-350V 시리얼 171,700원
[17] https://industry-electronics.de/bixolon/srp-352vk-beg-352v-usb-vi-sensor-lieske_1310040.htm — SRP-352VK/BEG(SRP-352V) 164.02 EUR(VAT 포함)
[18] https://info.woojuoa.co.kr/products/printers/srp-350v/ — 우주사무기 SRP-350V/352V 사양·빅솔론 공식 서비스센터 안내
[19] https://bixolonusa.com/wp-content/uploads/2022/10/BR_BK3-31-Series_EN_AUG22_V1.pdf (요약: https://www.bixolon.com/product_view.php?idx=181) — BIXOLON BK3-31 스펙시트 (203dpi/250mm/s, Paper End·Cover Open·Near End·Black Mark, USB+Serial 표준·Ethernet 옵션, 700g)
[20] https://www.rra.go.kr/ko/license/A_b_popup.do?app_no=202617210000342192 — RRA 적합성평가: 더블에이치솔루션, 모델 BK3-31, 인증번호 R-R-WHSS-BK3-31 (2026-09-03, 제조자 (주)빅솔론)
[21] https://price.enuri.com/catalog/98481655 — 에누리 빅솔론 BK3-31 최저가 228,000원(2026-12-18 갱신)
[22] https://www.bluestarinc.com/hubfs/BR_BK5-31_EN_DEC23_V1.pdf — BIXOLON BK5-31 스펙시트 (203dpi/150mm/s, Near End·Black Mark·Gap 센서, USB+Serial, 780g)
[23] https://www.bixolon.com/_upload/manual/Manual_User_BK5-31_KOR_V1.03.pdf — BIXOLON BK5-31 사용자 매뉴얼 (완전 절단, 헤드 50km, 커터 30만/150만 컷, 권장 감열지 목록)
[24] https://price.enuri.com/catalog/98481655 — 에누리 BK5-31 332,500원(같은 가격비교 페이지)
[25] https://mediaserver.goepson.com/ImConvServlet/imconv/723eb0fdb67afcd81e6a4097766298f2979b5f3e/original?assetDescr=EU-m30_Kiosk_Thermal_Receipt_Printer_Specification_Sheet_CPD-61326_Final.pdf — Epson EU-m30 스펙시트 (203dpi/250mm/s, Near-End Sensor, USB+Serial, 150km/150만 컷/6,500만 라인)
[26] https://download.epson.com.sg/brochure/POS/POS%20EU-m30%20Bro4pp%200126.pdf — Epson EU-m30 브로셔(2026-02) (센서 Paper End·Paper Near End, 127×131.2×127mm/1.3kg)
[27] https://www.rra.go.kr/ko/license/A_c_search.do — 국립전파연구원 적합성평가 현황 검색: 모델명 "EU-m30" 결과 0건 (2018-01-01~2021-07-14 / 2021-12-19~2026-12-18 두 구간)
[28] https://www.custom.biz/en/products/kiosk-printers/vkp80iii — Custom VKP80III 기술시트 (200dpi, >250mm/s, 완전 절단, "low paper sensor (optional)", RS232/USB/Ethernet, 143.5×116×76.4mm/0.8kg)
[29] https://www.bluestarinc.com/hubfs/00_BlueStar%20Microsite%20Files/Custom/pdf/VKP80III-datasheet.pdf — VKP80III 데이터시트 (헤드 200km, 커터 100만 컷, MTBF 45만 시간, 근접센서는 외부 롤홀더 조건)
[30] http://qr-sewoo.com/files/702aa472-3fff-4a80-a6e1-5f1582e1e12f/downloads/SEWOO_SLK-TS400_Series_USERS_MANUAL_KOR_202508.pdf — Sewoo SLK-TS400 사용설명서 (180dpi, 220mm/s, 센서 Paper end·Cover open)
[31] http://qr-sewoo.com/product/slk-te202ii-eng — Sewoo SLK-TE202II 제품 페이지 (180dpi/203dpi)
[32] http://qr-sewoo.com/files/3bdbf716-d19a-493d-aec0-14cc36766b5e/downloads/SEWOO_SLK-TL20X_Series_USERS_MANUAL_ENG.pdf — Sewoo SLK-TL20X/TE202II 매뉴얼 (USB Type-B 커넥터 표준, Paper near end 표시, 9핀 시리얼)
[33] https://star-m.jp/eng/products/s_print/tsp100iv/index.html — Star TSP100IV/TSP143IV-UE 사양 (203dpi, 250mm/s, 센서 Paper End·Cover Open, 140×169×123mm/1.3kg, UE=무선 없음/UEWB=WLAN+BT)
[34] https://www.starasia.com/Download/Manual/tsp100iv_spc_en.pdf — TSP100IV General Specification (센서: 헤드온도·보드온도·용지없음·커버열림·커터홈 — 근접센서 없음, StarPRNT)
[35] https://starmicronics.com/product/tsp143iv-thermal-receipt-printer — Star TSP143IV 제품 사양 (커터 200만 컷, Windows/iOS/Android 지원)
[36] https://mediaserver.goepson.com/ImConvServlet/imconv/a0aff6db0ad8ef460da07b3014c5a276ab34fd7c/original?assetDescr=TM-T20IV_Thermal_Printer_Specification_Sheet_CPD-65478.pdf — Epson TM-T20IV 스펙시트 (203dpi/250mm/s, USB+Serial / USB+Serial+Ethernet, Wi-Fi는 OT-WL06 옵션, 83mm 롤)
[37] https://cdn.cs.1worldsync.com/3b/bd/3bbd828c-5fe6-4565-8d9d-ebf96ca64624.pdf — Epson TM-T20IV Technical Reference Guide (근접 검출은 메모리스위치로 활성, 수평 설치 한정, 2D 심볼 100mm/s 제한)
[38] https://epson.com/For-Work/Printers/POS/TM-T20III-Thermal-Receipt-Printer/p/C31CH51A9972 — Epson TM-T20III 제품 페이지 (Discontinued 표기)
[39] https://prod.danawa.com/info/?pcode=18148463 — 다나와 Epson TM-T88VII 최저가 281,670원 (2026-12-16 갱신)
[40] https://www.cosmosmall.co.kr/shop.php?g_code=20200408141312337&goPage=GoodDetail — 코스모스몰(솔바텍) Epson TM-M30III 352,000원
[41] https://prod.danawa.com/info/?pcode=68242346 — 다나와 Epson TM-M30III (203dpi/300mm/s, 127×127×127mm·1.3kg, 일시품절)
[42] https://www.sunmi.com/en/t3-pro-series/ , https://sunmi.com.hk/eng/products/sunmi-t3-pro/ — SUNMI T3 PRO / T3 PRO MAX 공식 사양 (T3 PRO는 프린터 없음, T3 PRO MAX는 80mm·250mm/s·자동커터·수명 150km, Wi-Fi 6E+BT 5.2 기본, 5.5kg)
[42_r] https://web.joongna.com/product/231285154 — 중고나라 선미 T2s LITE 세트 150,000원(중고, 참고용)
[42_s] https://www.g-enews.com/article/Global-Biz/2026/07/2026071007413276052bd56fbc3c_1 — 글로벌이코노믹: 선미테크놀로지 서울 사무소·쇼룸 개소(2026-07)
[43] https://file.cdn.sunmi.com/newebsite/support/material/data/desktop-en-new.pdf — SUNMI 데스크톱 카탈로그(2024) (T2s: 80mm·250mm/s·자동커터·φ80롤, Wi-Fi 2.4/5GHz+BT 기본 / D3 MINI 80mm: 250mm/s·자동커터·수명 150km·φ60롤·1.4kg·250×231×108mm)
[44] https://www.iminpos.eu/imin-d4.html — iMin D4/D4 PRO 사양 (58/80mm 프린터 250mm/s·자동커터, Wi-Fi 802.11ac+BT 5.0 기본, 382×195×407mm·7kg)
[45] https://www.iminpos.eu/assets/files/D4-Brochure.pdf — iMin D4 브로셔 (프린터: 250mm/s, 자동커터, 58/80mm·φ80, Wi-Fi/BT 기본)
[46] https://file.cdn.sunmi.com/newebsite/products/d3-pro/spec/d3-pro-en-new.pdf — SUNMI D3 PRO 사양 (프린터 항목 없음 = 미탑재)
[47] https://www.bixolon.com/cra.php — BIXOLON Cyber Resilience Act·취약점 신고 정책 (2026-09-11 개정, psirt@bixolon.com)
[48] https://bugbounty.fyi/programs/bixolon-com — BIXOLON 공개 CVE 0건(NVD 매칭 기준, 2026-12-17 확인)
[49] https://bixoloneu.com/wp-content/uploads/2025/04/SS_SRP-Q300Series_EN_FEB25_V2.pdf — BIXOLON SRP-Q300 시리즈 스펙시트 (센서 Paper End·Cover Open만, 220mm/s, SRP-Q302 203dpi)
[50] https://www.bixolon.com/product_view.php?idx=150 — BIXOLON SRP-330II 제품 페이지 (센서 Paper End·Cover Open, 2024년 7월 단종·후속 SRP-330III) 및 사용자 매뉴얼 권장 감열지 목록
[51] https://sam4s.com/kor/products/KCA04-3 — SAM4S GIANT-100 사양 (180dpi, 250mm/s, 용지 부족 감지 센서 "옵션")
[52] https://info.woojuoa.co.kr/column/thermal-label-storage-life/ — 우주사무기: 감열지 보관 기간 (쾰러 10년, Blue4est 35년, 미쓰비시 thermoscript 10~40년)
[53] https://prod.danawa.com/vssearch/?productCodes=18638054 — 다나와 Sewoo SLK-TS400 (180dpi, 220mm/s, 자동컷팅)
[54] https://www.zebra.com/kr/ko/products/spec-sheets/supplies/receipts/z-select-4000d-3-2-mil-receipt.html — Zebra Z-Select 4000D (최적 보관 시 최대 25년 판독)
[55] https://www.hansolpaper.co.kr/product/paper4 — 한솔제지 감열지 라인업 (POS/티켓용 SF·HS·Pro 등, 고보존 등급 표기)
[56] https://www.rra.go.kr/ko/license/A_b_popup_keyno.do?key_no=R-R-Tp0-PLT20WH — RRA 적합성평가: 토스플레이스(주), 기기명 Toss Terminal 2, 모델 PLT20WH, 인증번호 R-R-Tp0-PLT20WH, 제조자 Shanghai SUNMI Technology (2025-10-24)
