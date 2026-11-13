import { ActionButton, ContentDialog, ResponsiveDialog, Text } from "@seed-design/react";
import { t } from "../../lib/content";

/** 개인정보처리방침: 수집 항목 · 이용 목적 · 보관 기간 · 처리 위탁 · 동의 거부 · 문의 (signup · footer 가 같은 다이얼로그를 연다) */
export function PrivacyDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const rows = ["collect", "purpose", "retention", "processor", "refuse", "contact"] as const;
  return (
    <ContentDialog.Root open={open} onOpenChange={onOpenChange}>
      <ContentDialog.Backdrop />
      <ContentDialog.Positioner>
        <ContentDialog.Content data-testid="privacy-dialog" className="privacy" data-seed-color-mode="light-only">
          <ContentDialog.Header>
            <ContentDialog.Title>{t("common.privacy.title")}</ContentDialog.Title>
            <ContentDialog.Description>{t("common.privacy.intro")}</ContentDialog.Description>
          </ContentDialog.Header>
          <ContentDialog.Body>
            <dl className="privacy__list">
              {rows.map((r) => (
                <div key={r} className="privacy__row">
                  <Text as="dt" textStyle="t5StaticBold" className="privacy__label">
                    {t(`common.privacy.${r}.label`)}
                  </Text>
                  <Text as="dd" textStyle="t5StaticRegular" className="privacy__body">
                    {t(`common.privacy.${r}.body`)}
                  </Text>
                </div>
              ))}
            </dl>
          </ContentDialog.Body>
          <ContentDialog.Footer>
            <ContentDialog.Action asChild>
              <ActionButton variant="neutralSolid" size="large">
                {t("common.dialog.close")}
              </ActionButton>
            </ContentDialog.Action>
          </ContentDialog.Footer>
        </ContentDialog.Content>
      </ContentDialog.Positioner>
    </ContentDialog.Root>
  );
}

/** 앱 출시 준비 중: PC 는 가운데 다이얼로그 · 모바일은 아래에서 올라오는 바텀시트 */
export function AppPendingDialog({ open, onOpenChange, onSignup }: { open: boolean; onOpenChange: (open: boolean) => void; onSignup: () => void }) {
  const k = "screens.signup.default.";
  return (
    <ResponsiveDialog.Root open={open} onOpenChange={onOpenChange}>
      <ResponsiveDialog.Backdrop />
      <ResponsiveDialog.Positioner>
        <ResponsiveDialog.Content data-testid="app-pending-dialog" className="app-pending" data-seed-color-mode="light-only">
          <ResponsiveDialog.Handle aria-label={t(`${k}app-pending-handle`)} />
          <ResponsiveDialog.Header>
            <ResponsiveDialog.Title>{t(`${k}app-pending-title`)}</ResponsiveDialog.Title>
            <ResponsiveDialog.Description>{t(`${k}app-pending-desc`)}</ResponsiveDialog.Description>
          </ResponsiveDialog.Header>
          <ResponsiveDialog.Footer className="app-pending__footer">
            <ResponsiveDialog.Action asChild>
              <ActionButton variant="brandSolid" size="large" className="app-pending__primary" onClick={onSignup}>
                {t(`${k}app-pending-signup`)}
              </ActionButton>
            </ResponsiveDialog.Action>
            <ResponsiveDialog.Action asChild>
              <ActionButton variant="neutralWeak" size="large" className="app-pending__secondary">
                {t(`${k}app-pending-close`)}
              </ActionButton>
            </ResponsiveDialog.Action>
          </ResponsiveDialog.Footer>
        </ResponsiveDialog.Content>
      </ResponsiveDialog.Positioner>
    </ResponsiveDialog.Root>
  );
}
