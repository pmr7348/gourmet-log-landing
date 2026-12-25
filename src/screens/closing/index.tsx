import { List, Text } from "@seed-design/react";
import type { ReactNode } from "react";
import { NightCityScene } from "../../components/custom/NightCityScene";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { RevealLine, RevealLines } from "../../components/custom/RevealLines";
import { t } from "../../lib/content";
import { useMinHeight, useMode, useWide } from "../../lib/env";
import { useScrub } from "../../lib/touch";
import { easeOut, seg } from "../../lib/motion";
import { DEMO_URL } from "../../lib/nav";
import { GhostLink } from "../shared/GhostLink";
import { MainCta } from "../shared/MainCta";

const k = (key: string) => t(`screens.closing.default.${key}`);
const LINES = () => [1, 2, 3, 4].map((n) => k(`closing-line-${n}`));
const LINE0 = 0.24;
const LINE_STEP = 0.15;

/** 보호 사실 3줄 「내 기록은 내 것」 (pc-65 · 비조작) */
function MyRecords() {
  return (
    <div className="cl__records" data-testid="closing-my-records">
      <Text as="h3" textStyle="t5Bold" color="fg.neutral">
        {k("my-records-title")}
      </Text>
      <List.Root>
        {[1, 2, 3].map((n) => (
          <List.Item key={n}>
            <List.Content>
              <List.Title>{k(`my-records-item-${n}`)}</List.Title>
            </List.Content>
          </List.Item>
        ))}
      </List.Root>
    </div>
  );
}

/** 고정 무대 안에 4줄 · 보호 사실 · 버튼이 함께 들어가는 창 크기. 그보다 낮으면 보호 사실은 무대 밖 일반 흐름 (고정 거리는 그대로) */
const FITS_LIVE = 1000;
const FITS_TOUCH = 1200;

function RecordsAfter() {
  return (
    <div className="cl-after" data-tone="dark" data-seed-color-mode="dark-only">
      <div className="wrap">
        <MyRecords />
      </div>
    </div>
  );
}

function ClosingCta({ note }: { note: ReactNode }) {
  return (
    <div className="cta-set cta-set--center">
      <MainCta id="closing-signup" label={k("closing-cta")} />
      <p className="cap cl__note cta-set__note">{note}</p>
      <div className="cta-set__link">
        <GhostLink href={DEMO_URL} label={k("demo-link")} testId="closing-demo-link" />
      </div>
    </div>
  );
}

function ClosingCopy({ p, still, records }: { p: number; still: boolean; records: boolean }) {
  return (
    <div className="wrap cl__copy">
      <h2 className="stmt cl__lines">
        <RevealLines lines={LINES()} p={still ? 1 : p} start={LINE0} step={LINE_STEP} len={0.1} from={0} />
      </h2>
      <div className="cl__cta" style={still ? undefined : { opacity: easeOut(seg(p, 0.8, 0.92)), translate: `0 calc(var(--seed-dimension-x4) * ${(1 - easeOut(seg(p, 0.8, 0.92))).toFixed(3)})` }}>
        {records ? <MyRecords /> : null}
        <ClosingCta
          note={
            <RevealLine p={still ? 1 : p} a={0.82} b={0.94} from={0}>
              {k("cta-note")}
            </RevealLine>
          }
        />
      </div>
    </div>
  );
}

/** S · M(touch): sticky 1.5화면. 밤 도시 판 scale 1 → 1.08 · 핀 p 0~.7 순서 · 메모 p .25 · .45 · .65 · 4줄 줄 드러남 p .1~.8 · CTA p .85 (M4 closing). 값은 CSS 변수로만 흘려 리렌더가 없다 */
const TALL_PINS = 9;
function ClosingTouch() {
  const inStage = useMinHeight(FITS_TOUCH);
  const ref = useScrub<HTMLElement>("pin", (p, el) => {
    const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const up = (e: HTMLElement | undefined, v: number, dist: "x3" | "x4") => {
      if (!e) return;
      e.style.opacity = v.toFixed(3);
      e.style.translate = dist === "x3" ? `0 calc(var(--seed-dimension-x3) * ${(1 - v).toFixed(3)})` : `0 calc(var(--seed-dimension-x4) * ${(1 - v).toFixed(3)})`;
    };
    const plate = el.querySelector<HTMLElement>(".nc__plate");
    if (plate) plate.style.transform = `scale(${(1 + 0.08 * seg(p, 0, 0.9)).toFixed(4)})`;
    q(".nc__pin").forEach((pin, i) => {
      const v = easeOut(seg(p, (i / TALL_PINS) * 0.55, (i / TALL_PINS) * 0.55 + 0.15));
      pin.style.opacity = v.toFixed(3);
      pin.style.scale = (0.6 + 0.4 * v).toFixed(3);
    });
    q(".nc__memo").forEach((memo, i) => up(memo, easeOut(seg(p, [0.25, 0.45, 0.65][i] ?? 0.65, ([0.25, 0.45, 0.65][i] ?? 0.65) + 0.15)), "x3"));
    q(".tcl__line").forEach((line, i) => up(line, easeOut(seg(p, 0.1 + i * 0.17, 0.1 + i * 0.17 + 0.15)), "x4"));
    up(q(".tcl__cta")[0], easeOut(seg(p, 0.85, 0.97)), "x4");
  });
  return (
    <>
    <section id="closing" ref={ref} className="tcl" data-tone="dark" data-seed-color-mode="dark-only">
      <div className="tcl__stage cl">
        <div className="tcl__map">
          <NightCityScene wide={false} lit={1} cam={0} origin={[50, 30]} veil="blue" css />
        </div>
        <div className="wrap cl__copy tcl__copy">
          <h2 className="stmt cl__lines">
            {LINES().map((line, i) => (
              <span key={line} className="reveal-block tcl__line" data-i={i + 1}>
                {line}
              </span>
            ))}
          </h2>
          <div className="cl__cta tcl__cta">
            {inStage ? <MyRecords /> : null}
            <ClosingCta note={k("cta-note")} />
          </div>
        </div>
      </div>
    </section>
    {inStage ? null : <RecordsAfter />}
    </>
  );
}

/** 12 번째 장면 — 「밤의 내 지도」: 남색 밤에서 도시 렌더가 어둠 속에서 드러나고, 내가 간 곳의 핀과 솔직한 한 줄 메모만 빛난다. 안심 문장 4줄이 줄별로 선명해지고 신청으로 이어진다 */
export function Closing() {
  const mode = useMode();
  const wide = useWide();
  const fits = useMinHeight(FITS_LIVE);
  if (mode === "touch") return <ClosingTouch />;
  if (mode === "live")
    return (
      <>
      <PinnedScene id="closing" length={3} ruler={12} tone={() => "dark"}>
        {(p) => (
          <div className="stage cl" data-tone="dark" data-seed-color-mode="dark-only">
            <div className="cl__map">
              <NightCityScene wide lit={seg(p, 0, 0.8)} cam={seg(p, 0, 0.9)} appear={easeOut(seg(p, 0, 0.16))} origin={[50, 30]} veil="bottom" />
            </div>
            <ClosingCopy p={p} still={false} records={fits} />
          </div>
        )}
      </PinnedScene>
      {fits ? null : <RecordsAfter />}
      </>
    );
  // 넓은 정적 배치(PC)는 문장이 지도 위에 겹치므로 같은 높이 기준을 쓴다. 좁은 배치는 원래 일반 흐름이다
  const inCopy = !wide || fits;
  return (
    <>
    <section id="closing" className="scene-static cl cl--static" data-wide={wide || undefined} data-tone="dark" data-seed-color-mode="dark-only">
      <div className="cl__map">
        <NightCityScene wide={wide} lit={1} cam={0} origin={[50, 30]} veil={wide ? "bottom" : "blue"} />
      </div>
      <ClosingCopy p={1} still records={inCopy} />
    </section>
    {inCopy ? null : <RecordsAfter />}
    </>
  );
}
