import { useState } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { t } from "../../lib/content";
import { PrivacyDialog } from "../shared/Dialogs";

/** L-08 푸터 — 신청 폼과 같은 남색 위. 서비스명 · 문의 이메일 · 개인정보처리방침(다이얼로그) */
export function Footer() {
  const f = "screens.footer.default.";
  const [open, setOpen] = useState(false);
  return (
    <footer id="footer" className="footer" data-tone="dark" data-seed-color-mode="dark-only">
      <div className="wrap footer__inner">
        <div className="footer__brand">
          <Text as="span" textStyle="t6StaticBold" className="footer__name">
            {t(`${f}service-name`)}
          </Text>
          <Text as="span" textStyle="t4StaticRegular" className="footer__en">
            {t(`${f}service-name-en`)}
          </Text>
          <Text as="p" textStyle="t4StaticRegular" className="footer__tagline">
            {t(`${f}tagline`)}
          </Text>
        </div>
        <div className="footer__info">
          <Text as="p" textStyle="t4StaticRegular" className="footer__contact">
            <span>{t(`${f}contact-label`)}</span>
            <a href={`mailto:${t(`${f}contact-email`)}`}>{t(`${f}contact-email`)}</a>
          </Text>
          <ActionButton type="button" variant="ghost" size="small" className="footer__privacy" data-testid="footer-privacy-link" onClick={() => setOpen(true)}>
            {t(`${f}privacy-link`)}
          </ActionButton>
        </div>
        <Text as="p" textStyle="t3StaticRegular" className="footer__copy">
          {t(`${f}copyright`)}
        </Text>
      </div>
      <PrivacyDialog open={open} onOpenChange={setOpen} />
    </footer>
  );
}
