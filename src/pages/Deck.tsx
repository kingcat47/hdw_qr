import { MainLayout } from "@/components/layout";
import DeckViewer from "@/components/only-page/deck/deck-viewer";
import { slides } from "@/components/only-page/deck/slides";

export default function Deck() {
  return (
    <MainLayout>
      <DeckViewer slides={slides} />
    </MainLayout>
  );
}
