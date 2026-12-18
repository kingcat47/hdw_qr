import type { ReactNode } from "react";

import { candidates, rows } from "@/data/brief";
import { models } from "@/data/models";
import s from "./styles.module.scss";

const cand = (id: string) => candidates.find((c) => c.id === id)!;
const cell = (code: string, id: string) => rows.find((r) => r.code === code)!.cells[id];
const img = (id: string) => models.find((m) => m.id === id)?.image;

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className={s.bullets}>
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}

export function Pick({ id }: { id: string }) {
  const c = cand(id);
  return (
    <div className={s.pick}>
      <div className={s.pickImg}>{img(id) && <img src={img(id)} alt={c.name} />}</div>
      <div className={s.pickBody}>
        <span className={s.pickRank}>{c.rank}</span>
        <strong className={s.pickName}>
          {c.maker} {c.name}
        </strong>
        <div className={s.specs}>
          {["M1", "M6", "M5", "M7", "M8", "C5"].map((code) => {
            const r = rows.find((x) => x.code === code)!;
            const v = cell(code, id);
            return (
              <div key={code} className={v.level === "warn" ? s.specWarn : v.level === "unknown" ? s.specBad : ""}>
                <span>{r.label}</span>
                <b>{v.value}</b>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

