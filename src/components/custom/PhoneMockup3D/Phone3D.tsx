import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { easeInOut, lerp } from "../../../lib/motion";
import type { PhoneShot } from "./index";

/**
 * 화면 메시(Phone_Screen)는 가로 0.671 · 세로 1.426 이고 UV 세로가 -0.0795 ~ 1 이다 — 앱 캡처(UV 0~1)보다 위로 0.0795 만큼 더 길다(아일랜드 자리).
 * 텍스처 변환으로 메시 전체(UV -0.0795~1)가 캔버스 한 장에 담기게 하고, 위 띠(BAND)에는 앱 바탕색 + 상태바를 칠한다.
 * 캡처는 가로세로 비율을 지켜(왜곡 없이) 띠 아래에 놓는다.
 */
const UV_TOP = 0.0795;
const SC = 1.5;
const LW = 780;
const LH = Math.round(LW / (0.671 / 1.426));
const BAND = Math.round((LH * UV_TOP) / (1 + UV_TOP));
/** 캡처(780×1688)를 띠 아래 칸 높이에 맞춘 배율 · 가로 가운데 정렬 */
const FIT = (LH - BAND) / 1688;
const CX = (LW - 780 * FIT) / 2;
const CW = Math.round(LW * SC);
const CH = Math.round(LH * SC);
/** 캔버스에 칠할 색은 SEED 토큰 값을 읽어 쓴다 (직접값 금지) */
const tok = (el: Element, name: string) => getComputedStyle(el).getPropertyValue(name).trim();

/** 아일랜드 띠 안 상태바 — 왼쪽 시각 자리 · 오른쪽 신호 + 배터리 (글자 없이 도형만) */
function drawStatusBar(g: CanvasRenderingContext2D, bandH: number, ink: string) {
  const cy = bandH * 0.5;
  g.save();
  g.fillStyle = ink;
  g.strokeStyle = ink;
  g.globalAlpha *= 0.85;
  g.beginPath();
  g.roundRect(78, cy - 8, 70, 16, 8);
  g.fill();
  const x = 780 - 78;
  for (let k = 0; k < 4; k++) {
    const h = 10 + k * 5;
    g.beginPath();
    g.roundRect(x - 150 + k * 13, cy + 12 - h, 8, h, 2);
    g.fill();
  }
  g.lineWidth = 3;
  g.beginPath();
  g.roundRect(x - 80, cy - 11, 56, 24, 7);
  g.stroke();
  g.beginPath();
  g.roundRect(x - 75, cy - 6, 40, 14, 3);
  g.fill();
  g.beginPath();
  g.roundRect(x - 20, cy - 3, 4, 8, 2);
  g.fill();
  g.restore();
}

const loadImg = (src: string) =>
  new Promise<HTMLImageElement>((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => rej(new Error(src));
    im.src = src;
  });

interface Props {
  shots: PhoneShot[];
  weights: number[];
  progress: number;
  onFail: () => void;
}

/** three.js + solution-phone.glb: 화면 재질 텍스처를 단계별 앱 캡처로 바꿔 끼운다. 화면 밖이면 그리기를 멈춘다 (WebGL 컨텍스트 1개 · DPR ≤ 2) */
export function Phone3D({ shots, weights, progress, onFail }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const latest = useRef({ weights, progress });
  const kick = useRef<() => void>(() => {});
  latest.current = { weights, progress };
  useEffect(() => {
    kick.current();
  }, [weights, progress]);

  useEffect(() => {
    const host = wrap.current;
    if (!host) return;
    let disposed = false;
    let raf = 0;
    let visible = true;
    const canvas = document.createElement("canvas");
    canvas.className = "phone-mock__canvas";
    host.appendChild(canvas);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      canvas.remove();
      onFail();
      return;
    }
    // L(1024~1279)은 DPR ≤ 1.5 (design-rules M5) · PC 는 ≤ 2 그대로
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 1280 ? 1.5 : 2));
    renderer.toneMapping = THREE.NeutralToneMapping;
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.75;
    const key = new THREE.DirectionalLight(0xffffff, 1.1);
    key.position.set(-2, 3, 4);
    scene.add(key);
    const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 100);
    const pivot = new THREE.Group();
    pivot.rotation.order = "YXZ";
    scene.add(pivot);

    const screen = document.createElement("canvas");
    screen.width = CW;
    screen.height = CH;
    const sctx = screen.getContext("2d")!;
    const tex = new THREE.CanvasTexture(screen);
    tex.colorSpace = THREE.SRGBColorSpace;
    // glTF 의 UV 는 왼쪽 위가 원점이라 캔버스를 뒤집지 않는다
    tex.flipY = false;
    // 메시 UV(세로 -0.0795 ~ 1) 전체가 캔버스 0~1 에 놓이도록 변환
    tex.repeat.set(1, 1 / (1 + UV_TOP));
    tex.offset.set(0, UV_TOP / (1 + UV_TOP));
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const c = { black: tok(host, "--seed-color-palette-static-black"), white: tok(host, "--seed-color-palette-static-white"), brand: tok(host, "--seed-color-palette-carrot-600"), ink: tok(host, "--seed-color-palette-gray-900") };
    /** 캡처마다 바탕색(위 왼쪽 모서리 픽셀) — 아일랜드 띠를 채운다 */
    const bgs: string[] = [];
    const caps: HTMLImageElement[] = [];

    const drawScreen = () => {
      // 좌표는 앱 캡처 단위(780 폭)로 쓰고 캔버스 배율(SC)만 변환으로 건다
      sctx.setTransform(SC, 0, 0, SC, 0, 0);
      sctx.imageSmoothingEnabled = true;
      sctx.imageSmoothingQuality = "high";
      sctx.fillStyle = c.black;
      sctx.fillRect(0, 0, LW, LH);
      // 단계 전환은 겹치지 않게 나눈다: 이전 화면이 먼저 사라지고(앞 절반) 다음 화면이 나온다(뒤 절반) — 두 화면이 한꺼번에 비치지 않는다
      const ws = latest.current.weights;
      const half = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));
      const vis = caps.map((_, i) => {
        const inn = i === 0 ? 1 : half(ws[i] ?? 0, 0.5, 1);
        const out = i < caps.length - 1 ? 1 - half(ws[i + 1] ?? 0, 0, 0.5) : 1;
        return inn * out;
      });
      caps.forEach((im, i) => {
        const w = vis[i];
        if (!im || w <= 0.002) return;
        sctx.globalAlpha = i === 0 ? 1 : w;
        // 아일랜드 띠 · 가장자리 — 앱 화면 바탕색으로 채우고 상태바(신호 · 배터리)만 둔다. 검정으로 남기면 꺼진 화면처럼 읽힌다
        sctx.fillStyle = bgs[i];
        sctx.fillRect(0, 0, LW, LH);
        drawStatusBar(sctx, BAND, c.ink);
        sctx.save();
        sctx.translate(CX, BAND);
        sctx.scale(FIT, FIT);
        sctx.drawImage(im, 0, 0, 780, 1688);
        sctx.restore();
      });
      sctx.globalAlpha = 1;
      tex.needsUpdate = true;
    };

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const dist = 1.47 / 0.9 / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      camera.position.set(0, 0, dist);
      camera.near = dist * 0.1;
      camera.far = dist * 4;
      camera.updateProjectionMatrix();
    };

    // L 에서 3D 프레임이 55fps 미만으로 1초 이어지면 정지 렌더로 한 번 강등한다(되돌리지 않음 · M13) · 탭이 숨으면 그리지 않는다
    let lastT = 0;
    let lowSince = 0;
    const draw = () => {
      raf = 0;
      if (disposed || !visible || document.hidden) return;
      if (window.innerWidth < 1280) {
        const now = performance.now();
        if (lastT && now - lastT < 100 && now - lastT > 18.2) {
          lowSince ||= now;
          if (now - lowSince > 1000) {
            onFail();
            return;
          }
        } else lowSince = 0;
        lastT = now;
      }
      const { progress: pr } = latest.current;
      drawScreen();
      const k = easeInOut(Math.min(1, Math.max(0, pr)));
      // 기울기는 작게 — 화면 글자가 읽혀야 한다 (±8도 안)
      pivot.rotation.y = lerp(-0.14, 0.1, k);
      pivot.rotation.x = lerp(0.05, -0.02, k);
      pivot.position.y = lerp(-0.03, 0.03, k);
      renderer.render(scene, camera);
    };
    const request = () => {
      if (!raf && !disposed) raf = requestAnimationFrame(draw);
    };
    kick.current = request;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) request();
    });
    io.observe(host);
    const ro = new ResizeObserver(() => {
      resize();
      request();
    });
    ro.observe(host);
    resize();

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    Promise.all([
      loader.loadAsync("/assets/3d/solution-phone.glb"),
      ...shots.map((s) => loadImg(s.capture)),
    ])
      .then(([gltf, ...imgs]) => {
        if (disposed) return;
        shots.forEach((_, i) => {
          const im = imgs[i] as HTMLImageElement;
          caps.push(im);
          const px = document.createElement("canvas");
          px.width = 1;
          px.height = 1;
          const pg = px.getContext("2d")!;
          pg.drawImage(im, 12, 4, 1, 1, 0, 0, 1, 1);
          const [r, g, b] = pg.getImageData(0, 0, 1, 1).data;
          bgs.push(new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace).getStyle());
        });
        const model = (gltf as { scene: THREE.Group }).scene;
        model.traverse((o) => {
          if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshStandardMaterial && o.material.name === "Screen") {
            o.material.map = null;
            o.material.emissiveMap = tex;
            o.material.emissive = new THREE.Color(1, 1, 1);
            o.material.emissiveIntensity = 1.05;
            o.material.color = new THREE.Color(0, 0, 0);
            o.material.toneMapped = false;
            // 앞유리와 0.0002 차이라 깊이가 겹쳐 깜빡이는 것을 막는다
            o.material.polygonOffset = true;
            o.material.polygonOffsetFactor = -4;
            o.material.polygonOffsetUnits = -4;
            o.material.needsUpdate = true;
          }
          // 티타늄 프레임은 환경맵(RoomEnvironment)을 그대로 받으면 흰 판처럼 떠서 한 단계 어둡게 둔다
          if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshStandardMaterial && o.material.name === "Titanium" && !o.material.userData.tuned) {
            o.material.color.multiplyScalar(0.62);
            o.material.roughness = 0.34;
            o.material.userData.tuned = true;
          }
          // 측면 버튼은 몸체 옆면에 더 깊이 박아 떠 보이지 않게 한다
          if (/^Btn/.test(o.name)) o.position.x *= 0.983;
          // 다이내믹 아일랜드(0.0002 두께 판)는 화면 위에 보이도록 화면보다 더 앞으로 당긴다
          if (o instanceof THREE.Mesh && o.name === "Island" && o.material instanceof THREE.Material) {
            o.material.polygonOffset = true;
            o.material.polygonOffsetFactor = -8;
            o.material.polygonOffsetUnits = -8;
          }
        });
        // 내보낸 모델은 렌더용 기울기(Phone 노드 쿼터니언)가 박혀 있어 지워 똑바로 세운다 — 기울기는 아래 pivot 이 정한다
        model.traverse((o) => {
          if (o.name === "Phone") o.quaternion.identity();
        });
        // 블렌더 내보내기는 화면이 +Y 를 보고 누워 있어 X 로 90도 세워 정면(+Z)으로 맞춘다
        model.rotation.x = Math.PI / 2;
        pivot.add(model);
        request();
      })
      .catch(() => {
        if (!disposed) onFail();
      });

    return () => {
      disposed = true;
      kick.current = () => {};
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      tex.dispose();
      envTex.dispose();
      pmrem.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m: THREE.Material) => m.dispose());
        }
      });
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return <div ref={wrap} className="phone-mock__live" />;
}
