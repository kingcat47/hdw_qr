import { Link } from "react-router-dom";

import { MainLayout } from "@/components/layout";
import { SectionTitle } from "@/components/only-page/common/section-title";
import BriefTable from "@/components/only-page/brief/brief-table";
import CandidateCard from "@/components/only-page/brief/candidate-card";
import Funnel from "@/components/only-page/brief/funnel";
import LevelMark from "@/components/only-page/brief/level-mark";
import { Card, VStack } from "@/components/ui";
import { askMakers, candidates, CHECKED_AT, decisions, sources } from "@/data/brief";
import { evidences } from "@/data/models";
import s from "@/components/only-page/brief/styles.module.scss";

export default function Brief() {
  return (
    <MainLayout>
      <section className={s.verdict}>
        <div>
          <h1 className={s.verdictTitle}>따로 두면 SRP-350III, 함체에 넣으면 BK3-31</h1>
        </div>
        <div className={s.stats}>
          <div className={s.stat}>
            <strong>{evidences.length}</strong>
            <span>조사한 모델</span>
          </div>
          <div className={s.stat}>
            <strong>8</strong>
            <span>필수 기준</span>
          </div>
          <div className={s.stat}>
            <strong>3</strong>
            <span>최종 후보</span>
          </div>
        </div>
      </section>

      <VStack gap={16} fullWidth>
        <SectionTitle title="최종 후보 3개" desc="일체형 단말(형태 C)은 전부 Wi-Fi·블루투스가 기본으로 들어 있어서 후보가 없어요." />
        <div className={s.cands}>
          {candidates.map((c) => (
            <CandidateCard key={c.id} c={c} />
          ))}
        </div>
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle title={`${evidences.length}개에서 3개로 줄어든 과정`} desc="AI 5개가 29개를 찾았고, 해상도 기준을 180dpi로 낮추면서 5개를 더 넣었어요. 최종 후보의 핵심 값은 공식 자료에서 확인했어요." />
        <Card tone="default" padding={24}>
          <Funnel />
        </Card>
      </VStack>

      <VStack gap={16} fullWidth>
        <SectionTitle title="후보 3개 비교" desc="칸마다 값 하나와 근거를 적었어요. 노란 칸은 자료끼리 엇갈리거나 주의할 점이 있는 곳이에요." />
        <div className={s.legendRow}>
          <LevelMark level="verified" withText /> 공식 출처를 직접 열어 확인
          <LevelMark level="report" withText /> 조사 문서가 제조사 스펙시트를 인용
          <LevelMark level="warn" withText />
          <LevelMark level="unknown" withText />
        </div>
        <BriefTable />
        <Card tone="subtle" padding={20}>
          <VStack gap={8} fullWidth>
            <strong>직접 확인한 출처 ({CHECKED_AT})</strong>
            <ul className={s.sourceList}>
              {sources.map((x) => (
                <li key={x.id}>
                  <span className={s.src}>{x.id}</span>
                  <a href={x.url} target="_blank" rel="noreferrer">
                    {x.title}
                  </a>
                </li>
              ))}
            </ul>
            <span className={s.subtle} style={{ fontSize: 13 }}>
              “조사 ①~⑤”는 독립적으로 진행한 조사 문서 5개예요. 원문은 부록에 있어요.
            </span>
          </VStack>
        </Card>
      </VStack>

      <div className={s.two}>
        <VStack gap={16} fullWidth>
          <SectionTitle title="정해주셔야 할 것" desc="이 답에 따라 후보가 하나로 정해져요." />
          <ol className={s.qList}>
            {decisions.map((d) => (
              <li key={d.q}>
                <div>
                  <div className={s.q}>{d.q}</div>
                  <div className={s.qWhy}>{d.why}</div>
                </div>
              </li>
            ))}
          </ol>
        </VStack>
        <VStack gap={16} fullWidth>
          <SectionTitle title="제조사에 물어볼 것" desc="결정 전에 확인하면 좋은 것들이에요." />
          <Card tone="subtle" padding={20}>
            {askMakers.map((g) => (
              <div key={g.to} className={s.askGroup}>
                <span className={s.askTo}>{g.to}</span>
                <ul className={s.askList}>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Card>
        </VStack>
      </div>

      <VStack gap={16} fullWidth>
        <SectionTitle title="더 보기" desc="평가 기준과 근거 자료예요." />
        <div className={s.appx}>
          <Link to="/demo" className={s.appxCard}>
            <strong>시연</strong>
            <span>사내 테스트용 프린터, 출력할 내용, 확인 항목</span>
          </Link>
          <Link to="/criteria" className={s.appxCard}>
            <strong>평가 기준</strong>
            <span>필수 기준 8개와 비교 기준 8개, 각각 필요한 이유</span>
          </Link>
          <Link to="/compare" className={s.appxCard}>
            <strong>부록 A · 모델 {evidences.length}개 전체</strong>
            <span>필터로 걸러 보고, 모델마다 탈락 이유 보기</span>
          </Link>
          <Link to="/research" className={s.appxCard}>
            <strong>부록 B · 조사 원문 5개</strong>
            <span>조사 문서 ①~⑤ 원문과 출처</span>
          </Link>
        </div>
      </VStack>
    </MainLayout>
  );
}
