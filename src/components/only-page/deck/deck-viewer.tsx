import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { type Slide } from "./slides";
import s from "./styles.module.scss";

const W = 1280;
const H = 720;

function SlideFrame({ slide, no, total }: { slide: Slide; no: number; total: number }) {
  return (
    <div className={`${s.slide} ${slide.cover ? s.cover : ""}`}>
      {!slide.cover && <span className={s.tracker}>{slide.section}</span>}
      <h2 className={s.title}>{slide.title}</h2>
      {!slide.cover && <div className={s.rule} />}
      <div className={s.body}>{slide.body}</div>
      {!slide.cover && (
        <footer className={s.footer}>
          <span>{slide.source ? `출처: ${slide.source}` : ""}</span>
          <span>
            {no} / {total}
          </span>
        </footer>
      )}
    </div>
  );
}

// 1280×720 기준으로 그린 슬라이드를 자리 크기에 맞춰 줄이고 늘려요.
function Scaled({ slide, no, total, className }: { slide: Slide; no: number; total: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ aspectRatio: `${W} / ${H}` }}>
      <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        <SlideFrame slide={slide} no={no} total={total} />
      </div>
    </div>
  );
}

export default function DeckViewer({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const go = useCallback((n: number) => setI((p) => Math.min(slides.length - 1, Math.max(0, p + n))), [slides.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        go(1);
      }
      if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <div className={s.viewer}>
      <div className={s.thumbs}>
        {slides.map((sl, n) => (
          <button key={n} className={`${s.thumb} ${n === i ? s.thumbOn : ""}`} onClick={() => setI(n)}>
            <span className={s.thumbNo}>{n + 1}</span>
            <Scaled slide={sl} no={n + 1} total={slides.length} className={s.thumbFrame} />
          </button>
        ))}
      </div>
      <div className={s.main}>
        <div ref={stage} className={s.stage}>
          <Scaled slide={slides[i]} no={i + 1} total={slides.length} className={s.stageFrame} />
        </div>
        <div className={s.controls}>
          <button onClick={() => go(-1)} disabled={i === 0} aria-label="이전">
            <ChevronLeft />
          </button>
          <span>
            {i + 1} / {slides.length}
          </span>
          <button onClick={() => go(1)} disabled={i === slides.length - 1} aria-label="다음">
            <ChevronRight />
          </button>
          <button className={s.full} onClick={() => stage.current?.requestFullscreen()} aria-label="전체 화면">
            <Maximize2 /> 전체 화면
          </button>
        </div>
        <p className={s.hint}>← → 키로 이동</p>
      </div>
    </div>
  );
}
