import { AppLink } from "./AppLink";

/**
 * 본문 CTA (hero · closing) — 주 모양 brandSolid + 바탕 carrot-800 (SEED 예외 ③). 바깥 링크(부록 L1).
 * 어두운 장면 안에서도 밝은 모드 토큰 영역(light-only 래퍼)에서 그려 같은 색을 유지한다. data-cta 는 내비 · 하단 고정 버튼이 「본문 CTA 가 보이는가」를 읽는 표시.
 */
export function MainCta({ id, label }: { id: string; label: string }) {
  return (
    <div className="cta-light" data-seed-color-mode="light-only">
      <AppLink className="btn-main" cta testId={id} variant="brandSolid" size="large" label={label} />
    </div>
  );
}
