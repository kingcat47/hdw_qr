// 해외가 원화 환산. 유럽중앙은행(ECB) 2026-12-18 고시 환율에서 계산했어요.
// 1 EUR = 1,439.74원 = 1.0704 USD = 0.83648 GBP
export const FX_DATE = "2026-12-18";
const KRW = { EUR: 1439.74, USD: 1439.74 / 1.0704, GBP: 1439.74 / 0.83648 } as const;
const sign = { EUR: "€", USD: "$", GBP: "£" } as const;

export type Currency = keyof typeof KRW;

export const toKrw = (amount: number, cur: Currency) => Math.round((amount * KRW[cur]) / 1000) * 1000;
export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
export const original = (amount: number, cur: Currency) =>
  `${sign[cur]}${amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
export const fxLine = `1유로 ${Math.round(KRW.EUR).toLocaleString("ko-KR")}원, 1달러 ${Math.round(KRW.USD).toLocaleString("ko-KR")}원, 1파운드 ${Math.round(KRW.GBP).toLocaleString("ko-KR")}원 (유럽중앙은행 ${FX_DATE} 고시 기준)`;
