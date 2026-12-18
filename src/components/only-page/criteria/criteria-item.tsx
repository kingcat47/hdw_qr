import { Lightbulb } from "lucide-react";

import { Card, Typo, VStack } from "@/components/ui";
import type { Criterion } from "@/data/criteria";
import s from "./styles.module.scss";

export default function CriteriaItem({ c, kind }: { c: Criterion; kind: "must" | "compare" }) {
  return (
    <Card padding={24} className={s.item}>
      <VStack gap={14} fullWidth>
        <div className={s.itemHead}>
          <span className={`${s.code} ${kind === "must" ? s.must : s.compare}`}>{c.code}</span>
          <Typo.BodyLarge className={s.itemName}>{c.name}</Typo.BodyLarge>
        </div>
        <div className={s.line}>
          <Typo.Caption className={s.lineLabel}>{kind === "must" ? "통과선" : "보는 값"}</Typo.Caption>
          <Typo.Subtext className={s.lineText}>{c.line}</Typo.Subtext>
        </div>
        <div className={s.why}>
          <Lightbulb />
          <Typo.Subtext>{c.why}</Typo.Subtext>
        </div>
        {c.note && <Typo.Caption className={s.note}>{c.note}</Typo.Caption>}
      </VStack>
    </Card>
  );
}
