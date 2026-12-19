import { X } from "lucide-react";

import RichText from "@/components/only-page/research/rich-text";
import { compareCriteria, mustCriteria } from "@/data/criteria";
import { CRITERIA_CODES, type ModelEvidence } from "@/data/models";
import { results } from "@/data/results";
import ModelImage from "./model-image";
import { Badge } from "@/components/ui";
import { finalOf, finalTone } from "@/data/final";
import PriceLine, { ShopLinks } from "./price-line";
import RecheckLine from "./recheck-line";
import s from "./styles.module.scss";

const nameOf = Object.fromEntries([...mustCriteria, ...compareCriteria].map((c) => [c.code, c.name]));
const sourcesOf = Object.fromEntries(results.map((r) => [r.no, r.report.sources]));

export default function CompareTable({
  list,
  onRemove,
}: {
  list: ModelEvidence[];
  onRemove: (id: string) => void;
}) {
  return (
    <div className={s.tableScroll}>
      <table className={s.table}>
        <thead>
          <tr>
            <th className={s.corner}>기준</th>
            {list.map((ev) => (
              <th key={ev.model.id}>
                <div className={s.colHead}>
                  <button className={s.remove} onClick={() => onRemove(ev.model.id)} aria-label="비교에서 빼기">
                    <X />
                  </button>
                  <ModelImage model={ev.model} size="sm" />
                  <span className={s.maker}>{ev.model.maker} · 형태 {ev.model.form}</span>
                  <span className={s.name}>{ev.model.name}</span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className={s.verdictRow}>
            <td className={s.rowHead}>
              <span className={s.code}>판정</span>
              <span className={s.rowName}>최종 판정</span>
            </td>
            {list.map((ev) => {
              const v = finalOf(ev.model.id);
              return (
                <td key={ev.model.id}>
                  <Badge size="sm" tone={finalTone[v.status]}>
                    {v.label}
                  </Badge>
                  <p className={s.mcardWhy}>{v.why}</p>
                </td>
              );
            })}
          </tr>
          <tr className={s.verdictRow}>
            <td className={s.rowHead}>
              <span className={s.code}>가격</span>
              <span className={s.rowName}>확인된 가격</span>
            </td>
            {list.map((ev) => (
              <td key={ev.model.id}>
                <PriceLine model={ev.model.id} />
                <ShopLinks model={ev.model.id} />
              </td>
            ))}
          </tr>
          <tr className={s.verdictRow}>
            <td className={s.rowHead}>
              <span className={s.code}>의견</span>
              <span className={s.rowName}>AI별 처음 의견</span>
            </td>
            {list.map((ev) => (
              <td key={ev.model.id}>
                <ul className={s.findings}>
                  {ev.verdicts.map((v) => (
                    <li key={v.resultNo} className={s[`vt_${v.verdict}`]}>
                      <span className={s.mark}>{v.mark}</span>
                      {v.text}
                    </li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>
          {CRITERIA_CODES.map((code) => (
            <tr key={code} className={code === "C1" ? s.groupStart : undefined}>
              <td className={s.rowHead}>
                <span className={`${s.code} ${code.startsWith("M") ? s.must : s.cmp}`}>{code}</span>
                <span className={s.rowName}>{nameOf[code]}</span>
              </td>
              {list.map((ev) => {
                const f = ev.byCode[code];
                return (
                  <td key={ev.model.id}>
                    {f.length === 0 ? (
                      <span className={s.none}>조사 값 없음</span>
                    ) : (
                      <ul className={s.findings}>
                        {f.map((x, i) => (
                          <li key={i} className={s[`cf_${x.confidence}`]}>
                            <span className={s.mark} title={x.label}>
                              {x.mark}
                            </span>
                            <span>
                              {f.filter((y) => y.resultNo === x.resultNo).length < 2 ? null : (
                                <span className={s.sub}>{x.label.replace(/^\**[MC]\d(~[MC]?\d)?\**\s*/, "")} · </span>
                              )}
                              <RichText text={x.value} sources={sourcesOf[x.resultNo]} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <RecheckLine model={ev.model.id} code={code} />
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
