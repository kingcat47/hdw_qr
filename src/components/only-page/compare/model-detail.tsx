import { Check, Plus, Ruler } from "lucide-react";
import { useState } from "react";

import RichText from "@/components/only-page/research/rich-text";
import { Badge, Button, HStack, Modal, Typo, VStack } from "@/components/ui";
import { compareCriteria, mustCriteria } from "@/data/criteria";
import {
  bestVerdict,
  blockersOf,
  CRITERIA_CODES,
  mentionsOf,
  type ModelEvidence,
} from "@/data/models";
import { results } from "@/data/results";
import { bestLabel } from "./labels";
import ModelImage from "./model-image";
import RecheckLine from "./recheck-line";
import SizeCompare from "./size-compare";
import VerdictDots from "./verdict-dots";
import s from "./styles.module.scss";

const nameOf = Object.fromEntries(
  [...mustCriteria, ...compareCriteria].map((c) => [c.code, c.name]),
);
const sourcesOf = Object.fromEntries(
  results.map((r) => [r.no, r.report.sources]),
);
const toneOf = {
  pass: "success",
  conditional: "brand",
  hold: "warning",
  fail: "danger",
  none: "neutral",
} as const;

export default function ModelDetail({
  ev,
  selected,
  onToggle,
  onClose,
}: {
  ev: ModelEvidence | null;
  selected: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"why" | "size">("why");
  if (!ev) return null;
  const m = ev.model;
  const best = bestVerdict(ev);
  const blockers = blockersOf(ev);
  const mentions = mentionsOf(m);

  return (
    <Modal
      open
      onClose={onClose}
      title={`${m.maker} ${m.name}`}
      description={`형태 ${m.form} · 결과 5개 중 ${ev.verdicts.length}개가 조사했어요. 아래 문장과 값은 원문 그대로이고, "재조사" 칸만 2026-12-18에 다시 찾은 값이에요.`}
    >
      <div className={s.detail}>
        <div className={s.detailSide}>
          <ModelImage model={m} size="lg" />
          <Typo.Caption className={s.subtle}>
            {m.image
              ? `사진: ${m.imageNote}`
              : "실물 사진을 못 구해서 형태별 일러스트로 대신했어요."}
          </Typo.Caption>
          <Badge tone={bestLabel[best].tone}>{bestLabel[best].text}</Badge>
          <VerdictDots ev={ev} />
          {blockers.length > 0 && (
            <VStack gap={6} fullWidth>
              <Typo.Caption className={s.fgTitle}>걸린 기준</Typo.Caption>
              <div className={s.blockers}>
                {blockers.map((b) => (
                  <span key={b.code} className={s.blocker}>
                    {b.code} {nameOf[b.code]} · {b.marks.join("")}
                  </span>
                ))}
              </div>
            </VStack>
          )}
          <Button
            fullWidth
            variant="secondary"
            leadingIcon={<Ruler />}
            onClick={() => setTab(tab === "size" ? "why" : "size")}
          >
            {tab === "size"
              ? "판정 이유로 돌아가기"
              : "사람(170cm)이랑 크기 비교"}
          </Button>
          <Button
            fullWidth
            variant={selected ? "secondary" : "primary"}
            leadingIcon={selected ? <Check /> : <Plus />}
            onClick={onToggle}
          >
            {selected ? "비교표에 담겨 있어요" : "비교표에 담기"}
          </Button>
        </div>

        <div className={s.detailMain}>
          <div className={s.tabs}>
            <button
              className={`${s.sortBtn} ${tab === "why" ? s.sortOn : ""}`}
              onClick={() => setTab("why")}
            >
              판정 이유 · 기준별 값
            </button>
            <button
              className={`${s.sortBtn} ${tab === "size" ? s.sortOn : ""}`}
              onClick={() => setTab("size")}
            >
              사람이랑 크기 비교
            </button>
          </div>
          {tab === "size" ? (
            <VStack gap={10} fullWidth>
              <Typo.BodyLarge className={s.detailH}>
                키 170cm 사람 옆에 두면 이 정도예요
              </Typo.BodyLarge>
              <SizeCompare ev={ev} />
            </VStack>
          ) : (
            <>
              <VStack gap={10} fullWidth>
                <Typo.BodyLarge className={s.detailH}>
                  왜 이런 판정이 나왔나요
                </Typo.BodyLarge>
                {ev.verdicts.map((v) => {
                  const why = mentions.filter((x) => x.resultNo === v.resultNo);
                  return (
                    <div key={v.resultNo} className={s.whyCard}>
                      <HStack gap={8} align="center" wrap>
                        <span className={s.whyMark}>{v.mark}</span>
                        <Badge size="sm" tone={toneOf[v.verdict]}>
                          {v.text}
                        </Badge>
                      </HStack>
                      {why.length > 0 ? (
                        <ul className={s.whyList}>
                          {why.map((w, i) => (
                            <li key={i}>
                              <span className={s.whySec}>{w.section}</span>
                              <span>
                                <RichText
                                  text={w.text}
                                  sources={sourcesOf[w.resultNo]}
                                />
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <Typo.Caption className={s.subtle}>
                          이 결과는 판정 칸 외에 따로 설명한 문장이 없어요.
                        </Typo.Caption>
                      )}
                    </div>
                  );
                })}
              </VStack>

              <VStack gap={10} fullWidth>
                <Typo.BodyLarge className={s.detailH}>기준별 값</Typo.BodyLarge>
                <div className={s.specGrid}>
                  {CRITERIA_CODES.map((code) => (
                    <div key={code} className={s.specRow}>
                      <div className={s.specHead}>
                        <span
                          className={`${s.code} ${code.startsWith("M") ? s.must : s.cmp}`}
                        >
                          {code}
                        </span>
                        <span className={s.rowName}>{nameOf[code]}</span>
                      </div>
                      <ul className={s.findings}>
                        {ev.byCode[code].length === 0 && (
                          <li className={s.none}>조사 값 없음</li>
                        )}
                        {ev.byCode[code].map((x, i) => (
                          <li key={i} className={s[`cf_${x.confidence}`]}>
                            <span className={s.mark}>{x.mark}</span>
                            <span>
                              {ev.byCode[code].filter(
                                (y) => y.resultNo === x.resultNo,
                              ).length > 1 && (
                                <span className={s.sub}>
                                  {x.label.replace(
                                    /^\**[MC]\d(~[MC]?\d)?\**\s*/,
                                    "",
                                  )}{" "}
                                  ·{" "}
                                </span>
                              )}
                              <RichText
                                text={x.value}
                                sources={sourcesOf[x.resultNo]}
                              />
                            </span>
                          </li>
                        ))}
                      </ul>
                      <RecheckLine model={m.id} code={code} />
                    </div>
                  ))}
                </div>
              </VStack>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
