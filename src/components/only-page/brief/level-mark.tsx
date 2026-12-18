import { AlertTriangle, CheckCircle2, FileText, HelpCircle } from "lucide-react";

import { type Level, levelLabel } from "@/data/brief";
import s from "./styles.module.scss";

const icons = { verified: CheckCircle2, report: FileText, warn: AlertTriangle, unknown: HelpCircle };

export default function LevelMark({ level, withText = false }: { level: Level; withText?: boolean }) {
  const Icon = icons[level];
  return (
    <span className={`${s.level} ${s[`lv_${level}`]}`} title={levelLabel[level]}>
      <Icon />
      {withText && levelLabel[level]}
    </span>
  );
}
