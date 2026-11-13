import { useState } from "react";
import type { CSSProperties } from "react";
import { t } from "../../lib/content";

interface SafeImgProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** 이미지 실패 때 틀 안에 보이는 문구 (없으면 common.image.missing) */
  label?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  /** 이미지가 실패했을 때 한 번 알린다 */
  onFail?: () => void;
}

/** 이미지 실패(image-missing) 대체 — 같은 자리에 같은 크기 틀 + 문구, 레이아웃은 그대로 */
export function SafeImg({ src, alt, className, style, label, loading, fetchPriority, onFail }: SafeImgProps) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div className={`imgfail ${className ?? ""}`} style={style} role="img" aria-label={alt}>
        <span>{label ?? t("common.image.missing")}</span>
      </div>
    );
  return <img className={className} style={style} src={src} alt={alt} loading={loading ?? "eager"} decoding="async" fetchPriority={fetchPriority} draggable={false} onError={() => {
      setFailed(true);
      onFail?.();
    }} />;
}
