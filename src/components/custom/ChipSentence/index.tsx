import { Chip } from "@seed-design/react";
import type { CSSProperties, ReactNode } from "react";
import { lerp } from "../../../lib/motion";

export interface ChipItem {
  label: string;
  /** 떠오른 정도 0~1 */
  reveal: number;
}

export interface ChipSentenceProps {
  /** 문장(제목) — 칩은 그 문장 흐름 안에서 이어진다 */
  lead: ReactNode;
  chips: ChipItem[];
  /** 스크린리더용 설명 */
  label?: string;
  className?: string;
  /** touch: 칩이 줄 간 시차로 올라온다 (진입 신호 data-rv · 인라인 값 없음) */
  touch?: boolean;
}

/** 문장 속에 정보성 칩이 끼어 있고 칩이 차례로 떠오르는 문장 (mot-13). 칩은 SEED Chip 이지만 누르는 요소가 아니라 span 으로 그린다 */
export function ChipSentence({ lead, chips, label, className, touch }: ChipSentenceProps) {
  return (
    <div className={`chip-sentence ${className ?? ""}`} role="group" aria-label={label}>
      <div className="chip-sentence__lead">{lead}</div>
      <ul className="chip-sentence__chips">
        {chips.map((c) => {
          const style: CSSProperties | undefined = touch ? undefined : { opacity: c.reveal, scale: String(lerp(0.86, 1, c.reveal)), translate: `0 calc(var(--seed-dimension-x3) * ${(1 - c.reveal).toFixed(3)})` };
          return (
            <li key={c.label} style={style} data-rv={touch ? "card" : undefined}>
              <Chip.Root asChild size="large" variant="outlineWeak">
                <span className="chip-info">
                  <Chip.Label>{c.label}</Chip.Label>
                </span>
              </Chip.Root>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
