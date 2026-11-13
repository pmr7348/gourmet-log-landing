import type { CSSProperties } from "react";
import { easeInOut, lerp } from "../../../lib/motion";

export interface WordSwapProps {
  /** 전 제목 · 후 제목 (content.json 문구 그대로) — 맨 앞부터 같은 낱말까지는 고정, 달라지는 뒷부분만 같은 자리에서 바뀐다 */
  before: string;
  after: string;
  /** 교체 진행 0(전) ~ 1(후) */
  progress: number;
  /** 정적 배치: 전 제목과 후 제목을 모두 보이게 위아래로 둔다 */
  stacked?: boolean;
  className?: string;
}

/** 두 제목에서 맨 앞부터 같은 낱말들(고정부)과 달라지는 뒷부분을 가른다 */
export function splitTitles(before: string, after: string): { head: string; b: string; a: string } {
  const bw = before.split(" ");
  const aw = after.split(" ");
  let i = 0;
  while (i < bw.length - 1 && i < aw.length - 1 && bw[i] === aw[i]) i += 1;
  const head = i > 0 ? `${bw.slice(0, i).join(" ")} ` : "";
  return { head, b: bw.slice(i).join(" "), a: aw.slice(i).join(" ") };
}

/** 제목의 한 단어만 같은 자리에서 바뀐다 (전 → 후 · mot-15) */
export function WordSwap({ before, after, progress, stacked, className }: WordSwapProps) {
  if (stacked)
    return (
      <span className={`word-swap word-swap--stacked ${className ?? ""}`}>
        <span className="word-swap__row" data-which="before">
          {before}
        </span>
        <span className="word-swap__row" data-which="after">
          {after}
        </span>
      </span>
    );
  const { head, b, a } = splitTitles(before, after);
  const t = easeInOut(progress);
  const out: CSSProperties = { opacity: 1 - t, translate: `0 calc(var(--seed-dimension-x3) * ${(-t).toFixed(3)})`, filter: `blur(calc(var(--seed-dimension-x1) * ${t.toFixed(3)}))` };
  const inn: CSSProperties = { opacity: lerp(0, 1, t), translate: `0 calc(var(--seed-dimension-x3) * ${(1 - t).toFixed(3)})`, filter: `blur(calc(var(--seed-dimension-x1) * ${(1 - t).toFixed(3)}))` };
  return (
    <span className={`word-swap ${className ?? ""}`}>
      <span className="word-swap__head">{head}</span>
      <span className="word-swap__words">
        <span className="word-swap__word" style={out} aria-hidden={t > 0.5 ? true : undefined}>
          {b}
        </span>
        <span className="word-swap__word" style={inn} aria-hidden={t > 0.5 ? undefined : true}>
          {a}
        </span>
      </span>
    </span>
  );
}
