// 시안용 에셋 — 프로젝트가 공급한 것만 쓴다 (실사 · 앱 화면 캡처 · Blender 렌더 · 로고). 버리는 코드.
// 아직 없는 에셋(밤 식탁 렌더 등)은 기존 실사를 색만 입혀 자리표시로 쓴다 — design-rules 「장면별 에셋 계획」 의 「생성 필요」 항목.
const files = import.meta.glob("../assets/**/*.{webp,svg}", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

export const asset = (path: string): string => {
  const url = files[`../assets/${path}`];
  if (!url) throw new Error(`시안 에셋 없음: ${path}`);
  return url;
};

export const photo = (name: string) => asset(`photo/${name}.webp`);
export const app = (name: string) => asset(`app/${name}.webp`);
export const scene = (name: string) => asset(`scene/${name}.webp`);
export const render = (name: string) => asset(`render/${name}.webp`);
export const logoMark = () => asset("logo-mark.svg");
export const tile = (name: string) => asset(`tile/${name}.webp`);
