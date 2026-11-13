import type { CSSProperties } from "react";
import { ChipSentence } from "../../components/custom/ChipSentence";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { RevealLine } from "../../components/custom/RevealLines";
import { t } from "../../lib/content";
import { DECOR, useMode } from "../../lib/env";
import { easeOut, seg } from "../../lib/motion";
import { RvLine } from "../shared/Rv";
import { useScrub } from "../../lib/touch";
import { SafeImg } from "../shared/SafeImg";
import { splitDot } from "../shared/splitDot";

const k = (key: string) => t(`screens.background.default.${key}`);
const PIECES = ["photo", "sms", "bookmark", "mappin", "receipt"] as const;
type Piece = (typeof PIECES)[number];
const ROT = [-2.5, 2, -1.5, 2.5, -2];

/** 흩어진 기록 조각 카드 — 「남의 앱 · 흩어진 저장」을 그린다. solution-records(우리 앱 화면)와 같은 앱 캡처 · 같은 음식 사진을 쓰지 않는다 (rv-05) */
function Fragment({ id }: { id: Piece }) {
  switch (id) {
    case "photo":
      return (
        <div className="frag frag--photo">
          <SafeImg src="/assets/tile/tile-06-jjamppong.webp" alt={k("card-photo-alt")} label={DECOR} />
          <p className="frag__cap">{k("card-photo-caption")}</p>
        </div>
      );
    case "sms":
      return (
        <div className="frag frag--sms">
          <div className="frag__sms-head">
            <span className="frag__app" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-6.2l-4.3 3.2a.8.8 0 0 1-1.3-.7V18H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" />
              </svg>
            </span>
            <span>{k("piece-sms-label")}</span>
          </div>
          <p className="frag__sms-body">{splitDot(k("card-sms-body"))}</p>
        </div>
      );
    case "bookmark":
      return (
        <div className="frag frag--saved">
          <div className="frag__post" role="img" aria-label={k("card-bookmark-alt")}>
            <img className="frag__post-frame" src="/assets/svg/background-fragment-saved.svg" alt={DECOR} width={364} height={448} draggable={false} />
            <SafeImg className="frag__post-photo" src="/assets/tile/tile-13-hotteok.webp" alt={DECOR} label={DECOR} />
          </div>
          <p className="frag__cap">{k("card-bookmark-caption")}</p>
        </div>
      );
    case "mappin":
      return (
        <div className="frag frag--map">
          <SafeImg className="frag__map" src="/assets/svg/background-fragment-map-star.svg" alt={k("card-mappin-alt")} label={DECOR} />
          <p className="frag__cap">{k("card-mappin-caption")}</p>
        </div>
      );
    case "receipt":
      return (
        <div className="frag frag--receipt">
          <SafeImg className="frag__receipt" src="/assets/img/background-receipt.webp" alt={k("card-receipt-alt")} label={DECOR} />
          <p className="frag__cap">{k("card-receipt-caption")}</p>
        </div>
      );
  }
}

function BackgroundBody({ p, live, touch }: { p: number; live: boolean; touch?: boolean }) {
  // touch: 조각 카드 3겹 깊이로 위치 스크럽(앞겹이 더 크게 · translateY ±x3)
  const depth = useScrub<HTMLUListElement>("pass", (q, el) => {
    const DEPTH = [0.4, 0.7, 1];
    el.querySelectorAll<HTMLElement>(".bg__frag").forEach((li) => {
      const k = (q - 0.5) * -2 * DEPTH[Number(li.dataset.depth ?? 0)];
      li.style.transform = `translateY(calc(var(--seed-dimension-x3) * ${k.toFixed(4)}))`;
    });
  });
  const chips = PIECES.map((id, i) => ({ label: k(`piece-${id}-label`), reveal: easeOut(seg(p, 0.12 + i * 0.07, 0.24 + i * 0.07)) }));
  const frag = (i: number) => easeOut(seg(p, 0.44 + i * 0.08, 0.58 + i * 0.08));
  const head = (
    <>
      <p className="eyebrow">{k("eyebrow")}</p>
      <h2 className="h2 bg__title">
        {touch ? (
          <RvLine>{k("section-title")}</RvLine>
        ) : (
          <RevealLine p={p} a={0.02} b={0.12}>
            {k("section-title")}
          </RevealLine>
        )}
      </h2>
    </>
  );
  return (
    <div className="wrap bg">
      <header className="bg__head">{head}</header>
      <ChipSentence className="bg__chips" label={k("fragments-label")} lead={null} chips={chips} touch={touch} />
      <ul ref={touch ? depth : undefined} className="bg__frags" aria-label={k("fragments-label")}>
        {PIECES.map((id, i) => {
          const r = frag(i);
          const style: CSSProperties = live
            ? { opacity: r, rotate: `${(ROT[i] * (0.4 + 0.6 * r)).toFixed(2)}deg`, translate: `0 calc(var(--seed-dimension-x10) * ${(1 - r).toFixed(3)})` }
            : { rotate: `${ROT[i]}deg` };
          return (
            <li key={id} className="bg__frag" data-i={i} data-depth={i % 3} data-rv={touch ? "card" : undefined} style={style}>
              <Fragment id={id} />
              <p className="bg__line">{k(`piece-${id}-line`)}</p>
            </li>
          );
        })}
      </ul>
      <p className="lead bg__contrast" data-rv={touch ? "line" : undefined} style={live ? { opacity: easeOut(seg(p, 0.86, 0.96)) } : undefined}>
        {k("contrast-line")}
      </p>
    </div>
  );
}

/** 3 번째 장면 — 칩 5개가 차례로 떠오르고 흩어진 조각 카드 5개 · 공개 리뷰 앱과의 대비 한 줄 */
export function Background() {
  const mode = useMode();
  if (mode === "live")
    return (
      <PinnedScene id="background" length={3} ruler={3} arrive={0.14}>
        {(p) => (
          <div className="stage scene-gray" data-tone="light">
            <BackgroundBody p={p} live />
          </div>
        )}
      </PinnedScene>
    );
  return (
    <section id="background" className="scene-static scene-gray" data-tone="light">
      <BackgroundBody p={1} live={false} touch={mode === "touch"} />
    </section>
  );
}
