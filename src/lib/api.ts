export interface Draft {
  email: string;
  consent: boolean;
  test: boolean;
  hint: "" | "repeat" | "explore";
  /** true 면 화면이 열리면서 이미 신청을 한 번 누른 상태로 시작한다 */
  attempted: boolean;
}

export interface LandingData {
  /** 내비 화면 주소가 어느 자리를 보는 중인가: hero(맨 위) · persona(밝은 면) · problem(어두운 면) */
  view: { section: "hero" | "persona" | "problem" };
  draft: Draft;
}

export const EMPTY_LANDING: LandingData = {
  view: { section: "hero" },
  draft: { email: "", consent: false, test: false, hint: "", attempted: false },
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

export type SignupResult = "ok" | "duplicate" | "error";

export async function postSignup(body: Omit<Draft, "attempted">): Promise<SignupResult> {
  try {
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: body.email, wants_user_test: body.test, persona_hint: body.hint || null, consent: body.consent }),
    });
    if (res.ok) return "ok";
    if (res.status === 409) return "duplicate";
    return "error";
  } catch {
    return "error";
  }
}
