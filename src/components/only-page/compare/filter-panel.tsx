import { RotateCcw } from "lucide-react";

import { Checkbox } from "@/components/ui";
import s from "./styles.module.scss";

export interface FilterGroup {
  key: string;
  title: string;
  hint?: string;
  options: { value: string; label: string; count: number }[];
}

export default function FilterPanel({
  groups,
  value,
  onChange,
  onReset,
}: {
  groups: FilterGroup[];
  value: Record<string, string[]>;
  onChange: (key: string, v: string[]) => void;
  onReset: () => void;
}) {
  return (
    <aside className={s.panel}>
      <div className={s.panelHead}>
        <span className={s.panelTitle}>필터</span>
        <button className={s.reset} onClick={onReset}>
          <RotateCcw /> 초기화
        </button>
      </div>
      {groups.map((g) => (
        <div key={g.key} className={s.fgroup}>
          <span className={s.fgTitle}>{g.title}</span>
          {g.hint && <span className={s.fgHint}>{g.hint}</span>}
          <div className={s.fgOptions}>
            {g.options.map((o) => {
              const on = value[g.key]?.includes(o.value) ?? false;
              return (
                <Checkbox
                  key={o.value}
                  size="sm"
                  checked={on}
                  onCheckedChange={(c) =>
                    onChange(g.key, c ? [...(value[g.key] ?? []), o.value] : (value[g.key] ?? []).filter((x) => x !== o.value))
                  }
                  label={
                    <span className={s.optLabel}>
                      {o.label} <span className={s.optCount}>{o.count}</span>
                    </span>
                  }
                />
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}
