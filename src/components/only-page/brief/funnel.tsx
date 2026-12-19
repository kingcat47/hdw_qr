import { buildFunnel } from "@/utils/funnel";
import s from "./styles.module.scss";

const { steps, left, total: TOTAL } = buildFunnel();

export default function Funnel() {
  return (
    <div className={s.funnel}>
      <div className={s.fRow}>
        <div className={s.fBarWrap}>
          <div className={`${s.fBar} ${s.fStart}`} style={{ width: "100%" }}>
            조사한 모델 {TOTAL}개
          </div>
        </div>
        <div className={s.fDrop} />
      </div>
      {steps.map((st, i) => (
        <div key={i} className={s.fRow}>
          <div className={s.fBarWrap}>
            <div
              className={`${s.fBar} ${i === steps.length - 1 ? s.fEnd : ""}`}
              style={{ width: `${Math.max(16, (st.remain / TOTAL) * 100)}%` }}
            >
              {st.remain}개 남음
            </div>
          </div>
          <div className={s.fDrop}>
            <span className={s.fDropHead}>
              −{st.dropped.length} {st.code && <span className={s.fCode}>{st.code}</span>} {st.label}
            </span>
            <span className={s.fNames}>{st.dropped.map((e) => e.model.name).join(", ")}</span>
          </div>
        </div>
      ))}
      <p className={s.fNote}>
        최종: {left.map((e) => e.model.name).join(", ")}. 기준 여러 개에 걸린 모델은 위쪽 단계에서 한 번만 셌어요. 단계는
        조사 문서들의 탈락 사유에 재조사 결과를 더해서 나눴어요. 국내 판매 여부로는 빼지 않았어요. 그래서 국내 가격을 못
        찾은 SRP-352V도 남아 있어요. TM-m30III는 NFC를 허용할지 정할 때까지 후보로 둬요.
      </p>
    </div>
  );
}
