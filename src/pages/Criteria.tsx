import { ArrowRight, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { MainLayout } from "@/components/layout";
import PageHero, { SectionTitle } from "@/components/only-page/common/page-hero";
import CriteriaItem from "@/components/only-page/criteria/criteria-item";
import { Button, Card, HStack, Typo, VStack } from "@/components/ui";
import { compareCriteria, forms, mustCriteria, process } from "@/data/criteria";
import s from "@/components/only-page/criteria/styles.module.scss";

export default function Criteria() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <PageHero eyebrow="1. 평가기준" title="기표소용 QR 영수증 프린터, 이렇게 골라요">
        투표자가 기표소에서 QR 영수증을 한 장씩 받는 상황을 기준으로 정했어요. 필수 8개는 하나라도 못 하면 탈락이고,
        비교 8개는 점수로 비교해요. 숫자 옆 (안)은 제안값이라 같이 정하면 되는 값이에요.
      </PageHero>

      <VStack gap={16} fullWidth>
        <SectionTitle title="조사한 기계 형태 3가지" desc="다섯 AI 모두 같은 형태 구분으로 후보를 찾았어요." />
        <div className={s.formGrid}>
          {forms.map((f) => (
            <Card key={f.code} tone="subtle" padding={20}>
              <VStack gap={6}>
                <span className={s.formCode}>형태 {f.code}</span>
                <Typo.BodyLarge className={s.formName}>{f.name}</Typo.BodyLarge>
                <Typo.Subtext className={s.subtle}>{f.desc}</Typo.Subtext>
              </VStack>
            </Card>
          ))}
        </div>
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle
          title={
            <HStack gap={8} align="center">
              <ShieldCheck className={s.titleIcon} /> 필수 기준 M1~M8
            </HStack>
          }
          desc="하나라도 못 하면 탈락이에요. 카드마다 왜 필요한지 같이 적었어요."
        />
        <div className={s.grid}>
          {mustCriteria.map((c) => (
            <CriteriaItem key={c.code} c={c} kind="must" />
          ))}
        </div>
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle
          title={
            <HStack gap={8} align="center">
              <SlidersHorizontal className={s.titleIcon} /> 비교 기준 C1~C8
            </HStack>
          }
          desc="통과·탈락이 아니라 점수로 비교하는 항목이에요."
        />
        <div className={s.grid}>
          {compareCriteria.map((c) => (
            <CriteriaItem key={c.code} c={c} kind="compare" />
          ))}
        </div>
      </VStack>

      <Card tone="brand" padding={32}>
        <VStack gap={16} fullWidth>
          <Typo.BodyLarge className={s.formName}>진행 방식</Typo.BodyLarge>
          <ol className={s.process}>
            {process.map((p) => (
              <li key={p}>
                <Typo.Body>{p}</Typo.Body>
              </li>
            ))}
          </ol>
          <HStack gap={8} wrap>
            <Button size="large" trailingIcon={<ArrowRight />} onClick={() => navigate("/research")}>
              모델별 조사 보러 가기
            </Button>
            <Button size="large" variant="secondary" onClick={() => navigate("/result")}>
              결과 바로 보기
            </Button>
          </HStack>
        </VStack>
      </Card>
    </MainLayout>
  );
}
