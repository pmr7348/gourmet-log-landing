// 시안용 임시 문구 — 장면 틀: 고정(pin) 장면 · 캡처 프레임 · 정적 배치 세 가지 모드를 한 곳에서 정한다.
import { useEffect, useState, type ReactNode } from "react";
import { forceStatic, isCapture, pParam, screenParam, useReducedMotion, useScrollProgress, useWide } from "./hooks";
import { MobileCta, Nav, Ruler, type NavState } from "./parts";

export type Ctx = { mode: "live" | "frame" | "static"; wide: boolean };

export type SceneDef = {
  /** screens.json 화면 id (?screen= 값) */
  screen: string;
  /** DOM id (내비 앵커 도착 자리) */
  anchor: string;
  /** 내비 활성 앵커 (없으면 null) */
  navActive: string | null;
  /** 진행 눈금에서 몇 번째 장면인가 (12칸) */
  ruler: number;
  /** 고정 장면 길이 = 화면 수 (screens.json lengthScreens) */
  vh: number;
  /** 캡처에서 보여 줄 대표 프레임들 (스크롤 진행값) */
  frames: number[];
  /** 정적 배치(모바일 · 움직임 줄이기)에서 쓰는 진행값 */
  staticP: number;
  /** 스크럽 관성 (0 = 없음) */
  smooth?: number;
  /** 진행값 → 내비 상태 */
  nav: (p: number, mobile: boolean) => NavState;
  render: (p: number, ctx: Ctx) => ReactNode;
};

function Frames({ s }: { s: SceneDef }) {
  const list = pParam !== null ? [pParam] : s.frames;
  return (
    <div id={s.anchor} className="frames">
      {list.map((p, i) => {
        const nav = s.nav(p, false);
        return (
          <div className="frame" key={i} data-tone={nav.tone}>
            <Nav {...nav} mobile={false} active={s.navActive} abs />
            <Ruler active={s.ruler} p={p} tone={nav.tone} />
            <span className="frame__tag">프레임 {i + 1}/{list.length} · 스크롤 {Math.round(p * 100)}%</span>
            {s.render(p, { mode: "frame", wide: true })}
          </div>
        );
      })}
    </div>
  );
}

function Live({ s }: { s: SceneDef }) {
  const { ref, p } = useScrollProgress(s.smooth ?? 0);
  const nav = s.nav(p, false);
  return (
    <div id={s.anchor} ref={ref} className="pin" style={{ height: `${s.vh * 100}vh` }}>
      <div className="pin__stage">
        {s.render(p, { mode: "live", wide: true })}
        <Ruler active={s.ruler} p={p} tone={nav.tone} />
      </div>
    </div>
  );
}

export function Scene({ s }: { s: SceneDef }) {
  const wide = useWide();
  const reduced = useReducedMotion();
  if (!wide || reduced || forceStatic)
    return (
      <div id={s.anchor} className="scene-static">
        {s.render(s.staticP, { mode: "static", wide })}
      </div>
    );
  return isCapture ? <Frames s={s} /> : <Live s={s} />;
}

/** 시안 한 페이지의 틀 — 내비 + 모바일 하단 고정 버튼. 캡처 프레임(PC)은 프레임마다 내비를 따로 그리므로 고정 내비를 두지 않는다 */
export function Shell({ className, scenes }: { className: string; scenes: SceneDef[] }) {
  const wide = useWide();
  const reduced = useReducedMotion();
  const staticMode = !wide || reduced || forceStatic;
  const list = isCapture ? scenes.filter((s) => s.screen === screenParam) : scenes;
  const [live, setLive] = useState<NavState>({ scrolled: false, tone: "light", ctaMain: false });
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (isCapture) return;
    const vis = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      for (const e of es) (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target));
      on();
    });
    document.querySelectorAll("[data-cta]").forEach((el) => io.observe(el));
    const on = () => {
      let tone: "light" | "dark" = "light";
      for (const el of document.elementsFromPoint(window.innerWidth / 2, 36)) {
        if (el.closest("header.nav")) continue;
        const t = el.closest("[data-tone]");
        if (t) {
          tone = t.getAttribute("data-tone") === "dark" ? "dark" : "light";
          break;
        }
      }
      let act: string | null = null;
      for (const s of scenes) {
        const el = document.getElementById(s.anchor);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) act = s.navActive;
      }
      setActive(act);
      setLive({ scrolled: window.scrollY > window.innerHeight * 0.7, tone, ctaMain: vis.size === 0 });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", on);
    };
  }, [scenes]);

  // 캡처 + 정적 배치(모바일) — 장면 하나의 대표 내비 상태로 고정
  const one = list[0];
  const capStatic = isCapture && staticMode && one ? one.nav(one.staticP, true) : null;
  const nav: NavState = capStatic ?? live;
  const showFixedNav = !isCapture || staticMode;
  const mcta = isCapture ? !!one && one.screen !== "hero" && one.screen !== "closing" : live.scrolled && !live.ctaMain;

  return (
    <div className={`pv ${className}${isCapture ? " is-capture" : ""}`}>
      {showFixedNav && <Nav {...nav} mobile={!wide} active={isCapture ? one?.navActive : active} />}
      <main>
        {list.map((s) => (
          <Scene key={s.screen} s={s} />
        ))}
      </main>
      <MobileCta show={mcta} tone={nav.tone} />
    </div>
  );
}
