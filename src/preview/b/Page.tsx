// 시안용 임시 문구 — 문구는 모두 임시다 (최종 문구는 ux-writer · content.json). 버리는 코드 (P3 대표 2안).
// B안 「전환」 — 스크롤은 단계 스위치. 지점을 넘으면 시간 애니메이션(d6·1초대 이징)이 재생된다. 차갑고 선명한 흰 바탕 + 남색.
// 글자 드러남은 한 가지: 단어 단위 떠오름(stagger). 모바일 · 움직임 줄이기 정적 배치는 A안과 같은 계약 배치를 쓴다.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { scene } from "../shared/assets";
import { easeInOut, isCapture, seg } from "../shared/hooks";
import { PhoneStill, PopCard, SafeImg } from "../shared/parts";
import { NightCity } from "../shared/nightcity";
import { Shell, type Ctx, type SceneDef } from "../shared/pinned";
import { GapTiles } from "../shared/gaptiles";
import { CLOSE, CLOSE_LABEL, Closing, Hero as HeroA, MainCta, ProblemGap as GapA, SolutionSteps as SolA, STEPS, shots } from "../a/Page";

/** 목표값을 향해 시간으로 따라가는 값 — 지점을 넘으면 재생되는 연출용. 캡처에서는 바로 목표값 */
function useTween(target: number, ms = 1000) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    if (isCapture) {
      cur.current = target;
      setV(target);
      return;
    }
    const from = cur.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      cur.current = from + (target - from) * easeInOut(k);
      setV(cur.current);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function Words({ text, on, step = 60, className = "" }: { text: string; on: boolean; step?: number; className?: string }) {
  return (
    <span className={`b-words ${className}`} data-on={on || undefined}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="b-w" style={{ transitionDelay: `${i * step}ms` }}>{w}</span>{" "}
        </span>
      ))}
    </span>
  );
}

/* ───────── hero ───────── */
function Hero({ p, ctx }: { p: number; ctx: Ctx }) {
  const open = p > 0.12;
  const e = useTween(open ? 1 : 0, 1100);
  if (ctx.mode === "static") return <HeroA p={p} ctx={ctx} />;
  return (
    <div className="stage b-hero" data-tone="light" style={{ "--e": e } as CSSProperties}>
      <div className="wrap b-hero__grid">
        <div className="b-hero__copy" data-out={open || undefined}>
          <h1 className="display">다시 가면,<br />지난 메뉴부터<br />알려줘요</h1>
          <p className="lead">사진과 영수증만 올리면 먹었지가 대신 기억해 둬요.</p>
          <MainCta id="hero-signup" />
          <p className="cap">이메일 하나면 돼요. 앱은 곧 만나요.</p>
        </div>
      </div>
      <div className="b-hero__photo" data-tone={e > 0.85 ? "dark" : "light"}>
        <SafeImg src={scene("dining-wide")} alt="나무 식탁 위에 놓인 들기름막국수와 반찬" label="사진을 불러오지 못했어요" />
        <div className="b-hero__scrim" style={{ opacity: seg(e, 0.7, 1) }} />
        <p className="b-hero__cap stmt"><Words text="한 끼의 기억이" on={open && p > 0.45} step={70} /><br /><Words text="식당 앞에서 먼저 말을 걸어요" on={open && p > 0.45} step={70} className="b-words--late" /></p>
      </div>
    </div>
  );
}

/* ───────── problem-gap — 지점을 넘으면 구간 하나씩 재생: 1일 촘촘 → 1주 듬성 → 1개월 한두 장 → 멈춤(6개월 자리 비어 있음) ───────── */
const GAP_LABEL = "손으로 채우는 입력 칸이 달린 기록 카드가 1일에는 촘촘히 쌓이다 1주 · 1개월로 갈수록 성기어지고 멈추며, 6개월 뒤 재방문 알림 자리는 비어 있는 도식";

function ProblemGap({ p, ctx }: { p: number; ctx: Ctx }) {
  const open = p > 0.06;
  const showText = p > 0.16;
  const e = useTween(open ? 1 : 0, 1200);
  const p0 = useTween(p > 0.26 ? 1 : 0, 1500);
  const p1 = useTween(p > 0.44 ? 1 : 0, 1500);
  const p2 = useTween(p > 0.62 ? 1 : 0, 1300);
  const p3 = useTween(p > 0.8 ? 1 : 0, 1200);
  if (ctx.mode === "static") return <GapA p={p} ctx={ctx} />;
  return (
    <div className="stage b-gap" style={{ "--e": e } as CSSProperties}>
      <div className="b-gap__light" data-tone="light">
        <p className="stmt b-gap__w" style={{ translate: `${(-e * 34).toFixed(1)}vw 0`, opacity: 1 - e }}>수고는 지금</p>
        <i className="b-gap__slot" />
        <p className="stmt b-gap__w" style={{ translate: `${(e * 34).toFixed(1)}vw 0`, opacity: 1 - e }}>쓸모는 6개월 뒤</p>
      </div>
      <div className="b-gap__dark" data-tone="dark" data-seed-color-mode="dark-only">
        <div className="wrap b-gap__copy">
          <h2 className="stmt">
            <Words text="기록하는 수고는 매번 손으로 적고," on={showText} />
            <br />
            <Words text="쓸모는 6개월 뒤에 생겨요." on={showText} step={60} className="b-words--late" />
          </h2>
        </div>
        <div className="b-gap__tmap">
          <GapTiles phase={[p0, p1, p2, p3]} tilt="b" label={GAP_LABEL} />
        </div>
      </div>
    </div>
  );
}

/* ───────── solution-steps ───────── */
function SolutionSteps({ p, ctx }: { p: number; ctx: Ctx }) {
  const idx = p < 0.17 ? -1 : Math.min(2, Math.floor((p - 0.17) / 0.27));
  const r = useTween(p > 0.04 ? 1 : 0, 900);
  if (ctx.mode === "static") return <SolA p={p} ctx={ctx} />;
  return (
    <div className="stage b-sol" data-tone="light" style={{ "--r": r } as CSSProperties}>
      <div className="wrap b-sol__grid">
        <div className="b-sol__list">
          <h2 className="h2">사진만 고르면,<br />나머지는 먹었지가 해요</h2>
          <ol>
            {STEPS.map((s, i) => (
              <li key={i} data-on={idx === i || undefined} data-done={idx > i || undefined}>
                <span className="b-sol__n">{i + 1}</span>
                <div className="b-sol__txt">
                  <h3 className="h3">{s.title}</h3>
                  <div className="b-sol__more"><p className="body">{s.desc}</p></div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="b-sol__phone">
          <div className="b-sol__halo" data-step={idx} />
          <PhoneStill
            shots={shots}
            weights={[idx >= 0 ? 1 : 0, idx >= 1 ? 1 : 0, idx >= 2 ? 1 : 0]}
            label="3단계 흐름을 보여 주는 먹었지 앱 폰 렌더"
          />
          {STEPS.map((s, i) => (
            <PopCard key={i} className="b-sol__pop" pop={s.pop} style={{ opacity: idx === i ? 1 : 0, scale: idx === i ? "1" : "0.8", translate: idx === i ? "0 0" : "24px 0" }} />
          ))}
        </div>
      </div>
      <div className="b-sol__return" data-tone="dark" data-seed-color-mode="dark-only" style={{ clipPath: `inset(${r * 20}% ${r * 34}% ${r * 20}% ${r * 34}% round calc(${r} * var(--seed-radius-r6)))`, translate: `0 ${(-Math.max(0, r - 0.6) * 250).toFixed(1)}%`, opacity: 1 - seg(r, 0.85, 1) }}>
        <p className="stmt">이제, 먹었지가<br />대신 기억해 둬요</p>
      </div>
    </div>
  );
}

/* ───────── closing ───────── */
function ClosingB({ p, ctx }: { p: number; ctx: Ctx }) {
  const open = p > 0.04;
  const cur = Math.min(CLOSE.length, Math.max(0, Math.floor((p - 0.14) / 0.17)));
  const c = useTween(open ? 1 : 0, 1100);
  const lit = useTween(open ? Math.min(1, 0.2 + cur * 0.27) : 0, 1400);
  if (ctx.mode === "static") return <Closing p={p} ctx={ctx} />;
  return (
    <div className="stage b-close" data-tone="dark" data-seed-color-mode="dark-only">
      <div className="b-close__map" style={{ clipPath: `inset(${((1 - c) * 100).toFixed(1)}% 0 0 0)` }}>
        <NightCity lit={lit} cam={c} wide origin={[70, 40]} veil="left" label={CLOSE_LABEL} />
      </div>
      <div className="wrap b-close__copy">
        <h2 className="stmt">
          {CLOSE.map((t, i) => (
            <span key={i} className="b-close__line" data-dim={i < cur - 1 || undefined}>
              <Words text={t} on={cur > i} step={50} />
            </span>
          ))}
        </h2>
        <div className="b-close__cta" style={{ opacity: cur >= 4 ? 1 : 0, translate: cur >= 4 ? "0 0" : "0 16px" }}>
          <MainCta id="closing-signup" />
        </div>
      </div>
    </div>
  );
}

export const scenes: SceneDef[] = [
  {
    screen: "hero", anchor: "hero", navActive: null, ruler: 1, vh: 2, frames: [0, 0.5, 1], staticP: 0,
    nav: (p, m) => ({ scrolled: false, tone: p > 0.45 ? "dark" : "light", ctaMain: !m && p > 0.12 }),
    render: (p, ctx) => <Hero p={p} ctx={ctx} />,
  },
  {
    screen: "problem-gap", anchor: "problem", navActive: "problem", ruler: 5, vh: 4, frames: [0.05, 0.3, 0.55, 0.95], staticP: 1,
    nav: (p) => ({ scrolled: true, tone: p > 0.06 ? "dark" : "light", ctaMain: true }),
    render: (p, ctx) => <ProblemGap p={p} ctx={ctx} />,
  },
  {
    screen: "solution-steps", anchor: "solution", navActive: "solution", ruler: 7, vh: 5, frames: [0.02, 0.25, 0.5, 0.88], staticP: 1,
    nav: (p) => ({ scrolled: true, tone: p < 0.04 ? "dark" : "light", ctaMain: true }),
    render: (p, ctx) => <SolutionSteps p={p} ctx={ctx} />,
  },
  {
    screen: "closing", anchor: "closing", navActive: "value", ruler: 12, vh: 3, frames: [0.1, 0.45, 0.92], staticP: 1,
    nav: () => ({ scrolled: true, tone: "dark", ctaMain: false }),
    render: (p, ctx) => <ClosingB p={p} ctx={ctx} />,
  },
];

export default function Page() {
  return <Shell className="pv--b" scenes={scenes} />;
}

