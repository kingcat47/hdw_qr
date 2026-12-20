import { finalOf } from "@/data/final";
import { hookups, markText } from "@/data/hookup";
import s from "./styles.module.scss";

// 상세 화면 왼쪽: iPad·Android·이더넷으로 갈 때 필요한 것
export default function HookupBox({ model }: { model: string }) {
  const h = hookups[model];
  if (!h) {
    if (finalOf(model).status !== "out") return null;
    return <p className={s.hookNone}>탈락 모델이라 SDK·MFi·이더넷 가격은 조사하지 않았어요.</p>;
  }
  const rows: [string, string][] = [
    ["iOS SDK", markText[h.ios]],
    ["Android SDK", markText[h.android]],
    ["iPad USB (MFi)", markText[h.mfi]],
    ["USB로 쓸 때", h.usb],
    ["유선 랜으로 쓸 때", h.lan],
  ];
  return (
    <div className={s.hook}>
      <b className={s.hookTitle}>연결 방식별</b>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd className={v === "없음" || v.startsWith("못") ? s.hookWarn : ""}>{v}</dd>
          </div>
        ))}
      </dl>
      <small>{[h.mfiNote, h.note].filter(Boolean).join(" ")}</small>
      <span className={s.hookLinks}>
        {h.links.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
            {l.title}
          </a>
        ))}
      </span>
    </div>
  );
}
