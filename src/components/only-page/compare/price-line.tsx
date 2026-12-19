import { ArrowUpRight } from "lucide-react";

import { originalText, prices, priceText } from "@/data/final";
import s from "./styles.module.scss";

export default function PriceLine({ model }: { model: string }) {
  const p = prices[model];
  const main = priceText(p);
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
      <small>{p && [originalText(p), p.note].filter(Boolean).join(" · ")}</small>
    </div>
  );
}

// 판매 페이지로 바로 가는 링크
export function ShopLinks({ model }: { model: string }) {
  const shops = prices[model]?.shops;
  if (!shops) return <span className={s.shopNone}>판매 페이지 못 찾음</span>;
  return (
    <div className={s.shops}>
      {shops.map((x) => (
        <a key={x.url} className={s.shopLink} href={x.url} target="_blank" rel="noreferrer">
          <b>
            {x.name} <ArrowUpRight />
          </b>
          <small>{x.state}</small>
        </a>
      ))}
    </div>
  );
}
