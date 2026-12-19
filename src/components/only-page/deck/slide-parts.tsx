import type { ReactNode } from "react";

import { models } from "@/data/models";
import { caseRows, type FinalItem } from "./deck-text";
import s from "./styles.module.scss";

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className={s.bullets}>
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}

export function FinalCard({ id, tag, specs, pros, cons }: FinalItem) {
  const m = models.find((x) => x.id === id)!;
  return (
    <div className={s.final}>
      <div className={s.pickImg}>{m.image && <img src={m.image} alt={m.name} />}</div>
      <span className={s.pickRank}>{tag}</span>
      <strong className={s.pickName}>
        {m.maker} {m.name}
      </strong>
      <dl>
        {specs.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p>
        <b className={s.ok}>장점</b> {pros}
      </p>
      <p>
        <b className={s.warnTxt}>확인</b> {cons}
      </p>
    </div>
  );
}

export function CaseTable({ rows }: { rows: typeof caseRows }) {
  return (
    <table className={`${s.table} ${s.tableLg}`}>
      <thead>
        <tr>
          <th />
          <th>경우 1. iPad 고정</th>
          <th>경우 2. Android 전환</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.k}>
            <th>{r.k}</th>
            <td>{r.ipad}</td>
            <td>{r.android}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
