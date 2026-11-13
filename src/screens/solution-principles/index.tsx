import { PinnedScene } from "../../components/custom/PinnedScene";
import { RevealLine } from "../../components/custom/RevealLines";
import { ValueCounterCard } from "../../components/custom/ValueCounterCard";
import { t } from "../../lib/content";
import { useMode } from "../../lib/env";
import { easeOut, seg } from "../../lib/motion";
import { RvLine } from "../shared/Rv";
import { splitDot } from "../shared/splitDot";
import { useInView } from "../shared/useInView";
import type { CSSProperties, ReactNode } from "react";

const k = (key: string) => t(`screens.solution-principles.default.${key}`);
const TONES = ["carrot", "blue", "gray"] as const;
const ICON = ["zero-input", "first-nudge", "menu-memory"] as const;

/** 원칙마다 그 문장이 보이는 값 바뀜 카드 (입력 칸 4 → 0 · 알림이 먼저 도착 · 메뉴 목록에 지난 메뉴가 붙음) */
function cardValues(i: number): { from: ReactNode; to: ReactNode } {
  if (i === 0) return { from: k("principle-1-card-before"), to: k("principle-1-card-after") };
  if (i === 1) return { from: k("principle-2-card-before"), to: splitDot(k("principle-2-card-after")) };
  return {
    from: (
      <span className="vcc-menu">
        <span className="vcc-menu__t">{k("principle-3-card-title")}</span>
        <span className="vcc-menu__meta">{k("principle-3-card-tag")}</span>
        <span className="vcc-menu__row">{k("principle-3-card-item-1")}</span>
      </span>
    ),
    to: (
      <span className="vcc-menu">
        <span className="vcc-menu__t">{k("principle-3-card-title")}</span>
        <span className="vcc-menu__meta">{k("principle-3-card-tag")}</span>
        <span className="vcc-menu__row">{k("principle-3-card-item-1")}</span>
        <span className="vcc-menu__row">{k("principle-3-card-item-2")}</span>
      </span>
    ),
  };
}

/** 원칙 한 칸 — touch 에서는 카드가 화면 가운데에 든 순간 값이 1회 굴러간다 (세 원칙은 각자 진입 · M4) */
function Principle({ i, rolled, both, style, touch }: { i: number; rolled: boolean; both: boolean; style?: CSSProperties; touch?: boolean }) {
  const n = i + 1;
  const { ref, seen } = useInView<HTMLLIElement>(0, 0.24);
  const v = cardValues(i);
  // 정적 배치: 세 번째(메뉴 목록) 카드는 끝 상태만 — 시작 목록을 위에 한 번 더 쌓으면 데이터 중복처럼 읽힌다
  const from = both && i === 2 ? null : v.from;
  return (
    <li ref={ref} className="sp__panel" data-tone={TONES[i]} style={style} data-rv={touch ? "card" : undefined}>
      <span className={`sp__icon sp__icon--${ICON[i]}`} aria-hidden="true" />
      <h3 className="h3">{k(`principle-${n}-title`)}</h3>
      <p className="body">{k(`principle-${n}-desc`)}</p>
      <ValueCounterCard tone="white" from={from} to={v.to} rolled={touch ? seen : rolled} both={both} className="sp__vcc" />
    </li>
  );
}

function PrinciplesBody({ p, rolled, both, live, touch }: { p: number; rolled: boolean[]; both: boolean; live: boolean; touch?: boolean }) {
  return (
    <div className="wrap sp">
      <header className="sp__head">
        <h2 className="h2">
          {touch ? (
            <RvLine>{k("principles-title")}</RvLine>
          ) : (
            <RevealLine p={p} a={0.02} b={0.1}>
              {k("principles-title")}
            </RevealLine>
          )}
        </h2>
      </header>
      <ul className="sp__cards">
        {[0, 1, 2].map((i) => {
          const r = easeOut(seg(p, 0.26 + i * 0.12, 0.42 + i * 0.12));
          const style: CSSProperties | undefined = live ? { opacity: r, translate: `0 calc(var(--seed-dimension-x10) * ${(1 - r).toFixed(3)})` } : undefined;
          return <Principle key={i} i={i} rolled={rolled[i]} both={both} style={style} touch={touch} />;
        })}
      </ul>
    </div>
  );
}

/** 8 번째 장면 — 숨 고르기. 원칙 3개 칩 문장 + 값이 바뀌는 카드 3장(파스텔 패널). 값 바뀜은 시간 기반으로 굴러가고 모바일에서도 유지 */
export function SolutionPrinciples() {
  const mode = useMode();
  if (mode === "live")
    return (
      <PinnedScene id="solution-principles" length={2} ruler={8} tone={() => "light"}>
        {(p) => (
          <div className="stage scene-white" data-tone="light">
            <PrinciplesBody p={p} rolled={[p > 0.5, p > 0.62, p > 0.74]} both={false} live />
          </div>
        )}
      </PinnedScene>
    );
  const reduced = mode === "reduced";
  return (
    <section id="solution-principles" className="scene-static scene-white" data-tone="light">
      <PrinciplesBody p={1} rolled={[true, true, true]} both={reduced} live={false} touch={mode === "touch"} />
    </section>
  );
}
