import type { ReactNode } from "react";

import { Typo, VStack } from "@/components/ui";
import s from "./styles.module.scss";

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
