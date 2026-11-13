import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import { ActionButton, Text } from "@seed-design/react";
import { t } from "../../lib/content";
import { goSignup } from "../../lib/nav";
import type { Draft } from "../../lib/api";
import { AppPendingDialog, PrivacyDialog } from "../shared/Dialogs";
import { SignupForm } from "./SignupForm";

/** 한 글자짜리 의존명사(「때」 등)는 앞 단어와 한 덩어리로 묶어 따로 줄이 넘어가지 않게 한다 (rv-29 · ui-detail:G) */
function bindShort(text: string): ReactNode {
  const words = text.split(" ");
  const groups: string[] = [];
  for (const w of words) {
    if (w.length === 1 && groups.length > 0) groups[groups.length - 1] += ` ${w}`;
    else groups.push(w);
  }
  return groups.map((g, i) => (
    <Fragment key={g}>
      {i > 0 ? " " : null}
      <span className="nowrap">{g}</span>
    </Fragment>
  ));
}

/** L-07 신청 폼 — 남색 밤(closing)에서 이어지는 같은 남색 그라데이션 위. 폼 카드는 밝은 모드 토큰 영역(light-only)이라 입력 칸 · 주 버튼이 같은 모양을 유지한다 */
export function Signup({ draft }: { draft: Draft }) {
  const d = "screens.signup.default.";
  const [privacy, setPrivacy] = useState(false);
  const [pending, setPending] = useState(false);
  return (
    <section id="signup" className="signup" aria-labelledby="signup-title" data-tone="dark" data-seed-color-mode="dark-only">
      <div className="wrap signup__grid">
        <div className="signup__copy">
          <Text as="p" textStyle="t4StaticBold" className="eyebrow">
            {t(`${d}eyebrow`)}
          </Text>
          <Text as="h2" id="signup-title" textStyle="t13StaticBold" className="section-title">
            {t(`${d}section-title`)}
          </Text>
          <Text as="p" textStyle="t7StaticRegular" className="signup__lead">
            {bindShort(t(`${d}lead`))}
          </Text>
        </div>
        <div className="signup__card" data-seed-color-mode="light-only" data-rv="card">
          <SignupForm draft={draft} onOpenPrivacy={() => setPrivacy(true)} />
          <div className="signup__app">
            <Text as="p" textStyle="t4StaticRegular" className="signup__app-lead">
              {t(`${d}app-download-lead`)}
            </Text>
            <ActionButton type="button" variant="neutralOutline" size="large" data-testid="app-download-button" onClick={() => setPending(true)}>
              {t(`${d}app-download-button`)}
            </ActionButton>
          </div>
        </div>
      </div>
      <AppPendingDialog open={pending} onOpenChange={setPending} onSignup={() => window.setTimeout(goSignup, 250)} />
      <PrivacyDialog open={privacy} onOpenChange={setPrivacy} />
    </section>
  );
}
