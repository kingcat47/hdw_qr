import { useState } from "react";

import { type ModelEvidence, sizesOf } from "@/data/models";
import s from "./styles.module.scss";

// 모든 길이는 mm. viewBox도 mm 단위라 그림 비율이 실제 비율과 같아요.
const PERSON = 1700;
const DESK_H = 720; // 일반 책상 높이 (가정)
const GROUND = 1880;
const VIEW_W = 1900;

function Person({ x }: { x: number }) {
  const top = GROUND - PERSON;
  const y = (mm: number) => GROUND - mm; // 바닥에서 mm 높이
  return (
    <g className={s.person} transform={`translate(${x} 0)`}>
      <circle cx={0} cy={top + 115} r={105} />
      <rect x={-40} y={y(1500)} width={80} height={90} rx={30} />
      <rect x={-185} y={y(1470)} width={370} height={470} rx={90} />
      <rect x={-250} y={y(1440)} width={80} height={680} rx={40} />
      <rect x={170} y={y(1440)} width={80} height={680} rx={40} />
      <rect x={-165} y={y(1050)} width={150} height={1050} rx={60} />
      <rect x={15} y={y(1050)} width={150} height={1050} rx={60} />
    </g>
  );
}

export default function SizeCompare({ ev }: { ev: ModelEvidence }) {
  const sizes = sizesOf(ev);
  const [pick, setPick] = useState(0);
  if (!sizes.length) {
    return <div className={s.empty}>어느 결과에도 이 모델의 크기(mm) 값이 없어서 비교 그림을 못 그려요.</div>;
  }
  const sz = sizes[Math.min(pick, sizes.length - 1)];
  const onFloor = sz.h > 500; // 큰 기기는 바닥에 세워요
  const baseY = onFloor ? GROUND : GROUND - DESK_H;
  const deskX = 700;
  const devX = onFloor ? 800 : deskX + 500 - sz.w / 2;

  // 확대 그림: 기기를 260px 안에 맞추고 10cm 눈금을 같이 그려요
  const zoom = Math.min(220 / sz.w, 220 / sz.h);

  return (
    <div className={s.sizeWrap}>
      <div className={s.sizePick}>
        {sizes.map((x, i) => (
          <button key={i} className={`${s.sortBtn} ${i === pick ? s.sortOn : ""}`} onClick={() => setPick(i)}>
            {x.mark} {x.w}×{x.d}×{x.h}mm
          </button>
        ))}
      </div>

      <div className={s.sizeScenes}>
        <div className={s.scene}>
          <svg viewBox={`0 0 ${VIEW_W} 1900`} role="img" aria-label="키 170cm 사람과 기기 크기 비교">
            <line x1={0} x2={VIEW_W} y1={GROUND} y2={GROUND} className={s.ground} />
            <Person x={330} />
            <text x={330} y={GROUND - PERSON - 40} className={s.sceneLabel} textAnchor="middle">
              170cm
            </text>
            {!onFloor && (
              <g className={s.desk}>
                <rect x={deskX} y={GROUND - DESK_H} width={1000} height={40} rx={8} />
                <rect x={deskX + 40} y={GROUND - DESK_H + 40} width={40} height={DESK_H - 40} />
                <rect x={deskX + 920} y={GROUND - DESK_H + 40} width={40} height={DESK_H - 40} />
                <text x={deskX + 500} y={GROUND - 30} className={s.sceneSub} textAnchor="middle">
                  책상 72cm (가정)
                </text>
              </g>
            )}
            <rect x={devX} y={baseY - sz.h} width={sz.w} height={sz.h} className={s.devBox} />
            <line x1={devX + sz.w / 2} x2={devX + sz.w / 2 + 120} y1={baseY - sz.h} y2={baseY - sz.h - 160} className={s.callout} />
            <text x={devX + sz.w / 2 + 130} y={baseY - sz.h - 170} className={s.sceneLabel}>
              {ev.model.name}
            </text>
          </svg>
        </div>

        <div className={s.sceneZoom}>
          <span className={s.fgTitle}>확대해서 보기</span>
          <svg viewBox="0 0 300 300" role="img" aria-label="기기 정면 크기">
            <g transform={`translate(${150 - (sz.w * zoom) / 2} ${250 - sz.h * zoom})`}>
              <rect width={sz.w * zoom} height={sz.h * zoom} className={s.devBox} />
            </g>
            <text x={150} y={272} textAnchor="middle" className={s.zoomText}>
              가로 {sz.w}mm
            </text>
            <text
              x={150 + (sz.w * zoom) / 2 + 10}
              y={250 - (sz.h * zoom) / 2}
              className={s.zoomText}
              transform={`rotate(90 ${150 + (sz.w * zoom) / 2 + 10} ${250 - (sz.h * zoom) / 2})`}
              textAnchor="middle"
            >
              높이 {sz.h}mm
            </text>
            <line x1={20} x2={20 + 100 * zoom} y1={292} y2={292} className={s.ruler} />
            <text x={24 + 100 * zoom} y={295} className={s.zoomText}>
              10cm
            </text>
          </svg>
        </div>
      </div>

      <p className={s.sizeNote}>
        원문 값: “{sz.raw}” ({sz.mark}). 원문 숫자를 가로×깊이×높이 순서로 읽어서 정면 모습(가로·높이)만 그렸어요. 결과마다 축
        순서가 다를 수 있으니 위 버튼으로 다른 결과의 값도 눌러보세요.
      </p>
    </div>
  );
}
