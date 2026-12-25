import { Text } from "@seed-design/react";
import { t } from "../../lib/content";
import { POLICY_URL } from "../../lib/nav";
import { GhostLink } from "../shared/GhostLink";

/** L-08 푸터 — 서비스명 · 문의 이메일 */
export function Footer() {
  const f = "screens.footer.default.";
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
          <GhostLink href={POLICY_URL} label={t(`${f}policy-link`)} testId="footer-policy-link" />
        </div>
        <Text as="p" textStyle="t3StaticRegular" className="footer__copy">
          {t(`${f}copyright`)}
        </Text>
      </div>
    </footer>
  );
}
