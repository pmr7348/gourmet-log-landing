import { REDUCED } from "./env";

export const ANCHORS = ["background", "persona", "problem", "solution", "value"] as const;
export type Anchor = (typeof ANCHORS)[number];

const behavior = (): ScrollBehavior => (window.matchMedia(REDUCED).matches ? "auto" : "smooth");

/**
 * 장면 위로 이동. 고정 장면은 data-arrive(0~1)가 있으면 그 진행값 자리 = 제목이 읽히는 첫 프레임(진입 전환이 끝난 뒤)에 도착한다 (pc-24)
 */
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  // S · M(<1024): 도착 위치 = 제목이 내비 아래 x4 에 오는 지점 (design-rules M9)
  if (window.innerWidth < 1024) {
    const title = id === "hero" ? null : el.querySelector("h2");
    const nav = document.querySelector("header.nav")?.getBoundingClientRect().height ?? 0;
    const top = title ? title.getBoundingClientRect().top + window.scrollY - nav - 16 : el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, top), behavior: behavior() });
    return;
  }
  const arrive = Number(el.dataset.arrive ?? 0);
  const total = el.offsetHeight - window.innerHeight;
  const top = el.getBoundingClientRect().top + window.scrollY + (arrive > 0 && total > 0 ? total * arrive : 0);
  window.scrollTo({ top, behavior: behavior() });
}

/** 앱 열기 버튼이 여는 바깥 주소 (design-rules 부록 L1) */
export const APP_URL = "https://refeat-xi.vercel.app/home";
/** 앱 예시 모드(예시 기록 · 로그인 없이) */
export const DEMO_URL = `${APP_URL}?demo=1`;
export const POLICY_URL = "https://refeat-xi.vercel.app/policy-document";
