// 시안용 임시 문구 — closing 「밤의 내 지도」. Blender 로 만든 지어낸 도시 밤 항공 렌더(굽은 강 · 다리 · 휘어진 길 · 창문 불빛) 위에
// 내가 다녀온 곳의 핀과 「솔직한 한 줄 메모」 카드만 빛난다. 별점 · 리뷰 · 방문 횟수 숫자 · 자물쇠 없음. 메모 문구는 시안용 임시 문구(최종은 content.json 키).
// 바둑판 점 도시(three.js Points)는 품질 미달로 폐기했다. 핀 · 메모는 DOM 이라 글자가 선명하고 에셋에 굽지 않는다.
import { useState, type CSSProperties } from "react";
import { scene } from "./assets";
import { easeOut, forceFail, lerp, seg } from "./hooks";

type Pin = { x: number; y: number; memo?: string; side?: "left" | "down" };
const WIDE: Pin[] = [
  { x: 0.58, y: 0.33, memo: "간이 너무 셌다. 다시 갈 일 없음" },
  { x: 0.46, y: 0.44 },
  { x: 0.21, y: 0.39, memo: "웨이팅 한 시간, 그 값은 아니었다" },
  { x: 0.74, y: 0.15 },
  { x: 0.86, y: 0.3, memo: "혼자 가기 딱 좋다. 또 갈 듯", side: "left" },
  { x: 0.4, y: 0.17, memo: "국물은 좋은데 직원이 퉁명스러움", side: "down" },
  { x: 0.87, y: 0.52 },
  { x: 0.82, y: 0.66 },
  { x: 0.93, y: 0.82 },
  { x: 0.78, y: 0.9 },
];
const TALL: Pin[] = [
  { x: 0.59, y: 0.21, memo: "간이 너무 셌다. 다시 갈 일 없음", side: "left" },
  { x: 0.38, y: 0.4, memo: "웨이팅 한 시간, 그 값은 아니었다" },
  { x: 0.89, y: 0.54, memo: "혼자 가기 딱 좋다. 또 갈 듯", side: "left" },
  { x: 0.26, y: 0.09 },
  { x: 0.5, y: 0.68 },
  { x: 0.11, y: 0.54 },
  { x: 0.72, y: 0.76 },
  { x: 0.32, y: 0.75 },
  { x: 0.81, y: 0.83 },
];

export type NightCityProps = {
  /** 켜진 핀 비율 0~1 (핀마다 차례로) */
  lit: number;
  /** 카메라가 다가온 정도 0~1 */
  cam?: number;
  /** 가로 렌더(PC) / 세로 렌더(모바일) */
  wide: boolean;
  /** 판 확대 기준점 — 방향별 구도 (%) */
  origin?: [number, number];
  /** 글자 자리를 어둡게 눌러 주는 막 — 핀 · 메모는 막 위에 놓인다 */
  veil?: "bottom" | "left" | "blue";
  label: string;
};

export function NightCity({ lit, cam = 0, wide, origin = [50, 50], veil = "bottom", label }: NightCityProps) {
  const [failed, setFailed] = useState(forceFail);
  const pins = wide ? WIDE : TALL;
  const n = pins.length;
  const plate: CSSProperties = { "--ox": `${origin[0]}%`, "--oy": `${origin[1]}%`, transform: `scale(${lerp(1, 1.14, easeOut(cam)).toFixed(3)})` } as CSSProperties;
  return (
    <div className={`nc ${wide ? "nc--wide" : "nc--tall"}`} role="img" aria-label={label}>
      {failed ? (
        <div className="nc__fail"><span>지도를 불러오지 못했어요</span></div>
      ) : (
        <div className="nc__plate" style={plate}>
          <img className="nc__img" src={scene(wide ? "closing-night-city-wide" : "closing-night-city-tall")} alt="" draggable={false} onError={() => setFailed(true)} />
          <div className={`nc__veil nc__veil--${veil}`} />
          {pins.map((pin, i) => {
            const t = easeOut(seg(lit, (i / n) * 0.8, (i / n) * 0.8 + 0.2));
            return (
              <div key={i} className="nc__pin" data-side={pin.side} style={{ left: `${pin.x * 100}%`, top: `${pin.y * 100}%`, opacity: t, scale: String(lerp(0.6, 1, t)) }}>
                <i />
                {pin.memo && <p className="nc__memo">{pin.memo}</p>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
