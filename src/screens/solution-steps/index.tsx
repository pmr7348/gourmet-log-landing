import { useState } from "react";
import type { CSSProperties } from "react";
import { MaskExpandScene } from "../../components/custom/MaskExpandScene";
import type { MaskRect } from "../../components/custom/MaskExpandScene";
import { PhoneMockup3D } from "../../components/custom/PhoneMockup3D";
import type { PhoneShot } from "../../components/custom/PhoneMockup3D";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { StepList } from "../../components/custom/StepList";
import { t } from "../../lib/content";
import { DECOR, useMedia, useMinWidth, useMode, useTablet, useWide } from "../../lib/env";
import { useScrub } from "../../lib/touch";
import { easeInOut, easeOut, lerp, seg } from "../../lib/motion";
import { SafeImg } from "../shared/SafeImg";
import { PopCard } from "./PopCard";
import type { PopDef } from "./PopCard";

const k = (key: string) => t(`screens.solution-steps.default.${key}`);
const N = [1, 2, 3] as const;

const SHOTS = (): PhoneShot[] => [
  { still: "/assets/render/phone-step1.webp", capture: "/assets/app/receipt-two-photo.webp", alt: k("step-1-phone-alt") },
  { still: "/assets/render/phone-step2.webp", capture: "/assets/app/register.webp", alt: k("step-2-phone-alt") },
  { still: "/assets/render/phone-step3.webp", capture: "/assets/app/home-alert-banner.webp", alt: k("step-3-phone-alt") },
];
const POPS = (): PopDef[] => [
  { kind: "list", title: k("step-1-popout-title"), meta: k("step-1-popout-meta"), rows: [1, 2, 3].map((r) => [k(`step-1-row-${r}-name`), k(`step-1-row-${r}-date`)] as [string, string]), alt: k("step-1-popout-title") },
  { kind: "pick", title: k("step-2-popout-title"), meta: k("step-2-popout-meta"), alt: k("step-2-popout-title") },
  { kind: "list", title: k("step-3-popout-title"), meta: k("step-3-popout-meta"), rows: [[k("step-3-popout-item-1")], [k("step-3-popout-item-2")]], alt: k("step-3-popout-title") },
];

const FULL: MaskRect = { top: "0%", right: "0%", bottom: "0%", left: "0%", radius: "0%" };
const CARD: MaskRect = { top: "16%", right: "30%", bottom: "16%", left: "30%", radius: "var(--seed-radius-r6)" };
/** 단계 시작 진행값 · 단계 길이 */
const S0 = 0.17;
const SL = 0.27;

function StepsStage({ p }: { p: number }) {
  // 터치 태블릿 가로(L · pointer: coarse)는 폰 3D 대신 정지 렌더 크로스페이드 (M5)
  const coarse = useMedia("(pointer: coarse)");
  const live3d = !(coarse && window.innerWidth < 1280);
  const shrink = easeInOut(seg(p, 0, 0.09));
  const lift = easeInOut(seg(p, 0.07, 0.15));
  const enter = easeOut(seg(p, 0.08, 0.22));
  // 단계 전환은 겹치지 않는다: 이전 카드 · 화면이 먼저 사라지고(a+SL-0.06 ~ -0.03) 다음이 나온다(a+SL-0.03 ~ a+SL)
  const w = N.map((_, i) => {
    const a = S0 + i * SL;
    return seg(p, a - 0.03, a) * (i < 2 ? 1 - seg(p, a + SL - 0.06, a + SL - 0.035) : 1);
  });
  const phoneW = [seg(p, 0.1, 0.2), seg(p, S0 + SL - 0.06, S0 + SL), seg(p, S0 + 2 * SL - 0.06, S0 + 2 * SL)];
  const pops = POPS();
  const steps = N.map((n, i) => ({ title: k(`step-${n}-title`), desc: k(`step-${n}-desc`), weight: w[i] }));
  return (
    <div className="stage sol" data-tone="light">
      <div className="wrap sol__grid">
        <div className="sol__list" style={{ opacity: enter }}>
          <p className="eyebrow">{k("eyebrow")}</p>
          <h2 className="h2">{k("section-title")}</h2>
          <StepList steps={steps} rail={seg(p, S0, 0.98)} label={k("steps-label")} />
        </div>
        <div className="sol__phone" style={{ translate: `0 ${lerp(14, 0, enter).toFixed(2)}vh`, opacity: easeOut(seg(p, 0.06, 0.2)) }}>
          <PhoneMockup3D shots={SHOTS()} weights={phoneW} progress={seg(p, 0.1, 0.95)} live3d={live3d} label={k("steps-label")} />
          {pops.map((pop, i) => (
            <PopCard key={i} className="sol__pop" pop={pop} style={{ opacity: w[i], translate: `0 calc(var(--seed-dimension-x6) * ${(1 - w[i]).toFixed(3)})`, scale: String(lerp(0.94, 1, w[i])) } as CSSProperties} />
          ))}
          <p className="cap sol__mock">{k("mock-caption")}</p>
        </div>
      </div>
      <MaskExpandScene className="sol__return" from={FULL} to={CARD} progress={shrink} style={{ translate: `0 ${(-lift * 112).toFixed(1)}%` }}>
        <div className="sol__return-in" data-tone="dark" data-seed-color-mode="dark-only">
          <p className="stmt" style={{ opacity: 1 - shrink }}>
            {k("eyebrow")}
          </p>
        </div>
      </MaskExpandScene>
    </div>
  );
}

/** 모바일 · 움직임 줄이기에서 폰 정지 렌더의 몸체만 잘라 보여 주는 틀 */
function PhoneCrop({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="pcrop" role="img" aria-label={alt}>
      <SafeImg src={src} alt={DECOR} label={t("screens.solution-steps.image-missing.phone-missing-title")} />
    </div>
  );
}

function StepsStatic() {
  const shots = SHOTS();
  const pops = POPS();
  const wide = useWide();
  return (
    <section id="solution" className="scene-static scene-gray scene-grid" data-tone="light">
      <div className="wrap sol-s">
        <header className="sol-s__head">
          <p className="eyebrow">{k("eyebrow")}</p>
          <h2 className="h2">{k("section-title")}</h2>
        </header>
        <ol className="sol-s__steps" aria-label={k("steps-label")}>
          {N.map((n, i) => (
            <li key={n} className="sol-s__step">
              <div className="sol-s__text">
                <span className="step-list__n" data-on="true">
                  {n}
                </span>
                <h3 className="h3">{k(`step-${n}-title`)}</h3>
                <p className="body">{k(`step-${n}-desc`)}</p>
              </div>
              <div className="sol-s__card" data-wide={wide || undefined}>
                <PhoneCrop src={shots[i].still} alt={shots[i].alt} />
                <PopCard className="sol-s__pop" pop={pops[i]} />
              </div>
            </li>
          ))}
        </ol>
        <p className="cap">{k("mock-caption")}</p>
      </div>
    </section>
  );
}

/**
 * 폰 화면의 핵심 구간만 확대한 화면(design-rules M6): 앱 캡처(780×1688)에서 [x0..x1]×[y0..y1] 를 같은 비율 틀 안에 채운다.
 * 폰 화면 속 글자가 렌더 크기로 12px 이상 읽히도록 가로를 좁혀 확대 · 세 단계 모두 같은 비율(684:1194)이라 틀은 그대로 두고 화면만 크로스페이드한다.
 */
const ZOOM = [
  { x0: 24, x1: 708, y0: 335 },
  { x0: 0, x1: 780, y0: 320 },
  { x0: 0, x1: 780, y0: 0 },
] as const;
const ZOOM_ASPECT = 684 / 1194;

function PhoneZoom({ label }: { label: string }) {
  const shots = SHOTS();
  const narrow = !useMinWidth(390);
  return (
    <div className="pz" role="img" aria-label={label}>
      <div className="pz__screen" style={{ aspectRatio: String(ZOOM_ASPECT) }}>
        {shots.map((sh, i) => {
          // rv-72: 창 너비 389 이하(S 작은 쪽)에서 3단계 배너 둘째 줄을 12px 이상으로 — 크롭을 배너 폭(20~760) 안쪽 여유만 남기고 좁힌다
          const z = narrow && i === 2 ? { x0: 16, x1: 764, y0: 0 } : ZOOM[i];
          const w = z.x1 - z.x0;
          const h = w / ZOOM_ASPECT;
          const imgStyle: CSSProperties = { width: `${((780 / w) * 100).toFixed(3)}%`, left: `${((-z.x0 / w) * 100).toFixed(3)}%`, top: `${((-z.y0 / h) * 100).toFixed(3)}%` };
          return (
            <div key={sh.capture} className="pz__shot" data-i={i + 1}>
              <SafeImg src={sh.capture} alt={DECOR} label={t("screens.solution-steps.image-missing.phone-missing-title")} style={imgStyle} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * S · M(touch): 고정 2.4화면(sticky) · 3단계 = p 0~.33 · .33~.66 · .66~1 (각 구간 앞 15% 에 교체).
 * 폰 화면 크로스페이드 + 제목 · 설명 교체 + 확대 카드(scale .92 → 1) + 단계 점. 값은 CSS 변수(--w1~3 · --d1~3)로 흘려 보낸다 — transform · opacity 만.
 */
function StepsTouch() {
  const tablet = useTablet();
  const [step, setStep] = useState(1);
  const pops = POPS();
  const ref = useScrub<HTMLDivElement>("pin", (p, el) => {
    const f = 0.05;
    const w = [1 - seg(p, 0.33, 0.33 + f), seg(p, 0.33, 0.33 + f) * (1 - seg(p, 0.66, 0.66 + f)), seg(p, 0.66, 0.66 + f)];
    // 들어오는 쪽 +1 · 나가는 쪽 −1 방향으로 x4 만큼 움직인다
    const dir = [-1, p < 0.33 + f ? 1 : -1, 1];
    const wide = el.querySelector<HTMLElement>(".tst__in")?.dataset.wide !== undefined;
    w.forEach((v, i) => {
      const e = easeOut(v);
      // 폰/앱 화면 크로스페이드 (opacity)
      const shot = el.querySelector<HTMLElement>(`.pz__shot[data-i="${i + 1}"]`);
      if (shot) shot.style.opacity = e.toFixed(3);
      // S: 제목 · 설명 교체 (이전 줄 translateY 0 → −x4 · 새 줄 x4 → 0 · opacity) — M 은 세 줄이 모두 보이는 목록
      const text = el.querySelector<HTMLElement>(`.tst__step[data-n="${i + 1}"]`);
      if (text && !wide) {
        text.style.opacity = e.toFixed(3);
        text.style.translate = `0 calc(var(--seed-dimension-x4) * ${(dir[i] * (1 - e)).toFixed(3)})`;
      }
      // 확대 카드: scale .92 → 1 · translateY x6 → 0
      const pop = el.querySelectorAll<HTMLElement>(".tst__pop")[i];
      if (pop) {
        pop.style.opacity = e.toFixed(3);
        pop.style.scale = (0.92 + 0.08 * e).toFixed(3);
        pop.style.translate = `0 calc(var(--seed-dimension-x6) * ${(1 - e).toFixed(3)})`;
      }
    });
    const cur = p < 0.33 + f / 2 ? 1 : p < 0.66 + f / 2 ? 2 : 3;
    setStep((prev) => (prev === cur ? prev : cur));
  });
  const progress = k("steps-progress-label").replace("{current}", String(step)).replace("{total}", String(N.length));
  return (
    <section id="solution" className="tst" data-tone="light" data-step={step}>
      <div className="scene-gray scene-grid tst__intro">
        <div className="wrap tst__head">
          <p className="eyebrow">{k("eyebrow")}</p>
          <h2 className="h2">{k("section-title")}</h2>
        </div>
      </div>
      <div ref={ref} className="tst__track scene-gray scene-grid">
        <div className="tst__stage">
          <div className="wrap tst__in" data-wide={tablet || undefined}>
            <div className="tst__text">
              <div className="tst__dots" role="img" aria-label={progress}>
                {N.map((n) => (
                  <i key={n} data-on={step === n || undefined} />
                ))}
              </div>
              <ol className="tst__steps" aria-label={k("steps-label")}>
                {N.map((n) => (
                  <li key={n} className="tst__step" data-n={n} data-on={step === n || undefined} aria-current={step === n ? "step" : undefined}>
                    <span className="step-list__n tst__num" data-on={step === n || undefined} aria-hidden="true">
                      {n}
                    </span>
                    <div className="tst__copy">
                      <h3 className="h3">{k(`step-${n}-title`)}</h3>
                      <p className="body">{k(`step-${n}-desc`)}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="tst__pops">
                {pops.map((pop, i) => (
                  <PopCard key={i} className="tst__pop" pop={pop} />
                ))}
              </div>
            </div>
            <div className="tst__phone">
              <PhoneZoom label={SHOTS()[step - 1].alt} />
              <p className="cap tst__mock">{k("mock-caption")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 7 번째 장면 — 검정 장이 둥근 카드로 줄며 복귀한 뒤 단계 목록 활성 ↔ 폰 화면이 동기화된다 (사진 고름 → 식당 후보 탭 → 지난 메뉴) */
export function SolutionSteps() {
  const mode = useMode();
  if (mode === "live")
    return (
      <PinnedScene id="solution" length={5} ruler={7} arrive={0.24} tone={(p) => (p < 0.03 ? "dark" : "light")}>
        {(p) => <StepsStage p={p} />}
      </PinnedScene>
    );
  if (mode === "touch") return <StepsTouch />;
  return <StepsStatic />;
}
