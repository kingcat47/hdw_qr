import { ExternalLink } from "lucide-react";

import { type Block, cellConfidence, type ParsedReport, verdictOf } from "@/utils/parseReport";
import RichText from "./rich-text";
import s from "./styles.module.scss";

function Table({ rows, report }: { rows: string[][]; report: ParsedReport }) {
  const [head, ...body] = rows;
  const isCandidate = head?.[0] === "기준";
  return (
    <div className={s.tableScroll}>
      <table className={`${s.table} ${isCandidate ? s.candidate : ""}`}>
        <thead>
          <tr>
            {head.map((c, i) => (
              <th key={i}>
                <RichText text={c} sources={report.sources} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, ri) => {
            const isVerdict = r[0]?.replace(/\*/g, "") === "판정";
            return (
              <tr key={ri} className={isVerdict ? s.verdictRow : undefined}>
                {r.map((c, ci) => {
                  const cls =
                    ci === 0
                      ? s.rowHead
                      : isVerdict
                        ? s[`v_${verdictOf(c)}`]
                        : isCandidate
                          ? s[`c_${cellConfidence(c)}`]
                          : undefined;
                  return (
                    <td key={ci} className={cls}>
                      <RichText text={c} sources={report.sources} />
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function BlockView({ b, report }: { b: Block; report: ParsedReport }) {
  switch (b.type) {
    case "heading":
      return (
        <div id={b.id} className={`${s.heading} ${s[`h${b.level}`]}`}>
          <RichText text={b.text} sources={report.sources} />
        </div>
      );
    case "table":
      return <Table rows={b.rows} report={report} />;
    case "list":
      return (
        <ul className={s.list}>
          {b.items.map((t, i) => (
            <li key={i}>
              <RichText text={t} sources={report.sources} />
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <div className={s.quote}>
          <RichText text={b.text} sources={report.sources} />
        </div>
      );
    case "para":
      return (
        <p className={s.para}>
          <RichText text={b.text} sources={report.sources} />
        </p>
      );
    case "sources":
      return (
        <ol className={s.sources}>
          {b.items.map((src) => (
            <li key={src.id}>
              <span className={s.srcId}>{src.id}</span>
              <div className={s.srcBody}>
                <a href={src.url} target="_blank" rel="noreferrer" className={s.srcLink}>
                  {src.url}
                  <ExternalLink />
                </a>
                {src.note && <span className={s.srcNote}>{src.note}</span>}
              </div>
            </li>
          ))}
        </ol>
      );
  }
}

export default function ReportView({ report }: { report: ParsedReport }) {
  return (
    <div className={s.report}>
      {report.blocks.map((b, i) => (
        <BlockView key={i} b={b} report={report} />
      ))}
    </div>
  );
}
