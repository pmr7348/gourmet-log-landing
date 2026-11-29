export interface LandingData {
  /** 내비 화면 주소가 어느 자리를 보는 중인가: hero(맨 위) · persona(밝은 면) · problem(어두운 면) */
  view: { section: "hero" | "persona" | "problem" };
}

export const EMPTY_LANDING: LandingData = {
  view: { section: "hero" }
};

export async function fetchLanding(): Promise<LandingData> {
  /* /api/landing 은 msw(개발 · 캡처)만 준다 — 운영 빌드에는 서버가 없어 부르면 404 콘솔 오류가 난다 (rv-49) */
  if (!import.meta.env.DEV) return EMPTY_LANDING;
  try {
    const res = await fetch("/api/landing");
    if (!res.ok) return EMPTY_LANDING;
    return (await res.json()) as LandingData;
  } catch {
    return EMPTY_LANDING;
  }
}
