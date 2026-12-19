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
              <span className={s.fCode}>{st.code}</span> {st.label} ({st.line}){" "}
              {st.dropped.length ? `−${st.dropped.length}` : "모두 통과"}
            </span>
            <span className={s.fNames}>{st.dropped.map((e) => e.model.name).join(", ")}</span>
          </div>
        </div>
      ))}
      <p className={s.fNote}>
        최종: {left.map((e) => e.model.name).join(", ")}. 필수 기준을 M1부터 차례로 적용했고, 여러 기준에 걸린 모델은 처음
        걸린 단계에서 한 번만 셌어요. 미충족이거나 확인이 안 되면 뺐어요. 국내 판매 여부로는 빼지 않았어요. 하루 투표자 수
        기준이 아직 없어서 M7은 롤 지름만 봤고, TM-m30III의 NFC는 허용할지 정할 때까지 후보로 둬요.
      </p>
    </div>
  );
}
