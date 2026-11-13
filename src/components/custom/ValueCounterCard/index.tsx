import type { ReactNode } from "react";

export interface ValueCounterCardProps {
  tone: "carrot" | "blue" | "gray" | "white";
  /** 시작값 · 끝값 */
  from: ReactNode;
  to: ReactNode;
  /** true 면 끝값 (시간 기반으로 굴러감: 전환 ≤ 600ms) */
  rolled: boolean;
  /** 정적 배치(움직임 줄이기): 시작값과 끝값을 함께 보인다 */
  both?: boolean;
  /** 값 위에 얹는 머리 (예: 알림 앱 이름) */
  head?: ReactNode;
  /** 값 아래에 얹는 꼬리 */
  foot?: ReactNode;
  className?: string;
}

/** 값이 시간으로 바뀌는(굴러가는) UI 카드 — 방문 횟수 · 원칙 값 바뀜 (mot-11 · cmp-16). 파스텔은 carrot / blue / gray 100 계열 */
export function ValueCounterCard({ tone, from, to, rolled, both, head, foot, className }: ValueCounterCardProps) {
  return (
    <div className={`vcc ${className ?? ""}`} data-tone={tone} data-rolled={rolled || undefined} data-both={both || undefined}>
      {head ? <div className="vcc__head">{head}</div> : null}
      <div className="vcc__roll" aria-live="polite">
        <span className="vcc__from">{from}</span>
        <span className="vcc__to">{to}</span>
      </div>
      {foot ? <div className="vcc__foot">{foot}</div> : null}
    </div>
  );
}
