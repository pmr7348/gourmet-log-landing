import type { CSSProperties } from "react";
import { t } from "../../../lib/content";
import { DECOR } from "../../../lib/env";
import { easeOut, lerp, seg } from "../../../lib/motion";
import { SafeImg } from "../../../screens/shared/SafeImg";
import { useScrub } from "../../../lib/touch";

/**
 * problem-gap 「기록 카드 타일 3D」. 손으로 채워야 하는 입력 칸(식당 이름 · 메뉴 · 금액 · 메모)이 달린 기록 카드가
 * 시간 축(1일 → 1주 → 1개월 → 6개월) 위에서 촘촘 → 듬성 → 한두 장 → 멈춤으로 이어지고, 6개월 자리(재방문 알림 카드)는 비어 있다.
 * 카드는 CSS 3D(perspective + rotateX)로 눕힌 판 위에 놓는다. 썸네일은 폰 스냅 사진(장식 · 카드 면적의 절반 이하).
 * 칸에 적힌 값은 막대로만 그린다(문구를 지어 넣지 않는다) — 채움 수 4 → 3 → 2 → 1 → 0.
 */
type Rec = { img: string; fill: number; bars: [number, number, number, number] };
const F = ["field-place", "field-menu", "field-price", "field-memo"] as const;

const DAY: Rec[] = [
  { img: "tile-04-samgyeopsal", fill: 4, bars: [0.5, 0.62, 0.4, 0.7] },
  { img: "tile-01-kimchi-jjigae", fill: 4, bars: [0.6, 0.45, 0.5, 0.58] },
  { img: "tile-02-bibimbap", fill: 4, bars: [0.42, 0.7, 0.45, 0.4] },
  { img: "tile-03-tonkatsu", fill: 4, bars: [0.55, 0.5, 0.38, 0.66] },
  { img: "tile-05-jajangmyeon", fill: 4, bars: [0.48, 0.4, 0.55, 0.52] },
  { img: "tile-07-sundubu", fill: 4, bars: [0.58, 0.6, 0.42, 0.45] },
  { img: "tile-08-gimbap", fill: 4, bars: [0.4, 0.52, 0.5, 0.62] },
  { img: "tile-09-croffle-latte", fill: 4, bars: [0.52, 0.46, 0.44, 0.5] },
  { img: "tile-10-pasta", fill: 4, bars: [0.46, 0.58, 0.48, 0.55] },
];
const WEEK: Rec[] = [
  { img: "tile-11-dakgalbi", fill: 3, bars: [0.5, 0.56, 0.42, 0] },
  { img: "tile-12-galbitang", fill: 3, bars: [0.58, 0.44, 0.5, 0] },
  { img: "tile-13-hotteok", fill: 2, bars: [0.46, 0.52, 0, 0] },
  { img: "tile-14-ramen", fill: 2, bars: [0.54, 0.4, 0, 0] },
];
const MONTH: Rec[] = [
  { img: "tile-15-bossam", fill: 1, bars: [0.5, 0, 0, 0] },
  { img: "tile-16-patbingsu", fill: 0, bars: [0, 0, 0, 0] },
];

/** 판 위 자리 — 가로 %(카드 왼쪽 끝) · 세로 %(판 높이) · 기울기(도). 1일은 촘촘히 겹쳐 쌓이고, 1주는 듬성, 1개월은 한두 장 */
const DAY_POS: [number, number, number][] = [[0.5, 18, -2], [1.8, 39, 2], [3, 9, -1], [4.2, 48, 3], [5.4, 27, -3], [6.6, 3, 1], [7.8, 42, -2], [9, 21, 2], [10.2, 36, -1]];
const WEEK_POS: [number, number, number][] = [[30, 30, 2], [34, 6, -2], [38, 42, 1], [42, 20, -3]];
const MONTH_POS: [number, number, number][] = [[58, 14, 2], [62, 34, -2]];
const SLOT = { x: 81, y: 6 };
/** 시간 축 눈금 가로 % */
const TICK_X = [12, 43, 70, 91];
const AXIS = ["axis-day", "axis-week", "axis-month", "axis-half-year"] as const;

const d = (k: string) => t(`screens.problem-gap.default.${k}`);

function Card({ r, style, mini, back, rv }: { r: Rec; style?: CSSProperties; mini?: boolean; back?: boolean; rv?: boolean }) {
  return (
    <div className="rt-card" style={style} data-rv={rv ? "card" : undefined} data-mini={mini || undefined} data-back={back || undefined}>
      <SafeImg className="rt-card__img" src={`/assets/tile/${r.img}.webp`} alt={DECOR} label={t("common.image.missing")} />
      <dl className="rt-card__rows">
        {F.map((f, i) => (
          <div key={f} data-empty={i >= r.fill || undefined}>
            <dt>{d(f)}</dt>
            <dd>{i < r.fill ? <i className="rt-bar" style={{ width: `${r.bars[i] * 100}%` }} /> : <span className="rt-hint">{d("field-fill-hint")}</span>}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Slot({ style, rv }: { style?: CSSProperties; rv?: boolean }) {
  return (
    <div className="rt-card rt-slot" style={style} data-rv={rv ? "card" : undefined}>
      <span className="rt-slot__bell" aria-hidden="true" />
      <p className="rt-slot__t">{d("alert-slot-title")}</p>
      <p className="rt-slot__c">{d("alert-slot-empty")}</p>
    </div>
  );
}

const reveal = (ph: number, i: number, n: number) => easeOut(seg(ph, (i / n) * 0.6, (i / n) * 0.6 + 0.4));
/** f: 판 안 세로 자리 0~1(0 = 맨 위 · 1 = 띠 바로 위) — 카드 자기 높이만큼 빼서 낮은 창에서도 카드 아래 끝이 판 밖으로 나가지 않게 한다(rv-45) */
const FMAX = 52;
const appear = (v: number, f = 0): CSSProperties => ({
  opacity: v,
  translate: `0 calc(var(--seed-dimension-x9) * ${(-(1 - v)).toFixed(3)} - ${(f * 100).toFixed(2)}%)`,
  scale: String(lerp(1.06, 1, v)),
});
/** 판 아래 띠(x16 + x4) — 카드는 이 위에만 놓여 「기록이 여기서 멈춰요」 · 눈금 글자를 덮지 않는다. top = (판 높이 − 띠) × 세로 자리 */
const topOf = (tp: number) => `calc((100% - (var(--seed-dimension-x16) + var(--seed-dimension-x4))) * ${(tp / FMAX).toFixed(4)})`;

export interface RecordTileTimelineProps {
  /** 구간별 드러난 정도 0~1 — [1일, 1주, 1개월, 6개월 자리] */
  phase: [number, number, number, number];
  /** 모바일 · 움직임 줄이기: 시간이 위 → 아래로 읽히는 세로 축 */
  vertical?: boolean;
  /** touch(S · M): 구간 라벨 줄 드러남 → 카드가 쌓임(translateY x8 → 0 · 기울기 ±2° → 본래) → 빈 알림 자리 · 시간 축 선 scaleY 스크럽. 인라인 값 없이 data-rv 만 */
  touch?: boolean;
}

export function RecordTileTimeline({ phase, vertical, touch }: RecordTileTimelineProps) {
  // 세로 시간 축 선 scaleY 0 → 1 (transform-origin 위 · 1개월에서 멈추고 이후는 점선이 덮는다)
  const axis = useScrub<HTMLDivElement>("pass", (q, el) => {
    const line = el.querySelector<HTMLElement>(".rt-axisline");
    if (line) line.style.transform = `scaleY(${q.toFixed(4)})`;
  });
  const [p0, p1, p2, p3] = phase;
  const groups: { rec: Rec[]; pos: [number, number, number][]; ph: number }[] = [
    { rec: DAY, pos: DAY_POS, ph: p0 },
    { rec: WEEK, pos: WEEK_POS, ph: p1 },
    { rec: MONTH, pos: MONTH_POS, ph: p2 },
  ];
  const label = d("tiles-alt");
  if (vertical) {
    const fan = [4, 3, 2];
    const step = ["var(--seed-dimension-x16)", "min(calc(var(--seed-dimension-x10) * 2), 25%)", "calc(var(--seed-dimension-x16) * 2)"];
    return (
      <div ref={touch ? axis : undefined} className="rt rt--v" role="img" aria-label={label}>
        {touch ? <i className="rt-axisline" aria-hidden="true" /> : null}
        {groups.map((g, gi) => (
          <div key={gi} className="rt-row" data-on={g.ph > 0.05 || undefined}>
            <span className="rt-row__lab" data-rv={touch ? "line" : undefined}>{d(AXIS[gi])}</span>
            <div className="rt-row__fan">
              {g.rec.slice(0, fan[gi]).map((r, i) => (
                <Card key={i} r={r} mini rv={touch} style={{ ...(touch ? {} : appear(reveal(g.ph, i, fan[gi]))), ...(i > 0 ? { position: "absolute", top: 0, left: `calc(${i} * (${step[gi]}))` } : {}), zIndex: 10 + i, rotate: `${[-2, 2, -1, 3][i]}deg` }} />
              ))}
            </div>
          </div>
        ))}
        <p className="rt-stop" data-rv={touch ? "line" : undefined} style={touch ? undefined : { opacity: easeOut(p3) }}>
          {d("axis-stop-note")}
        </p>
        <div className="rt-row" data-on={p3 > 0.05 || undefined} data-last>
          <span className="rt-row__lab" data-rv={touch ? "line" : undefined}>{d(AXIS[3])}</span>
          <div className="rt-row__fan">
            <Slot rv={touch} style={touch ? undefined : appear(easeOut(p3))} />
          </div>
        </div>
      </div>
    );
  }
  /* 진행 채움은 「1일」 눈금에서 시작해 1개월 눈금에서 멈춘다 — 1개월 → 6개월은 끝까지 점선(기록 끊김) */
  const x = (TICK_X[1] - TICK_X[0]) * p1 + (TICK_X[2] - TICK_X[1]) * p2;
  return (
    <div className="rt" role="img" aria-label={label}>
      <div className="rt__view">
        <div className="rt__plane">
          {groups.map((g, gi) =>
            g.rec.map((r, i) => {
              const [l, tp, rot] = g.pos[i];
              return <Card key={`${gi}-${i}`} r={r} back={i >= (gi === 0 ? 2 : 1)} style={{ left: `${l}%`, top: topOf(tp), rotate: `${rot}deg`, zIndex: 40 - gi * 12 - i, ...appear(reveal(g.ph, i, g.rec.length), tp / FMAX) }} />;
            }),
          )}
          <Slot style={{ left: `${SLOT.x}%`, top: topOf(SLOT.y), ...appear(easeOut(p3), SLOT.y / FMAX) }} />
          <i className="rt__axis" />
          <i className="rt__axis rt__axis--stop" />
          <b className="rt__fill" style={{ width: `${x}%` }} />
        </div>
      </div>
      <ol className="rt__ticks" aria-hidden="true">
        {AXIS.map((a, i) => (
          <li key={a} style={{ left: `${TICK_X[i]}%` }} data-on={phase[i] > 0.3 || undefined} data-last={i === 3 || undefined}>
            <i />
            {d(a)}
          </li>
        ))}
      </ol>
      <p className="rt__stop" style={{ opacity: easeOut(p3) }}>
        {d("axis-stop-note")}
      </p>
    </div>
  );
}
