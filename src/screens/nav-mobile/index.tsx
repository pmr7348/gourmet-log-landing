import { useState } from "react";
import { ActionButton, Icon, ResponsiveDialog, ScaleFeedback, Text } from "@seed-design/react";
import { LogoLockup } from "../../components/custom/LogoLockup";
import { t } from "../../lib/content";
import { ANCHORS, goTo } from "../../lib/nav";

export interface NavMobileProps {
  /** 히어로를 지났는가 */
  scrolled: boolean;
  /** 하단 고정 신청 버튼이 보이는가 (hero CTA 가 화면 밖 · closing CTA 와 신청 폼이 화면에 없음) */
  bottomOn: boolean;
  /** 상단 신청 버튼을 숨기는가 (하단 버튼이 떠 있거나 본문 CTA 가 보임) */
  topHidden?: boolean;
  /** touch 연출이 켜져 있는가(전환 · 눌림) — 움직임 줄이기에서는 전환 없이 나타남/사라짐 */
  motion?: boolean;
  tone: "light" | "dark";
  onSignup: () => void;
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/** L-00 모바일 · 태블릿 상단 내비게이션 (<1024) + 메뉴 시트 + 하단 고정 신청 버튼. 상단 버튼은 항상 보조 · 하단 고정 버튼이 주 */
export function NavMobile({ scrolled, bottomOn: bottomWanted, topHidden = false, motion = true, tone, onSignup }: NavMobileProps) {
  const d = "screens.nav-mobile.default.";
  const state = scrolled ? (tone === "dark" ? "scrolled-dark" : "scrolled") : "default";
  const [open, setOpen] = useState(false);
  const mode = tone === "dark" ? "dark-only" : "light-only";
  // 메뉴가 열려 있는 동안도 하단 버튼은 숨는다 (M8)
  const bottomOn = bottomWanted && !open;
  return (
    <>
      <header className="nav nav--mobile" data-scrolled={scrolled ? "1" : undefined} data-menu-open={open ? "1" : undefined} data-bottom={bottomOn || topHidden ? "1" : undefined} data-tone={tone} data-seed-color-mode={mode}>
        <div className="wrap nav__in">
          <LogoLockup label={t(`${d}logo-label`)} alt={t(`${d}logo-alt`)} onClick={() => goTo("hero")} />
          <div className="nav__actions">
            <ActionButton type="button" size="medium" variant="neutralWeak" className="nav__signup" data-testid="nav-signup" tabIndex={bottomOn || topHidden ? -1 : undefined} aria-hidden={bottomOn || topHidden ? true : undefined} onClick={onSignup}>
              {t(`screens.nav-mobile.${state}.signup-button-secondary`)}
            </ActionButton>
            <ActionButton type="button" size="medium" variant="ghost" layout="iconOnly" className="nav__menu" data-testid="nav-menu-button" aria-label={t(`screens.nav-mobile.${state}.nav-menu-button`)} onClick={() => setOpen(true)}>
              <Icon svg={<MenuIcon />} />
            </ActionButton>
          </div>
        </div>
      </header>
      <ResponsiveDialog.Root open={open} onOpenChange={setOpen}>
        <ResponsiveDialog.Backdrop />
        <ResponsiveDialog.Positioner>
          <ResponsiveDialog.Content data-testid="mobile-menu" className="mobile-menu">
            <ResponsiveDialog.Handle />
            <ResponsiveDialog.Header>
              <ResponsiveDialog.Title>{t(`${d}mobile-menu-title`)}</ResponsiveDialog.Title>
            </ResponsiveDialog.Header>
            <ResponsiveDialog.Body>
              <ul className="mobile-menu__list">
                {ANCHORS.map((a) => (
                  <li key={a}>
                    <ScaleFeedback>
                      <ResponsiveDialog.Action asChild>
                        <a
                          className="mobile-menu__link"
                          href={`#${a}`}
                          onClick={(e) => {
                            e.preventDefault();
                            window.setTimeout(() => goTo(a), 200);
                          }}
                        >
                          <Text as="span" textStyle="t6StaticMedium">
                            {t(`common.nav.anchor.${a}`)}
                          </Text>
                        </a>
                      </ResponsiveDialog.Action>
                    </ScaleFeedback>
                  </li>
                ))}
              </ul>
            </ResponsiveDialog.Body>
            <ResponsiveDialog.Footer>
              <ResponsiveDialog.Action asChild>
                <ActionButton type="button" variant="brandSolid" size="large" className="mobile-menu__signup" onClick={() => window.setTimeout(onSignup, 200)}>
                  {t(`${d}mobile-menu-signup`)}
                </ActionButton>
              </ResponsiveDialog.Action>
              <ResponsiveDialog.CloseButton aria-label={t(`${d}mobile-menu-close`)} data-testid="mobile-menu-close">
                <Icon svg={<CloseIcon />} />
              </ResponsiveDialog.CloseButton>
            </ResponsiveDialog.Footer>
          </ResponsiveDialog.Content>
        </ResponsiveDialog.Positioner>
      </ResponsiveDialog.Root>
      <div className="bottom-cta" data-on={bottomOn ? "1" : "0"} data-motion={motion ? "1" : undefined} data-tone={tone} data-seed-color-mode={mode} aria-hidden={bottomOn ? undefined : true}>
        <ActionButton type="button" variant="neutralSolid" size="large" className="bottom-cta__button" data-testid="bottom-signup" tabIndex={bottomOn ? 0 : -1} onClick={onSignup}>
          {t(`screens.nav-mobile.${state === "default" ? "scrolled" : state}.bottom-signup-button`)}
        </ActionButton>
      </div>
    </>
  );
}
