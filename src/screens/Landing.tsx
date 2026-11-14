import { useEffect, useState } from "react";
import type { LandingData } from "../lib/api";
import { StillContext, useMode, useWide } from "../lib/env";
import { startTouchEngine } from "../lib/touch";
import { goSignup } from "../lib/nav";
import type { Anchor } from "../lib/nav";
import { t } from "../lib/content";
import { Nav } from "./nav";
import { NavMobile } from "./nav-mobile";
import { Hero } from "./hero";
import { HeroAlert } from "./hero-alert";
import { Background } from "./background";
import { Persona } from "./persona";
import { ProblemGap } from "./problem-gap";
import { ProblemEffects } from "./problem-effects";
import { SolutionSteps } from "./solution-steps";
import { SolutionPrinciples } from "./solution-principles";
import { SolutionRecords } from "./solution-records";
import { ValueCompare } from "./value-compare";
import { ValueGains } from "./value-gains";
import { Closing } from "./closing";
import { Signup } from "./signup";
import { Footer } from "./footer";

/** 장면 순서 → 지금 활성인 앵커 (한 섹션 안 장면 사이에서는 같은 앵커가 계속 활성이다) */
const OWNER: [string, Anchor | null][] = [
  ["hero", null],
  ["hero-alert", null],
  ["background", "background"],
  ["persona", "persona"],
  ["problem", "problem"],
  ["problem-effects", "problem"],
  ["solution", "solution"],
  ["solution-principles", "solution"],
  ["solution-records", "solution"],
  ["value", "value"],
  ["value-gains", "value"],
  ["closing", "value"],
  ["signup", null],
];

/** 하단 고정 신청 버튼이 나타나는 장면 7곳 (M8) — 나머지(hero · hero-alert · solution-steps · solution-records · closing · signup)에서는 숨는다 */
const BOTTOM_ZONES = new Set(["background", "persona", "problem", "problem-effects", "solution-principles", "value", "value-gains"]);
const SCENE_IDS = OWNER.map(([id]) => id);

interface Spy {
  /** 지금 장면 구간 (윗변이 화면 하단 80% 선 안에 들어온 마지막 장면) */
  zone: string;
  /** 스크롤 위치 ≥ 1.0 × 100svh */
  past: boolean;
  active: Anchor | null;
  scrolled: boolean;
  tone: "light" | "dark";
  /** 본문 CTA(hero · closing)가 화면에 보이는가 */
  ctaVisible: boolean;
  signupVisible: boolean;
}

const inView = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
};
/** 눈에 보이는 불투명도(조상까지) */
const shown = (el: Element) => {
  for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) {
    if (Number(getComputedStyle(e).opacity) < 0.4) return false;
  }
  return true;
};

/** 스크롤 위치로 지금 보는 앵커 · 히어로를 지났는지 · 내비 아래가 어두운 면인지 · 본문 CTA 와 신청 폼이 보이는지를 읽는다 (rAF 한 번에 한 번만 읽기) */
function useScrollSpy(): Spy {
  const [spy, setSpy] = useState<Spy>({ zone: "hero", past: false, active: null, scrolled: false, tone: "light", ctaVisible: true, signupVisible: false });
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const vh = window.innerHeight;
      let active: Anchor | null = null;
      for (const [id, owner] of OWNER) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * 0.4) active = owner;
      }
      let tone: "light" | "dark" = "light";
      for (const el of document.elementsFromPoint(window.innerWidth / 2, 36)) {
        if (el.closest("header.nav")) continue;
        const holder = el.closest("[data-tone]");
        if (holder) {
          tone = holder.getAttribute("data-tone") === "dark" ? "dark" : "light";
          break;
        }
      }
      let zone = "hero";
      for (const id of SCENE_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * 0.8) zone = id;
      }
      const ctaVisible = Array.from(document.querySelectorAll("[data-cta]")).some((el) => inView(el) && shown(el));
      // 신청 폼 제출 버튼이 화면에 들어왔는가 — 들어오면 closing 본문 CTA 는 물러난다(S · M · 한 화면 주 버튼 1개 · rv-67)
      const submit = document.querySelector('[data-testid="signup-submit"]');
      const signupVisible = submit ? inView(submit) : false;
      if (window.innerWidth < 1024 && signupVisible) document.documentElement.dataset.signupBtn = "1";
      else delete document.documentElement.dataset.signupBtn;
      const next: Spy = { zone, past: window.scrollY >= vh, active, scrolled: window.innerWidth < 1024 ? window.scrollY > 0 : window.scrollY > vh * 0.7, tone, ctaVisible, signupVisible };
      setSpy((s) => (s.zone === next.zone && s.past === next.past && s.active === next.active && s.scrolled === next.scrolled && s.tone === next.tone && s.ctaVisible === next.ctaVisible && s.signupVisible === next.signupVisible ? s : next));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    const id = window.setInterval(on, 400);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      window.clearInterval(id);
      delete document.documentElement.dataset.signupBtn;
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return spy;
}

/** 한 페이지: 장면 12개(hero ~ closing) + 신청 폼 · 푸터. 모든 연출은 스크롤 진행값에 묶인다 (GSAP ScrollTrigger scrub) */
export function Landing({ data }: { data: LandingData }) {
  const wide = useWide();
  const mode = useMode();
  const spy = useScrollSpy();
  // touch 연출 엔진 — 줄 드러남 · 카드 올라옴 · 위치 스크럽 (움직임 줄이기 · PC 에서는 켜지 않는다)
  useEffect(() => (mode === "touch" ? startTouchEngine() : undefined), [mode]);
  const bottomOn = spy.past && BOTTOM_ZONES.has(spy.zone);
  // 첫 화면 이후 보이는 신청 버튼은 언제나 1개 — 하단 버튼이 떠 있거나 본문 CTA(closing · 신청 폼)가 보이면 상단 버튼은 숨는다 (M8)
  const topHidden = bottomOn || (spy.past && (spy.ctaVisible || spy.signupVisible));
  return (
    <StillContext.Provider value={false}>
      <a className="skip-link" href="#main">
        {t("common.skip-to-content")}
      </a>
      {wide ? (
        <Nav scrolled={spy.scrolled} active={spy.active} tone={spy.tone} solid={!spy.ctaVisible} onSignup={goSignup} />
      ) : (
        <NavMobile scrolled={spy.scrolled} bottomOn={bottomOn} topHidden={topHidden} motion={mode === "touch"} tone={spy.tone} onSignup={goSignup} />
      )}
      <main id="main">
        <Hero />
        <HeroAlert />
        <Background />
        <Persona />
        <ProblemGap />
        <ProblemEffects />
        <SolutionSteps />
        <SolutionPrinciples />
        <SolutionRecords />
        <ValueCompare />
        <ValueGains />
        <Closing />
        <Signup draft={data.draft} />
      </main>
      <Footer />
    </StillContext.Provider>
  );
}
