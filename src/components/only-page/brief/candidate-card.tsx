import { AlertTriangle, Check } from "lucide-react";

import ModelImage from "@/components/only-page/compare/model-image";
import { Badge } from "@/components/ui";
import { type Candidate, rows } from "@/data/brief";
import { models } from "@/data/models";
import LevelMark from "./level-mark";
import s from "./styles.module.scss";

const KEY = ["M1", "M6", "M8", "C5"];

export default function CandidateCard({ c }: { c: Candidate }) {
  const model = models.find((m) => m.id === c.id)!;
  return (
    <article className={`${s.cand} ${c.tone === "warning" ? s.candWarn : ""}`}>
      <div className={s.candHead}>
        <Badge tone={c.tone}>{c.rank}</Badge>
        <span className={s.candForm}>
          형태 {c.form} · {c.formName}
        </span>
      </div>
      <ModelImage model={model} />
      <div>
        <span className={s.candMaker}>{c.maker}</span>
        <h3 className={s.candName}>{c.name}</h3>
        <p className={s.candSummary}>{c.summary}</p>
      </div>

      <dl className={s.keySpecs}>
        {KEY.map((code) => {
          const r = rows.find((x) => x.code === code)!;
          const cell = r.cells[c.id];
          return (
            <div key={code}>
              <dt>{r.label}</dt>
              <dd>
                <LevelMark level={cell.level} />
                {cell.value}
              </dd>
            </div>
          );
        })}
      </dl>

      <ul className={s.pros}>
        {c.reasons.map((r) => (
          <li key={r}>
            <Check /> {r}
          </li>
        ))}
      </ul>
      <ul className={s.cons}>
        {c.cautions.map((r) => (
          <li key={r}>
            <AlertTriangle /> {r}
          </li>
        ))}
      </ul>
    </article>
  );
}
