import type { CSSProperties, ReactNode } from "react";
import { SafeImg } from "../../../screens/shared/SafeImg";

export interface ScenePhotoProps {
  src: string;
  alt: string;
  /** clip-path 직접 지정 — 둥근 카드 → 화면 꽉 보간은 장면이 진행값으로 계산해 넘긴다 */
  clip?: string;
  /** 사진 배율 (확장하며 1.12 → 1 시차) */
  zoom?: number;
  /** 하단 어두운 스크림(실사 위 글자용) */
  scrim?: boolean;
  /** 사진 자리 맞춤 (object-position) */
  position?: [number, number];
  /** 이미지 실패 때 틀 안 문구 */
  missingLabel?: string;
  className?: string;
  eager?: boolean;
  children?: ReactNode;
}

/** 실사 틀: 둥근 카드 → 화면 꽉(expand). 이미지 실패 때 같은 크기 틀 + 문구 (state: card · fullbleed · image-missing) */
export function ScenePhoto({ src, alt, clip, zoom = 1, scrim, position = [50, 50], missingLabel, className, eager, children }: ScenePhotoProps) {
  const style: CSSProperties = clip ? { clipPath: clip } : {};
  return (
    <div className={`scene-photo ${className ?? ""}`} style={style}>
      <SafeImg className="scene-photo__img" src={src} alt={alt} label={missingLabel} loading="eager" fetchPriority={eager ? "high" : undefined} style={{ objectPosition: `${position[0]}% ${position[1]}%`, transform: zoom === 1 ? undefined : `scale(${zoom.toFixed(4)})` }} />
      {scrim ? <div className="scene-photo__scrim" /> : null}
      {children}
    </div>
  );
}
