import type { CSSProperties, ReactNode } from "react";
import { easeOut, lerp, seg } from "../../../lib/motion";

export interface RevealLineProps {
  /** 장면 진행값 */
  p: number;
  /** 이 줄의 구간 [a, b] */
  a: number;
  b: number;
  children: ReactNode;
  /** 드러나기 전 불투명도 (기본 .16) */
  from?: number;
}

/** 줄 단위 흐림 → 또렷 (mot-23): 아직 안 나온 줄은 자리를 먼저 차지해 레이아웃이 흔들리지 않고, 끝난 줄은 최종 선명도로 남는다 */
export function RevealLine({ p, a, b, children, from = 0.16 }: RevealLineProps) {
  const t = easeOut(seg(p, a, b));
  const style: CSSProperties = {
    opacity: lerp(from, 1, t),
    filter: t >= 1 ? undefined : `blur(calc(var(--seed-dimension-x2) * ${(1 - t).toFixed(3)}))`,
    translate: `0 calc(var(--seed-dimension-x3_5) * ${(1 - t).toFixed(3)})`,
  };
  return (
    <span className="reveal-line" style={style}>
      {children}
    </span>
  );
}

export interface RevealLinesProps {
  lines: string[];
  /** 장면 진행값 — 정적 배치에서는 1 */
  p: number;
  /** 첫 줄 시작 · 줄 간격 · 한 줄 구간 길이 (진행값 단위) */
  start: number;
  step: number;
  len?: number;
  from?: number;
  className?: string;
}

/** 줄별 드러남 묶음: 한 줄씩 블록으로 쌓는다 */
export function RevealLines({ lines, p, start, step, len = 0.1, from, className }: RevealLinesProps) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className={`reveal-block ${className ?? ""}`}>
          <RevealLine p={p} a={start + i * step} b={start + i * step + len} from={from}>
            {line}
          </RevealLine>
        </span>
      ))}
    </>
  );
}
