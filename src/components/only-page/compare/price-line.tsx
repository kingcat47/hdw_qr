import { prices } from "@/data/final";
import s from "./styles.module.scss";

export default function PriceLine({ model }: { model: string }) {
  const p = prices[model];
  const main = p?.kr ?? p?.abroad;
  return (
    <div className={s.price}>
      {main ? (
        <>
          <span className={s.priceTag}>{p.kr ? "국내" : "해외"}</span>
          <strong>{main}</strong>
        </>
      ) : (
        <strong className={s.priceNone}>가격 미확인</strong>
      )}
      <small>{[!p?.kr && main && "국내가 미확인", p?.note, p?.src].filter(Boolean).join(" · ")}</small>
    </div>
  );
}
