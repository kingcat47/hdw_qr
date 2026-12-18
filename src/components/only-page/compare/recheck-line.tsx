import type { CriteriaCode } from "@/data/models";
import { recheckLabel, recheckOf } from "@/data/recheck";
import s from "./styles.module.scss";

// 원문 값 아래에 붙는 재조사 줄. 재조사한 값이 없으면 아무것도 안 그려요.
export default function RecheckLine({ model, code }: { model: string; code: CriteriaCode }) {
  const r = recheckOf(model, code);
  if (!r) return null;
  return (
    <div className={`${s.recheck} ${s[`rc_${r.status}`]}`}>
      <span className={s.rcHead}>재조사 · {recheckLabel[r.status]}</span>
      <span>{r.value}</span>
      <span className={s.rcLinks}>
        {r.links.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
            {l.title}
          </a>
        ))}
      </span>
    </div>
  );
}
