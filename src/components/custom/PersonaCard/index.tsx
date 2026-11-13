import { Badge } from "@seed-design/react";
import { SafeImg } from "../../../screens/shared/SafeImg";

export interface PersonaCardProps {
  type: "repeat" | "explore";
  tag: string;
  intro: string;
  momentLabel: string;
  quote: string;
  frictionLabel: string;
  friction: string;
  photo: string;
  photoAlt: string;
  /** 사진 자리 맞춤 */
  position: [number, number];
  /** 이미지 실패 때 틀 안 문구 */
  missingLabel?: string;
  className?: string;
  /** touch: 라벨 · 인용 · 장면이 줄 드러남으로 이어진다 */
  reveal?: boolean;
}

/** 같은 틀의 사진 카드: 얼굴이 안 보이는 생활 실사 + 유형 배지 + 소개 + 가장 아쉬운 순간 인용 + 자주 겪는 장면 */
export function PersonaCard({ type, tag, intro, momentLabel, quote, frictionLabel, friction, photo, photoAlt, position, missingLabel, className, reveal }: PersonaCardProps) {
  const rv = reveal ? "line" : undefined;
  return (
    <article className={`persona-card ${className ?? ""}`} data-type={type}>
      <div className="persona-card__art">
        <SafeImg className="persona-card__img" src={photo} alt={photoAlt} label={missingLabel} style={{ objectPosition: `${position[0]}% ${position[1]}%` }} />
      </div>
      <div className="persona-card__meta">
        <Badge tone="brand" variant="weak" size="large">
          {tag}
        </Badge>
        <p className="persona-card__intro" data-rv={rv}>{intro}</p>
        <div className="persona-card__moment" data-rv={rv}>
          <span className="persona-card__label">{momentLabel}</span>
          <blockquote className="persona-card__quote">{quote}</blockquote>
        </div>
        <div className="persona-card__friction" data-rv={rv}>
          <span className="persona-card__label">{frictionLabel}</span>
          <p className="persona-card__text">{friction}</p>
        </div>
      </div>
    </article>
  );
}
