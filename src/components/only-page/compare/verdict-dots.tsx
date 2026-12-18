import type { ModelEvidence } from "@/data/models";
import { results } from "@/data/results";
import s from "./styles.module.scss";

// ①~⑤ 각 결과가 내린 판정. 회색은 그 결과가 조사하지 않은 모델이에요.
export default function VerdictDots({ ev }: { ev: ModelEvidence }) {
  return (
    <div className={s.dots}>
      {results.map((r) => {
        const v = ev.verdicts.find((x) => x.resultNo === r.no);
        return (
          <span
            key={r.no}
            className={`${s.vdot} ${s[`vd_${v ? v.verdict : "absent"}`]}`}
            title={v ? `결과 ${r.no}: ${v.text}` : `결과 ${r.no}: 조사 안 함`}
          >
            {r.mark}
          </span>
        );
      })}
    </div>
  );
}
