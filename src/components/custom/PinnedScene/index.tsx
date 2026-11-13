import { useRef, useState } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMinWidth } from "../../../lib/env";
import { SceneProgressRuler } from "../SceneProgressRuler";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface PinnedSceneProps {
  /** 앵커 · 내비가 찾는 DOM id */
  id: string;
  /** 장면 길이(화면 수 · screens.json lengthScreens) — 높이 = 길이 × 100vh */
  length: number;
  /** 진행 눈금에서 몇 번째 장면인가 (1~12) */
  ruler: number;
  /** 진행값에 따른 눈금 색 (기본 밝음) */
  tone?: (p: number) => "light" | "dark";
  /** 앵커 도착 진행값 — 제목이 읽히는 첫 프레임 (pc-24) */
  arrive?: number;
  /** 스크럽 관성(초) ≤ 0.6 */
  smooth?: number;
  className?: string;
  /** 진행값 p(0~1) 를 받아 그려지는 함수 */
  children: (p: number) => ReactNode;
}

/**
 * 장면 길이 동안 화면에 붙고(sticky 100vh) 진행값 p 를 자식에게 준다. p 는 GSAP ScrollTrigger scrub 이 만든다 —
 * 스크롤을 멈추면 장면도 멈추고 되감을 수 있다 (design-rules 5.1 확정 방향 A).
 */
export function PinnedScene({ id, length, ruler, tone, arrive, smooth = 0.6, className, children }: PinnedSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  // L(1024~1279)은 PC 연출 그대로에 고정 길이만 × 0.75 (design-rules M5 · 1024×768 에서 스크롤이 막힌 느낌 줄임)
  const pc = useMinWidth(1280);
  const len = pc ? length : length * 0.75;
  useGSAP(
    () => {
      const proxy = { p: 0 };
      gsap.to(proxy, {
        p: 1,
        ease: "none",
        onUpdate: () => setP((prev) => (Math.abs(prev - proxy.p) < 0.0005 ? prev : proxy.p)),
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: smooth },
      });
    },
    { scope: ref, dependencies: [smooth, len] },
  );
  const toneNow = tone ? tone(p) : "light";
  return (
    <section id={id} ref={ref} className={`pin ${className ?? ""}`} style={{ height: `${len * 100}vh` }} data-arrive={arrive}>
      <div className="pin__stage">
        {children(p)}
        <SceneProgressRuler active={ruler} progress={p} tone={toneNow} />
      </div>
    </section>
  );
}
