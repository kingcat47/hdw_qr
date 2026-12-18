import { candidates, rows } from "@/data/brief";
import LevelMark from "./level-mark";
import SrcRef from "./src-ref";
import s from "./styles.module.scss";

export default function BriefTable() {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
        <thead>
          <tr>
            <th className={s.th0}>기준</th>
            {candidates.map((c) => (
              <th key={c.id}>
                <span className={s.thName}>{c.name}</span>
                <span className={s.thSub}>{c.rank}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.code} className={r.code.startsWith("C") && r.code === "C2" ? s.groupStart : ""}>
              <th className={s.th0}>
                <span className={`${s.code} ${r.code.startsWith("M") ? s.must : s.cmp}`}>{r.code}</span>
                {r.label}
              </th>
              {candidates.map((c) => {
                const cell = r.cells[c.id];
                return (
                  <td key={c.id} className={s[`td_${cell.level}`]}>
                    <div className={s.cellTop}>
                      <LevelMark level={cell.level} />
                      <span className={s.cellValue}>{cell.value}</span>
                    </div>
                    {cell.note && <p className={s.cellNote}>{cell.note}</p>}
                    <SrcRef ids={cell.src} />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
