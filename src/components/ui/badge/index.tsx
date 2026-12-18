import type { ReactNode } from "react";

import s from "./styles.module.scss";

export type BadgeTone = "brand" | "success" | "warning" | "danger" | "neutral";

export interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  size?: "sm" | "md";
  className?: string;
}

export default function Badge({ children, tone = "neutral", size = "md", className }: BadgeProps) {
  return (
    <span className={[s.badge, s[tone], s[size], className].filter(Boolean).join(" ")}>
      {children}
    </span>
  );
}
