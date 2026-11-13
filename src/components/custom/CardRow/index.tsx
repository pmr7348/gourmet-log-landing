import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { TOUCH_EVENT } from "../../../lib/touch";

export interface CardRowProps {
  cards: ReactNode[];
  /** 가로 흐름 진행 0~1 (scrub-x). 정적 배치(static)에서는 쓰지 않는다 */
  progress?: number;
  /** 정적 배치: 줄바꿈해 모두 펼친다 */
  stacked?: boolean;
  className?: string;
  /** 정적 배치 + 가로 스와이프 스냅(S · M · design-rules M7): 영역 이름 · 위치 안내(스크린 리더) · 진행 바. ≥1024 의 펼친 격자에서는 CSS 가 감춘다 */
  snap?: { label: string; position: (current: number, total: number) => string };
}

/** 카드 행이 스크롤로 가로로 흐르는 고정 장면(mot-25) · 정적 배치는 줄바꿈 펼침. 가로 흐름은 solution-records 한 곳뿐 */
export function CardRow({ cards, progress = 0, stacked, className, snap }: CardRowProps) {
  const track = useRef<HTMLUListElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  /** 스냅 행: 스크롤 위치로 카드마다 중심까지의 거리(--c)와 진행 바 칸 채움(--f)을 쓴다 — 한 프레임에 한 번 */
  const raf = useRef(0);
  const sync = useCallback(() => {
    raf.current = 0;
    const sc = scroller.current;
    const ul = track.current;
    if (!sc || !ul) return;
    const mid = sc.scrollLeft + sc.clientWidth / 2;
    const items = Array.from(ul.children) as HTMLElement[];
    const max = Math.max(1, sc.scrollWidth - sc.clientWidth);
    const pos = (sc.scrollLeft / max) * (items.length - 1);
    // 카드 이동 연동(scale · opacity)은 touch 연출이 켜진 때만 — 움직임 줄이기에서는 모두 scale 1 · opacity 1 (스냅 · 스와이프는 그대로)
    const live = document.documentElement.dataset.motion === "touch";
    items.forEach((li, i) => {
      const d = Math.min(1, Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid) / li.offsetWidth);
      li.style.scale = live ? (1 - 0.06 * d).toFixed(3) : "";
      li.style.opacity = live ? (1 - 0.4 * d).toFixed(3) : "";
      const f = Math.max(0, 1 - Math.abs(pos - i));
      const fill = sc.parentElement?.querySelector<HTMLElement>(`[data-cell="${i}"] b`);
      if (fill) fill.style.transform = `scaleX(${f.toFixed(3)})`;
    });
    setCur((prev) => {
      const n = Math.round(pos);
      return prev === n ? prev : n;
    });
  }, []);
  useEffect(() => {
    if (!snap) return;
    sync();
    window.addEventListener(TOUCH_EVENT, sync);
    const ro = new ResizeObserver(() => sync());
    if (scroller.current) ro.observe(scroller.current);
    return () => {
      ro.disconnect();
      window.removeEventListener(TOUCH_EVENT, sync);
    };
  }, [snap, sync]);
  const go = (i: number) => {
    const sc = scroller.current;
    const li = track.current?.children[Math.max(0, Math.min(cards.length - 1, i))] as HTMLElement | undefined;
    if (!sc || !li) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sc.scrollTo({ left: li.offsetLeft - (sc.clientWidth - li.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(cur + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(cur - 1);
    }
  };
  const [dims, setDims] = useState({ max: 0, start: 0 });
  useEffect(() => {
    if (stacked) return;
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const parent = el.parentElement;
      if (parent) setDims({ max: Math.max(0, el.scrollWidth - parent.clientWidth), start: parent.clientWidth * 0.82 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (el.parentElement) ro.observe(el.parentElement);
    return () => ro.disconnect();
  }, [stacked, cards.length]);
  /** 행은 오른쪽 가장자리 밖에서 들어와 마지막 카드가 모두 보일 때까지 흐른다 */
  const x = dims.start + (-dims.max - dims.start) * progress;
  if (stacked && snap)
    return (
      <div className={`card-row card-row--stacked card-row--snap ${className ?? ""}`}>
        <div ref={scroller} className="card-row__scroll" role="region" aria-label={snap.label} tabIndex={0} onKeyDown={onKey} onScroll={() => (raf.current ||= requestAnimationFrame(sync))}>
          <ul ref={track} className="card-row__track">
            {cards.map((c, i) => (
              <li key={i} className="card-row__item">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <span className="sr-only" aria-live="polite">
          {snap.position(cur + 1, cards.length)}
        </span>
        <div className="card-row__bar" aria-hidden="true">
          {cards.map((_, i) => (
            <i key={i} data-cell={i} data-on={cur === i || undefined}>
              <b style={{ transform: `scaleX(${i === 0 ? 1 : 0})` }} />
            </i>
          ))}
        </div>
      </div>
    );
  return (
    <div className={`card-row ${stacked ? "card-row--stacked" : ""} ${className ?? ""}`}>
      <ul ref={track} className="card-row__track" style={stacked ? undefined : { translate: `${x.toFixed(1)}px 0` }}>
        {cards.map((c, i) => (
          <li key={i} className="card-row__item">
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
