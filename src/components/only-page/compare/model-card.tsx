import { Check, Plus, Search } from "lucide-react";

import { Badge } from "@/components/ui";
import { mustCriteria } from "@/data/criteria";
import { blockersOf, bestVerdict, type ModelEvidence } from "@/data/models";
import { bestLabel } from "./labels";
import ModelImage from "./model-image";
import VerdictDots from "./verdict-dots";
import s from "./styles.module.scss";

const nameOf = Object.fromEntries(mustCriteria.map((c) => [c.code, c.name]));

export default function ModelCard({
  ev,
  selected,
  onToggle,
  onDetail,
}: {
  ev: ModelEvidence;
  selected: boolean;
  onToggle: () => void;
  onDetail: () => void;
}) {
  const best = bestVerdict(ev);
  const blockers = blockersOf(ev);
  return (
    <div className={`${s.mcard} ${selected ? s.tileOn : ""}`}>
      <button className={s.mcardImg} onClick={onDetail} aria-label={`${ev.model.name} 자세히 보기`}>
        <ModelImage model={ev.model} />
      </button>
      <div className={s.mcardBody}>
        <div className={s.mcardTop}>
          <span className={s.maker}>
            {ev.model.maker} · 형태 {ev.model.form}
          </span>
          <Badge size="sm" tone={bestLabel[best].tone}>
            {bestLabel[best].text}
          </Badge>
        </div>
        <span className={s.name}>{ev.model.name}</span>
        <VerdictDots ev={ev} />

        <ul className={s.reasons}>
          {ev.verdicts.map((v) => (
            <li key={v.resultNo} className={s[`vt_${v.verdict}`]}>
              <span className={s.mark}>{v.mark}</span>
              <span>{v.text}</span>
            </li>
          ))}
        </ul>

        {blockers.length > 0 && (
          <div className={s.blockers}>
            <span className={s.blockLabel}>걸린 기준</span>
            {blockers.map((b) => (
              <span key={b.code} className={s.blocker} title={`${b.marks.join(" ")} 결과가 언급`}>
                {b.code} {nameOf[b.code]}
              </span>
            ))}
          </div>
        )}

        <div className={s.mcardActions}>
          <button className={s.actionMain} onClick={onDetail}>
            <Search /> 자세히 보기
          </button>
          <button className={`${s.actionSub} ${selected ? s.actionOn : ""}`} onClick={onToggle}>
            {selected ? <Check /> : <Plus />} {selected ? "비교 중" : "비교 담기"}
          </button>
        </div>
      </div>
    </div>
  );
}
