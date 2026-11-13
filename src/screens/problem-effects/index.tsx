import type { CSSProperties } from "react";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { RevealLine } from "../../components/custom/RevealLines";
import { ScenePhoto } from "../../components/custom/ScenePhoto";
import { t } from "../../lib/content";
import { useMode } from "../../lib/env";
import { lerp, seg } from "../../lib/motion";
import { Rv, RvLine } from "../shared/Rv";
import { useScrub } from "../../lib/touch";

const k = (key: string) => t(`screens.problem-effects.default.${key}`);
const N = [1, 2, 3] as const;
const BASE = [0, 0.34, 0.68];

/** 6 번째 장면 — 고정된 채 화면 꽉 실사 1장씩 바뀐다: ① 메뉴판 앞에서 멈춘 손 ② 같은 간판 앞에 다시 선 발 ③ 식탁에서 사진첩을 뒤적이는 손 */
function EffectsStage({ p }: { p: number }) {
  const op = [1 - seg(p, 0.3, 0.38), seg(p, 0.3, 0.38) * (1 - seg(p, 0.64, 0.72)), seg(p, 0.64, 0.72)];
  return (
    <div className="stage fx" data-tone="dark" data-seed-color-mode="dark-only">
      {N.map((n, i) => {
        const w = Math.min(1, Math.max(0, (p - BASE[i] + 0.04) / 0.38));
        const style: CSSProperties = { opacity: op[i], scale: String(lerp(1, 1.06, w)) };
        const copyOut = i < 2 ? 1 - seg(p, BASE[i] + 0.25, BASE[i] + 0.31) : 1;
        return (
          <div key={n} className="fx__slide" style={style}>
            <ScenePhoto className="fx__photo" src={`/assets/img/effect-${n}.webp`} alt={k(`effect-${n}-alt`)} scrim eager={n === 1} />
            <div className="wrap fx__copy" style={{ opacity: copyOut }}>
              <h2 className="h2">
                <RevealLine p={p} a={BASE[i] + 0.02} b={BASE[i] + 0.1}>
                  {k(`effect-${n}-title`)}
                </RevealLine>
              </h2>
              <p className="lead">
                <RevealLine p={p} a={BASE[i] + 0.08} b={BASE[i] + 0.16}>
                  {k(`effect-${n}-line`)}
                </RevealLine>
              </p>
            </div>
          </div>
        );
      })}
      <div className="wrap fx__eyebrow">
        <p className="eyebrow">{k("eyebrow")}</p>
      </div>
    </div>
  );
}

/** 사진 한 장: 카드 올라옴(사진 scale 1.06 → 1) + 위치 스크럽(translateY ±x4 · 가운데에 올 때 scale 1) — touch */
function EffectItem({ n }: { n: (typeof N)[number] }) {
  const ref = useScrub<HTMLLIElement>("pass", (p, el) => {
    const img = el.querySelector<HTMLElement>(".scene-photo__img");
    if (!img) return;
    const fy = 1 - 2 * p;
    const s = 1.08 - 0.08 * (1 - Math.abs(1 - 2 * p));
    img.style.transform = `translateY(calc(var(--seed-dimension-x4) * ${fy.toFixed(4)})) scale(${s.toFixed(4)})`;
  });
  return (
    <li ref={ref} className="fx-s__item">
      <Rv kind="card" className="fx-s__rv">
        <ScenePhoto className={`fx-s__photo${n === 2 ? " fx-s__photo--shoe" : ""}`} src={`/assets/img/effect-${n}.webp`} alt={k(`effect-${n}-alt`)} scrim>
          <div className="fx-s__copy">
            <h2 className="h2">
              <RvLine>{k(`effect-${n}-title`)}</RvLine>
            </h2>
            <p className="lead">
              <RvLine>{k(`effect-${n}-line`)}</RvLine>
            </p>
          </div>
        </ScenePhoto>
      </Rv>
    </li>
  );
}

function EffectsStatic() {
  return (
    <section id="problem-effects" className="scene-static fx-sheet" data-tone="dark" data-seed-color-mode="dark-only">
      <div className="wrap fx-s">
        <Rv kind="line" as="p" className="eyebrow">
          {k("eyebrow")}
        </Rv>
        <ul className="fx-s__list">
          {N.map((n) => (
            <EffectItem key={n} n={n} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProblemEffects() {
  const mode = useMode();
  if (mode === "live")
    return (
      <PinnedScene id="problem-effects" length={2} ruler={6} tone={() => "dark"}>
        {(p) => <EffectsStage p={p} />}
      </PinnedScene>
    );
  return <EffectsStatic />;
}
