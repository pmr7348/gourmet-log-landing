import { useState } from "react";
import type { CSSProperties } from "react";
import { t } from "../../../lib/content";
import { DECOR } from "../../../lib/env";
import { easeOut, lerp, seg } from "../../../lib/motion";

/**
 * closing 「밤의 내 지도」. Blender 로 만든 지어낸 도시 밤 항공 렌더 위에 내가 다녀온 곳의 핀과 「솔직한 한 줄」 메모 카드만 빛난다.
 * 별점 · 리뷰 · 방문 횟수 숫자 · 자물쇠 없음. 메모 문구는 content.json 키(이미지에 굽지 않는다). 판 전체를 이미지 비율로 두고 핀 좌표를 % 로 얹어 크기가 바뀌어도 어긋나지 않는다.
 */
type Pin = { x: number; y: number; memo?: number; side?: "left" | "down" };
const WIDE: Pin[] = [
  { x: 0.58, y: 0.33, memo: 1 },
  { x: 0.46, y: 0.44 },
  { x: 0.21, y: 0.3, memo: 2 },
  { x: 0.7, y: 0.25 },
  { x: 0.86, y: 0.15, memo: 3, side: "left" },
  { x: 0.4, y: 0.17, memo: 4, side: "down" },
  { x: 0.87, y: 0.52 },
  { x: 0.82, y: 0.66 },
  { x: 0.93, y: 0.82 },
  { x: 0.78, y: 0.9 },
];
const TALL: Pin[] = [
  { x: 0.59, y: 0.21, memo: 1, side: "left" },
  { x: 0.38, y: 0.4, memo: 2 },
  { x: 0.89, y: 0.54, memo: 3, side: "left" },
  { x: 0.26, y: 0.09 },
  { x: 0.5, y: 0.68 },
  { x: 0.11, y: 0.54 },
  { x: 0.72, y: 0.76 },
  { x: 0.32, y: 0.75 },
  { x: 0.81, y: 0.83 },
];

export interface NightCityProps {
  /** 켜진 핀 비율 0~1 (핀마다 차례로) */
  lit: number;
  /** 카메라가 다가온 정도 0~1 (판 1.0 → 1.14배) */
  cam?: number;
  /** PC 와이드 / 모바일 세로 렌더 */
  wide: boolean;
  /** 판 확대 기준점 (%) */
  origin?: [number, number];
  /** 글자 자리를 어둡게 눌러 주는 막 — 핀 · 메모는 막 위에 놓인다 */
  veil?: "bottom" | "blue";
  /** 렌더가 어둠 속에서 드러난 정도 0~1 */
  appear?: number;
  /** touch 고정 장면: 판 확대 · 핀 · 메모는 부모 장면이 위치 스크럽으로 직접 그린다(인라인 transform · opacity) — 리렌더 없이 */
  css?: boolean;
}

/** 메모가 달린 핀은 창이 16:9 보다 좁아 판이 좌우로 넘칠 때도 메모가 화면 안에 들도록 가로 위치를 보이는 창(최대 확대 1.14배 기준)에 가둔다 (rv-31) */
const ZOOM = 1.14;
function pinLeft(pin: Pin, wide: boolean): string {
  const base = `calc(100% * ${pin.x})`;
  if (!wide || !pin.memo) return base;
  const room = "var(--seed-dimension-x16) * 4.5";
  const edge = "var(--seed-dimension-x6)";
  const [mL, mR] = pin.side === "left" ? [room, edge] : [edge, room];
  return `clamp(calc(50% - (50cqw - ${mL}) / ${ZOOM}), ${base}, calc(50% + (50cqw - ${mR}) / ${ZOOM}))`;
}

export function NightCityScene({ lit, cam = 0, wide, origin = [50, 30], veil = "bottom", appear = 1, css }: NightCityProps) {
  const [failed, setFailed] = useState(false);
  const pins = wide ? WIDE : TALL;
  const n = pins.length;
  const plate: CSSProperties = css ? { transformOrigin: `${origin[0]}% ${origin[1]}%` } : { transformOrigin: `${origin[0]}% ${origin[1]}%`, transform: `scale(${lerp(1, 1.14, easeOut(cam)).toFixed(3)})`, opacity: appear };
  return (
    <div className={`nc ${wide ? "nc--wide" : "nc--tall"}`} role="img" aria-label={t("screens.closing.default.map-alt")}>
      {failed ? (
        <div className="nc__fail">
          <span>{t("screens.closing.image-missing.map-missing")}</span>
        </div>
      ) : (
        <div className="nc__plate" style={plate}>
          <img className="nc__img" src={wide ? "/assets/render/night-city-wide.webp" : "/assets/render/night-city-tall.webp"} alt={DECOR} draggable={false} onError={() => setFailed(true)} />
          <div className={`nc__veil nc__veil--${veil}`} />
          {pins.map((pin, i) => {
            const v = easeOut(seg(lit, (i / n) * 0.8, (i / n) * 0.8 + 0.2));
            const place: CSSProperties = css ? { left: pinLeft(pin, wide), top: `${pin.y * 100}%` } : { left: pinLeft(pin, wide), top: `${pin.y * 100}%`, opacity: v, scale: String(lerp(0.6, 1, v)) };
                        return (
              <div key={i} className="nc__pin" data-side={pin.side} style={place} title={t("screens.closing.default.pin-label")}>
                <i />
                {pin.memo ? <p className="nc__memo">{t(`screens.closing.default.pin-memo-${pin.memo}`)}</p> : null}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
