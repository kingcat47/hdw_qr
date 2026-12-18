// 슬라이드 전용 문구. 보고서 개조식(결론 먼저, 한 줄 한 내용, 명사형·~함/~임 종결, 숫자 앞세우기)으로 통일.

export const pickText: Record<string, { pros: string[]; cons: string[] }> = {
  "bk3-31": {
    pros: [
      "조사 5건 전원 후보 선정, 필수 기준 8개 전 항목 충족",
      "무선 옵션 부재 (USB·시리얼 유선 연결)",
      "최대 롤 지름 150mm, 후보 중 최대",
      "국내 최저가 228,000원",
    ],
    cons: [
      "KC 명의가 빅솔론 아닌 판매사(더블에이치솔루션), 구매 경로 일치 여부 확인 필요",
      "모듈형 제품, 함체·전원·베젤 별도 준비 필요",
    ],
  },
  "srp-352v": {
    pros: [],
    cons: [
      "국내 판매처 없음 (다나와·쿠팡·컴퓨존 등 검색 시 SRP-350V만 유통). 해외 판매가 €164.02, 수입 또는 빅솔론 직접 문의 필요",
      "국내 유통 SRP-350V(187,000원)는 180dpi로 M1 미달, 모델명 끝자리 352 확인 필요",
    ],
  },
  "tm-m30iii": {
    pros: [],
    cons: ["공식 사양 'NFC: Yes', 무선 기준(M5) 해당 여부 판단 필요", "USB 동글 장착 시 Wi-Fi 활성, 동글 장착 차단 관리 필요"],
  },
};

export const funnelText: Record<string, string> = {
  M5: "무선 기본 탑재",
  M1: "해상도 180dpi",
  M3: "용지 부족 센서 없음·미확인",
  M8: "KC 미확인",
  last: "국내 판매 미확인",
};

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
  { item: "SRP-352V 가격", value: "국내 판매처 없음 / 해외 €164.02 (VAT 포함)", src: "S12" },
  { item: "TM-m30III KC", value: "R-R-EKL-BE-M374B (파생 TM-m30III M374A)", src: "S3" },
  { item: "TM-m30III 사양", value: "203dpi · 300mm/s · 롤 83mm", src: "S6" },
  { item: "TM-m30III 무선", value: "NFC 탑재, Wi-Fi는 USB 동글 옵션", src: "S6" },
  { item: "TM-m30III 가격", value: "352,000원 (정상가 450,000원)", src: "S8" },
];

export const decisionText: { q: string; why: string }[] = [
  { q: "형태 결정: 내장형(B) / 단독형(A)", why: "내장형 선택 시 함체 별도 제작 필요" },
  { q: "영수증 보존 기간", why: "후보 3개 모두 보존 12년 등급 용지(P5047) 권장 목록에 포함" },
  { q: "투표소별 일일 투표자 수 기준", why: "단독형 롤 지름 83mm 충분 여부 판단 근거" },
  { q: "NFC 등 근접 무선의 탈락 기준 포함 여부", why: "TM-m30III 대안 유지 여부 결정" },
];

export const nextText = [
  "제조사 확인: SRP-352V 국내 판매가, TM-m30III 모델 구분·NFC",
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
