import { useEffect, useRef, useState } from "react";
import { useMode } from "../../lib/env";

/** 화면에 처음 들어오면 true (한 번). 움직임 줄이기 · 화면 주소에서는 처음부터 true — touch 모드 시간 기반 값 바뀜용 (band 로 화면 가운데에 든 순간을 잡는다) */
export function useInView<T extends Element>(threshold = 0.25, band?: number) {
  const ref = useRef<T>(null);
  const mode = useMode();
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (seen || mode === "reduced") return;
    const el = ref.current;
    if (!el) return;
    // band: 화면 가운데 띠의 비율(0~1) — 위아래를 (1 − band) / 2 씩 잘라 그 띠에 들어온 순간을 잡는다
    const cut = band === undefined ? 0 : Math.round((window.innerHeight * (1 - band)) / 2);
    const rootMargin = `-${cut}px 0px -${cut}px 0px`;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, mode, threshold, band]);
  return { ref, seen: seen || mode === "reduced" };
}
