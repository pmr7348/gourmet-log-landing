import { useState } from "react";
import type { CSSProperties } from "react";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { RevealLine } from "../../components/custom/RevealLines";
import { ValueCounterCard } from "../../components/custom/ValueCounterCard";
import { DECOR, useMode, useTablet, useWide } from "../../lib/env";
import { useScrub } from "../../lib/touch";
import { t } from "../../lib/content";
import { easeInOut, easeOut, lerp, seg } from "../../lib/motion";
import { SafeImg } from "../shared/SafeImg";
import { splitDot } from "../shared/splitDot";

const k = (key: string) => t(`screens.hero-alert.default.${key}`);
const missing = () => t("screens.hero-alert.image-missing.photo-missing");

/** 앱 알림의 작은 아이콘(그릇) — 흰 선, 바탕 원은 CSS */
function BowlMark() {
  return (
    <svg viewBox="8 8 48 48" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 32h40a20 16 0 0 1-40 0z" fill="currentColor" stroke="none" />
      <path d="M25 52h14M27 21l4.5 4.5 8-11" strokeWidth="4" />
      <path d="M17 27q-3-4 0-8M47 27q-3-4 0-8" strokeWidth="3.2" />
    </svg>
  );
}

interface PlateProps {
  wide: boolean;
  /** 폰 화면이 켜진 정도 0~1 */
  wake: number;
  /** 알림 카드가 도착한 정도 0~1 */
  pop: number;
  /** 방문 횟수 3번째로 굴러갔는가 (시간 기반) */
  rolled: boolean;
  /** 정적 배치: 시작값 · 끝값 병기 */
  both?: boolean;
  /** 사진 판 확대 (카메라가 다가감) */
  zoom?: number;
  /** touch 고정 장면: 확대 · 알림 · 폰 화면 켜짐을 부모 section 의 CSS 변수(--z · --pop · --wake)가 그린다 */
  vars?: boolean;
}

/** 식당 앞 손에 든 폰 실사 + 폰 화면에 앱 캡처 합성(notify) + 폰 바깥 알림 카드 · 방문 횟수 카드 */
function AlertPlate({ wide, wake, pop, rolled, both, zoom = 1, vars }: PlateProps) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const origin = wide ? [74, 56] : [50, 60];
  const plate: CSSProperties = vars ? {} : { transform: zoom === 1 ? undefined : `scale(${zoom.toFixed(4)})`, transformOrigin: `${origin[0]}% ${origin[1]}%` };
  const popStyle: CSSProperties = vars ? {} : { opacity: pop, translate: `calc(var(--seed-dimension-x6) * ${(1 - pop).toFixed(3)}) 0`, scale: zoom === 1 ? undefined : (1 / zoom).toFixed(4) };
  return (
    <div className="ha-plate" data-wide={wide || undefined} style={plate}>
      <SafeImg className="ha-plate__img" src={wide ? "/assets/img/hero-alert-wide.webp" : "/assets/img/hero-alert-tall.webp"} alt={k("photo-alt")} label={missing()} onFail={() => setPhotoFailed(true)} />
      {photoFailed ? null : (
        <div className="ha-screen" aria-hidden="true">
          {/* 알림이 오기 전에도 폰은 잠금화면(시각 · 날짜)이 켜져 있다 — 알림 한 장만 없다 (rv-09) */}
          <SafeImg src="/assets/app/notify-idle.webp" alt={DECOR} label={DECOR} />
          <div className="ha-screen__on" style={vars ? undefined : { opacity: wake }}>
            <SafeImg src="/assets/app/notify.webp" alt={DECOR} label={DECOR} />
          </div>
        </div>
      )}
      <div className="ha-pop" style={popStyle}>
        <div className="ha-notif" data-seed-color-mode="light-only">
          <div className="ha-notif__head">
            <span className="ha-notif__mark" aria-hidden="true">
              <BowlMark />
            </span>
            <span>{k("notify-app-name")}</span>
            <span className="ha-notif__meta">{k("notify-kind")}</span>
            <span className="ha-notif__meta">{k("notify-time")}</span>
          </div>
          <p className="ha-notif__place">{splitDot(k("notify-place"))}</p>
          <p className="ha-notif__body">{splitDot(k("notify-body"))}</p>
        </div>
        <ValueCounterCard tone="white" from={k("visit-count-before")} to={k("visit-count-after")} rolled={rolled} both={both} className="ha-count" />
      </div>
    </div>
  );
}

/** 2 번째 장면 — 식당 앞 실사 속 폰에 알림이 도착하고 방문 횟수가 3번째로 굴러간다. PC 는 카메라가 폰으로 다가가고, S · M(touch)은 1.9화면 sticky 고정 + 위치 스크럽, 움직임 줄이기는 전 · 후 두 칸 */
export function HeroAlert() {
  const mode = useMode();
  const wide = useWide();
  if (mode === "live") {
    return (
      <PinnedScene id="hero-alert" length={4} ruler={2} tone={() => "dark"}>
        {(p) => <AlertStage p={p} />}
      </PinnedScene>
    );
  }
  if (mode === "touch") return <AlertTouch />;
  return <AlertStatic wide={wide} />;
}

function AlertStage({ p }: { p: number }) {
  const veil = 1 - easeOut(seg(p, 0, 0.1));
  const zoom = lerp(1, 1.38, easeInOut(seg(p, 0.34, 0.74)));
  const wake = easeOut(seg(p, 0.2, 0.3));
  const pop = easeOut(seg(p, 0.32, 0.42));
  const copyOut = 1 - easeOut(seg(p, 0.3, 0.42));
  return (
    <div className="stage ha" data-tone={veil > 0.5 ? "light" : "dark"} data-seed-color-mode="dark-only">
      <div className="ha__frame">
        <AlertPlate wide wake={wake} pop={pop} rolled={p > 0.56} zoom={zoom} />
      </div>
      <div className="ha__shade" />
      <div className="wrap ha__copy" style={{ opacity: copyOut }}>
        <h2 className="h2">
          <RevealLine p={p} a={0.04} b={0.14}>
            {k("title")}
          </RevealLine>
        </h2>
        <p className="lead">
          <RevealLine p={p} a={0.12} b={0.22}>
            {k("desc")}
          </RevealLine>
        </p>
      </div>
      <p className="cap ha__mock" style={{ opacity: easeOut(seg(p, 0.4, 0.5)) }}>
        {k("mock-caption")}
      </p>
      <div className="ha__veil" style={{ opacity: veil }} />
    </div>
  );
}

/** S · M: sticky 100svh 무대 · 전체 1.9화면(고정 거리 .9화면). p 0~.06 정지 · .06~.30 사진 scale · .30~.52 알림 카드 내려옴 · .52 횟수 롤링 1회 · .58~.92 문장 줄 드러남 · .92~1 정지 (M4 hero-alert) */
function AlertTouch() {
  const tablet = useTablet();
  const [rolled, setRolled] = useState(false);
  const ref = useScrub<HTMLElement>("pin", (p, el) => {
    const z = easeOut(seg(p, 0.06, 0.3));
    const wake = easeOut(seg(p, 0.28, 0.4));
    const pop = easeOut(seg(p, 0.3, 0.52));
    const q = (s: string) => el.querySelector<HTMLElement>(s);
    const plate = q(".ha-plate");
    if (plate) plate.style.scale = String(1 + 0.06 * z);
    const on = q(".ha-screen__on");
    if (on) on.style.opacity = wake.toFixed(3);
    const card = q(".ha-pop");
    if (card) {
      card.style.opacity = pop.toFixed(3);
      card.style.translate = `0 calc(var(--seed-dimension-x8) * ${(-(1 - pop)).toFixed(3)})`;
      card.style.scale = String(1 / (1 + 0.06 * z));
    }
    // 문장: .58~.76 제목 · .74~.92 설명 줄 드러남(opacity .16 → 1 · translateY x4 → 0) · .92~1 정지
    [".tha__t1", ".tha__t2"].forEach((s, i) => {
      const e = q(s);
      const v = easeOut(i === 0 ? seg(p, 0.58, 0.76) : seg(p, 0.74, 0.92));
      if (e) {
        e.style.opacity = (0.16 + 0.84 * v).toFixed(3);
        e.style.translate = `0 calc(var(--seed-dimension-x4) * ${(1 - v).toFixed(3)})`;
      }
    });
    setRolled(p > 0.52);
  });
  return (
    <section id="hero-alert" ref={ref} className="tha" data-tone="dark" data-seed-color-mode="dark-only">
      <div className="tha__stage">
        <div className="wrap tha__in">
          <div className="tha__frame ha-static__frame" data-wide={tablet || undefined}>
            <AlertPlate vars wide={tablet} wake={1} pop={1} rolled={rolled} />
          </div>
          <p className="cap ha-static__mock">{k("mock-caption")}</p>
          <header className="tha__head">
            <h2 className="h2 tha__t1">{k("title")}</h2>
            <p className="lead tha__t2">{k("desc")}</p>
          </header>
        </div>
      </div>
    </section>
  );
}

/** 움직임 줄이기 · 화면 주소: 정적 배치 — 전 · 후 두 칸 */
function AlertStatic({ wide }: { wide: boolean }) {
  return (
    <section id="hero-alert" className="ha-static" data-tone="dark" data-seed-color-mode="dark-only">
      <div className="wrap ha-static__in">
        <header className="ha-static__head">
          <h2 className="h2">{k("title")}</h2>
          <p className="lead">{k("desc")}</p>
        </header>
        <div className="ha-static__pair">
          <figure className="ha-static__panel">
            <figcaption className="cap">{k("static-before-label")}</figcaption>
            <div className="ha-static__frame" data-wide={wide || undefined}>
              <AlertPlate wide={wide} wake={0} pop={0} rolled={false} />
            </div>
          </figure>
          <figure className="ha-static__panel">
            <figcaption className="cap">{k("static-after-label")}</figcaption>
            <div className="ha-static__frame" data-wide={wide || undefined}>
              <AlertPlate wide={wide} wake={1} pop={1} rolled both />
            </div>
          </figure>
        </div>
        <p className="cap ha-static__mock">{k("mock-caption")}</p>
      </div>
    </section>
  );
}
