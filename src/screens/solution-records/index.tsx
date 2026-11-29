import { AppCard } from "../../components/custom/AppCard";
import { CardRow } from "../../components/custom/CardRow";
import { PinnedScene } from "../../components/custom/PinnedScene";
import { RevealLine } from "../../components/custom/RevealLines";
import { t } from "../../lib/content";
import { useMode } from "../../lib/env";
import { seg } from "../../lib/motion";
import { RvLine } from "../shared/Rv";

const k = (key: string) => t(`screens.solution-records.default.${key}`);
const missingLabel = () => t("screens.solution-records.image-missing.record-missing-title");
/** 기록 목록 · 지도 · 검색 결과 · 장소 상세 — 기기 틀 없이 잘라 낸 앱 화면 카드 */
/** rv-77: 네 카드 그림 영역 높이를 같게 — 카드 이름 줄이 한 높이에 선다 · rv-78: 시작 위치(y0)를 옮겨 아래 끝이 줄 사이 빈 곳에 오게 (3번 1048 · 4번 1110 · 1번 1130) */
const CARD_H = 1010;
const RECORDS = [
  { n: 1, src: "/assets/app/home.webp", y0: 120, y1: 120 + CARD_H },
  { n: 2, src: "/assets/app/map.webp", y0: 0, y1: CARD_H },
  { n: 3, src: "/assets/app/nearby.webp", y0: 38, y1: 38 + CARD_H },
  { n: 4, src: "/assets/app/place.webp", y0: 100, y1: 100 + CARD_H },
] as const;

function RecordCard({ n, src, y0, y1, touch }: (typeof RECORDS)[number] & { touch?: boolean }) {
  return (
    <article className="rec" data-rv={touch ? "card" : undefined}>
      <AppCard src={src} y0={y0} y1={y1} alt={k(`record-${n}-alt`)} missingLabel={missingLabel()} className="rec__card" />
      <h3 className="h3">{k(`record-${n}-name`)}</h3>
      <p className="body">{k(`record-${n}-desc`)}</p>
    </article>
  );
}

/** 9 번째 장면 — 기기 틀 없는 앱 화면 카드 4장이 가로로 흐른다 (가로 흐름은 이 장면 한 곳). 모바일 · 움직임 줄이기는 줄바꿈해 모두 펼친다 */
export function SolutionRecords() {
  const mode = useMode();
  const touch = mode === "touch";
  const head = (p: number) => (
    <header className="rc__head">
      <p className="eyebrow">{k("eyebrow")}</p>
      <h2 className="h2">
        {touch ? (
          <RvLine>{k("section-title")}</RvLine>
        ) : (
          <RevealLine p={p} a={0.01} b={0.08}>
            {k("section-title")}
          </RevealLine>
        )}
      </h2>
    </header>
  );
  if (mode === "live")
    return (
      <PinnedScene id="solution-records" length={3} ruler={9} tone={() => "light"}>
        {(p) => (
          <div className="stage scene-gray scene-grid rc" data-tone="light">
            <div className="wrap rc__top">{head(p)}</div>
            <div className="rc__row">
              <CardRow cards={RECORDS.map((r) => <RecordCard key={r.n} {...r} />)} progress={seg(p, 0.06, 0.94)} />
            </div>
            <p className="cap rc__mock wrap">{k("mock-caption")}</p>
          </div>
        )}
      </PinnedScene>
    );
  // S · M: 가로 스냅 카드(M7) — 같은 마크업이 ≥1024 에서는 CSS 로 4열 격자로 펼쳐진다
  const snap = { label: k("carousel-label"), position: (current: number, total: number) => k("carousel-position").replace("{current}", String(current)).replace("{total}", String(total)) };
  return (
    <section id="solution-records" className="scene-static scene-gray scene-grid" data-tone="light">
      <div className="wrap rc-s">
        {head(1)}
        <CardRow stacked snap={snap} cards={RECORDS.map((r) => <RecordCard key={r.n} {...r} touch={touch} />)} />
        <p className="cap">{k("mock-caption")}</p>
      </div>
    </section>
  );
}
