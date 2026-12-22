import { useState } from "react";

import s from "./styles.module.scss";
import { demoChecks } from "@/data/demo";

const KEY = "demo-checks";

const load = (): string[] => {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
};

// 체크한 항목은 이 브라우저에만 저장돼요.
export default function CheckList() {
  const [done, setDone] = useState<string[]>(load);

  const toggle = (id: string) => {
    const next = done.includes(id) ? done.filter((x) => x !== id) : [...done, id];
    setDone(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // 저장이 막힌 브라우저에서는 화면에서만 체크돼요.
    }
  };

  return (
    <ul className={s.checks}>
      {demoChecks.map((c) => (
        <li key={c.id}>
          <label className={s.checkRow}>
            <input type="checkbox" checked={done.includes(c.id)} onChange={() => toggle(c.id)} />
            <span>
              <b>{c.what}</b>
              <span>{c.how}</span>
            </span>
            <span className={s.pass}>{c.pass}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}
