import { MosaicStage } from "../../components/custom/MosaicStage";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { WordSwap } from "../../components/custom/WordSwap";
import { RevealLine } from "../../components/custom/RevealLines";
import { t } from "../../lib/content";
import { useMode } from "../../lib/env";
import { easeOut, seg } from "../../lib/motion";
import { Rv, RvLine } from "../shared/Rv";
import { useInView } from "../shared/useInView";
import { SafeImg } from "../shared/SafeImg";

const k = (key: string) => t(`screens.value-compare.default.${key}`);
const TYPES = ["repeat", "explore"] as const;
type PType = (typeof TYPES)[number];

/** 「전」 = 점심 식탁 위 화면 꺼진 폰 한 장(순간 배정 「알림 없이 꺼진 폰」 · rv-03) — 두 페르소나가 같은 그림을 쓴다 */
const BEFORE_PHOTO = { src: "/assets/img/compare-before.webp", position: [50, 50] as [number, number] };

/** 후 UI 타일 — 반복 방문형 = 「점심 어디 갈까」 순간의 가본 곳 두 곳 비교 · 탐색 기록형 = 한 번에 꺼내 보이는 기록 목록 (방문 횟수 · 별점 없음) */
function Tile({ type }: { type: PType }) {
  if (type === "repeat")
    return (
      <div className="vc-tile vc-tile--compare">
        <p className="vc-tile__place">{k("repeat-tile-title")}</p>
        <div className="vc-tile__pair">
          {[1, 2].map((n) => (
            <div key={n} className="vc-tile__cell">
              <p className="vc-tile__name">{k(`repeat-tile-${n}-name`)}</p>
              <p className="vc-tile__menu">{k(`repeat-tile-${n}-menu`)}</p>
              <p className="vc-tile__rating">{k(`repeat-tile-${n}-rating`)}</p>
            </div>
          ))}
        </div>
        <p className="vc-tile__cap">{k("repeat-tile-caption")}</p>
      </div>
    );
  return (
    <div className="vc-tile vc-tile--list">
      <p className="vc-tile__place">{k("explore-tile-title")}</p>
      <ul>
        {[1, 2, 3].map((n) => (
          <li key={n}>{k(`explore-tile-row-${n}`)}</li>
        ))}
      </ul>
      <p className="vc-tile__cap">{k("explore-tile-caption")}</p>
    </div>
  );
}

function Persona({ type, photoIn, tileIn, swap, stacked, vis = 1, touch }: { type: PType; photoIn: number; tileIn: number; swap: number; stacked: boolean; vis?: number; touch?: boolean }) {
  // touch: 카드가 화면 가운데에 든 순간 제목 한 단어가 시간 기반으로 한 번 바뀐다 (WordSwap · d6)
  const mid = useInView<HTMLDivElement>(0, 0.4);
  // 정적 배치(stacked)에서는 「지금은」 사진을 장면 맨 위에 한 번만 두므로 여기서는 후 타일만 그린다 (같은 사진 두 번 금지 · rv-30)
  const before = k(`${type}-title-before`);
  const after = k(`${type}-title-after`);
  return (
    <div ref={touch ? mid.ref : undefined} className="vc" data-type={type} data-touch={touch || undefined}>
      <div className="vc__copy" style={vis < 1 ? { opacity: vis } : undefined}>
        <Rv kind="line" as="p" className="vc__label">
          {k(`${type}-label`)}
        </Rv>
        <h3 className="vc__title" data-rv={touch ? "line" : undefined}>
          <WordSwap before={before} after={after} progress={touch ? (mid.seen ? 1 : 0) : swap} stacked={stacked && !touch} />
        </h3>
        <p className="vc__after-label">{k("after-label")}</p>
      </div>
      {stacked ? (
        <div className="vc__stage vc__stage--after" data-rv={touch ? "card" : undefined}>
          <p className="vc__after-label vc__after-label--shown">{k("after-label")}</p>
          <Tile type={type} />
        </div>
      ) : (
        <div className="vc__stage">
          <p className="vc__before-label" style={vis < 1 ? { opacity: vis } : undefined}>
            {k("before-label")}
          </p>
          <MosaicStage
            photos={[{ ...BEFORE_PHOTO, alt: k(`${type}-before-alt`) }]}
            photoIn={photoIn}
            tile={<Tile type={type} />}
            tileIn={tileIn * vis}
            missingLabel={t("common.image.missing")}
          />
        </div>
      )}
    </div>
  );
}

function CompareHead({ p }: { p: number }) {
  return (
    <header className="vcp__head">
      <p className="eyebrow">{k("eyebrow")}</p>
      <h2 className="h2">
        <RevealLine p={p} a={0.01} b={0.08}>
          {k("section-title")}
        </RevealLine>
      </h2>
    </header>
  );
}

/** 10 번째 장면 — 엇갈린 높이 실사 카드(전) → 답하는 UI 타일 차오름(후) → 제목 한 단어 교체. 페르소나마다 한 묶음 · 모바일은 단어 교체 없이 두 제목을 위아래로 */
export function ValueCompare() {
  const mode = useMode();
  if (mode === "live")
    return (
      <PinnedScene id="value" length={3} ruler={10} arrive={0.2}>
        {(p) => (
          <div className="stage scene-white vcp" data-tone="light">
            <div className="wrap vcp__in">
              <CompareHead p={p} />
              <div className="vcp__slides">
                {TYPES.map((type, i) => {
                  const q = seg(p, 0.06 + i * 0.47, 0.5 + i * 0.47);
                  // 행이 바뀔 때 무대가 비지 않게 — 「지금은」 사진은 두 행이 같은 그림이라 그대로 두고 글자 · 타일만 차례로 바꾼다 (rv-47 · rv-32)
                  const vis = i === 0 ? 1 - seg(p, 0.46, 0.5) : seg(p, 0.5, 0.54);
                  const photoIn = i === 0 ? easeOut(seg(q, 0, 0.35)) : p > 0.4 ? 1 : 0;
                  return (
                    <div key={type} className="vcp__slide" style={{ pointerEvents: vis > 0.5 ? "auto" : "none" }} aria-hidden={vis < 0.5 ? true : undefined}>
                      <Persona type={type} photoIn={photoIn} tileIn={easeOut(seg(q, 0.32, 0.6))} swap={seg(q, 0.58, 0.78)} stacked={false} vis={vis} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </PinnedScene>
    );
  const touch = mode === "touch";
  return (
    <section id="value" className="scene-static scene-white" data-tone="light">
      <div className="wrap vcp__s">
        <header className="vcp__head">
          <Rv kind="line" as="p" className="eyebrow">
            {k("eyebrow")}
          </Rv>
          <h2 className="h2">
            <RvLine>{k("section-title")}</RvLine>
          </h2>
        </header>
        <Rv kind="card" as="figure" className="vc-before">
          <p className="vc__before-label">{k("before-label")}</p>
          <div className="vc-before__photo">
            <SafeImg src={BEFORE_PHOTO.src} alt={k("repeat-before-alt")} label={t("common.image.missing")} style={{ objectPosition: "50% 50%" }} />
          </div>
        </Rv>
        {TYPES.map((type) => (
          <Persona key={type} type={type} photoIn={1} tileIn={1} swap={1} stacked touch={touch} />
        ))}
      </div>
    </section>
  );
}
