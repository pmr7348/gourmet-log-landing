import type { ElementType, ReactNode } from "react";
import { useInView } from "./useInView";

/** 모바일 진입 페이드 1종 (design-rules 5.5): 화면에 들어오면 한 번만. 움직임 줄이기에서는 처음부터 보인다 */
export function FadeIn({ children, className, as: As = "div" }: { children: ReactNode; className?: string; as?: ElementType }) {
  const { ref, seen } = useInView<HTMLElement>(0.15);
  return (
    <As ref={ref} className={`fadein ${className ?? ""}`} data-seen={seen || undefined}>
      {children}
    </As>
  );
}
