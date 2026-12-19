import { funnelLast, funnelOrder, funnelRecheck } from "@/data/brief";
import { bestVerdict, blockersOf, evidences, type ModelEvidence } from "@/data/models";

export interface FunnelStep {
  label: string;
  code?: string;
  dropped: ModelEvidence[];
  remain: number;
}

// 조사 문서의 사유에 재조사 결과를 반영한 기준 코드
const reasonsOf = (e: ModelEvidence) => {
  const r = funnelRecheck[e.model.id];
  const codes = blockersOf(e).map((b) => b.code);
  return [...codes.filter((c) => !r?.cleared?.includes(c)), ...(r?.added ?? [])];
};

// 각 모델의 탈락·보류 판정 문장에 나온 기준을 funnelOrder 순서로 확인해서 단계별로 빼요.
export function buildFunnel() {
  let left: ModelEvidence[] = [...evidences];
  const steps: FunnelStep[] = [];
  for (const f of funnelOrder) {
    const dropped = left.filter((e) => bestVerdict(e) !== "pass" && reasonsOf(e).includes(f.code));
    left = left.filter((e) => !dropped.includes(e));
    steps.push({ label: f.label, code: f.code, dropped, remain: left.length });
  }
  const dropped = left.filter((e) => funnelLast.ids.includes(e.model.id));
  left = left.filter((e) => !dropped.includes(e));
  steps.push({ label: funnelLast.label, dropped, remain: left.length });
  return { steps, left, total: evidences.length };
}
