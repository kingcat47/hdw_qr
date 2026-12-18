import { useState } from "react";

import { Badge, HStack, Modal, Typo } from "@/components/ui";
import type { ResultData } from "@/data/results";
import ReportView from "./report-view";
import s from "./styles.module.scss";

export default function ResultModal({ data, onClose }: { data: ResultData | null; onClose: () => void }) {
  const [active, setActive] = useState<string | null>(null);
  if (!data) return null;

  const sections = data.report.blocks.filter(
    (b): b is Extract<typeof b, { type: "heading" }> => b.type === "heading" && b.level <= 3,
  );

  const jump = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={
        <HStack gap={12} align="center">
          <span>
            결과 {data.no} {data.mark}
          </span>
          <Badge tone="brand">{data.recommend.A.split(" (")[0]}</Badge>
          <Badge tone="brand">{data.recommend.B.split(" (")[0]}</Badge>
        </HStack>
      }
      description={`${data.origin} · 원문 그대로 옮긴 상세 표예요. 셀 색은 ✅ 🟡 ❓ 표시를 따라 칠했고, 작은 번호를 누르면 출처가 열려요.`}
      headerExtra={
        <div className={s.modalTools}>
          <div className={s.legend}>
            <span className={`${s.dot} ${s.c_ok}`} /> <Typo.Caption>✅ 공식 확인</Typo.Caption>
            <span className={`${s.dot} ${s.c_indirect}`} /> <Typo.Caption>🟡 간접 근거</Typo.Caption>
            <span className={`${s.dot} ${s.c_mixed}`} /> <Typo.Caption>섞여 있음</Typo.Caption>
            <span className={`${s.dot} ${s.c_unknown}`} /> <Typo.Caption>❓ 확인 못 함</Typo.Caption>
            <span className={`${s.dot} ${s.c_fail}`} /> <Typo.Caption>❌ 미충족</Typo.Caption>
          </div>
          <div className={s.toc}>
            {sections.map((h) => (
              <button
                key={h.id}
                className={`${s.tocItem} ${active === h.id ? s.tocActive : ""} ${h.level === 3 ? s.tocSub : ""}`}
                onClick={() => jump(h.id)}
              >
                {h.text.replace(/\s*\(.*?\)\s*$/, "")}
              </button>
            ))}
          </div>
        </div>
      }
    >
      {data.caveat && <div className={s.caveat}>참고: {data.caveat}</div>}
      <ReportView report={data.report} />
    </Modal>
  );
}
