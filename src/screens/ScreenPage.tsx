import type { ReactNode } from "react";
import type { LandingData } from "../lib/api";
import { StillContext } from "../lib/env";
import { goSignup } from "../lib/nav";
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

const IDS = ["nav", "nav-mobile", "hero", "hero-alert", "background", "persona", "problem-gap", "problem-effects", "solution-steps", "solution-principles", "solution-records", "value-compare", "value-gains", "closing", "signup", "footer"] as const;
export type ScreenId = (typeof IDS)[number];
export const isScreenId = (id: string): id is ScreenId => (IDS as readonly string[]).includes(id);

/**
 * /{screen-id}?state= 로 열리는 화면 하나. 고정 · 스크럽은 끄고 움직임 줄이기와 같은 정적 배치(모든 단계를 펼침)로 그린다.
 * 어떤 상태인지는 화면이 응답(data)을 보고 정한다 — 화면 코드에 상태 이름 분기를 두지 않는다.
 */
export function ScreenPage({ id, data }: { id: ScreenId; data: LandingData }) {
  const section = data.view.section;
  const scrolled = section !== "hero";
  const dark = section === "problem";
  const below: ReactNode = section === "hero" ? <Hero /> : dark ? <ProblemGap /> : <Persona />;
  let body: ReactNode;
  switch (id) {
    case "nav":
      body = (
        <>
          <Nav scrolled={scrolled} active={scrolled ? (dark ? "problem" : "persona") : null} tone={dark ? "dark" : "light"} solid={scrolled} onSignup={goSignup} />
          {below}
        </>
      );
      break;
    case "nav-mobile":
      body = (
        <>
          <NavMobile scrolled={scrolled} bottomOn={scrolled} tone={dark ? "dark" : "light"} onSignup={goSignup} />
          {below}
        </>
      );
      break;
    case "hero":
      body = <Hero />;
      break;
    case "hero-alert":
      body = <HeroAlert />;
      break;
    case "background":
      body = <Background />;
      break;
    case "persona":
      body = <Persona />;
      break;
    case "problem-gap":
      body = <ProblemGap />;
      break;
    case "problem-effects":
      body = <ProblemEffects />;
      break;
    case "solution-steps":
      body = <SolutionSteps />;
      break;
    case "solution-principles":
      body = <SolutionPrinciples />;
      break;
    case "solution-records":
      body = <SolutionRecords />;
      break;
    case "value-compare":
      body = <ValueCompare />;
      break;
    case "value-gains":
      body = <ValueGains />;
      break;
    case "closing":
      body = <Closing />;
      break;
    case "signup":
      body = <Signup draft={data.draft} />;
      break;
    case "footer":
      body = <Footer />;
      break;
  }
  return (
    <StillContext.Provider value={true}>
      <main id="main" className="screen-page" data-screen={id}>
        {body}
      </main>
    </StillContext.Provider>
  );
}
