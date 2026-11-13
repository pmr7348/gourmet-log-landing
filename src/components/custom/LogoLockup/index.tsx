import { ScaleFeedback, Text } from "@seed-design/react";
import { DECOR } from "../../../lib/env";

export interface LogoLockupProps {
  label: string;
  alt: string;
  href?: string;
  onClick?: () => void;
}

export function LogoLockup({ label, alt, href = "#hero", onClick }: LogoLockupProps) {
  return (
    <ScaleFeedback>
      <a className="logo" href={href} aria-label={alt} onClick={onClick}>
        <img className="logo__mark" src="/assets/brand/logo-mark.svg" alt={DECOR} aria-hidden="true" />
        <Text as="span" textStyle="t6StaticBold" className="logo__text">
          {label}
        </Text>
      </a>
    </ScaleFeedback>
  );
}
