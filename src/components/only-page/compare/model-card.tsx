import { ChevronRight } from "lucide-react";

import { Badge, Checkbox } from "@/components/ui";
import { finalOf, finalTone } from "@/data/final";
import type { ModelEvidence } from "@/data/models";
import ModelImage from "./model-image";
import PriceLine, { ShopLinks } from "./price-line";
import { hookups } from "@/data/hookup";
import s from "./styles.module.scss";

// 카드를 누르면 상세 창이 열리고, 아래 체크박스는 나란히 비교 표에 넣고 빼요.
export default function ModelCard({
  ev,
  selected,
  onToggle,
  onDetail,
}: {
  ev: ModelEvidence;
  selected: boolean;
  onToggle: () => void;
  onDetail: () => void;
}) {
  const v = finalOf(ev.model.id);
  return (
    <div className={`${s.mcard} ${v.status === "final" ? s.mcardFinal : ""}`}>
      <button className={s.mcardMain} onClick={onDetail} aria-label={`${ev.model.name} 상세 보기`}>
        <ModelImage model={ev.model} />
        <span className={s.mcardTop}>
          <span className={s.maker}>
            {ev.model.maker} · 형태 {ev.model.form}
          </span>
          <Badge size="sm" tone={finalTone[v.status]}>
            {v.label}
          </Badge>
        </span>
        <span className={s.name}>
          {ev.model.name} <ChevronRight />
        </span>
        <PriceLine model={ev.model.id} />
        {hookups[ev.model.id] && (
          <span className={s.mcardLan}>
            <b>유선 랜</b>
            {hookups[ev.model.id].lan}
          </span>
        )}
        <span className={s.mcardWhy}>{v.why}</span>
      </button>
      <div className={s.mcardShop}>
        <ShopLinks model={ev.model.id} />
      </div>
      <div className={s.mcardPick}>
        <Checkbox size="sm" checked={selected} onCheckedChange={onToggle} label="나란히 비교" />
      </div>
    </div>
  );
}
