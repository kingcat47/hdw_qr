import { Badge } from "@/components/ui";
import cs from "@/components/only-page/connect/styles.module.scss";
import { demoPrinters } from "@/data/demo";

export default function PrinterTable() {
  return (
    <div className={cs.scroll}>
      <table className={cs.table}>
        <thead>
          <tr>
            <th scope="col">모델</th>
            <th scope="col">USB 가격</th>
            <th scope="col">유선 랜 가격</th>
            <th scope="col">사양과 SDK</th>
            <th scope="col">KC</th>
          </tr>
        </thead>
        <tbody>
          {demoPrinters.map((p) => (
            <tr key={p.name}>
              <th scope="row">
                <Badge tone={p.tone} size="sm">{p.verdict}</Badge>
                <div>{p.name}</div>
                <span className={cs.sub}>{p.maker}</span>
                <span className={cs.links}>
                  {p.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.title}</a>
                  ))}
                </span>
              </th>
              <td>{p.usb}</td>
              <td>{p.lan}</td>
              <td>
                {p.spec}
                <p className={cs.subtle}>SDK: {p.sdk}</p>
              </td>
              <td>{p.kc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
