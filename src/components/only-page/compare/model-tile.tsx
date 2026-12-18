import { Check } from "lucide-react";

import type { ModelEvidence } from "@/data/models";
import ModelImage from "./model-image";
import VerdictDots from "./verdict-dots";
import s from "./styles.module.scss";

export default function ModelTile({
  ev,
  selected,
  onToggle,
}: {
  ev: ModelEvidence;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <button className={`${s.tile} ${selected ? s.tileOn : ""}`} onClick={onToggle} aria-pressed={selected}>
      <span className={s.check}>{selected && <Check />}</span>
      <ModelImage model={ev.model} />
      <span className={s.maker}>{ev.model.maker}</span>
      <span className={s.name}>{ev.model.name}</span>
      <VerdictDots ev={ev} />
    </button>
  );
}
