import { useState } from "react";

import { MainLayout } from "@/components/layout";
import { SectionTitle } from "@/components/only-page/common/section-title";
import ResultCard from "@/components/only-page/research/result-card";
import ResultModal from "@/components/only-page/research/result-modal";
import { Badge, HStack, VStack } from "@/components/ui";
import { results } from "@/data/results";
import s from "@/components/only-page/research/page.module.scss";

export default function Research() {
  const [openNo, setOpenNo] = useState<number | null>(null);
  const open = results.find((r) => r.no === openNo) ?? null;

  return (
    <MainLayout>
      <VStack gap={16} fullWidth>
        <SectionTitle title="한눈에 보기" desc="Claude, GPT, Gemini, Pikle, Muse가 조사한 결과예요. 어느 결과가 어느 AI 것인지는 기록이 없어서 ①~⑤로 불러요. 줄을 누르면 상세 표가 열려요." />
        <div className={s.tableWrap}>
          <table className={s.overview}>
            <thead>
              <tr>
                <th>결과</th>
                <th>형태 A 추천</th>
                <th>형태 B 추천</th>
                <th>형태 C</th>
                <th>후보</th>
                <th>출처</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.no} onClick={() => setOpenNo(r.no)}>
                  <td className={s.no}>{r.mark}</td>
                  <td>{r.recommend.A}</td>
                  <td>{r.recommend.B}</td>
                  <td className={s.muted}>{r.recommend.C}</td>
                  <td>{r.report.forms.reduce((n, f) => n + f.models.length, 0)}개</td>
                  <td>{r.report.sourceCount}개</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <HStack gap={8} wrap>
          <Badge tone="success">통과</Badge>
          <Badge tone="brand">조건부</Badge>
          <Badge tone="warning">보류</Badge>
          <Badge tone="danger">탈락</Badge>
          <span className={s.legendText}>카드 안 후보 칩 색은 각 결과가 직접 내린 판정이에요.</span>
        </HStack>
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle title="결과별 조사 방식" desc="추천, 후보, 판정 방식, 출처 수준을 카드로 정리했어요." />
        <div className={s.cards}>
          {results.map((r) => (
            <ResultCard key={r.no} data={r} onOpen={() => setOpenNo(r.no)} />
          ))}
        </div>
      </VStack>

      <ResultModal key={openNo ?? 0} data={open} onClose={() => setOpenNo(null)} />
    </MainLayout>
  );
}
