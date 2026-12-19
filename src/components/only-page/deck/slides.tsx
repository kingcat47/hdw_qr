import type { ReactNode } from "react";

import { SHOP_CHECKED } from "@/data/final";
import { fxLine } from "@/data/fx";
import { candidates, CHECKED_AT, dropReasons, rows, sources } from "@/data/brief";
import { mustCriteria } from "@/data/criteria";
import { evidences } from "@/data/models";
import { results } from "@/data/results";
import { buildFunnel } from "@/utils/funnel";
import {
  aiTools,
  caseAndroid,
  caseIpad,
  caseRows,
  confirmedText,
  criteriaWhy,
  decisionText,
  finalText,
  methodText,
  nextText,
  priceRows,
  shopRows,
} from "./deck-text";
import { Bullets, CaseTable, FinalCard } from "./slide-parts";
import s from "./styles.module.scss";

export interface Slide {
  section: string;
  title: string; // 액션 타이틀: 이 장에서 내릴 결론 한 문장
  body: ReactNode;
  source?: string;
  cover?: boolean;
}

const funnel = buildFunnel();
const mark = { verified: "●", report: "○", warn: "▲", unknown: "✕" } as const;
const short = (x: string) => x.split(" (")[0];
const dropList = funnel.steps.flatMap((st) =>
  st.dropped.map((e) => ({ code: st.code, name: short(e.model.name), why: dropReasons[e.model.id].why })),
);
const half = Math.ceil(dropList.length / 2);

export const slides: Slide[] = [
  {
    section: "",
    cover: true,
    title: "기표소용 QR 영수증 프린터 선정 결과",
    body: (
      <div className={s.coverBody}>
        <p className={s.coverSub}>최종 후보 3개와 단말별(iPad 고정 / Android 전환) 비용 비교</p>
        <p className={s.coverMeta}>2026-12-19 · 모델 {evidences.length}개 조사 · AI 5개 교차 조사 · 공식 출처 확인</p>
      </div>
    ),
  },
  {
    section: "요약",
    title: "최종 후보 3개. 단말 선택에 따라 추천 모델과 비용 변동",
    body: (
      <div className={s.scqa}>
        {[
          ["조사", `필수 기준 8개 설정, AI 5개로 모델 ${evidences.length}개 조사, Claude가 결과 종합`],
          ["후보", "빅솔론 BK3-31 (내장형) / 빅솔론 SRP-352V (단독형) / 엡손 TM-m30III (단독형, NFC 탑재)"],
          ["경우 1", "iPad 고정: TM-m30III 352,000원. 단말 추가 구매 없음, NFC 허용과 엡손 확인 필요"],
          ["경우 2", "Android 전환: BK3-31 228,000원 + 단말 구매비. 일반 USB 직결, Apple 승인 불필요"],
          [
            "결론",
            <>
              <b>유선 전용 원칙·일정 우선: Android 전환 + BK3-31</b>
              <br />
              <b>초기 비용 우선: iPad 고정 + TM-m30III</b> (NFC 허용 시)
            </>,
          ],
        ].map(([k, v]) => (
          <div key={k as string} className={k === "결론" ? s.scqaAnswer : ""}>
            <span>{k}</span>
            <p>{v}</p>
          </div>
        ))}
        <div className={s.ask}>요청: 단말 방향(iPad 고정 / Android 전환) 결정</div>
      </div>
    ),
  },
  {
    section: "조사 방법",
    title: "조건 설정 → AI 5개 조사 → Claude 종합 → 공식 출처 확인",
    body: (
      <div className={s.flow}>
        {methodText.map((m, i) => (
          <div key={m.t}>
            <span>{i + 1}</span>
            <b>{m.t}</b>
            <Bullets items={m.items} />
          </div>
        ))}
      </div>
    ),
  },
  {
    section: "조사 방법",
    title: "필수 기준 8개. 1개라도 미충족 시 탈락",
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
    source: "(안) 표기는 제안값",
  },
  {
    section: "조사 방법",
    title: `AI 5개에 같은 기준으로 개별 조사 의뢰. ${results.filter((r) => r.recommend.B.includes("BK3-31")).length}개가 내장형 BK3-31 추천`,
    body: (
      <>
        <div className={s.aiRow}>
          {aiTools.map((a) => (
            <b key={a}>{a}</b>
          ))}
        </div>
        <table className={`${s.table} ${s.tableLg}`}>
          <thead>
            <tr>
              <th>조사 결과</th>
              <th>단독형 추천</th>
              <th>내장형 추천</th>
              <th>일체형 추천</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.no}>
                <th>{r.mark}</th>
                <td>{short(r.recommend.A)}</td>
                <td>{short(r.recommend.B).replace(" 조건부", "")}</td>
                <td>없음</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    ),
    source: "조사 결과 ①~⑤. 번호는 정리 순서이며 위 AI 이름 순서와 무관",
  },
  {
    section: "후보 압축",
    title: `필수 기준을 M1부터 순서대로 적용: ${funnel.total}개 → ${funnel.passed}개 충족 → 최종 ${funnel.left.length}개`,
    body: (
      <div className={s.gate}>
        <div className={s.gateHead}>
          <span>기준 (통과선)</span>
          <span>남은 모델 (시작 {funnel.total}개)</span>
          <span>탈락 모델</span>
        </div>
        {funnel.steps.map((st, i) => (
          <div key={st.code} className={st.dropped.length ? "" : s.gateSame}>
            <span>
              <b>
                {st.code} {st.label}
              </b>
              <small>{st.line}</small>
            </span>
            <span className={s.gateTrack}>
              <i
                className={i === funnel.steps.length - 1 ? s.fEnd : ""}
                style={{ width: `${Math.max(12, (st.remain / funnel.total) * 100)}%` }}
              >
                {st.remain}
              </i>
            </span>
            <span>
              <b>{st.dropped.length ? `−${st.dropped.length}` : "전부 통과"}</b>
              {st.dropped.map((e) => short(e.model.name)).join(", ")}
            </span>
          </div>
        ))}
      </div>
    ),
    source: "AI 조사 결과 ①~⑤, 공식 자료 확인. 미충족·미확인 시 탈락, 처음 걸린 단계에서 1회 집계. (안)은 제안값. TM-m30III는 NFC 허용 여부 결정 전까지 유지",
  },
  {
    section: "최종 후보",
    title: "최종 후보 3개: 내장형 1개, 단독형 2개. SRP-352V는 국내가 미확인",
    body: (
      <div className={s.threeCol}>
        {finalText.map((f) => (
          <FinalCard key={f.id} {...f} />
        ))}
      </div>
    ),
    source: "국립전파연구원, 빅솔론·한국엡손 공식 자료, 에누리, 코스모스몰, Industry-Electronics",
  },
  {
    section: "단말별 비교",
    title: "경우 2가지: iPad 고정 시 프린터 선택 제한, Android 전환 시 일반 USB 직결",
    body: <CaseTable rows={caseRows} />,
    source: "caniuse WebUSB, 엡손 iOS 앱 승인 절차, 빅솔론 BK3 브로슈어, NVD CVE-2026-23767",
  },
  ...[caseIpad, caseAndroid].map((c) => ({
    section: "단말별 비교",
    title: c.title,
    body: (
      <>
        <table className={`${s.table} ${s.tableLg}`}>
          <thead>
            <tr>
              <th>모델</th>
              <th>연결 방식</th>
              <th>프린터 가격</th>
              <th>조건</th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r.name} className={r.best ? s.best : ""}>
                <th>{r.name}</th>
                <td>{r.how}</td>
                <td>
                  <b>{r.price}</b>
                </td>
                <td>{r.cond}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={`${s.twoEven} ${s.gapTop}`}>
          <div className={s.plus}>
            <b>유리한 점</b>
            <Bullets items={c.pros} />
          </div>
          <div className={s.caution}>
            <b>감수할 점</b>
            <Bullets items={c.cons} />
          </div>
        </div>
      </>
    ),
    source: c.source,
  })),
  {
    section: "단말별 비교",
    title: "기표소 1곳 초기 비용은 iPad 고정이 유리. 국내가 기준 352,000원 대 596,500원",
    body: (
      <>
        <table className={`${s.table} ${s.tableLg}`}>
          <thead>
            <tr>
              <th>모델</th>
              <th>경우 1. iPad 고정</th>
              <th>경우 2. Android + 태블릿</th>
              <th>프린터만 비교</th>
            </tr>
          </thead>
          <tbody>
            {priceRows.map((r) => (
              <tr key={r.name}>
                <th>{r.name}</th>
                <td className={r.best === "ipad" ? s.bestCell : ""}>{r.ipad}</td>
                <td className={r.best === "android" ? s.bestCell : ""}>{r.android}</td>
                <td>{r.diff}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={s.note}>
          <Bullets
            items={[
              "초록 칸은 국내가 확인 모델 중 최저. iPad는 보유 기기 사용 전제",
              "태블릿은 갤럭시 탭 A9+ 출시가 368,500원 적용. 현재가와 다를 수 있어 견적 필요",
              "iPad USB 직결 시 Apple Developer Program 연 약 13만 원 별도 (개발사 계정당, 대수 무관)",
              "제외 항목: BK3-31 함체, iPad용 이더넷 어댑터, 거치대, 용지, 예비기",
            ]}
          />
        </div>
      </>
    ),
    source: "에누리, 코스모스몰, 아이포스몰, koncept-l.pl, 디지털데일리(태블릿 출시가)",
  },
  {
    section: "단말별 비교",
    title: "구매처: BK3-31·TM-m30III는 국내 구매 가능, 빅솔론 단독형은 해외 판매처만 확인",
    body: (
      <>
        <table className={`${s.table} ${s.tableLg}`}>
          <thead>
            <tr>
              <th>모델</th>
              <th>구성</th>
              <th>가격</th>
              <th>판매 상태</th>
              <th>구매 페이지</th>
            </tr>
          </thead>
          <tbody>
            {shopRows.map((r) => (
              <tr key={r.name}>
                <th>{r.name}</th>
                <td>{r.type}</td>
                <td>
                  <b>{r.price}</b>
                </td>
                <td>{r.state}</td>
                <td>
                  <a className={s.shopLink} href={r.url} target="_blank" rel="noreferrer">
                    {r.shop} ↗
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={s.note}>
          <Bullets items={["해외 판매처의 한국 배송 여부, 관세, 카드 수수료는 미확인", "해외 제품은 국내 전원 규격과 A/S 확인 필요"]} />
        </div>
      </>
    ),
    source: `판매 페이지 ${SHOP_CHECKED} 조회, VAT 포함가. 환율 ${fxLine}`,
  },
  {
    section: "결론",
    title: "유선 전용 원칙이면 Android 전환 + BK3-31 추천",
    body: (
      <div className={s.twoEven}>
        <div className={s.verdict}>
          <span>유선 전용·일정 우선 (추천)</span>
          <strong>Android 전환 + BK3-31</strong>
          <Bullets
            items={[
              "프린터에 무선 기능 없음, 랜 포트 미사용",
              "Apple 승인 절차 없음",
              "필수 기준 8개 충족, AI 5개 모두 후보로 선정",
              "단말 구매비와 함체 제작비 추가",
            ]}
          />
        </div>
        <div className={s.verdict}>
          <span>초기 비용 우선</span>
          <strong>iPad 고정 + TM-m30III</strong>
          <Bullets
            items={[
              "보유 iPad 활용, 프린터 352,000원",
              "이더넷 기본 탑재, 추가금 없음",
              "NFC 허용 또는 차폐 조건 필요",
              "USB 직결 시 엡손 PPID 발급 가능 여부 확인 필요",
            ]}
          />
        </div>
      </div>
    ),
  },
  {
    section: "다음 단계",
    title: "단말 방향 결정 후 실물 테스트 진행",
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
    title: `[부록 1] 모델별 제외 사유 ${dropList.length}건`,
    body: (
      <div className={s.twoEven}>
        {[dropList.slice(0, half), dropList.slice(half)].map((list, i) => (
          <table key={i} className={`${s.table} ${s.tableSm}`}>
            <tbody>
              {list.map((d) => (
                <tr key={d.name}>
                  <td>
                    <b>{d.code}</b>
                  </td>
                  <th>{d.name}</th>
                  <td>{d.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    ),
    source: "AI 조사 결과 ①~⑤, 제조사 공식 자료, 국립전파연구원 적합성평가 검색",
  },
  {
    section: "부록",
    title: "[부록 2] 최종 후보 사양 비교",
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
    source: "● 공식 출처 직접 확인  ○ 조사 결과 인용  ▲ 주의 필요  ✕ 정보 없음",
  },
  {
    section: "부록",
    title: `[부록 3] 공식 출처로 확정한 값 ${confirmedText.length}개`,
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
    source: `국립전파연구원 적합성평가, 제조사 공식 자료, 판매처 (${CHECKED_AT} 조회)`,
  },
  {
    section: "부록",
    title: "[부록 4] 직접 확인 출처",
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
