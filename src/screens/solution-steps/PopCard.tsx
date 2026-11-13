import type { CSSProperties } from "react";

export type PopDef =
  | { kind: "list"; title: string; meta: string; rows: [string, string?][]; alt: string }
  | { kind: "pick"; title: string; meta: string; alt: string };

/** 폰 바깥으로 튀어나온 코드 카드 — 폰 화면과 다른 정보를 보여 준다. 위쪽 선 없이 그림자만(--seed-shadow-s3) */
export function PopCard({ pop, className = "", style }: { pop: PopDef; className?: string; style?: CSSProperties }) {
  if (pop.kind === "pick")
    return (
      <div className={`pop pop--pick ${className}`} style={style} role="img" aria-label={pop.alt}>
        <span className="pop__check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <p className="pop__t">{pop.title}</p>
          <p className="pop__s">{pop.meta}</p>
        </div>
      </div>
    );
  return (
    <div className={`pop pop--list ${className}`} style={style} role="img" aria-label={pop.alt}>
      <p className="pop__t">{pop.title}</p>
      <p className="pop__s">{pop.meta}</p>
      <ul>
        {pop.rows.map(([a, b]) => (
          <li key={a}>
            <span>{a}</span>
            {b ? <span>{b}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
