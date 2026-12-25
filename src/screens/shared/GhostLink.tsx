import { ActionButton, SuffixIcon, VisuallyHidden } from "@seed-design/react";
import { t } from "../../lib/content";
import { ExternalIcon } from "./AppLink";

export interface GhostLinkProps {
  href: string;
  label: string;
  testId: string;
}

/** 보조 바깥 링크 (design-rules 부록 R4) — SEED ActionButton ghost · medium + 밑줄. 주 버튼보다 약하다. 새 탭 · ↗ · 스크린리더 「새 탭에서 열림」 */
export function GhostLink({ href, label, testId }: GhostLinkProps) {
  return (
    <ActionButton asChild variant="ghost" size="medium" color="fg.neutralMuted" fontWeight="medium" className="link-ghost">
      <a href={href} target="_blank" rel="noopener" data-testid={testId}>
        {label}
        <SuffixIcon svg={<ExternalIcon />} aria-hidden="true" />
        <VisuallyHidden>{t("common.link.new-tab")}</VisuallyHidden>
      </a>
    </ActionButton>
  );
}
