import { sources } from "@/data/brief";
import s from "./styles.module.scss";

const byId = Object.fromEntries(sources.map((x) => [x.id, x]));

// S1… 은 직접 확인한 출처(링크), ①… 은 조사 문서 표시
export default function SrcRef({ ids }: { ids?: string[] }) {
  if (!ids?.length) return null;
  return (
    <span className={s.srcs}>
      {ids.map((id) =>
        byId[id] ? (
          <a key={id} href={byId[id].url} target="_blank" rel="noreferrer" className={s.src} title={byId[id].title}>
            {id}
          </a>
        ) : (
          <span key={id} className={s.srcDoc} title="조사 문서 번호">
            조사 {id}
          </span>
        ),
      )}
    </span>
  );
}
