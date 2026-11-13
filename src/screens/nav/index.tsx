import { ActionButton, Text } from "@seed-design/react";
import { LogoLockup } from "../../components/custom/LogoLockup";
import { t } from "../../lib/content";
import { ANCHORS, goTo } from "../../lib/nav";
import type { Anchor } from "../../lib/nav";

export interface NavProps {
  /** 히어로를 지났는가: 바탕 띠가 생기고 지금 보는 섹션 앵커가 표시된다 */
  scrolled: boolean;
  active: Anchor | null;
  /** 어두운 면 위에 있는가: 헤더에 SEED 다크 모드를 걸어 같은 버튼이 밝게 뒤집힌다 */
  tone: "light" | "dark";
  /** true 면 이 화면의 유일한 신청 버튼(neutralSolid) · false 면 본문 CTA 가 보여 보조(neutralWeak) — pc-06 */
  solid: boolean;
  onSignup: () => void;
}

/** L-00 PC 상단 내비게이션 (≥1024) — 앵커 5개 + 신청 버튼 */
export function Nav({ scrolled, active, tone, solid, onSignup }: NavProps) {
  const state = scrolled ? (tone === "dark" ? "scrolled-dark" : "scrolled") : "default";
  return (
    <header className="nav" data-scrolled={scrolled ? "1" : undefined} data-tone={tone} data-seed-color-mode={tone === "dark" ? "dark-only" : "light-only"}>
      <div className="wrap nav__in">
        <LogoLockup label={t("screens.nav.default.logo-label")} alt={t("screens.nav.default.logo-alt")} onClick={() => goTo("hero")} href="#hero" />
        <nav className="nav__links" aria-label={t("screens.nav.default.nav-label")}>
          {ANCHORS.map((a) => (
            <a
              key={a}
              href={`#${a}`}
              className="nav__anchor"
              data-active={scrolled && active === a ? "1" : undefined}
              aria-current={scrolled && active === a ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                goTo(a);
              }}
            >
              {scrolled && active === a ? <span className="vh">{t(`screens.nav.${tone === "dark" ? "scrolled-dark" : "scrolled"}.active-anchor-label`)}</span> : null}
              <Text as="span" textStyle="t4StaticMedium">
                {t(`common.nav.anchor.${a}`)}
              </Text>
            </a>
          ))}
        </nav>
        <ActionButton type="button" size="small" variant={solid ? "neutralSolid" : "neutralWeak"} className="nav__signup" data-testid="nav-signup" onClick={onSignup}>
          {t(`screens.nav.${state}.signup-button`)}
        </ActionButton>
      </div>
    </header>
  );
}
