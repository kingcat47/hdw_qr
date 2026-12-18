import type { BestVerdict } from "@/data/models";

export const bestLabel: Record<BestVerdict, { text: string; tone: "success" | "brand" | "warning" | "danger" }> = {
  pass: { text: "통과 판정 있음", tone: "success" },
  conditional: { text: "조건부 판정 있음", tone: "brand" },
  hold: { text: "보류 (확인 필요)", tone: "warning" },
  fail: { text: "전부 탈락", tone: "danger" },
};
