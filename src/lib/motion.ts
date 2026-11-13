// 스크롤 진행값 p(0~1) 보간 도구 — 모든 PC 장면이 이 함수들로 p 하나에서 그려진다 (design-rules 5.1 · 5.4)
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 구간 [a,b] 안 진행값 0~1 */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number) => t * t * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** 나타났다 사라지는 창: a~b 에서 켜지고 c~d 에서 꺼진다 */
export const window4 = (p: number, a: number, b: number, c: number, d: number) => easeOut(seg(p, a, b)) * (1 - easeIn(seg(p, c, d)));
