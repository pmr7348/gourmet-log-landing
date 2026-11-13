import type { ElementType, ReactNode, CSSProperties } from "react";

/**
 * 진입 연출 표시 (design-rules 부록 M4) — line: 줄 드러남(opacity .16 → 1 · blur · translateY x4) · card: 카드 올라옴(opacity 0 → 1 · translateY x6).
 * 속성만 달 뿐 움직임은 html[data-motion="touch"] 아래 CSS 가 그린다 → 움직임 줄이기 · PC 에서는 아무 일도 없다.
 */
export function Rv({ kind = "card", as: As = "div", className, style, children }: { kind?: "line" | "card"; as?: ElementType; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <As className={`rv rv--${kind}${className ? ` ${className}` : ""}`} data-rv={kind} style={style}>
      {children}
    </As>
  );
}

/** 제목 · 문장 안의 한 줄(블록) — 줄 드러남 */
export function RvLine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Rv kind="line" as="span" className={`rv-block${className ? ` ${className}` : ""}`}>
      {children}
    </Rv>
  );
}
