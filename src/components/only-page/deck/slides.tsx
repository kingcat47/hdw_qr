import type { ReactNode } from "react";

import { candidates, CHECKED_AT, rows, sources } from "@/data/brief";
import { mustCriteria } from "@/data/criteria";
import { evidences } from "@/data/models";
import { buildFunnel } from "@/utils/funnel";
import { confirmedText, criteriaWhy, decisionText, funnelText, nextText, pickText } from "./deck-text";
import { Bullets, Pick } from "./slide-parts";
import s from "./styles.module.scss";

export interface Slide {
  section: string;
  title: string; // 액션 타이틀: 이 장에서 내릴 결론 한 문장
  body: ReactNode;
  source?: string;
  cover?: boolean;
}

const funnel = buildFunnel();
const formC = evidences.filter((e) => e.model.form === "C");
const dropStep = (id: string) => funnel.steps.find((st) => st.dropped.some((e) => e.model.id === id));
const cWireless = formC.filter((e) => dropStep(e.model.id)?.code === "M5");
const cOther = formC.filter((e) => dropStep(e.model.id)?.code !== "M5");
const mark = { verified: "●", report: "○", warn: "▲", unknown: "✕" } as const;

export const slides: Slide[] = [
  {
    section: "",
    cover: true,
    title: "기표소용 QR 영수증 프린터 선정 검토",
    body: (
      <div className={s.coverBody}>
        <p className={s.coverSub}>후보 {evidences.length}개 비교 검토 및 추천안</p>
        <p className={s.coverMeta}>{CHECKED_AT} · 조사 5건 교차 비교 · 공식 출처 직접 확인</p>
      </div>
    ),
  },
  {
    section: "요약",
    title: "내장형 BK3-31, 단독형 SRP-352V 추천. 형태 결정 필요",
    body: (
      <div className={s.scqa}>
        {[
          ["상황", "기표소 내 투표자 대상 QR 영수증 1매 출력 필요"],
          ["문제", "무선 노출, 용지 소진 미감지, KC 미보유 기기는 사용 불가"],
          ["과제", "필수 기준 8개 전 항목 충족 기기 선정"],
          [
            "결론",
            <>
              <b>내장형: 빅솔론 BK3-31</b> (228,000원, KC 확인)
              <br />
              <b>단독형: 빅솔론 SRP-352V</b> (KC 확인, 무선 없음) / 대안 TM-m30III, NFC 탑재로 보류
              <br />
              일체형: 전 모델 탈락, 추천 없음
            </>,
          ],
        ].map(([k, v]) => (
          <div key={k as string} className={k === "결론" ? s.scqaAnswer : ""}>
            <span>{k}</span>
            <p>{v}</p>
          </div>
        ))}
        <div className={s.ask}>요청: 형태(내장형 B / 단독형 A) 결정 → 결정 즉시 실물 테스트 착수</div>
      </div>
    ),
  },
  {
    section: "후보 압축",
    title: `후보 ${funnel.total}개 중 3개 잔존. 최다 탈락 사유는 센서·무선`,
    body: (
      <div className={s.funnel}>
        <div className={s.fRow}>
          <div className={s.fBar} style={{ width: "100%" }}>
            {funnel.total}
          </div>
          <span className={s.fLabel}>조사한 모델</span>
        </div>
        {funnel.steps.map((st, i) => (
          <div key={i} className={s.fRow}>
            <div className={`${s.fBar} ${i === funnel.steps.length - 1 ? s.fEnd : ""}`} style={{ width: `${Math.max(8, (st.remain / funnel.total) * 100)}%` }}>
              {st.remain}
            </div>
            <span className={s.fLabel}>
              <b>
                −{st.dropped.length} {st.code ? `${st.code} ` : ""}
                {funnelText[st.code ?? "last"]}
              </b>
              <small>{st.dropped.map((e) => e.model.name).join(", ")}</small>
            </span>
          </div>
        ))}
      </div>
    ),
    source: "조사 문서 ①~⑤ 탈락 사유 기준. 복수 기준 해당 모델은 앞 단계에서 1회만 집계",
  },
  {
    section: "후보 압축",
    title: `일체형 단말 ${formC.length}개 전원 탈락. ${cWireless.length}개 무선 기본 탑재, ${cOther.length}개 180dpi`,
    body: (
      <div className={s.twoCol}>
        <Bullets
          items={[
            "무선 탑재 시 외부 접속을 통한 영수증 열람·변조 경로 발생 (M5)",
            "Sunmi·iMin 전 모델 무선 모듈 기본 탑재, 무선 제거 모델 없음 (조사 5건 동일 판정)",
            `${cOther.map((e) => e.model.name).join("·")}: 해상도 180dpi로 탈락 (M1)`,
            "일체형 필요 시 대안: 무선 없는 미니PC + BK3-31 함체 통합",
          ]}
        />
        <div className={s.chipBox}>
          {formC.map((e) => (
            <span key={e.model.id} className={s.chipX}>
              {e.model.maker} {e.model.name} · {dropStep(e.model.id)?.code}
            </span>
          ))}
        </div>
      </div>
    ),
    source: "조사 문서 ①~⑤ 형태 C 비교표",
  },
  {
    section: "추천안",
    title: "내장형 1순위 BK3-31. 조사 5건 전원 후보 선정, 무선 옵션 부재",
    body: (
      <div className={s.twoCol}>
        <Pick id="bk3-31" />
        <div>
          <Bullets items={pickText["bk3-31"].pros} />
          <div className={s.caution}>
            <b>확인 필요</b>
            <Bullets items={pickText["bk3-31"].cons} />
          </div>
        </div>
      </div>
    ),
    source: "S1 국립전파연구원, S4 빅솔론 공식, S7 에누리 (2026-12-18 확인)",
  },
  {
    section: "추천안",
    title: "단독형 1순위 SRP-352V. 대안 TM-m30III은 NFC 탑재 확인으로 보류",
    body: (
      <div className={s.twoEven}>
        <div>
          <Pick id="srp-352v" />
          <div className={s.caution}>
            <Bullets items={pickText["srp-352v"].cons} />
          </div>
        </div>
        <div>
          <Pick id="tm-m30iii" />
          <div className={s.caution}>
            <Bullets items={pickText["tm-m30iii"].cons} />
          </div>
        </div>
      </div>
    ),
    source: "S2·S3 국립전파연구원, S5 빅솔론 공식, S6 한국엡손 공식, S8 코스모스몰",
  },
  {
    section: "근거",
    title: "후보 간 차이는 무선·롤 지름·가격 3개 항목에 집중",
    body: (
      <table className={s.table}>
        <thead>
          <tr>
            <th />
            {candidates.map((c) => (
              <th key={c.id}>
                {c.name}
                <small>{c.rank}</small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows
            .filter((r) => ["M1", "M6", "M3", "M5", "M7", "M8", "C5"].includes(r.code))
            .map((r) => (
              <tr key={r.code}>
                <th>
                  {r.code} {r.label}
                </th>
                {candidates.map((c) => {
                  const v = r.cells[c.id];
                  return (
                    <td key={c.id} className={s[`t_${v.level}`]}>
                      <i>{mark[v.level]}</i> {v.value}
                    </td>
                  );
                })}
              </tr>
            ))}
        </tbody>
      </table>
    ),
    source: "● 공식 출처 직접 확인  ○ 조사 문서(제조사 스펙시트 인용)  ▲ 주의 필요  ✕ 정보 없음",
  },
  {
    section: "근거",
    title: `핵심 값 ${confirmedText.length}개 공식 출처로 확정`,
    body: (
      <table className={`${s.table} ${s.tableSm}`}>
        <thead>
          <tr>
            <th>항목</th>
            <th>확정 값</th>
            <th>출처</th>
          </tr>
        </thead>
        <tbody>
          {confirmedText.map((c) => (
            <tr key={c.item}>
              <th>{c.item}</th>
              <td>{c.value}</td>
              <td>{sources.find((x) => x.id === c.src)?.title.split(":")[0].split(" (")[0]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
    source: "국립전파연구원 적합성평가, 빅솔론 공식 스펙시트, 한국엡손 공식 페이지, 판매처 (2026-12-18 조회)",
  },
  {
    section: "다음 단계",
    title: "형태 결정 시 즉시 실물 테스트 착수 가능",
    body: (
      <div className={s.twoCol}>
        <div>
          <span className={s.colHead}>결정 요청 사항</span>
          <ol className={s.numbered}>
            {decisionText.map((d) => (
              <li key={d.q}>
                <b>{d.q}</b>
                <small>{d.why}</small>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <span className={s.colHead}>향후 진행</span>
          <ol className={s.timeline}>
            {nextText.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ol>
        </div>
      </div>
    ),
  },
  {
    section: "부록",
    title: "[부록 1] 필수 기준 8개. 1개라도 미충족 시 탈락",
    body: (
      <table className={`${s.table} ${s.tableSm}`}>
        <tbody>
          {mustCriteria.map((c) => (
            <tr key={c.code}>
              <th>
                {c.code} {c.name}
              </th>
              <td>{c.line}</td>
              <td className={s.why}>{criteriaWhy[c.code]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
  },
  {
    section: "부록",
    title: "[부록 2] 직접 확인 출처",
    body: (
      <ul className={s.srcList}>
        {sources.map((x) => (
          <li key={x.id}>
            <b>{x.id}</b> {x.title}
            <small>{x.url}</small>
          </li>
        ))}
      </ul>
    ),
  },
];
