import { useEffect, useState } from "react";
import { EMPTY_LANDING, fetchLanding } from "./lib/api";
import type { LandingData } from "./lib/api";
import { t } from "./lib/content";
import { Landing } from "./screens/Landing";
import { ScreenPage, isScreenId } from "./screens/ScreenPage";

// 한 페이지에 장면 12개 + 신청 폼 · 푸터를 세로로 쌓는다. 주소 /{screen-id}?state= 는 그 화면 하나를 정적 배치로 연다
export default function App() {
  const [data, setData] = useState<LandingData | null>(null);
  useEffect(() => {
    document.title = t("screens.footer.default.service-name");
  }, []);
  useEffect(() => {
    let alive = true;
    void fetchLanding().then((d) => {
      if (alive) setData(d);
    });
    return () => {
      alive = false;
    };
  }, []);
  if (!data) return null;
  const id = window.location.pathname.split("/").filter(Boolean)[0] ?? "";
  if (isScreenId(id)) return <ScreenPage id={id} data={data} />;
  return <Landing data={data ?? EMPTY_LANDING} />;
}
