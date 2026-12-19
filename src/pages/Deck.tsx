import { MainLayout } from "@/components/layout";
import PageHero from "@/components/only-page/common/page-hero";
import DeckViewer from "@/components/only-page/deck/deck-viewer";
import { slides } from "@/components/only-page/deck/slides";

export default function Deck() {
  return (
    <MainLayout>
      <PageHero eyebrow="보고용 슬라이드" title="사수 보고용 최종 PPT">
        조사 방법, 최종 후보 3개, iPad 고정과 Android 전환 비교 순서.
      </PageHero>
      <DeckViewer slides={slides} />
    </MainLayout>
  );
}
