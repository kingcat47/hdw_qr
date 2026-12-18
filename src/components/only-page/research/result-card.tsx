import { ArrowUpRight, BookOpen, Scale } from "lucide-react";

import { Badge, Card, HStack, Typo, VStack } from "@/components/ui";
import type { ResultData } from "@/data/results";
import { verdictOf } from "@/utils/parseReport";
import s from "./styles.module.scss";

const toneOf = (v: ReturnType<typeof verdictOf>) =>
  v === "pass" ? "success" : v === "conditional" ? "brand" : v === "hold" ? "warning" : v === "fail" ? "danger" : "neutral";

export default function ResultCard({ data, onOpen }: { data: ResultData; onOpen: () => void }) {
  const total = data.report.forms.reduce((n, f) => n + f.models.length, 0);
  return (
    <Card
      interactive
      className={s.card}
      onClick={onOpen}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpen()}
    >
      <VStack gap={20} fullWidth>
        <HStack justify="between" align="center" fullWidth>
          <HStack gap={12} align="center">
            <span className={s.cardNo}>{data.mark}</span>
            <VStack gap={4}>
              <Typo.BodyLarge className={s.cardTitle}>결과 {data.no}</Typo.BodyLarge>
              <Typo.Caption className={s.subtle}>{data.origin}</Typo.Caption>
            </VStack>
          </HStack>
          <span className={s.openHint}>
            상세 보기 <ArrowUpRight />
          </span>
        </HStack>

        <div className={s.recGrid}>
          {(["A", "B", "C"] as const).map((f) => (
            <div key={f} className={s.recItem}>
              <span className={s.formTag}>형태 {f}</span>
              <span className={s.recText}>{data.recommend[f]}</span>
            </div>
          ))}
        </div>

        <VStack gap={8} fullWidth>
          <Typo.Subtext className={s.label}>후보 {total}개와 판정</Typo.Subtext>
          {data.report.forms.map((f) => (
            <HStack key={f.form} gap={8} align="start" wrap className={s.chips}>
              <span className={s.formMini}>{f.form}</span>
              {f.models.map((m, i) => (
                <Badge key={m} size="sm" tone={toneOf(verdictOf(f.verdicts[i] ?? ""))}>
                  {m}
                </Badge>
              ))}
            </HStack>
          ))}
        </VStack>

        <div className={s.metaRow}>
          <div className={s.metaItem}>
            <Scale />
            <div>
              <Typo.Caption className={s.metaLabel}>판정 방식</Typo.Caption>
              <Typo.Subtext>{data.method}</Typo.Subtext>
            </div>
          </div>
          <div className={s.metaItem}>
            <BookOpen />
            <div>
              <Typo.Caption className={s.metaLabel}>출처 {data.report.sourceCount}개</Typo.Caption>
              <Typo.Subtext>{data.sourceLevel}</Typo.Subtext>
            </div>
          </div>
        </div>

        <ul className={s.highlights}>
          {data.highlights.map((h) => (
            <li key={h}>
              <Typo.Subtext>{h}</Typo.Subtext>
            </li>
          ))}
        </ul>
      </VStack>
    </Card>
  );
}
