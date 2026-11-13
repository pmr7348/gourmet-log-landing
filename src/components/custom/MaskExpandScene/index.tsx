import type { CSSProperties, ReactNode } from "react";

/** 사각형 한 개: 위 · 오른쪽 · 아래 · 왼쪽 여백(CSS 길이) + 모서리 */
export interface MaskRect {
  top: string;
  right: string;
  bottom: string;
  left: string;
  radius: string;
}

export interface MaskExpandSceneProps {
  from: MaskRect;
  to: MaskRect;
  /** 진행값 0(from) ~ 1(to) */
  progress: number;
  className?: string;
  children?: ReactNode;
  style?: CSSProperties;
}

const mix = (a: string, b: string, t: number) => `calc((${a}) * ${(1 - t).toFixed(4)} + (${b}) * ${t.toFixed(4)})`;

/** clip-path inset(+ 모서리)을 진행값으로 보간하는 층 — 막대 확장 · 둥근 카드로 줄어 복귀 · 타일 확대 (states: bar-expand · shrink-return · tile-grow) */
export function MaskExpandScene({ from, to, progress, className, children, style }: MaskExpandSceneProps) {
  const clip = `inset(${mix(from.top, to.top, progress)} ${mix(from.right, to.right, progress)} ${mix(from.bottom, to.bottom, progress)} ${mix(from.left, to.left, progress)} round ${mix(from.radius, to.radius, progress)})`;
  return (
    <div className={`mask-scene ${className ?? ""}`} style={{ ...style, clipPath: clip }}>
      {children}
    </div>
  );
}
