import { useEffect, useRef, useState } from "react";

const q = typeof window === "undefined" ? new URLSearchParams() : new URLSearchParams(window.location.search);

/** ?screen= — 있으면 캡처용 한 장면(스크롤 진행값 고정 프레임), 없으면 대표 장면 4개를 이어 붙인 한 페이지(스크롤 연동) */
export const screenParam = q.get("screen");
/** ?fail=1 — 이미지 · 3D 장면 실패 대체(image-missing) 확인용 */
export const forceFail = q.get("fail") === "1";
export const isCapture = screenParam !== null;
/** &p=0.5 — 캡처에서 프레임 하나만 그 진행값으로 (확인용) */
export const pParam = q.get("p") !== null ? Number(q.get("p")) : null;
/** &view=static — 움직임 줄이기 정적 배치를 PC 에서도 확인 */
export const forceStatic = q.get("view") === "static";

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 구간 [a,b] 안 진행값 0~1 */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** 가운데가 1 인 창 — 단계가 활성인 정도 (앞뒤 f 만큼 천천히 켜지고 꺼짐) */
export const win = (p: number, a: number, b: number, f = 0.04) => clamp(Math.min((p - a) / f, (b - p) / f));

function useMedia(query: string) {
  const [v, setV] = useState(() => (typeof window === "undefined" ? false : window.matchMedia(query).matches));
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setV(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return v;
}

export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
/** 고정(pin) · 스크럽 · 3D 연출이 켜지는 폭 (design-rules 레이아웃 절의 전환 지점 하나) */
export const useWide = () => useMedia("(min-width: 1024px)");

/** 스크롤 진행값 — 섹션이 화면에 붙어 있는 동안 0~1. smooth > 0 이면 관성(스크럽 smoothing) */
export function useScrollProgress(smooth = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    let target = 0;
    let cur = 0;
    const read = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      target = clamp(total <= 0 ? 0 : -r.top / total);
    };
    const tick = () => {
      raf = 0;
      read();
      cur = smooth > 0 ? cur + (target - cur) * smooth : target;
      if (Math.abs(target - cur) < 0.0004) cur = target;
      setP(cur);
      if (cur !== target) raf = requestAnimationFrame(tick);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    read();
    cur = target;
    setP(cur);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [smooth]);
  return { ref, p };
}

/** 화면에 들어와 있는 동안 true */
export function useVisible<T extends Element>(rootMargin = "0px") {
  const ref = useRef<T>(null);
  const [vis, setVis] = useState(isCapture);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return { ref, vis };
}

/** 화면에 처음 들어오면 true (한 번) — 모바일 진입 페이드용. 캡처 · 움직임 줄이기는 처음부터 true */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const [seen, setSeen] = useState(isCapture);
  useEffect(() => {
    if (seen || reduced) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, reduced, threshold]);
  return { ref, seen: seen || reduced };
}
