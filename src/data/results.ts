import r1 from "./raw/result1.md?raw";
import r2 from "./raw/result2.md?raw";
import r3 from "./raw/result3.md?raw";
import r4 from "./raw/result4.md?raw";
import r5 from "./raw/result5.md?raw";

import { parseReport, type ParsedReport } from "@/utils/parseReport";

// 어떤 AI가 어떤 결과인지는 알 수 없어서 결과 ①~⑤로 표기하고 추천 모델로 구분해요.
// 원문 순서: ① 첨부 텍스트, ② 첨부 md, ③ 메시지 첫 번째, ④ 두 번째, ⑤ 세 번째
// 아래 요약 문구는 원문에서 뽑은 것이고, 상세 값은 raw/*.md 원문 그대로예요.

export interface ResultMeta {
  no: number;
  mark: string;
  origin: string;
  recommend: { A: string; B: string; C: string };
  method: string;
  sourceLevel: string;
  highlights: string[];
  caveat?: string;
  raw: string;
}

export interface ResultData extends ResultMeta {
  report: ParsedReport;
}

const metas: ResultMeta[] = [
  {
    no: 1,
    mark: "①",
    origin: "첨부 텍스트 (Pasted text.txt)",
    recommend: {
      A: "BIXOLON SRP-352plusV (우선 검증)",
      B: "BIXOLON BK3-31 (우선 검증)",
      C: "최종 추천 없음",
    },
    method:
      "KC(M8)를 정확한 모델 단위로 입증 못 하면 '탈락(미입증)'으로 처리했어요. M3는 센서가 달려 있는 것만으로는 안 되고, 소프트웨어 조회 명령까지 확인해야 인정했어요. 그래서 9개 중 최종 통과는 0개예요.",
    sourceLevel:
      "빅솔론 2026 카탈로그, 제품별 사용자 매뉴얼, 명령어 매뉴얼 같은 제조사 공식 자료 중심이에요. 가격은 해외 판매처(비공식)만 참고로 적었어요.",
    highlights: [
      "빅솔론 명령어 매뉴얼에서 DLE EOT로 용지 없음·부족·커버 열림을 각각 조회할 수 있다고 확인",
      "350/352, 380/382처럼 이름 끝자리로 180dpi와 203dpi가 갈리는 함정을 표로 정리",
      "실물 인수시험 항목과 빅솔론에 보낼 사양 확인 요청서 초안 포함",
    ],
    caveat: "원문에 4번(감열식 외 대안) 섹션이 없어요. 후보는 형태 A·B 모두 빅솔론 제품만 있어요.",
    raw: r1,
  },
  {
    no: 2,
    mark: "②",
    origin: "첨부 md (printer-procurement-research.md)",
    recommend: {
      A: "Epson TM-m30III 네트워크 모델(701/702)",
      B: "BIXOLON BK3-31",
      C: "통과 모델 없음",
    },
    method:
      "필수 기준 중 하나라도 '명시적으로 미충족'이면 탈락, 근거를 못 찾은 값은 ❓로 두고 '보류'로 적었어요. 미확인을 탈락으로도 통과로도 쓰지 않았어요.",
    sourceLevel:
      "국립전파연구원(RRA) 적합성평가를 직접 조회해서 KC 번호를 찾았고, 다나와·에누리 국내 가격을 조회일과 함께 적었어요.",
    highlights: [
      "KC 번호 확인: TM-m30III R-R-EKL-BE-M374B, BK3-31 R-R-WHSS-BK3-31, SRP-352V는 R-R-BIK-SRP-350V의 파생모델",
      "QR 같은 2D 코드는 최대 100mm/s로만 찍힌다는 제조사 문서 지적",
      "EU-m30은 RRA 검색 0건이라 M8 탈락, TM-m30III는 701/702만 사야 무선이 없음",
    ],
    raw: r2,
  },
  {
    no: 3,
    mark: "③",
    origin: "메시지 본문 첫 번째 결과",
    recommend: {
      A: "BIXOLON SRP-352plusV",
      B: "BIXOLON BK3-31 조건부 (차선: Epson EU-m30)",
      C: "추천 없음 (확정 통과 모델 부재)",
    },
    method:
      "통과(조건부) / 보류 / 탈락으로 나눴어요. KC 미확인은 대부분 '보류'로 뒀지만, Star TSP143IV는 'M3·M8 미확인'으로 탈락 처리했어요.",
    sourceLevel:
      "제조사 사양서·매뉴얼 중심이에요. 빅솔론 KC는 국문 브로슈어의 \"Korea: KC\" 표기로 판단했고, 인증번호는 못 찾았어요.",
    highlights: [
      "국내 유선형 키오스크 하나시스 K-215R2를 형태 C로 검토 (48kg, 보류)",
      "열전사는 리본에 투표자별 QR 잔상이 남아 비밀투표 위험이 있다고 지적",
      "BK3-31 최대 롤을 120mm로 적음 (다른 결과들은 150mm)",
    ],
    raw: r3,
  },
  {
    no: 4,
    mark: "④",
    origin: "메시지 본문 두 번째 결과",
    recommend: {
      A: "Epson TM-T20IV (C31CL47001, USB+시리얼)",
      B: "Epson EU-m30 (C31CK01002, USB+시리얼)",
      C: "추천할 모델 없음",
    },
    method:
      "조건부 통과 = M1~M6 확인됨, M8 확인 필요 / 보류 = 필수 기준 중 ❓가 있음 / 탈락 = 미충족이 확인됨. 모든 후보의 KC 번호를 못 찾아서 '통과'는 전부 조건부예요.",
    sourceLevel:
      "Epson 사양서, 기술참조문서(TRG), ESC/POS 명령 문서와 NVD·Epson 보안 공지 중심이에요. 가격은 미국 판매가 위주예요.",
    highlights: [
      "Epson 공식 DLE EOT 명령 문서로 소프트웨어 상태 조회를 확인",
      "CVE-2026-23767(9100 포트 ESC/POS 무인증)을 짚고, USB로만 연결하면 이 경로는 막힌다고 설명",
      "Koehler Blue4est 감열지는 제조사 자료상 최소 35년 보존",
    ],
    raw: r4,
  },
  {
    no: 5,
    mark: "⑤",
    origin: "메시지 본문 세 번째 결과",
    recommend: {
      A: "Sewoo SLK-CB125 (조건부)",
      B: "Bixolon BK3-31a~e (조건부)",
      C: "없음",
    },
    method:
      "M1~M8이 전부 ✅여야 통과로 보는 엄격한 기준이라, 그런 후보는 없다고 했어요. 나머지는 조건부 또는 탈락이에요. 소프트웨어로 무선을 끄는 건 M5 충족이 아니라고 봤어요.",
    sourceLevel:
      "공식 페이지·매뉴얼에 더해 fccid.io 같은 간접 적합성평가 DB, 미러 자료, 비공식 SDK 래퍼도 썼고 그런 값은 🟡로 표시했어요.",
    highlights: [
      "간접 DB로 KC 번호 확인: BK3-31 R-R-WHSS-BK3-31, TSP143IV R-R-IBS-TSP143IV-UE, D3 MINI R-R-WD0-D3MINI",
      "Star TSP143IV의 용지 부족(near-end) 미지원을 Star 공식 SDK 상태표로 확인",
      "Citizen, Sewoo처럼 다른 결과에 없는 후보까지 넓게 비교",
    ],
    raw: r5,
  },
];

export const results: ResultData[] = metas.map((m) => ({ ...m, report: parseReport(m.raw) }));
