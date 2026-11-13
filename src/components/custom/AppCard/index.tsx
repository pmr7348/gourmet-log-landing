import { useState } from "react";
import type { CSSProperties } from "react";
import { t } from "../../../lib/content";
import { DECOR } from "../../../lib/env";

export interface AppCardProps {
  /** 앱 캡처(780×1688) */
  src: string;
  /** 보여 줄 세로 구간 (캡처 높이 1688 기준) */
  y0: number;
  y1: number;
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** 이미지 실패 때 틀 안 문구 */
  missingLabel?: string;
}

/** 앱 화면 캡처를 기기 틀 없이 (위쪽 자르기는 그림 자기 높이 기준 translate — 카드 높이를 줄여도 잘리는 위치가 안 바뀐다)
 *   세로 구간만 잘라 라운드 카드로 보여 준다 (이미지 실패 시 같은 비율 틀 + 문구) */
export function AppCard({ src, y0, y1, alt, className, style, missingLabel }: AppCardProps) {
  const [failed, setFailed] = useState(false);
  const h = y1 - y0;
  return (
    <div className={`app-card ${className ?? ""}`} style={{ aspectRatio: `780 / ${h}`, ...style }} role={alt ? "img" : "presentation"} aria-label={alt || undefined}>
      {failed ? (
        <span className="app-card__missing">{missingLabel ?? t("common.image.missing")}</span>
      ) : (
        <img src={src} alt={DECOR} width={780} height={1688} draggable={false} decoding="async" style={{ top: 0, translate: `0 ${(-(y0 / 1688) * 100).toFixed(3)}%` }} onError={() => setFailed(true)} />
      )}
    </div>
  );
}
