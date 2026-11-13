import { HttpResponse, delay, http } from "msw";
import type { RequestHandler } from "msw";
import { attempted, baseLanding, scrolledToDark, scrolledToPersona } from "./data/landing.ts";

const landing = (body: unknown) => http.get("/api/landing", () => HttpResponse.json(body as Record<string, unknown>));
/** 이미지 · 3D 모델 · 앱 화면 자원이 안 뜨는 상태 */
const blockAssets = (pattern: string) => http.get(pattern, () => new HttpResponse(null, { status: 404 }));
const okEmail = "hello@example.com";

// screen id → state id → 그 상태를 만드는 msw 핸들러
// 모든 화면×필수 상태는 /{screen-id}?state={state-id} 로 열린다 (check-coverage · capture 가 이 주소로 들어온다)
export const scenarios = {
  nav: {
    default: [landing(baseLanding)],
    scrolled: [landing(scrolledToPersona)],
    "scrolled-dark": [landing(scrolledToDark)],
  },
  "nav-mobile": {
    default: [landing(baseLanding)],
    scrolled: [landing(scrolledToPersona)],
    "scrolled-dark": [landing(scrolledToDark)],
  },
  hero: {
    default: [landing(baseLanding)],
    "image-missing": [landing(baseLanding), blockAssets("/assets/img/*")],
  },
  "hero-alert": {
    default: [landing(baseLanding)],
    "image-missing": [landing(baseLanding), blockAssets("/assets/img/*"), blockAssets("/assets/app/*")],
  },
  background: { default: [landing(baseLanding)] },
  persona: { default: [landing(baseLanding)] },
  "problem-gap": { default: [landing(baseLanding)] },
  "problem-effects": { default: [landing(baseLanding)] },
  "solution-steps": {
    default: [landing(baseLanding)],
    "image-missing": [landing(baseLanding), blockAssets("/assets/render/*"), blockAssets("/assets/3d/*"), blockAssets("/assets/app/*")],
  },
  "solution-principles": { default: [landing(baseLanding)] },
  "solution-records": {
    default: [landing(baseLanding)],
    "image-missing": [landing(baseLanding), blockAssets("/assets/app/*")],
  },
  "value-compare": { default: [landing(baseLanding)] },
  "value-gains": { default: [landing(baseLanding)] },
  closing: {
    default: [landing(baseLanding)],
    "image-missing": [landing(baseLanding), blockAssets("/assets/render/*")],
  },
  signup: {
    default: [landing(baseLanding)],
    // 이메일 형식이 틀리고 동의도 하지 않은 채 신청을 누른 한 화면
    "form-invalid": [landing(attempted({ email: "name@example", consent: false }))],
    // 신청을 보냈고 응답이 오지 않는 중
    "form-submitting": [
      landing(attempted({ email: okEmail, consent: true })),
      http.post("/api/signup", async () => {
        await delay("infinite");
        return new HttpResponse(null, { status: 201 });
      }),
    ],
    "form-success": [landing(attempted({ email: okEmail, consent: true, test: true })), http.post("/api/signup", () => new HttpResponse(null, { status: 201 }))],
    "form-duplicate": [landing(attempted({ email: okEmail, consent: true })), http.post("/api/signup", () => HttpResponse.json({ code: "duplicate" }, { status: 409 }))],
    "form-error": [landing(attempted({ email: okEmail, consent: true })), http.post("/api/signup", () => new HttpResponse(null, { status: 500 }))],
  },
  footer: { default: [landing(baseLanding)] },
} satisfies Record<string, Record<string, RequestHandler[]>>;
