import type { HTMLAttributes, ReactNode } from "react";

import s from "./styles.module.scss";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  tone?: "default" | "subtle" | "brand";
  padding?: 16 | 20 | 24 | 32;
}

export default function Card({
  children,
  interactive = false,
  tone = "default",
  padding = 24,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={[s.card, s[tone], s[`p${padding}`], interactive && s.interactive, className]
        .filter(Boolean)
        .join(" ")}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      {...props}
    >
      {children}
    </div>
  );
}
