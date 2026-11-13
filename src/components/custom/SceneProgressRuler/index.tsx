import { t } from "../../../lib/content";

export interface SceneProgressRulerProps {
  /** 지금 장면 번호 1~12 */
  active: number;
  /** 지금 장면 진행값 0~1 */
  progress: number;
  tone: "light" | "dark";
}

/** 고정 장면 진행 눈금 (PC 만 · 비조작) — 장면 12칸 중 지금 칸이 길어지고 진행값만큼 찬다. 어두운 장면에서는 다크 모드로 색이 뒤집힌다 */
export function SceneProgressRuler({ active, progress, tone }: SceneProgressRulerProps) {
  return (
    <div className="ruler" data-tone={tone} data-seed-color-mode={tone === "dark" ? "dark-only" : "light-only"} aria-hidden="true" title={t("common.progress.label")}>
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} className="ruler__tick" data-on={i + 1 === active || undefined} data-past={i + 1 < active || undefined}>
          {i + 1 === active ? <b style={{ transform: `scaleX(${progress.toFixed(3)})` }} /> : null}
        </i>
      ))}
    </div>
  );
}
