// 시안용 임시 문구 — problem-gap 「기록 카드 타일 3D」. 손으로 채워야 하는 입력 칸(식당 · 메뉴 · 금액 · 별점)이 달린 기록 카드가
// 시간 축(1일 → 1주 → 1개월 → 6개월) 위에서 촘촘 → 듬성 → 한두 장 → 멈춤으로 이어지고, 6개월 자리(재방문 알림 카드)는 비어 있다.
// 카드는 CSS 3D(perspective + rotateX)로 눕힌 판 위에 놓는다. 썸네일은 폰 스냅 사진(design/assets-src/codex/tiles). 점 지형 · three.js 없음.
import type { CSSProperties } from "react";
import { tile } from "./assets";
import { easeOut, lerp, seg } from "./hooks";
import { SafeImg } from "./parts";

type Rec = { img: string; n: string; m: string; p: string; s: string; fill: number };
const LABELS = ["식당", "메뉴", "금액", "별점"];

const DAY: Rec[] = [
  { img: "tile-04-samgyeopsal", n: "돈가네", m: "삼겹살 2인", p: "38,000원", s: "★★★★☆", fill: 4 },
  { img: "tile-01-kimchi-jjigae", n: "소소식당", m: "김치찌개", p: "9,000원", s: "★★★☆☆", fill: 4 },
  { img: "tile-02-bibimbap", n: "산아래", m: "돌솥비빔밥", p: "11,000원", s: "★★★★☆", fill: 4 },
  { img: "tile-03-tonkatsu", n: "카츠하루", m: "등심카츠", p: "13,000원", s: "★★★★★", fill: 4 },
  { img: "tile-05-jajangmyeon", n: "만리장", m: "짜장면", p: "8,000원", s: "★★★☆☆", fill: 4 },
  { img: "tile-07-sundubu", n: "두부마을", m: "순두부", p: "10,000원", s: "★★★★☆", fill: 4 },
  { img: "tile-08-gimbap", n: "소소김밥", m: "참치김밥", p: "5,000원", s: "★★★☆☆", fill: 4 },
  { img: "tile-09-croffle-latte", n: "모카빵집", m: "크로플", p: "7,500원", s: "★★★★☆", fill: 4 },
  { img: "tile-10-pasta", n: "라우라", m: "봉골레", p: "16,000원", s: "★★★★☆", fill: 4 },
];
const WEEK: Rec[] = [
  { img: "tile-11-dakgalbi", n: "춘천집", m: "닭갈비", p: "14,000원", s: "★★★★☆", fill: 3 },
  { img: "tile-12-galbitang", n: "한우촌", m: "갈비탕", p: "15,000원", s: "★★★☆☆", fill: 3 },
  { img: "tile-13-hotteok", n: "길모퉁이", m: "호떡", p: "2,000원", s: "★★★★☆", fill: 2 },
  { img: "tile-14-ramen", n: "멘야", m: "돈코츠", p: "11,000원", s: "★★★★☆", fill: 2 },
];
const MONTH: Rec[] = [
  { img: "tile-15-bossam", n: "원조보쌈", m: "보쌈", p: "35,000원", s: "★★★★☆", fill: 1 },
  { img: "tile-16-patbingsu", n: "얼음나라", m: "팥빙수", p: "9,000원", s: "★★★★☆", fill: 0 },
];

/** 판 위 자리 — 가로 %(카드 왼쪽 끝) · 세로 %(판 높이) · 기울기(도). 1일은 촘촘히 겹쳐 쌓이고, 1주는 듬성, 1개월은 한두 장 */
const DAY_POS: [number, number, number][] = [[0.5, 18, -2], [1.8, 39, 2], [3, 9, -1], [4.2, 48, 3], [5.4, 27, -3], [6.6, 3, 1], [7.8, 42, -2], [9, 21, 2], [10.2, 36, -1]];
const WEEK_POS: [number, number, number][] = [[26, 30, 2], [31, 6, -2], [36, 42, 1], [41, 20, -3]];
const MONTH_POS: [number, number, number][] = [[57, 14, 2], [63, 34, -2]];
const SLOT = { left: 81, top: 6 };
/** 시간 축 눈금 가로 % */
const TICK_X = [12, 43, 70, 91];
const TICKS = ["1일", "1주", "1개월", "6개월"];

function Card({ r, style, mini, back }: { r: Rec; style?: CSSProperties; mini?: boolean; back?: boolean }) {
  const vals = [r.n, r.m, r.p, r.s];
  return (
    <div className="gt-card" style={style} data-mini={mini || undefined} data-back={back || undefined}>
      <SafeImg className="gt-card__img" src={tile(r.img)} alt="" label="사진을 불러오지 못했어요" />
      <dl className="gt-card__rows">
        {LABELS.map((l, i) => (
          <div key={l} data-empty={i >= r.fill || undefined}>
            <dt>{l}</dt>
            <dd>{i < r.fill ? vals[i] : ""}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Slot({ style }: { style?: CSSProperties }) {
  return (
    <div className="gt-card gt-slot" style={style}>
      <span className="gt-slot__bell" aria-hidden="true" />
      <p className="gt-slot__t">재방문 알림</p>
      <p className="gt-slot__c">모인 기록이 없어요</p>
    </div>
  );
}

const reveal = (ph: number, i: number, n: number) => easeOut(seg(ph, (i / n) * 0.6, (i / n) * 0.6 + 0.4));
const appear = (t: number): CSSProperties => ({ opacity: t, translate: `0 ${((1 - t) * -36).toFixed(1)}px`, scale: String(lerp(1.06, 1, t)) });

export type GapTilesProps = {
  /** 구간별 드러난 정도 0~1 — [1일, 1주, 1개월, 6개월 자리] */
  phase: [number, number, number, number];
  vertical?: boolean;
  tilt?: "a" | "b";
  label: string;
};

export function GapTiles({ phase, vertical, tilt = "a", label }: GapTilesProps) {
  const [p0, p1, p2, p3] = phase;
  const groups: { rec: Rec[]; pos: [number, number, number][]; ph: number }[] = [
    { rec: DAY, pos: DAY_POS, ph: p0 },
    { rec: WEEK, pos: WEEK_POS, ph: p1 },
    { rec: MONTH, pos: MONTH_POS, ph: p2 },
  ];
  if (vertical) {
    const fan = [4, 3, 2];
    const step = ["var(--seed-dimension-x13)", "calc(var(--seed-dimension-x10) * 2)", "calc(var(--seed-dimension-x16) * 2)"];
    return (
      <div className="gt gt--v" role="img" aria-label={label}>
        {groups.map((g, gi) => (
          <div key={gi} className="gt-row" data-on={g.ph > 0.05 || undefined}>
            <span className="gt-row__lab">{TICKS[gi]}</span>
            <div className="gt-row__fan" style={{ "--step": step[gi] } as CSSProperties}>
              {g.rec.slice(0, fan[gi]).map((r, i) => (
                <Card key={i} r={r} mini style={{ ...appear(reveal(g.ph, i, fan[gi])), "--i": i, zIndex: 10 - i, rotate: `${[-2, 2, -1, 3][i]}deg` } as CSSProperties} />
              ))}
            </div>
          </div>
        ))}
        <div className="gt-row" data-on={p3 > 0.05 || undefined} data-last>
          <span className="gt-row__lab">{TICKS[3]}</span>
          <div className="gt-row__fan">
            <Slot style={appear(easeOut(p3))} />
            <p className="gt-row__note" style={{ opacity: easeOut(p3) }}>1개월 뒤로는 기록이 멈췄어요</p>
          </div>
        </div>
      </div>
    );
  }
  /* 진행 채움은 1개월 눈금에서 멈춘다 — 1개월 → 6개월은 끝까지 점선(기록 끊김) */
  const x = TICK_X[0] * p0 + (TICK_X[1] - TICK_X[0]) * p1 + (TICK_X[2] - TICK_X[1]) * p2;
  return (
    <div className="gt" data-tilt={tilt} role="img" aria-label={label}>
      <div className="gt__view">
        <div className="gt__plane">
          {groups.map((g, gi) =>
            g.rec.map((r, i) => {
              const [l, t, rot] = g.pos[i];
              return <Card key={`${gi}-${i}`} r={r} back={gi === 0 && i >= 2} style={{ left: `${l}%`, top: `${t}%`, rotate: `${rot}deg`, zIndex: 40 - gi * 12 - i, ...appear(reveal(g.ph, i, g.rec.length)) }} />;
            }),
          )}
          <Slot style={{ left: `${SLOT.left}%`, top: `${SLOT.top}%`, ...appear(easeOut(p3)) }} />
          <i className="gt__axis" />
          <i className="gt__axis gt__axis--stop" />
          <b className="gt__fill" style={{ width: `${x}%` }} />
        </div>
      </div>
      <ol className="gt__ticks" aria-hidden="true">
        {TICKS.map((t, i) => (
          <li key={t} style={{ left: `${TICK_X[i]}%` }} data-on={phase[i] > 0.3 || undefined} data-last={i === 3 || undefined}>
            <i />
            {t}
          </li>
        ))}
      </ol>
      <p className="gt__stop" style={{ opacity: easeOut(seg(p3, 0, 1)) }}>1개월 뒤로는 기록이 멈췄어요</p>
    </div>
  );
}
