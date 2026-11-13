import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "./styles/layout.css";
import "./styles/app.css";
import App from "./App.tsx";
import { isFrozen } from "./lib/env.ts";

// msw 워커는 개발·캡처 모드(vite dev 서버)에서만 켠다
async function enableMocking() {
  if (!import.meta.env.DEV) return;
  const { startMocking } = await import("./mocks/browser.ts");
  await startMocking();
}

/** LCP 사진(hero)을 미리 받는다. msw 워커가 켜진 뒤에 걸어야 개발 · 캡처의 이미지 실패 시나리오도 같은 길을 탄다 */
function preloadHero() {
  const wide = window.innerWidth >= 1024;
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.href = wide ? "/assets/img/hero-dining-wide.webp" : "/assets/img/hero-dining-tall.webp";
  link.setAttribute("fetchpriority", "high");
  document.head.appendChild(link);
}

/**
 * 캡처(rv-33): 전체 쪽 스크린샷은 화면 밖 이미지를 비동기로 디코드하다 빈 면으로 찍힐 수 있다.
 * 캡처 브라우저에서는 모든 이미지를 동기 디코드로 바꾸고 로드되는 대로 decode() 를 끝낸다 — 그리는 시점에 이미지가 이미 준비돼 있게.
 */
function holdImagesDecoded() {
  const seen = new WeakSet<HTMLImageElement>();
  const prep = (img: HTMLImageElement) => {
    if (seen.has(img)) return;
    seen.add(img);
    img.decoding = "sync";
    img.loading = "eager";
    void img.decode().catch(() => undefined);
  };
  const scan = () => document.querySelectorAll("img").forEach(prep);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
  scan();
  // 화면 밖 이미지는 한 번도 그려지지 않으면 전체 쪽 캡처에서 빈 면이 된다 — 끝까지 한 번 훑어 내려갔다 돌아온다
  const sweep = async () => {
    await Promise.all([...document.images].map((i) => i.decode().catch(() => undefined)));
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += window.innerHeight / 2) {
      window.scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(() => r(null)));
    }
    window.scrollTo(0, 0);
  };
  window.setTimeout(() => void sweep(), 150);
}

// 화면 주소(/{screen-id})는 캡처가 여는 길 — vite 캡처는 __HARNESS_CAPTURE__ 표시가 없어 주소로도 판단한다
if (isFrozen() || window.location.pathname !== "/") holdImagesDecoded();

enableMocking().then(() => {
  preloadHero();
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
