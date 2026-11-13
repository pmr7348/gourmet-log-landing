import { BigLineList } from "../../components/custom/BigLineList";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { t } from "../../lib/content";
import { useMode } from "../../lib/env";
import { easeInOut, easeOut, seg } from "../../lib/motion";

const k = (key: string) => t(`screens.value-gains.default.${key}`);
const LINES = () => [1, 2, 3, 4].map((n) => ({ line: k(`gain-${n}-line`), desc: k(`gain-${n}-desc`) }));

/** 남색 면: 밝음 → 남색(라이트 값 blue-1000) → 다음 장면 closing 의 남색 밤(다크 값 blue-100)으로 이어진다 */
function Navy({ light, night }: { light: number; night: number }) {
  return (
    <>
      <div className="vg__navy" style={{ opacity: light }} />
      <div className="vg__night" data-seed-color-mode="dark-only" style={{ opacity: night }} />
    </>
  );
}

/** 11 번째 장면 — 가치 4개를 남색 위 큰 글자 줄 목록으로 읽는다. 문장 자체가 그림이라 장식 그래픽이 없다. 첫 줄은 남색이 된 뒤 자리에 놓인다 */
export function ValueGains() {
  const mode = useMode();
  if (mode === "live")
    return (
      <PinnedScene id="value-gains" length={2} ruler={11} tone={(p) => (p > 0.25 ? "dark" : "light")}>
        {(p) => {
          const g = easeInOut(seg(p, 0, 0.3));
          const show = easeOut(seg(p, 0.28, 0.4));
          return (
            <div className="stage vg" data-tone={g > 0.7 ? "dark" : "light"}>
              <Navy light={g} night={seg(p, 0.5, 0.95)} />
              <div className="wrap vg__in" style={{ opacity: show }}>
                <h2 className="h3 vg__title">{k("section-title")}</h2>
                <BigLineList lines={LINES()} label={k("section-title")} />
              </div>
            </div>
          );
        }}
      </PinnedScene>
    );
  return (
    <section id="value-gains" className="scene-static vg vg--static" data-tone="dark">
      <Navy light={1} night={0} />
      <div className="wrap vg__in">
        <h2 className="h3 vg__title">{k("section-title")}</h2>
        <BigLineList lines={LINES()} label={k("section-title")} scrub={mode === "touch"} />
      </div>
      <div className="vg__tail" data-seed-color-mode="dark-only" />
    </section>
  );
}
