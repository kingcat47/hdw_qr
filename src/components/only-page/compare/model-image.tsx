import { illustration, type ModelInfo } from "@/data/models";
import s from "./styles.module.scss";

export default function ModelImage({ model, size = "md" }: { model: ModelInfo; size?: "sm" | "md" | "lg" }) {
  const src = model.image ?? illustration(model.form);
  return (
    <div className={`${s.imgBox} ${s[`img_${size}`]}`} title={model.imageNote ?? "실물 사진을 못 구해서 그린 일러스트예요"}>
      <img src={src} alt={`${model.maker} ${model.name}`} loading="lazy" />
      {!model.image && <span className={s.illustTag}>일러스트</span>}
    </div>
  );
}
