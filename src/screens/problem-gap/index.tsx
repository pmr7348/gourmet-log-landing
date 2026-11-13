import type { CSSProperties } from "react";
import { MaskExpandScene } from "../../components/custom/MaskExpandScene";
import type { MaskRect } from "../../components/custom/MaskExpandScene";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { RecordTileTimeline } from "../../components/custom/RecordTileTimeline";
import { RevealLine } from "../../components/custom/RevealLines";
import { t } from "../../lib/content";
import { useMode, useWide } from "../../lib/env";
import { easeInOut, seg } from "../../lib/motion";
import { Rv, RvLine } from "../shared/Rv";

const k = (key: string) => t(`screens.problem-gap.default.${key}`);

/** 문장 사이 낮은 가로 띠(폭 약 60% · 높이 x4) → 화면 전체 */
const BAR: MaskRect = { top: "calc(50% - var(--seed-dimension-x2))", right: "20%", bottom: "calc(50% - var(--seed-dimension-x2))", left: "20%", radius: "var(--seed-radius-r2)" };
const FULL: MaskRect = { top: "0%", right: "0%", bottom: "0%", left: "0%", radius: "0%" };

function GapStage({ p }: { p: number }) {
  const e = easeInOut(seg(p, 0.04, 0.34));
  const ph: [number, number, number, number] = [seg(p, 0.46, 0.58), seg(p, 0.58, 0.7), seg(p, 0.7, 0.82), seg(p, 0.82, 0.94)];
  const row = (dir: number): CSSProperties => ({ translate: `0 calc(${dir} * ${(e * 46).toFixed(2)}vh)`, opacity: 1 - e * 1.2 });
  return (
    <div className="stage gap">
      <div className="gap__light" data-tone="light">
        <p className="eyebrow gap__eyebrow" style={{ opacity: 1 - e * 1.4 }}>
          {k("eyebrow")}
        </p>
        <p className="stmt gap__row" style={row(-1)}>
          {k("statement-line-1")}
        </p>
        <i className="gap__slot" />
        <p className="stmt gap__row" style={row(1)}>
          {k("statement-line-2")}
        </p>
      </div>
      <MaskExpandScene className="gap__dark" from={BAR} to={FULL} progress={e}>
        <div className="gap__dark-in" data-tone="dark" data-seed-color-mode="dark-only">
          <div className="wrap gap__copy">
            <h2 className="stmt">
              <RevealLine p={p} a={0.34} b={0.44}>
                {k("statement-sub")}
              </RevealLine>
            </h2>
          </div>
          <div className="gap__tmap">
            <RecordTileTimeline phase={ph} />
          </div>
        </div>
      </MaskExpandScene>
    </div>
  );
}

function GapStatic({ wide, touch }: { wide: boolean; touch: boolean }) {
  // 세로 시간 축 선 scaleY 0 → 1 스크럽은 RecordTileTimeline(vertical)이 맡는다
  return (
    <section id="problem" className="scene-static gap-sheet" data-tone="dark" data-seed-color-mode="dark-only">
      <div className="wrap gap-s">
        <Rv kind="line" as="p" className="eyebrow">
          {k("eyebrow")}
        </Rv>
        <h2 className="stmt gap-s__lines">
          <RvLine>{k("statement-line-1")}</RvLine>
          <RvLine>{k("statement-line-2")}</RvLine>
        </h2>
        <Rv kind="line" as="p" className="stmt gap-s__sub">
          {k("statement-sub")}
        </Rv>
        <div className={wide ? "gap-s__h" : "gap-s__v"}>
          <RecordTileTimeline phase={[1, 1, 1, 1]} vertical={!wide} touch={touch} />
        </div>
      </div>
    </section>
  );
}

/** 5 번째 장면 — 문장 사이 막대가 자라 화면을 덮은 뒤, 시간 축 위 기록 카드가 촘촘 → 듬성 → 한두 장 → 멈춤, 6개월 알림 자리는 비어 있다 (모바일은 둥근 윗모서리 검정 시트 + 세로 시간 축) */
export function ProblemGap() {
  const mode = useMode();
  const wide = useWide();
  if (mode === "live")
    return (
      <PinnedScene id="problem" length={4} ruler={5} arrive={0.46} tone={(p) => (p > 0.3 ? "dark" : "light")}>
        {(p) => <GapStage p={p} />}
      </PinnedScene>
    );
  return <GapStatic wide={wide} touch={mode === "touch"} />;
}
