import type { RequestHandler } from "msw";
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers.ts";
import { scenarios } from "./scenarios.ts";

export const worker = setupWorker(...handlers);

/** 현재 경로의 screen id 와 ?state= 로 시나리오를 건 뒤 워커를 켠다. 없는 조합이면 콘솔 오류 + default */
export async function startMocking() {
  await worker.start({ onUnhandledRequest: "bypass", quiet: true });
  const screen = location.pathname.split("/").filter(Boolean)[0] ?? "";
  const state = new URLSearchParams(location.search).get("state") ?? "default";
  const table: Partial<Record<string, Partial<Record<string, RequestHandler[]>>>> = scenarios;
  const byScreen = table[screen];
  if (!byScreen) return;
  let chosen = byScreen[state];
  if (!chosen) {
    console.error(`[msw] 시나리오 없음: ${screen}.${state} — default 로 엽니다`);
    chosen = byScreen.default ?? [];
  }
  worker.use(...chosen);
}
