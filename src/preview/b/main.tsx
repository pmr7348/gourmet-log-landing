// 시안용 임시 문구 — 버리는 코드 (P3 대표 2안). 앱 라우트(src/App.tsx)와 무관하다.
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "../../styles/layout.css";
import "../shared/base.css";
import "../shared/scenes.css";
import "../a/a.css";
import "./b.css";
import Page from "./Page.tsx";

createRoot(document.getElementById("root")!).render(<Page />);
