import type { ReactNode } from "react";

import { Typo, VStack } from "@/components/ui";
import s from "./styles.module.scss";

export default function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <VStack gap={12} fullWidth className={s.hero}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <Typo.Display className={s.heroTitle}>
        {title}
      </Typo.Display>
      {children && <Typo.Body className={s.heroDesc}>{children}</Typo.Body>}
    </VStack>
  );
}

export function SectionTitle({ title, desc }: { title: ReactNode; desc?: ReactNode }) {
  return (
    <VStack gap={6} fullWidth>
      <Typo.Headline className={s.sectionTitle}>
        {title}
      </Typo.Headline>
      {desc && <Typo.Subtext className={s.sectionDesc}>{desc}</Typo.Subtext>}
    </VStack>
  );
}
