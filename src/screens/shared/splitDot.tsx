import type { ReactNode } from "react";

/** 「[카드] 12,000원 승인」 처럼 끝이 「숫자 낱말 + 마지막 낱말」 이면 그 둘을 붙여, 칸이 좁을 때 「승인」 만 혼자 남지 않고 「12,000원 승인」 앞에서 꺾인다 (rv-53) */
function keepAmount(part: string): string {
  return part.replace(/ (\S*\d\S*) (\S+)$/, (_all, num: string, last: string) => [" ", num, "\u00a0", last].join(""));
}

/** 「 · 」 로 이어 붙은 값은 두 줄로 꺾일 때 그 자리에서만 끊는다 (rv-37 · ui-detail:G) */
export function splitDot(text: string): ReactNode {
  const parts = text.split(" · ");
  if (parts.length < 2) return text;
  // 한 줄에 들어가면 한 줄, 꺾이면 줄 맨 앞의 「·」 은 바깥 overflow 로 가려 줄 끝 · 줄 앞에 점이 남지 않는다
  return (
    <span className="vcc-dots">
      <span className="vcc-dots__in">
        {parts.map((part) => (
          <span key={part} className="vcc-seg">
            {keepAmount(part)}
          </span>
        ))}
      </span>
    </span>
  );
}
