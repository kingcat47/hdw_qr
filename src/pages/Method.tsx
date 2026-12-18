import { ShieldCheck, SlidersHorizontal } from "lucide-react";

import { MainLayout } from "@/components/layout";
import PageHero, { SectionTitle } from "@/components/only-page/common/page-hero";
import SrcRef from "@/components/only-page/brief/src-ref";
import CriteriaItem from "@/components/only-page/criteria/criteria-item";
import { Card, HStack, VStack } from "@/components/ui";
import { CHECKED_AT, checks, limits } from "@/data/brief";
import { compareCriteria, mustCriteria } from "@/data/criteria";
import { evidences } from "@/data/models";
import s from "@/components/only-page/brief/styles.module.scss";
import cs from "@/components/only-page/criteria/styles.module.scss";

const steps = [
  { t: "기준 세우기", b: "투표자가 기표소에서 QR 영수증을 받는 상황에서 출발해, 못 하면 탈락인 필수 기준 8개와 점수로 비교할 기준 8개를 정했어요." },
  { t: "따로따로 5번 조사", b: `같은 기준표로 AI 리서치 도구 5개(Claude, GPT, Gemini, Pikle, Muse)가 서로 결과를 보지 않고 각자 조사했어요. 모두 합쳐 모델 ${evidences.length}개가 나왔어요.` },
  { t: "서로 맞춰보기", b: "5개가 같은 말을 하면 믿을 만하다고 보고, 엇갈리는 값은 어느 쪽 출처가 더 직접적인지 따져서 정리했어요." },
  { t: "공식 출처로 직접 확인", b: "최종 후보 3개의 핵심 값(KC, 해상도, 속도, 무선, 가격)은 국립전파연구원과 제조사 공식 페이지를 직접 열어 다시 확인했어요." },
];

const resultLabel = { same: "같음", diff: "다름", new: "새로 발견" };

export default function Method() {
  return (
    <MainLayout>
      <PageHero eyebrow="조사 방법" title="이렇게 조사하고, 이렇게 확인했어요">
        AI 하나에 물어보고 끝낸 게 아니라, 5개가 따로 조사한 결과를 서로 맞춰보고, 마지막에 공식 출처로 직접 다시
        확인했어요.
      </PageHero>

      <div className={s.steps}>
        {steps.map((st, i) => (
          <div key={st.t} className={s.step}>
            <span className={s.stepNo}>STEP {i + 1}</span>
            <span className={s.stepTitle}>{st.t}</span>
            <span className={s.stepBody}>{st.b}</span>
          </div>
        ))}
      </div>

      <VStack gap={16} fullWidth>
        <SectionTitle title={`직접 확인한 결과 (${CHECKED_AT})`} desc="조사 문서에 있던 값과 공식 출처를 비교했어요." />
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>항목</th>
                <th>조사 문서 값</th>
                <th>직접 확인한 값</th>
                <th>결과</th>
              </tr>
            </thead>
            <tbody>
              {checks.map((c) => (
                <tr key={c.item}>
                  <th className={s.th0}>{c.item}</th>
                  <td>{c.before}</td>
                  <td>
                    {c.after}
                    <SrcRef ids={[c.src]} />
                  </td>
                  <td className={s[`res_${c.result}`]}>{resultLabel[c.result]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Card tone="subtle" padding={20}>
          <VStack gap={8} fullWidth>
            <strong>한계</strong>
            <ul className={s.limits}>
              {limits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </VStack>
        </Card>
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle
          title={
            <HStack gap={8} align="center">
              <ShieldCheck className={cs.titleIcon} /> 필수 기준 M1~M8
            </HStack>
          }
          desc="하나라도 못 하면 탈락이에요."
        />
        <div className={cs.grid}>
          {mustCriteria.map((c) => (
            <CriteriaItem key={c.code} c={c} kind="must" />
          ))}
        </div>
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle
          title={
            <HStack gap={8} align="center">
              <SlidersHorizontal className={cs.titleIcon} /> 비교 기준 C1~C8
            </HStack>
          }
          desc="통과·탈락이 아니라 점수로 비교하는 항목이에요."
        />
        <div className={cs.grid}>
          {compareCriteria.map((c) => (
            <CriteriaItem key={c.code} c={c} kind="compare" />
          ))}
        </div>
      </VStack>
    </MainLayout>
  );
}
