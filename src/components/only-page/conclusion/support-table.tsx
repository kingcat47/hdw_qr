import { Badge } from "@/components/ui";
import { supports } from "@/data/support";
import cs from "@/components/only-page/connect/styles.module.scss";
import s from "./styles.module.scss";

export default function SupportTable() {
  return (
    <div className={cs.scroll}>
      <table className={cs.table}>
        <thead>
          <tr>
            <th>제도</th>
            <th>얼마나</th>
            <th>우리도 되나</th>
            <th>출처</th>
          </tr>
        </thead>
        <tbody>
          {supports.map((x) => (
            <tr key={x.name}>
              <th>
                {x.name}
                <span className={cs.sub}>{x.who}</span>
              </th>
              <td>{x.amount}</td>
              <td>
                <Badge tone={x.tone} size="sm">
                  {x.fitLabel}
                </Badge>
                <p>{x.fit}</p>
              </td>
              <td>
                {x.link ? (
                  <a className={s.priceLink} href={x.link.url} target="_blank" rel="noreferrer">
                    {x.link.title} ↗
                  </a>
                ) : (
                  "일반 세법 내용"
                )}
                {x.link && !x.checked && <span className={cs.sub}>페이지를 직접 열어보진 못함</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
