import { useScrub } from "../../../lib/touch";

export interface BigLine {
  line: string;
  desc: string;
}

export interface BigLineListProps {
  lines: BigLine[];
  label: string;
  className?: string;
  /** touch(S · M): 줄마다 위치 스크럽으로 드러난다 — 화면 80% → 50% 선 사이에서 opacity .16 → 1 · translateY x4 → 0 (blur 없음 · M4 value-gains) */
  scrub?: boolean;
}

function Item({ line, desc, scrub }: BigLine & { scrub?: boolean }) {
  const ref = useScrub<HTMLLIElement>("line", (p, el) => {
    el.style.opacity = (0.16 + 0.84 * p).toFixed(4);
    el.style.translate = `0 calc(var(--seed-dimension-x4) * ${(1 - p).toFixed(4)})`;
  });
  return (
    <li ref={scrub ? ref : undefined} className="big-lines__item" data-scrub={scrub ? "line" : undefined}>
      <span className="big-lines__line">{line}</span>
      <span className="big-lines__desc">{desc}</span>
    </li>
  );
}

/** 큰 글자 줄 목록 4줄 (정적 · 카드 아님). 문장 자체가 그림이다 */
export function BigLineList({ lines, label, className, scrub }: BigLineListProps) {
  return (
    <ol className={`big-lines ${className ?? ""}`} aria-label={label}>
      {lines.map((l) => (
        <Item key={l.line} {...l} scrub={scrub} />
      ))}
    </ol>
  );
}
