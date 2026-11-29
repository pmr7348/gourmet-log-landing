import type { LandingData } from "../../lib/api";

export const baseLanding: LandingData = {
  view: { section: "hero" },
};

/** 내비 화면 주소: 히어로를 지나 페르소나(밝은 면)를 보는 중 */
export const scrolledToPersona: LandingData = { view: { section: "persona" } };

/** 내비 화면 주소: problem-gap 의 검정이 화면을 모두 덮은 뒤(어두운 면)를 보는 중 */
export const scrolledToDark: LandingData = { view: { section: "problem" } };
