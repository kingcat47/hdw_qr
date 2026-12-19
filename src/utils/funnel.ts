import { dropReasons, funnelLast, funnelOrder } from "@/data/brief";
import { evidences, type ModelEvidence } from "@/data/models";

export interface FunnelStep {
  code: string;
  label: string;
  line: string; // 통과선
  dropped: ModelEvidence[];
  remain: number;
}

// 필수 기준 M1~M8을 순서대로 적용하고, 마지막에 같은 계열을 대표 1개로 줄여요.
export function buildFunnel() {
  let left: ModelEvidence[] = [...evidences];
  const steps: FunnelStep[] = [...funnelOrder, funnelLast].map((f) => {
    const dropped = left.filter((e) => dropReasons[e.model.id]?.code === f.code);
    left = left.filter((e) => !dropped.includes(e));
    return { ...f, dropped, remain: left.length };
  });
  const passed = steps[funnelOrder.length - 1].remain; // 필수 기준을 모두 통과한 수
  return { steps, left, passed, total: evidences.length };
}
