import type { ReactNode } from "react";

import type { Source } from "@/utils/parseReport";
import s from "./styles.module.scss";

// **굵게**와 [출처번호]만 꾸밉니다. 글자는 원문 그대로예요.
export default function RichText({
  text,
  sources,
}: {
  text: string;
  sources: Record<string, Source>;
}) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([A-Za-z0-9_-]+)\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(
        <strong key={k++}>
          <RichText text={m[1]} sources={sources} />
        </strong>,
      );
    } else {
      const src = sources[m[2]];
      if (src) {
        out.push(
          <a
            key={k++}
            className={s.cite}
            href={src.url}
            target="_blank"
            rel="noreferrer"
            title={src.note || src.url}
            onClick={(e) => e.stopPropagation()}
          >
            {m[2]}
          </a>,
        );
      } else out.push(m[0]);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
