import type { ComponentProps } from "react";
import { ActionButton, SuffixIcon, VisuallyHidden } from "@seed-design/react";
import { t } from "../../lib/content";
import { APP_URL } from "../../lib/nav";

type Variant = ComponentProps<typeof ActionButton>["variant"];
type Size = ComponentProps<typeof ActionButton>["size"];

export function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export interface AppLinkProps {
  label: string;
  variant: Variant;
  size: Size;
  className?: string;
  testId?: string;
  tabIndex?: number;
  ariaHidden?: boolean;
  /** data-cta 표시 — 내비 · 하단 고정 버튼이 「본문 CTA 가 보이는가」를 읽는다 */
  cta?: boolean;
  onClick?: () => void;
}

/** 앱 열기 버튼 = 바깥 링크 (design-rules 부록 L1) — SEED ActionButton asChild 로 a 요소를 감싼다. 새 탭 · 글자 뒤 ↗ 아이콘 · 스크린리더 「새 탭에서 열림」 */
export function AppLink({ label, variant, size, className, testId, tabIndex, ariaHidden, cta, onClick }: AppLinkProps) {
  return (
    <ActionButton asChild variant={variant} size={size} className={className}>
      <a href={APP_URL} target="_blank" rel="noopener" data-testid={testId} data-cta={cta ? "1" : undefined} tabIndex={tabIndex} aria-hidden={ariaHidden ? true : undefined} onClick={onClick}>
        {label}
        <SuffixIcon svg={<ExternalIcon />} aria-hidden="true" />
        <VisuallyHidden>{t("common.link.new-tab")}</VisuallyHidden>
      </a>
    </ActionButton>
  );
}
