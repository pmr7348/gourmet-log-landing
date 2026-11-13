import type { LandingData } from "../../lib/api";

export const baseLanding: LandingData = {
  view: { section: "hero" },
  draft: { email: "", consent: false, test: false, hint: "", attempted: false },
};

/** 신청 폼이 열리면서 이미 눌려 있는 상태를 만드는 초깃값 */
export const attempted = (patch: Partial<LandingData["draft"]>): LandingData => ({
  view: { section: "hero" },
  draft: { ...baseLanding.draft, attempted: true, ...patch },
});

/** 내비 화면 주소: 히어로를 지나 페르소나(밝은 면)를 보는 중 */
export const scrolledToPersona: LandingData = { view: { section: "persona" }, draft: baseLanding.draft };

/** 내비 화면 주소: problem-gap 의 검정이 화면을 모두 덮은 뒤(어두운 면)를 보는 중 */
export const scrolledToDark: LandingData = { view: { section: "problem" }, draft: baseLanding.draft };
