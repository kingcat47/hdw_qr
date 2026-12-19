import { Link } from "react-router-dom";

import { MainLayout } from "@/components/layout";
import { SectionTitle } from "@/components/only-page/common/page-hero";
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
      <section className={s.verdict} style={{ marginTop: 40 }}>
        <div>
          <span className={s.verdictEyebrow}>기표소용 QR 영수증 프린터 조사 · 결론</span>
          <h1 className={s.verdictTitle}>내장형은 BK3-31, 단독형은 SRP-352V를 추천해요</h1>
          <p className={s.verdictDesc}>
            모델 {evidences.length}개를 필수 기준 8개로 거르고, 남은 모델 중 3개를 골라 비교했어요. 핵심 값은 국립전파연구원과 제조사 공식
            페이지에서 다시 확인했어요({CHECKED_AT}). 확인하다가 엡손 TM-m30III에 NFC가 달린 걸 찾아서, 단독형은
            SRP-352V를 앞에 두고 TM-m30III는 대안으로 남겼어요. 형태(내장형/단독형)만 정해주시면 바로 실물 테스트로 넘어갈 수
            있어요.
          </p>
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
        <SectionTitle title={`${evidences.length}개에서 3개로 줄어든 과정`} desc="단계마다 몇 개가 어떤 기준 때문에 빠졌는지예요." />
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
        <SectionTitle title="더 보기" desc="조사 방법과 근거 자료예요." />
        <div className={s.appx}>
          <Link to="/method" className={s.appxCard}>
            <strong>조사 방법</strong>
            <span>기준을 어떻게 세웠고, 어떻게 교차 검증했는지</span>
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
