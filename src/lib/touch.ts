// touch 모드(<1024) 연출 엔진 — 줄 드러남 · 카드 올라옴(진입 신호) + 위치 스크럽(진행값 p) · design-rules 부록 M4
// 모든 연출은 CSS 가 그린다(transform · opacity). 이 파일은 신호만 낸다: [data-rv] 에 data-seen · 스크럽 요소에 CSS 변수.
import { useEffect, useRef } from "react";
import type { RefObject } from "react";

/** 스크럽 p 의 기준 — pass: 요소가 화면 아래 90% → 위 30% 를 지나는 비율 · hero: 윗변이 0 → 자기 높이의 −60% · pin: sticky 무대 진행 · line: 줄이 화면 80% → 50% 선 · h: 가로 스크롤 위치(호출자가 직접) */
export type ScrubKind = "pass" | "hero" | "pin" | "line";

interface Reg {
  el: HTMLElement;
  kind: ScrubKind;
  apply: (p: number, el: HTMLElement) => void;
  cur: number;
  target: number;
  started: boolean;
}

const regs = new Set<Reg>();
let running = false;
let raf = 0;
let last = 0;
let enabled = false;
const LERP = 0.18;
/** touch 엔진 켜짐 · 꺼짐 신호 */
export const TOUCH_EVENT = "harness-touch-motion";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

function targetOf(kind: ScrubKind, el: HTMLElement, vh: number): number {
  const r = el.getBoundingClientRect();
  switch (kind) {
    case "hero":
      return clamp(-r.top / (r.height * 0.6));
    case "pin": {
      const total = r.height - vh;
      return total <= 0 ? 0 : clamp(-r.top / total);
    }
    case "line":
      return clamp((vh * 0.8 - r.top) / (vh * 0.3));
    default:
      return clamp((vh * 0.9 - r.top) / (vh * 0.6 + r.height));
  }
}

function tick(now: number) {
  raf = 0;
  const vh = window.innerHeight;
  const dt = last ? Math.min(64, now - last) : 16.7;
  last = now;
  const k = 1 - Math.pow(1 - LERP, dt / 16.7);
  let moving = false;
  const list = Array.from(regs);
  // 읽기 먼저
  for (const g of list) g.target = targetOf(g.kind, g.el, vh);
  // 쓰기
  for (const g of list) {
    if (!g.started) {
      g.cur = g.target;
      g.started = true;
      g.apply(g.cur, g.el);
      continue;
    }
    const d = g.target - g.cur;
    if (Math.abs(d) > 0.0004) {
      g.cur = Math.abs(d) < 0.001 ? g.target : g.cur + d * k;
      g.apply(g.cur, g.el);
      moving = true;
    } else if (g.cur !== g.target) {
      g.cur = g.target;
      g.apply(g.cur, g.el);
    }
  }
  if (moving) raf = requestAnimationFrame(tick);
  else {
    running = false;
    last = 0;
  }
}

function wake() {
  if (!enabled || running) return;
  running = true;
  raf = requestAnimationFrame(tick);
}

/** 위치 스크럽 등록 — apply(p, el) 이 el 의 CSS 변수만 쓴다. touch 엔진이 켜진 동안만 돈다 */
export function useScrub<T extends HTMLElement>(kind: ScrubKind, apply: (p: number, el: T) => void): RefObject<T | null> {
  const ref = useRef<T>(null);
  const fn = useRef(apply);
  fn.current = apply;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const g: Reg = { el, kind, apply: (p, e) => fn.current(p, e as T), cur: 0, target: 0, started: false };
    regs.add(g);
    wake();
    return () => {
      regs.delete(g);
    };
  }, [kind]);
  return ref;
}

/** 진입 신호: [data-rv] 윗변이 화면 높이의 88% 선을 지나면 한 번 data-seen (되감지 않는다) · 한 번에 들어온 형제는 d3×0.5 시차 */
function startReveal(): () => void {
  const seen = new WeakSet<Element>();
  const mark = (els: Element[]) => {
    const fresh = els.filter((e) => !seen.has(e));
    fresh.sort((a, b) => {
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      return Math.abs(ra.top - rb.top) < 4 ? ra.left - rb.left : ra.top - rb.top;
    });
    let blur = 0;
    fresh.forEach((e, i) => {
      seen.add(e);
      const h = e as HTMLElement;
      const delay = `${Math.min(i, 8) * 75}ms`;
      h.style.transitionDelay = delay;
      h.querySelectorAll("img").forEach((img) => {
        img.style.transitionDelay = delay;
      });
      if (h.dataset.rv === "line") {
        blur += 1;
        if (blur > 3) h.dataset.rvNoBlur = "1";
      }
      h.dataset.seen = "1";
    });
  };
  const io = new IntersectionObserver(
    (entries) => {
      const go: Element[] = [];
      for (const en of entries) {
        // 이미 지나간 것(앵커 이동으로 건너뜀)도 보인 것으로 친다 — 위로 되돌려도 다시 숨지 않는다
        if (en.isIntersecting || en.boundingClientRect.top < 0) {
          go.push(en.target);
          io.unobserve(en.target);
        }
      }
      if (go.length) mark(go);
    },
    // 시작선 = 화면 높이의 88% (아래 12% 는 아직 아님)
    { rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.12)}px 0px`, threshold: 0 },
  );
  const scan = () => document.querySelectorAll("[data-rv]:not([data-seen])").forEach((e) => io.observe(e));
  scan();
  const mo = new MutationObserver(scan);
  mo.observe(document.body, { childList: true, subtree: true });
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

/** touch 엔진 켜기(Landing 의 touch 모드에서 한 번) — 끄면 html[data-motion] 이 사라져 CSS 가 정지 배치로 돌아간다 */
export function startTouchEngine(): () => void {
  const html = document.documentElement;
  html.dataset.motion = "touch";
  enabled = true;
  const stopReveal = startReveal();
  const on = () => wake();
  // 엔진이 켜지거나 꺼졌음을 알린다(가로 카드 연동이 scale · opacity 를 다시 계산)
  window.dispatchEvent(new Event(TOUCH_EVENT));
  window.addEventListener("scroll", on, { passive: true });
  window.addEventListener("resize", on, { passive: true });
  window.addEventListener("orientationchange", on, { passive: true });
  wake();
  return () => {
    enabled = false;
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
    window.removeEventListener("scroll", on);
    window.removeEventListener("resize", on);
    window.removeEventListener("orientationchange", on);
    stopReveal();
    delete html.dataset.motion;
    for (const g of regs) g.started = false;
    window.dispatchEvent(new Event(TOUCH_EVENT));
  };
}
