import type { CSSProperties, ReactNode } from "react";
import { SafeImg } from "../../../screens/shared/SafeImg";
import { lerp } from "../../../lib/motion";

export interface MosaicPhoto {
  src: string;
  alt: string;
  /** 높이를 키운 사진 (엇갈린 높이) */
  tall?: boolean;
  position?: [number, number];
}

export interface MosaicStageProps {
  photos: MosaicPhoto[];
  /** 사진이 들어온 정도 0~1 (시차) */
  photoIn: number;
  /** 답하는 UI 타일 (AppCard 또는 코드 카드) */
  tile: ReactNode;
  /** 타일이 차오른 정도 0~1 */
  tileIn: number;
  /** 이미지 실패 때 틀 안 문구 */
  missingLabel?: string;
  className?: string;
}

/** 높이가 엇갈린 실사 카드 둘레에 UI 타일이 차오르는 모자이크 (mot-26). 정적 배치에서는 photoIn · tileIn 이 1 이라 2열 모자이크 */
export function MosaicStage({ photos, photoIn, tile, tileIn, missingLabel, className }: MosaicStageProps) {
  return (
    <div className={`mosaic ${className ?? ""}`} data-single={photos.length === 1 || undefined}>
      {photos.map((ph, i) => {
        const pos = ph.position ?? [50, 50];
        const t = Math.min(1, Math.max(0, photoIn * 1.4 - i * 0.3));
        const style: CSSProperties = { opacity: t, translate: `0 calc(var(--seed-dimension-x8) * ${(1 - t).toFixed(3)} * ${i % 2 === 0 ? 1 : -1})` };
        return (
          <div key={ph.src} className="mosaic__photo" data-tall={ph.tall || undefined} data-i={i} style={style}>
            <SafeImg src={ph.src} alt={ph.alt} label={missingLabel} style={{ objectPosition: `${pos[0]}% ${pos[1]}%` }} />
          </div>
        );
      })}
      <div className="mosaic__tile" style={{ opacity: tileIn, scale: String(lerp(0.9, 1, tileIn)), translate: `0 calc(var(--seed-dimension-x6) * ${(1 - tileIn).toFixed(3)})` }}>
        {tile}
      </div>
    </div>
  );
}
