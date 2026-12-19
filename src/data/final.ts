// 모델별 최종 판정과 가격. PPT와 같은 데이터(brief.ts의 dropReasons)를 써서 서로 어긋나지 않아요.
import { dropReasons, funnelLast, funnelOrder } from "@/data/brief";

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
  "srp-352v": "필수 기준 8개 통과. 국내 판매처를 못 찾아서 견적이 필요해요.",
  "tm-m30iii": "NFC(근거리 무선)를 허용하면 통과예요. 이더넷은 기본이에요.",
};

export function finalOf(id: string): FinalVerdict {
  const d = dropReasons[id];
  if (!d) return { status: "final", step: 99, label: "최종 후보", why: finalWhy[id] };
  if (d.code === funnelLast.code) {
    return { status: "spare", step: 50, label: "예비 후보", why: "필수 기준 8개 통과. 최종 비교는 확인된 가격이 가장 낮은 SRP-352V로 했어요." };
  }
  const i = funnelOrder.findIndex((f) => f.code === d.code);
  return { status: "out", step: i, code: d.code, label: `탈락 · ${d.code} ${funnelOrder[i].label}`, why: d.why };
}

export interface Price {
  kr?: string; // 국내가
  krNum?: number; // 정렬용
  abroad?: string; // 해외가
  note?: string;
  src?: string;
}

// 국내가가 있으면 국내가를, 없으면 해외가를 크게 보여줘요. 조사 번호만 있는 값은 다시 확인하지 않은 값이에요.
export const prices: Record<string, Price> = {
  "bk3-31": { kr: "228,000원", krNum: 228000, note: "이더넷형은 해외 약 30~67만 원대", src: "에누리 최저가 (2026-12-18)" },
  "srp-352v": { abroad: "€164.02 (약 236,000원)", note: "이더넷형 가격은 미확인", src: "Industry-Electronics, VAT 포함" },
  "tm-m30iii": { kr: "352,000원", krNum: 352000, note: "이더넷 포함 가격", src: "코스모스몰" },
  "srp-352plusv": { abroad: "€198.05 (약 285,000원)", note: "이더넷 포함 가격, 해외 품절", src: "BarCodeSite, VAT 포함" },
  "srp-330iii": { kr: "129,000원", krNum: 129000, src: "조사 ⑤" },
  "tm-t20iv": { abroad: "$212.99", src: "조사 ④" },
  "tm-t88vii": { kr: "234,000~319,000원", krNum: 234000, src: "조사 ③" },
  tsp143iv: { abroad: "$319", src: "조사 ⑤" },
  "ct-s310ii": { kr: "390,100원", krNum: 390100, note: "오래된 자료", src: "조사 ⑤" },
  "slk-cb125": { abroad: "$145.60~147.72", src: "조사 ⑤" },
  "bk3-21": { abroad: "$137.25", src: "조사 ①" },
  "bk5-31": { kr: "332,500원", krNum: 332500, src: "조사 ②" },
  "eu-m30": { abroad: "£249.41", src: "조사 ⑤" },
  vkp80iii: { abroad: "€496.60", src: "조사 ③" },
  "sk1-311": { abroad: "$346~386.99", src: "조사 ⑤" },
  pmu3300: { abroad: "£274.79", src: "조사 ⑤" },
  smk3s: { abroad: "$259~306.32", src: "조사 ⑤" },
  "imin-d4-pro": { abroad: "€772.27", src: "조사 ⑤" },
  "swan2-pro": { abroad: "£732.96부터", src: "조사 ⑤" },
  "t3-pro-max": { abroad: "€1,650.88", src: "조사 ⑤" },
  t2s: { abroad: "$716.10", src: "조사 ③" },
  "d3-mini": { abroad: "$389.43", src: "조사 ⑤" },
  "k-215r2": { kr: "3,146,000원", krNum: 3146000, note: "2024년 소비자가", src: "조사 ③" },
};
