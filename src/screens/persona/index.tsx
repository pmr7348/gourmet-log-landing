import type { CSSProperties } from "react";
import { PersonaCard } from "../../components/custom/PersonaCard";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { RevealLine } from "../../components/custom/RevealLines";
import { t } from "../../lib/content";
import { useMode } from "../../lib/env";
import { easeOut, seg } from "../../lib/motion";
import { RvLine } from "../shared/Rv";

const k = (key: string) => t(`screens.persona.default.${key}`);
const TYPES = ["repeat", "explore"] as const;
const PHOTO = { repeat: "/assets/img/persona-repeat-wide.webp", explore: "/assets/img/persona-explore-wide.webp" };
const POS: Record<"repeat" | "explore", [number, number]> = { repeat: [35, 55], explore: [45, 55] };

function PersonaBody({ p, live, touch }: { p: number; live: boolean; touch?: boolean }) {
  return (
    <div className="wrap pr">
      <header className="pr__head">
        <p className="eyebrow">{k("eyebrow")}</p>
        <h2 className="h2">
          {touch ? (
            <RvLine>{k("section-title")}</RvLine>
          ) : (
            <RevealLine p={p} a={0.02} b={0.12}>
              {k("section-title")}
            </RevealLine>
          )}
        </h2>
      </header>
      <div className="pr__cards">
        {TYPES.map((type, i) => {
          const r = easeOut(seg(p, 0.14 + i * 0.28, 0.4 + i * 0.28));
          const style: CSSProperties | undefined = live ? { opacity: r, translate: `0 calc(var(--seed-dimension-x10) * ${(1 - r).toFixed(3)})` } : undefined;
          return (
            <div key={type} className="pr__card" style={style} data-rv={touch ? "card" : undefined}>
              <PersonaCard
                type={type}
                tag={k(`${type}-tag`)}
                intro={k(`${type}-intro`)}
                momentLabel={k("moment-label")}
                quote={k(`${type}-quote`)}
                frictionLabel={k("friction-label")}
                friction={k(`${type}-friction`)}
                photo={PHOTO[type]}
                photoAlt={k(`${type}-alt`)}
                position={POS[type]}
                missingLabel={t("common.image.missing")}
                reveal={touch}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** 4 번째 장면 — 같은 틀의 사진 카드 두 장(반복 방문형 · 탐색 기록형)이 차례로 드러난다. 모바일은 세로 2장 */
export function Persona() {
  const mode = useMode();
  if (mode === "live")
    return (
      <PinnedScene id="persona" length={3} ruler={4} arrive={0.14}>
        {(p) => (
          <div className="stage scene-white" data-tone="light">
            <PersonaBody p={p} live />
          </div>
        )}
      </PinnedScene>
    );
  return (
    <section id="persona" className="scene-static scene-white" data-tone="light">
      <PersonaBody p={1} live={false} touch={mode === "touch"} />
    </section>
  );
}
