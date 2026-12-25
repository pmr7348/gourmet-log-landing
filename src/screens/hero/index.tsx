import type { CSSProperties } from "react";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { RevealLines } from "../../components/custom/RevealLines";
import { ScenePhoto } from "../../components/custom/ScenePhoto";
import { t } from "../../lib/content";
import { useMinWidth, useMode, useWide } from "../../lib/env";
import { useScrub } from "../../lib/touch";
import { easeInOut, easeOut, lerp, seg } from "../../lib/motion";
import { DEMO_URL } from "../../lib/nav";
import { GhostLink } from "../shared/GhostLink";
import { MainCta } from "../shared/MainCta";
import { Rv, RvLine } from "../shared/Rv";

const k = (key: string) => t(`screens.hero.default.${key}`);
const missing = () => t("screens.hero.image-missing.photo-missing");
const CAPTION = () => [k("expanded-line-1"), k("expanded-line-2")];

/** 첫 장면 — 둥근 음식 실사 카드 1장 + 헤드라인 · 보조 문장 · CTA. PC 는 스크롤하면 카드가 화면 꽉 확장(hero p 0.04~0.78), 모바일 · 움직임 줄이기는 확장 전 모습 */
export function Hero() {
  const mode = useMode();
  const wide = useWide();
  if (mode === "live") {
    return (
      <PinnedScene id="hero" length={2} ruler={1} tone={() => "light"}>
        {(p) => <HeroStage p={p} />}
      </PinnedScene>
    );
  }
  return <HeroStatic wide={wide} />;
}

/** 둥근 카드 → 화면 꽉: 위 · 옆 · 아래 여백과 모서리가 0 으로 (design-rules 5.6). 확장 전 카드 위치 = 제목 아래 */
function cardClip(e: number, gutter: string): string {
  const r = (1 - e).toFixed(4);
  const x = `max(${gutter}, calc((100% - var(--layout-content-max-width)) / 2))`;
  return `inset(calc(${r} * clamp(calc(var(--seed-dimension-x16) * 4.7), 38vh, calc(var(--seed-dimension-x16) * 6))) calc(${r} * ${x}) calc(${r} * var(--seed-dimension-x10)) calc(${r} * ${x}) round calc(${r} * var(--seed-radius-r6)))`;
}

function HeroStage({ p }: { p: number }) {
  const big = useMinWidth(1280);
  const e = easeInOut(seg(p, 0.04, 0.78));
  const head = easeOut(seg(p, 0, 0.3));
  const headStyle: CSSProperties = { opacity: 1 - head * 1.15, translate: `0 calc(var(--seed-dimension-x16) * ${(-head * 1.1).toFixed(3)})` };
  return (
    <div className="stage hero" data-tone={e > 0.82 ? "dark" : "light"}>
      <div className="wrap hero__head" style={headStyle}>
        <div className="hero__title">
          <p className="eyebrow">{k("eyebrow")}</p>
          <h1 className="display">{k("headline")}</h1>
        </div>
        <div className="hero__side">
          <p className="lead">{k("sub")}</p>
          <div className="cta-set">
            <MainCta id="hero-signup" label={k("primary-cta")} />
            <p className="cap cta-set__note">{k("cta-note")}</p>
            <div className="cta-set__link">
              <GhostLink href={DEMO_URL} label={k("demo-link")} testId="hero-demo-link" />
            </div>
          </div>
        </div>
      </div>
      <ScenePhoto className="hero__photo" clip={cardClip(e, big ? "var(--seed-dimension-x10)" : "var(--seed-dimension-x8)")} zoom={lerp(1.12, 1, e)} src="/assets/img/hero-dining-wide.webp" alt={k("photo-alt")} position={[40, 66]} scrim eager missingLabel={missing()}>
        <p className="hero__lines stmt" style={{ opacity: seg(e, 0.8, 1) }}>
          <RevealLines lines={CAPTION()} p={p} start={0.7} step={0.1} len={0.12} />
        </p>
      </ScenePhoto>
    </div>
  );
}

/** S · M 첫 장면(touch) · 움직임 줄이기 · 화면 주소: 정적 배치. touch 에서는 라벨 → 제목 → 부제 → CTA 가 줄 드러남으로 들어오고, 스크롤하면 사진 카드가 위로 빠지며 줄어든다(M4 hero) */
function HeroStatic({ wide }: { wide: boolean }) {
  const card = useScrub<HTMLDivElement>("hero", (p, el) => {
    // 사진 카드가 위로 빠지며 줄어든다(scale 1 → .94 · translateY 0 → x6) · 사진 안 시차 translateY 0 → x4 — transform 만
    el.style.scale = String(1 - 0.06 * p);
    el.style.translate = `0 calc(var(--seed-dimension-x6) * ${p.toFixed(4)})`;
    const img = el.querySelector("img");
    if (img) img.style.translate = `0 calc(var(--seed-dimension-x4) * ${p.toFixed(4)})`;
  });
  return (
    <section id="hero" className="hero hero--static" data-tone="light">
      <div className="wrap hero__s" data-wide={wide || undefined}>
        <Rv kind="line" as="p" className="eyebrow hero__s-eyebrow">
          {k("eyebrow")}
        </Rv>
        {wide ? <h1 className="display hero__s-title">{k("headline")}</h1> : null}
        <div ref={card} className="hero__cardwrap">
          <ScenePhoto className="hero__card" src={wide ? "/assets/img/hero-dining-wide.webp" : "/assets/img/hero-dining-tall.webp"} alt={k("photo-alt")} position={wide ? [40, 66] : [50, 6]} scrim={!wide} eager missingLabel={missing()}>
            {wide ? null : (
              <h1 className="display">
                <RvLine>{k("headline")}</RvLine>
              </h1>
            )}
          </ScenePhoto>
        </div>
        <div className="hero__s-copy">
          <Rv kind="line" as="p" className="lead">
            {k("sub")}
          </Rv>
          <div className="cta-set hero__s-set">
            <Rv kind="line" className="hero__s-cta">
              <MainCta id="hero-signup" label={k("primary-cta")} />
            </Rv>
            <Rv kind="line" as="p" className="cap cta-set__note">
              {k("cta-note")}
            </Rv>
            <Rv kind="line" className="cta-set__link">
              <GhostLink href={DEMO_URL} label={k("demo-link")} testId="hero-demo-link" />
            </Rv>
          </div>
        </div>
        <p className="hero__s-caption stmt-s">
          {CAPTION().map((line) => (
            <Rv key={line} kind="line" as="span">
              {line}
            </Rv>
          ))}
        </p>
      </div>
    </section>
  );
}
