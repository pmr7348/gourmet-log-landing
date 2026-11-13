import { Suspense, lazy, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { t } from "../../../lib/content";
import { DECOR } from "../../../lib/env";
import { SafeImg } from "../../../screens/shared/SafeImg";
// three.js 는 PC 고정 장면에서 처음 필요할 때만 불러온다 (첫 화면 번들을 줄인다)
const Phone3D = lazy(() => import("./Phone3D").then((m) => ({ default: m.Phone3D })));

export interface PhoneShot {
  /** Blender 정지 렌더(1400×1800 투명) */
  still: string;
  /** 앱 캡처(780×1688) — three.js 화면 텍스처 */
  capture: string;
  alt: string;
}

export interface PhoneMockup3DProps {
  shots: PhoneShot[];
  /** 단계별 활성 정도 0~1 (크로스페이드) */
  weights: number[];
  label: string;
  /** 진행값 0~1 — 3D 폰의 기울기 · 흔들림 */
  progress?: number;
  /** true 면 three.js 로 그린다(PC 움직임 허용 · WebGL 가능). 아니면 정지 렌더 */
  live3d?: boolean;
  /** 이미지 실패 때 틀 안 문구 */
  missingTitle?: string;
  missingDesc?: string;
  className?: string;
}

/**
 * 사실적인 폰 렌더 1대에 단계마다 앱 화면을 바꾸는 부품 (점토 아님).
 * live3d — three.js + solution-phone.glb(Meshopt) 화면 텍스처 교체 · still-render — Blender 정지 렌더 크로스페이드(WebGL 실패 · 움직임 줄이기 · 모바일) · image-missing — 틀 + 문구
 */
export function PhoneMockup3D({ shots, weights, label, progress = 0, live3d, missingTitle, missingDesc, className }: PhoneMockup3DProps) {
  const [fail3d, setFail3d] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  // 화면 가까이 올 때까지 3D 를 불러오지 않는다 (WebGL 컨텍스트 · 모델 · 텍스처 비용)
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el || near || !live3d) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: `${window.innerHeight * 3}px 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, live3d]);
  const [stillFail, setStillFail] = useState(0);
  const show3d = live3d && near && !fail3d;
  const allFailed = stillFail >= shots.length;
  return (
    <div ref={root} className={`phone-mock ${className ?? ""}`} role="img" aria-label={label}>
      {show3d ? (
        <Suspense fallback={null}>
          <Phone3D shots={shots} weights={weights} progress={progress} onFail={() => setFail3d(true)} />
        </Suspense>
      ) : (
        <div className="phone-mock__stills">
          {shots.map((s, i) => (
            <SafeImg key={s.still} className="phone-mock__still" style={{ opacity: weights[i] ?? 0 } as CSSProperties} src={s.still} alt={DECOR} label={DECOR} onFail={() => setStillFail((n) => n + 1)} />
          ))}
        </div>
      )}
      {allFailed && !show3d && !(live3d && !near) ? (
        <div className="phone-mock__missing">
          <p>{missingTitle ?? t("screens.solution-steps.image-missing.phone-missing-title")}</p>
          <p>{missingDesc ?? t("screens.solution-steps.image-missing.phone-missing-desc")}</p>
        </div>
      ) : null}
    </div>
  );
}
