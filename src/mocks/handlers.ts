import { HttpResponse, http } from "msw";
import type { RequestHandler } from "msw";
import { baseLanding } from "./data/landing.ts";

// 모든 화면이 공통으로 쓰는 기본 응답 (상태별 응답은 scenarios.ts)
export const handlers: RequestHandler[] = [
  http.get("/api/landing", () => HttpResponse.json(baseLanding)),
  http.post("/api/signup", () => new HttpResponse(null, { status: 201 })),
];
