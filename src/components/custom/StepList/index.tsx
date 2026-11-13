import type { CSSProperties } from "react";
import { lerp } from "../../../lib/motion";

export interface StepItem {
  title: string;
  desc: string;
  /** 활성 정도 0~1 */
  weight: number;
}

export interface StepListProps {
  steps: StepItem[];
  /** 세로 레일이 찬 정도 0~1 */
  rail: number;
  label: string;
  className?: string;
}

/** 번호 원 + 제목 + 설명. 활성 항목이 또렷해지고 세로 레일이 차오른다 (mot-02). 번호 원은 불투명 바탕이라 레일이 숫자를 가리지 않는다 */
export function StepList({ steps, rail, label, className }: StepListProps) {
  return (
    <ol className={`step-list ${className ?? ""}`} aria-label={label}>
      <i className="step-list__rail" aria-hidden="true">
        <b style={{ transform: `scaleY(${rail.toFixed(3)})` }} />
      </i>
      {steps.map((s, i) => {
        const style: CSSProperties = { opacity: lerp(0.5, 1, s.weight) };
        return (
          <li key={s.title} className="step-list__item">
            <span className="step-list__n" data-on={s.weight > 0.5 || undefined}>
              {i + 1}
            </span>
            <div className="step-list__body" style={style}>
              <h3 className="h3">{s.title}</h3>
              <p className="body">{s.desc}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
