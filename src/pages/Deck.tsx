import { MainLayout } from "@/components/layout";
import PageHero from "@/components/only-page/common/page-hero";
import DeckViewer from "@/components/only-page/deck/deck-viewer";
import { slides } from "@/components/only-page/deck/slides";

export default function Deck() {
  return (
    <MainLayout>
      <PageHero eyebrow="보고용 슬라이드" title="사수 보고용 PPT 초안">
        결론 우선(피라미드 원칙), 장별 헤드메시지, 개조식 문체로 작성.
      </PageHero>
      <DeckViewer slides={slides} />
    </MainLayout>
  );
}
