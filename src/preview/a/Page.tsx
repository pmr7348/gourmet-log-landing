// 시안용 임시 문구 — 문구는 모두 임시다 (최종 문구는 ux-writer · content.json). 버리는 코드 (P3 대표 2안).
// A안 「스크럽」 — 스크롤 = 시간. 모든 연출이 스크롤 진행값에 연속으로 묶여 되감을 수 있다 (토스 mot-21 · 23 · 22 원리).
// 따뜻한 크림 + 검정 + 주황 한 점. 글자 드러남은 한 가지: 줄 단위 흐림 → 또렷.
import { ActionButton } from "@seed-design/react";
import { type CSSProperties, type ReactNode } from "react";
import { render, scene } from "../shared/assets";
import { easeInOut, easeOut, lerp, seg, useInView } from "../shared/hooks";
import { PhoneCrop, PhoneStill, PopCard, SafeImg, goSignup, type PopDef } from "../shared/parts";
import { NightCity } from "../shared/nightcity";
import { Shell, type Ctx, type SceneDef } from "../shared/pinned";
import { GapTiles } from "../shared/gaptiles";

/* 줄 단위 흐림 → 또렷 (mot-23): 자리를 먼저 차지해 레이아웃이 흔들리지 않는다. 한 줄 구간 ≈ 0.4 화면 */
export function Line({ p, a, b, children, className = "", from = 0.16 }: { p: number; a: number; b: number; children: ReactNode; className?: string; from?: number }) {
  const t = easeOut(seg(p, a, b));
  const style: CSSProperties = { opacity: lerp(from, 1, t), filter: `blur(${((1 - t) * 8).toFixed(1)}px)`, translate: `0 ${((1 - t) * 14).toFixed(1)}px` };
  return <span className={`a-line ${className}`} style={style}>{children}</span>;
}

export const MainCta = ({ id }: { id: string }) => (
  <div className="cta-light" data-seed-color-mode="light-only">
    <ActionButton className="btn-main" data-cta data-testid={id} variant="brandSolid" size="large" onClick={goSignup}>출시 알림 받기</ActionButton>
  </div>
);

/* ───────── 1 · hero ───────── */
export function Hero({ p, ctx }: { p: number; ctx: Ctx }) {
  const mobile = ctx.mode === "static" && !ctx.wide;
  if (mobile)
    return (
      <div className="a-hero a-hero--m">
        <div className="wrap">
          <div className="a-hero__mcard">
            <SafeImg src={scene("dining-tall")} alt="나무 식탁 위에 놓인 들기름막국수와 반찬" label="사진을 불러오지 못했어요" />
            <h1 className="display">다시 가면,<br />지난 메뉴부터 알려줘요</h1>
          </div>
          <p className="lead">사진과 영수증만 올리면 먹었지가 대신 기억해 둬요.</p>
          <MainCta id="hero-signup" />
          <p className="cap">이메일 하나면 돼요. 앱은 곧 만나요.</p>
        </div>
      </div>
    );
  const e = ctx.mode === "static" ? 0 : easeInOut(seg(p, 0.04, 0.78));
  const head = ctx.mode === "static" ? 0 : easeOut(seg(p, 0, 0.3));
  return (
    <div className="stage a-hero" data-tone="light" style={{ "--e": e } as CSSProperties}>
      <div className="wrap a-hero__head" style={{ opacity: 1 - head * 1.15, translate: `0 ${(-head * 70).toFixed(1)}px` }}>
        <h1 className="display">다시 가면,<br />지난 메뉴부터 알려줘요</h1>
        <div className="a-hero__side">
          <p className="lead">사진과 영수증만 올리면 먹었지가 대신 기억해 둬요.</p>
          <MainCta id="hero-signup" />
          <p className="cap">이메일 하나면 돼요. 앱은 곧 만나요.</p>
        </div>
      </div>
      <div className="a-hero__photo" data-tone={e > 0.85 ? "dark" : "light"}>
        <SafeImg src={scene("dining-wide")} alt="나무 식탁 위에 놓인 들기름막국수와 반찬" label="사진을 불러오지 못했어요" />
        <div className="a-hero__scrim" style={{ opacity: seg(e, 0.7, 1) }} />
        <p className="a-hero__cap stmt" style={{ opacity: seg(e, 0.8, 1), translate: `0 ${((1 - seg(e, 0.8, 1)) * 24).toFixed(1)}px` }}>
          한 끼의 기억이<br />식당 앞에서 먼저 말을 걸어요
        </p>
      </div>
    </div>
  );
}

/* ───────── 5 · problem-gap — 입력 칸 달린 기록 카드 타일 3D: 1일 촘촘 → 1주 듬성 → 1개월 한두 장 → 멈춤, 6개월 알림 자리는 빔 ───────── */
const GAP_LABEL = "손으로 채우는 입력 칸이 달린 기록 카드가 1일에는 촘촘히 쌓이다 1주 · 1개월로 갈수록 성기어지고 멈추며, 6개월 뒤 재방문 알림 자리는 비어 있는 도식";

export function ProblemGap({ p, ctx }: { p: number; ctx: Ctx }) {
  const stat = ctx.mode === "static";
  if (stat)
    return (
      <div className="a-gap a-gap--m" data-tone="dark" data-seed-color-mode="dark-only">
        <div className="wrap">
          <h2 className="stmt">기록하는 수고는 지금 들고,<br />쓸모는 6개월 뒤에 생겨요</h2>
          <div className={ctx.wide ? "a-gap__tmap" : "a-gap__vmap"}>
            <GapTiles phase={[1, 1, 1, 1]} vertical={!ctx.wide} label={GAP_LABEL} />
          </div>
        </div>
      </div>
    );
  const e = easeInOut(seg(p, 0.04, 0.4));
  const ph: [number, number, number, number] = [seg(p, 0.34, 0.5), seg(p, 0.5, 0.66), seg(p, 0.66, 0.8), seg(p, 0.8, 0.94)];
  return (
    <div className="stage a-gap" style={{ "--e": e } as CSSProperties}>
      <div className="a-gap__light" data-tone="light">
        <p className="stmt a-gap__row" style={{ translate: `0 ${(-e * 26).toFixed(1)}vh`, opacity: 1 - e * 1.2 }}>기록하는 수고는 지금 들고</p>
        <i className="a-gap__slot" />
        <p className="stmt a-gap__row" style={{ translate: `0 ${(e * 26).toFixed(1)}vh`, opacity: 1 - e * 1.2 }}>쓸모는 6개월 뒤에 생겨요</p>
      </div>
      <div className="a-gap__dark" data-tone="dark" data-seed-color-mode="dark-only">
        <div className="wrap a-gap__copy">
          <h2 className="stmt">
            <Line p={p} a={0.28} b={0.38}>수고는 매번 손으로 적어야 하지만,</Line>
            <br />
            <Line p={p} a={0.36} b={0.46}>쓸모는 6개월 뒤에야 보여요.</Line>
          </h2>
        </div>
        <div className="a-gap__tmap">
          <GapTiles phase={ph} label={GAP_LABEL} />
        </div>
      </div>
    </div>
  );
}

/* ───────── 7 · solution-steps ───────── */
export const shots = [
  { name: "s1", src: render("sol-step1"), alt: "사진 9장에서 방문 3건을 찾았다는 사진첩 정리 결과 화면을 보여 주는 폰" },
  { name: "s2", src: render("sol-step2"), alt: "식당 후보 화면을 보여 주는 폰" },
  { name: "s3", src: render("sol-step3"), alt: "근처에서 가본 곳 목록 — 꿈결국수 42m, 지난번엔 들기름막국수를 보여 주는 폰" },
];
export const STEPS: { title: string; desc: string; pop: PopDef }[] = [
  {
    title: "사진을 골라요", desc: "사진첩에서 음식 사진만 올리면 돼요.",
    pop: { kind: "list", title: "찾은 식당 3곳", sub: "방문한 날짜순", rows: [["꿈결국수", "8월 20일"], ["은행나무면옥", "8월 19일"], ["솔바람막국수", "8월 2일"]], alt: "찾아낸 식당 세 곳과 방문 날짜 목록" },
  },
  {
    title: "식당을 한 번 눌러요", desc: "가까운 후보가 먼저 올라와요. 맞는 곳을 탭 한 번.",
    pop: { kind: "pick", alt: "후보를 탭하자 꿈결국수로 저장됐다는 안내" },
  },
  {
    title: "다시 가면 알려줘요", desc: "그 식당 앞에서 지난번 메뉴를 먼저 말해 줘요.",
    pop: { kind: "list", title: "꿈결국수 · 지난 방문", sub: "8월 20일 먹은 메뉴", rows: [["들기름막국수", "1"], ["감자전", "1"]], alt: "꿈결국수에서 지난번에 먹은 메뉴 — 들기름막국수 1 · 감자전 1" },
  },
];
export const S0 = 0.17;
export const SL = 0.27;

export function SolutionSteps({ p, ctx }: { p: number; ctx: Ctx }) {
  if (ctx.mode === "static")
    return (
      <div className="a-sol a-sol--m gridlines" data-tone="light">
        <div className="wrap">
          <h2 className="h2">사진만 고르면, 나머지는 먹었지가 해요</h2>
          {STEPS.map((s, i) => (
            <StaticStep key={i} i={i} />
          ))}
        </div>
      </div>
    );
  const s1 = easeInOut(seg(p, 0, 0.09));
  const s2 = easeInOut(seg(p, 0.07, 0.15));
  const w = STEPS.map((_, i) => {
    const a = S0 + i * SL;
    return seg(p, a - 0.03, a + 0.03) * (i < 2 ? 1 - seg(p, a + SL - 0.03, a + SL + 0.03) : 1);
  });
  const enter = easeOut(seg(p, 0.08, 0.22));
  return (
    <div className="stage a-sol gridlines" data-tone="light">
      <div className="wrap a-sol__grid">
        <div className="a-sol__list" style={{ opacity: enter }}>
          <h2 className="h2">사진만 고르면,<br />나머지는 먹었지가 해요</h2>
          <ol>
            <i className="a-sol__rail"><b style={{ transform: `scaleY(${seg(p, S0, 0.98).toFixed(3)})` }} /></i>
            {STEPS.map((s, i) => (
              <li key={i}>
                <span className="a-sol__n" data-on={w[i] > 0.5 || undefined}>{i + 1}</span>
                <div style={{ opacity: lerp(0.5, 1, w[i]) }}>
                  <h3 className="h3">{s.title}</h3>
                  <p className="body">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="a-sol__phone" style={{ translate: `0 ${(lerp(14, 0, enter) - p * 2).toFixed(2)}vh`, opacity: easeOut(seg(p, 0.06, 0.2)) }}>
          <PhoneStill shots={shots} weights={[seg(p, 0.1, 0.2), seg(p, S0+ SL - 0.03, S0 + SL + 0.03), seg(p, S0 + 2 * SL - 0.03, S0 + 2 * SL + 0.03)]} label="3단계 흐름을 보여 주는 먹었지 앱 폰 렌더" />
          {STEPS.map((s, i) => (
            <PopCard key={i} className="a-sol__pop" pop={s.pop} style={{ opacity: w[i], translate: `${((1 - w[i]) * -48).toFixed(1)}px 0`, scale: String(lerp(0.88, 1, w[i])), zIndex: 2 }} />
          ))}
        </div>
      </div>
      <div className="a-sol__return" data-tone="dark" data-seed-color-mode="dark-only" style={{ clipPath: `inset(${s1 * 16}% ${s1 * 30}% ${s1 * 16}% ${s1 * 30}% round calc(${s1} * var(--seed-radius-r6)))`, translate: `0 ${(-s2 * 112).toFixed(1)}%` }}>
        <p className="stmt" style={{ opacity: 1 - s1 }}>이제, 먹었지가<br />대신 기억해 둬요</p>
      </div>
    </div>
  );
}

function StaticStep({ i }: { i: number }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.15);
  const s = STEPS[i];
  return (
    <div ref={ref} className="a-sol__mstep fadein" data-seen={seen || undefined}>
      <span className="a-sol__n" data-on>{i + 1}</span>
      <h3 className="h3">{s.title}</h3>
      <p className="body">{s.desc}</p>
      <div className="a-sol__mcard">
        <PhoneCrop className="a-sol__mscreen" src={shots[i].src} alt={shots[i].alt} />
        <PopCard className="a-sol__mpop" pop={s.pop} />
      </div>
    </div>
  );
}

/* ───────── 12 · closing — 「밤의 내 지도」: 도시 밤 렌더 위에 내가 간 곳의 핀과 솔직한 한 줄 메모만 빛난다. 마지막 문장이 줄별로 드러난다 ───────── */
export const CLOSE = ["솔직한 기록은", "나만 봐요", "공개 리뷰도, 별점도 없어요", "다음 한 끼를 위한 내 기억이에요"];
export const CLOSE_LABEL = "어두운 도시 지도 위에서 내가 다녀온 곳의 핀과 솔직한 한 줄 메모만 빛나는 그림";

export function Closing({ p, ctx }: { p: number; ctx: Ctx }) {
  const stat = ctx.mode === "static";
  const lit = stat ? 1 : seg(p, 0, 0.8);
  const cam = stat ? 0 : seg(p, 0, 0.9);
  const lines = CLOSE.map((_, i) => 0.24 + i * 0.15);
  const inner = (
    <>
      <div className="a-close__map">
        <NightCity lit={lit} cam={cam} wide={ctx.wide} origin={[50, 30]} veil={stat && !ctx.wide ? "blue" : "bottom"} label={CLOSE_LABEL} />
      </div>
      <div className="wrap a-close__copy">
        <h2 className="stmt">
          {CLOSE.map((t, i) => (
            <span key={i} className="a-close__line">
              {stat ? <span>{t}</span> : <Line p={p} a={lines[i]} b={lines[i] + 0.1} from={0}>{t}</Line>}
            </span>
          ))}
        </h2>
        <div style={stat ? undefined : { opacity: seg(p, 0.8, 0.92), translate: `0 ${((1 - seg(p, 0.8, 0.92)) * 16).toFixed(1)}px` }}>
          <MainCta id="closing-signup" />
        </div>
      </div>
    </>
  );
  return stat ? (
    <div className="a-close a-close--m" data-tone="dark" data-seed-color-mode="dark-only">{inner}</div>
  ) : (
    <div className="stage a-close" data-tone="dark" data-seed-color-mode="dark-only">{inner}</div>
  );
}

const darkNav = (scrolled: boolean) => ({ scrolled, tone: "dark" as const, ctaMain: false });

export const scenes: SceneDef[] = [
  {
    screen: "hero", anchor: "hero", navActive: null, ruler: 1, vh: 2, frames: [0, 0.5, 1], staticP: 0,
    nav: (p, m) => ({ scrolled: false, tone: p > 0.8 ? "dark" : "light", ctaMain: !m && p > 0.3 }),
    render: (p, ctx) => <Hero p={p} ctx={ctx} />,
  },
  {
    screen: "problem-gap", anchor: "problem", navActive: "problem", ruler: 5, vh: 4, frames: [0.12, 0.42, 0.68, 0.95], staticP: 1,
    nav: (p) => ({ scrolled: true, tone: p > 0.4 ? "dark" : "light", ctaMain: true }),
    render: (p, ctx) => <ProblemGap p={p} ctx={ctx} />,
  },
  {
    screen: "solution-steps", anchor: "solution", navActive: "solution", ruler: 7, vh: 5, frames: [0.04, 0.24, 0.5, 0.88], staticP: 1,
    nav: (p) => ({ scrolled: true, tone: p < 0.03 ? "dark" : "light", ctaMain: true }),
    render: (p, ctx) => <SolutionSteps p={p} ctx={ctx} />,
  },
  {
    screen: "closing", anchor: "closing", navActive: "value", ruler: 12, vh: 3, frames: [0.08, 0.45, 0.92], staticP: 1,
    nav: () => ({ ...darkNav(true), ctaMain: false }),
    render: (p, ctx) => <Closing p={p} ctx={ctx} />,
  },
];

export default function Page() {
  return <Shell className="pv--a" scenes={scenes} />;
}

