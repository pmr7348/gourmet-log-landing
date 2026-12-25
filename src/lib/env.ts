import { createContext, useContext, useSyncExternalStore } from "react";

declare global {
  interface Window {
    __HARNESS_CAPTURE__?: boolean | { freezeMotion?: boolean; reducedMotion?: boolean };
  }
}

export const REDUCED = "(prefers-reduced-motion: reduce)";
/** 장식 이미지의 빈 대체 텍스트 */
export const DECOR = "";

export function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** 창 너비가 w 이상인가 (화면 크기 분기 · 전환 지점 1024 · 콘텐츠 폭 고정 1280) */
export function useMinWidth(w: number): boolean {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("resize", cb);
      return () => window.removeEventListener("resize", cb);
    },
    () => window.innerWidth >= w,
    () => false,
  );
}

/** 창 높이가 h 이상인가 (고정 무대에 내용이 들어가는지) */
export function useMinHeight(h: number): boolean {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("resize", cb);
      return () => window.removeEventListener("resize", cb);
    },
    () => window.innerHeight >= h,
    () => false,
  );
}

export const useWide = () => useMinWidth(1024);
/** 태블릿 이상(M · L · PC)인가 — 크기 구간 S 360~767 · M 768~1023 · L 1024~1279 · PC ≥1280 (design-rules 부록 M1) */
export const useTablet = () => useMinWidth(768);

/** 캡처 브라우저가 움직임을 얼렸는가 (window.__HARNESS_CAPTURE__ — 끝 상태 · 정적 배치로 그린다) */
export function isFrozen(): boolean {
  const c = typeof window === "undefined" ? undefined : window.__HARNESS_CAPTURE__;
  return typeof c === "object" ? Boolean(c?.freezeMotion) : Boolean(c);
}

/** 화면 주소(/{screen-id})로 열렸을 때는 움직임 줄이기와 같은 정적 배치로 그린다 */
export const StillContext = createContext(false);

/**
 * live    — PC(≥1024) · 움직임 허용: 고정 + 스크럽(GSAP ScrollTrigger)
 * touch   — <1024(S · M) · 움직임 허용: 줄 드러남 · 카드 올라옴 · 위치 스크럽 3종 + 짧은 고정 3곳(sticky). transform · opacity 만 (M1 · M4)
 * reduced — 움직임 줄이기 · 캡처 얼림 · 화면 주소: 정적 배치(모든 단계를 펼침 · 글자는 최종 선명도)
 */
export type Mode = "live" | "touch" | "reduced";

export function useMode(): Mode {
  const still = useContext(StillContext);
  const reduced = useMedia(REDUCED);
  const wide = useWide();
  if (still || reduced || isFrozen()) return "reduced";
  return wide ? "live" : "touch";
}
