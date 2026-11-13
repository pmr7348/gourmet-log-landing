import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ActionButton, Callout, Checkbox, Chip, Field, LoadingIndicator, PageBanner, Text, TextField } from "@seed-design/react";
import { t } from "../../lib/content";
import { postSignup } from "../../lib/api";
import type { Draft } from "../../lib/api";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg className="spinner" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="40 60" />
    </svg>
  );
}

type Status = "idle" | "submitting" | "success" | "duplicate" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function SignupForm({ draft, onOpenPrivacy }: { draft: Draft; onOpenPrivacy: () => void }) {
  const d = "screens.signup.default.";
  const [email, setEmail] = useState(draft.email);
  const [consent, setConsent] = useState(draft.consent);
  const [test, setTest] = useState(draft.test);
  const [hint, setHint] = useState<Draft["hint"]>(draft.hint);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState({ email: false, consent: false });
  const emailRef = useRef<HTMLInputElement>(null);
  const fresh = useRef(true);

  const submit = async () => {
    const bad = { email: !EMAIL.test(email.trim()), consent: !consent };
    setErrors(bad);
    if (bad.email || bad.consent) {
      setStatus("idle");
      if (bad.email) emailRef.current?.focus();
      return;
    }
    setStatus("submitting");
    const result = await postSignup({ email: email.trim(), consent, test, hint });
    setStatus(result === "ok" ? "success" : result);
  };

  // 화면이 이미 신청을 한 번 누른 상태로 열릴 때(응답의 초깃값)만 한 번 보낸다
  useEffect(() => {
    if (draft.attempted && fresh.current) {
      fresh.current = false;
      void submit();
    }
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    void submit();
  };

  const useOther = () => {
    setEmail("");
    setStatus("idle");
    setErrors({ email: false, consent: false });
    window.setTimeout(() => emailRef.current?.focus(), 0);
  };

  if (status === "success") {
    return (
      <div className="signup-success" role="status">
        <Callout.Root tone="positive" className="signup-success__callout">
          <Callout.Content>
            <Callout.Title>{t("screens.signup.form-success.success-title")}</Callout.Title>
            <Callout.Description>
              <span className="signup-success__line">{t("screens.signup.form-success.success-desc")}</span>
              {test ? <span className="signup-success__line">{t("screens.signup.form-success.success-desc-test")}</span> : null}
            </Callout.Description>
          </Callout.Content>
        </Callout.Root>
      </div>
    );
  }

  const submitting = status === "submitting";
  return (
    <form className="signup-form" noValidate onSubmit={onSubmit} aria-label={t(`${d}form-label`)}>
      <Field.Root invalid={errors.email} className="signup-form__field">
        <Field.Label>{t(`${d}email-label`)}</Field.Label>
        <TextField.Root>
          <TextField.Input
            ref={emailRef}
            data-testid="signup-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t(`${d}email-placeholder`)}
            value={email}
            disabled={submitting}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((s) => ({ ...s, email: false }));
            }}
          />
        </TextField.Root>
        {errors.email ? (
          <Field.Footer>
            <Field.ErrorMessage>{t("screens.signup.form-invalid.email-error")}</Field.ErrorMessage>
          </Field.Footer>
        ) : null}
      </Field.Root>

      <Field.Root invalid={errors.consent} className="signup-form__field">
        <div className="signup-form__consent">
          <Checkbox.Root
            checked={consent}
            disabled={submitting}
            onCheckedChange={(c) => {
              setConsent(c);
              if (c) setErrors((s) => ({ ...s, consent: false }));
            }}
          >
            <Checkbox.HiddenInput data-testid="signup-consent" />
            <Checkbox.Control>
              <Checkbox.Indicator checked={<CheckIcon />} />
            </Checkbox.Control>
            <Checkbox.Label>{t(`${d}consent-checkbox`)}</Checkbox.Label>
          </Checkbox.Root>
          <ActionButton type="button" variant="ghost" size="xsmall" disabled={submitting} className="signup-form__detail" data-testid="signup-consent-detail" onClick={onOpenPrivacy}>
            {t(`${d}signup-consent-detail`)}
          </ActionButton>
          {errors.consent ? (
            <Field.Footer>
              <Field.ErrorMessage>{t("screens.signup.form-invalid.consent-error")}</Field.ErrorMessage>
            </Field.Footer>
          ) : null}
        </div>
      </Field.Root>

      <div className="signup-form__test">
        <Checkbox.Root checked={test} disabled={submitting} onCheckedChange={setTest}>
          <Checkbox.HiddenInput />
          <Checkbox.Control>
            <Checkbox.Indicator checked={<CheckIcon />} />
          </Checkbox.Control>
          <Checkbox.Label>{t(`${d}test-checkbox`)}</Checkbox.Label>
        </Checkbox.Root>
        <Text as="p" textStyle="t3StaticRegular" className="signup-form__hint">
          {t(`${d}test-hint`)}
        </Text>
      </div>

      <fieldset className="signup-form__persona">
        <legend className="signup-form__legend">
          <Text as="span" textStyle="t4StaticMedium">
            {t(`${d}persona-hint-label`)}
          </Text>
        </legend>
        <div className="signup-form__chips">
          {(["repeat", "explore"] as const).map((key) => (
            <Chip.Root key={key} type="button" size="large" variant={hint === key ? "solid" : "outlineWeak"} aria-pressed={hint === key} disabled={submitting} onClick={() => setHint(hint === key ? "" : key)}>
              <Chip.Label>{t(`${d}persona-hint-${key}`)}</Chip.Label>
            </Chip.Root>
          ))}
        </div>
        <Text as="p" textStyle="t3StaticRegular" className="signup-form__hint">
          {t(`${d}persona-hint-help`)}
        </Text>
      </fieldset>

      {status === "duplicate" ? (
        <>
          <PageBanner.Root variant="weak" tone="warning" className="signup-form__banner">
            <PageBanner.Content>
              <PageBanner.Body>
                <PageBanner.Title>{t("screens.signup.form-duplicate.duplicate-banner-title")}</PageBanner.Title>
                <PageBanner.Description>{t("screens.signup.form-duplicate.duplicate-banner-desc")}</PageBanner.Description>
              </PageBanner.Body>
            </PageBanner.Content>
          </PageBanner.Root>
          <ActionButton type="button" variant="neutralSolid" size="large" className="signup-form__submit" onClick={useOther}>
            {t("screens.signup.form-duplicate.use-other-email-button")}
          </ActionButton>
        </>
      ) : status === "error" ? (
        <>
          <PageBanner.Root variant="weak" tone="critical" className="signup-form__banner">
            <PageBanner.Content>
              <PageBanner.Body>
                <PageBanner.Title>{t("screens.signup.form-error.error-banner-title")}</PageBanner.Title>
                <PageBanner.Description>{t("screens.signup.form-error.error-banner-desc")}</PageBanner.Description>
              </PageBanner.Body>
            </PageBanner.Content>
          </PageBanner.Root>
          <ActionButton type="button" variant="neutralSolid" size="large" className="signup-form__submit" onClick={() => void submit()}>
            {t("screens.signup.form-error.retry-button")}
          </ActionButton>
        </>
      ) : (
        <>
          <ActionButton type="submit" variant="brandSolid" size="large" className="signup-form__submit" data-testid="signup-submit" loading={submitting}>
            {submitting ? <LoadingIndicator indicator={<Spinner />}>{t("screens.signup.form-submitting.submit-button-pending")}</LoadingIndicator> : t(`${d}submit-button`)}
          </ActionButton>
          {submitting ? (
            <div className="signup-form__pending" role="status">
              <Text as="span" textStyle="t4StaticRegular">
                {t("screens.signup.form-submitting.pending-indicator")}
              </Text>
            </div>
          ) : null}
        </>
      )}
    </form>
  );
}
