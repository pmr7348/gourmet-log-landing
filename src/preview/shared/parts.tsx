// 시안용 임시 문구 — 시안에 쓰는 문구는 모두 임시다 (최종 문구는 ux-writer · content.json)
import { ActionButton, Icon, Text } from "@seed-design/react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { logoMark } from "./assets";
import { forceFail } from "./hooks";

export const NAV_ANCHORS = [
  { id: "background", label: "배경" },
  { id: "persona", label: "페르소나" },
  { id: "problem", label: "문제" },
  { id: "solution", label: "솔루션" },
  { id: "value", label: "기대효과" },
];

export const goSignup = () => document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" });

/** 이미지 실패(image-missing) 대체 — 같은 자리에 틀 + 문구, 레이아웃은 그대로 */
export function SafeImg({ src, alt, className, style, label = "이미지를 불러오지 못했어요", loading }: { src: string; alt: string; className?: string; style?: CSSProperties; label?: string; loading?: "lazy" | "eager" }) {
  const [failed, setFailed] = useState(forceFail);
  if (failed)
    return (
      <div className={`imgfail ${className ?? ""}`} style={style} role="img" aria-label={alt}>
        <span>{label}</span>
      </div>
    );
  return <img className={className} style={style} src={src} alt={alt} loading={loading} draggable={false} onError={() => setFailed(true)} />;
}

/** 앱 캡처(780×1688) 의 세로 구간 [y0, y1] 만 잘라 보여 주는 카드 — 기기 틀 없는 UI 카드 (튀어나온 카드) */
export function Crop({ src, y0, y1, alt, className = "", style }: { src: string; y0: number; y1: number; alt: string; className?: string; style?: CSSProperties }) {
  const [failed, setFailed] = useState(forceFail);
  return (
    <div className={`crop ${className}`} style={{ aspectRatio: `780 / ${y1 - y0}`, ...style }} role="img" aria-label={alt}>
      {failed ? (
        <span className="crop__fail">앱 화면을 불러오지 못했어요</span>
      ) : (
        <img src={src} alt="" draggable={false} style={{ top: `${-(y0 / (y1 - y0)) * 100}%` }} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export type PopDef = { kind: "crop"; src: string; y0: number; y1: number; alt: string } | { kind: "pick"; alt: string } | { kind: "list"; title: string; sub: string; rows: [string, string][]; alt: string };

/** 튀어나온 카드 — 앱 화면 잘라 낸 것(crop) 또는 눌린 뒤 상태를 코드로 그린 카드(pick, 시안용 임시 문구) */
export function PopCard({ pop, className = "", style }: { pop: PopDef; className?: string; style?: CSSProperties }) {
  if (pop.kind === "crop") return <Crop className={className} src={pop.src} y0={pop.y0} y1={pop.y1} alt={pop.alt} style={style} />;
  if (pop.kind === "list")
    return (
      <div className={`poplist ${className}`} style={style} role="img" aria-label={pop.alt}>
        <p className="poplist__t">{pop.title}</p>
        <p className="poplist__s">{pop.sub}</p>
        <ul>
          {pop.rows.map(([a, b]) => (
            <li key={a}><span>{a}</span><span>{b}</span></li>
          ))}
        </ul>
      </div>
    );
  return (
    <div className={`pick ${className}`} style={style} role="img" aria-label={pop.alt}>
      <span className="pick__check" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      <div>
        <p className="pick__t">꿈결국수로 저장했어요</p>
        <p className="pick__s">42m · 한식 · 막국수</p>
      </div>
    </div>
  );
}

/** Blender 폰 렌더(1400×1800 투명) 에서 폰 몸체만 잘라 보여 주는 틀 — mobile 단계 카드용 */
export function PhoneCrop({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`pcrop ${className}`} role="img" aria-label={alt}>
      <SafeImg src={src} alt="" label="앱 화면을 불러오지 못했어요" />
    </div>
  );
}

export function Logo() {
  return (
    <a className="logo" href="#hero" aria-label="먹었지 처음으로">
      <img src={logoMark()} alt="" width={32} height={32} />
      <Text as="span" textStyle="t6Bold" color="inherit">먹었지</Text>
    </a>
  );
}

const MenuIcon = () => (
  <Icon
    size="x6"
    svg={
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    }
  />
);

export type NavState = { scrolled: boolean; tone: "light" | "dark"; ctaMain: boolean };

/**
 * 상단 내비 (nav · nav-mobile).
 * pc-06 정리: 신청 버튼의 주 모양(brandSolid)은 본문 CTA(hero · closing)에만 쓴다.
 *  - 본문 CTA 가 화면에 보이면 → 내비 버튼은 보조(neutralWeak)
 *  - 본문 CTA 가 없는 구간 → 내비 버튼이 그 화면의 유일한 신청 버튼이라 neutralSolid (밝은 바탕 = 어두운 버튼)
 *  - 어두운 장면 → 헤더에 SEED 다크 모드(data-seed-color-mode="dark-only")를 걸어 같은 neutralSolid 가 밝은 버튼으로 뒤집힌다
 *  - 모바일 상단 버튼은 항상 보조 · 하단 고정 버튼이 주 (ctaMain 과 별개)
 */
export function Nav({ scrolled, tone, ctaMain, mobile, active, abs }: NavState & { mobile: boolean; active?: string | null; abs?: boolean }) {
  return (
    <header className={`nav${abs ? " nav--abs" : ""}`} data-scrolled={scrolled || undefined} data-tone={tone} data-seed-color-mode={tone === "dark" ? "dark-only" : "light-only"}>
      <div className="wrap nav__in">
        <Logo />
        <nav className="nav__links" aria-label="섹션 이동">
          {NAV_ANCHORS.map((a) => (
            <a key={a.id} href={`#${a.id}`} data-active={active === a.id || undefined} aria-current={active === a.id ? "true" : undefined}>
              {a.label}
            </a>
          ))}
        </nav>
        <div className="nav__end">
          <ActionButton
            className="nav__cta"
            data-testid="nav-signup"
            variant={!mobile && ctaMain ? "neutralSolid" : "neutralWeak"}
            size={mobile ? "medium" : "small"}
            onClick={goSignup}
          >
            출시 알림 받기
          </ActionButton>
          <ActionButton className="nav__menu" data-testid="nav-menu-button" variant="ghost" layout="iconOnly" size="medium" aria-label="메뉴 열기">
            <MenuIcon />
          </ActionButton>
        </div>
      </div>
    </header>
  );
}

/** 모바일 하단 고정 신청 버튼 — hero CTA 가 화면 밖일 때 나타나고 closing CTA · 폼이 보이면 숨는다 (pc-22). 어두운 장면에서는 밝은 버튼으로 뒤집힘 */
export function MobileCta({ show, tone }: { show: boolean; tone: "light" | "dark" }) {
  return (
    <div className="mcta" data-show={show || undefined} data-tone={tone} data-seed-color-mode={tone === "dark" ? "dark-only" : "light-only"} aria-hidden={!show}>
      <ActionButton data-testid="bottom-signup" variant="neutralSolid" size="large" flexGrow={1} tabIndex={show ? 0 : -1} onClick={goSignup}>
        출시 알림 받기
      </ActionButton>
    </div>
  );
}

/**
 * 고정 장면 진행 눈금 (PC 만 · 비조작). 장면 12칸 중 지금 장면이 길어지고, 그 칸이 진행값만큼 찬다.
 * 어두운 장면에서는 다크 모드로 색이 뒤집힌다. 버튼처럼 보이지 않게 테두리 · 그림자 없음 (ui-detail:H).
 */
export function Ruler({ active, p, tone }: { active: number; p: number; tone: "light" | "dark" }) {
  return (
    <div className="ruler" data-tone={tone} data-seed-color-mode={tone === "dark" ? "dark-only" : "light-only"} aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} className="ruler__tick" data-on={i + 1 === active || undefined} data-past={i + 1 < active || undefined}>
          {i + 1 === active && <b style={{ transform: `scaleX(${p})` }} />}
        </i>
      ))}
    </div>
  );
}

export function PhoneStill({ shots, weights, label, className = "", style }: { shots: { name: string; src: string; alt: string }[]; weights: number[]; label: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`pstill ${className}`} style={style} role="img" aria-label={label}>
      {shots.map((s, i) => (
        <SafeImg key={s.name} className="pstill__img" style={{ opacity: weights[i] ?? 0 }} src={s.src} alt={s.alt} label="앱 화면을 불러오지 못했어요" />
      ))}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}
