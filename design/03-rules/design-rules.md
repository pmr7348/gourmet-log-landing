---
status: confirmed
seedVersion: 2.6.1
---
# 디자인 규칙 (SSOT) — 2차 리디자인

> 2026-12-25(라운드 20): 맨 아래 「부록 — 실제 알림 모양 · 새 링크 · 보호 사실」을 더했다. 알림 문장 · 시점 · 푸터에 관해서는 이 부록이 위의 모든 문장보다 **우선**한다. status 는 draft — 사용자 `/approve G3` 재승인 대상.

> 2026-11-13: 맨 아래 「부록 — 모바일 · 태블릿 배치 · 모션 규칙」을 더했다. 이 부록은 1 절 전환 지점 · 5.5 · 5.10 · 5.11 · 6 절의 모바일 문장보다 **우선**한다(충돌하는 옛 문장: 「모바일 = 정적 배치 + 진입 페이드 1종」 · 「고정 없음」 · 「가로 넘김 없이 세로」 · 「전환 지점은 하나」). 부록 변경은 사용자 `/approve G3` 재승인 대상이라 status 를 draft 로 되돌렸다.

> **초안이다(status: draft · 확정은 사용자 `/approve G3`).** 방향은 **A 「스크럽」으로 선택**됐다(2026-11-06 · `direction.md`). B 「전환」 값은 이 문서에서 걷었다. 1차 규칙(A안 「점토 무대」 · confirmed)은 폐기했고 `design/03-rules/history/1st/` 에 보관했다. 값은 SEED 토큰 이름으로 적는다(근거 태그 포함). 컴포넌트 · 토큰 목록은 `seed-inventory.md`.
> 2차 입력: 구조 계약(screens.json 장면 12 · 화면 16) · PRD §7 요구 1~7(점토 3D 금지 · 장면마다 다른 소스 · 앱 화면 흐름 노출) · analysis.md 「2차 리디자인 보강」(토스 연속 프레임) · 사용자 평가(1차: 짧고 반복적 · 모션 약함 · 3D 장난감 · 소스 중복).

## 0. 컨셉
- 메인 레퍼런스 = 토스. **연출 원리만** 쓴다(고정 장면 · 줄 단위 드러남 · 카드 확장 · 마스크 전환 · 가로 카드 · 배경 리듬). 토스의 그래픽 · 문구 · 파랑 · 서체 · 인물 · 기기 렌더는 옮기지 않는다(prd §7).
- 한 페이지 = 장면 12개(길이 합 ≈ 36 화면) + 폼 · 푸터. **긴 장면과 짧은 장면이 번갈아 온다**(`ref:toss` ux-20 · ux-21). 한 장면 = 문장 하나 + 시각 하나 + 연출 하나.
- **점토 3D 금지**(prd §7-2). 3D 는 사실적인 렌더(폰 · closing 밤 도시)와 **실제 사진 썸네일을 쓴 기록 카드 타일 3D**(problem-gap)만. 점 지형 · 점 그래픽은 쓰지 않는다(그림이 장면 문장과 맞물리지 않음 — flows.md 「장면 그림 기준」). 양식화 아이콘은 UI 카드 안 작은 강조로만(`ref:toss` vis-13).
- 화면 요소는 SEED 먼저, 없으면 `custom-registry.json` 등록 후에만 쓴다(18개). 값은 SEED 토큰만, 직접값은 아래 「SEED 예외」 표의 것만.

## 1. 레이아웃 · 간격
- 콘텐츠 폭: PC 최대 `--layout-content-max-width`(config `layout.contentMaxWidth` 1280, 근거 `config`) 가운데 정렬. 값은 바꾸지 않고 변수 이름으로만 쓴다. 배경 · 실사 · 어두운 면은 full-bleed.
- 좌우 여백(최상위 컨테이너에 한 번): 모바일 `--seed-dimension-x5`(20) · 태블릿 `--seed-dimension-x8`(32) · PC ≥1280 `--seed-dimension-x10`(40) (`prd`).
- **전환 지점은 하나: 1024px.** ≥1024 = PC 연출(고정 · 스크럽 · 3D) · <1024 = 모바일 정적 배치(태블릿 포함, 고정 없음). 1280 이상에서 콘텐츠 폭이 `--layout-content-max-width` 로 고정된다.
- **화면 크기별 변화**

  | 항목 | desktop(1440×900 기준 · ≥1024) | mobile(390×844 기준 · <1024) |
  |---|---|---|
  | 콘텐츠 폭 | 최대 `--layout-content-max-width` 가운데 | 100% − 좌우 여백 |
  | 단 수 | 장면마다 2단(문구 + 시각) 또는 꽉 찬 1장 | 모두 1단 세로 |
  | 좌우 여백 | x8(<1280) · x10(≥1280) | x5 |
  | 장면 틀 | 고정(pin) 장면 · 높이 = 길이 × 100vh | 고정 없음 · 자연 높이 |
  | 앱 열기 버튼 | 상단 내비 버튼 + 본문 CTA(hero · closing) | 상단 보조 버튼 + 하단 고정 버튼 + 본문 CTA |
  | 내비 | 앵커 5개 + 앱 열기 버튼(≥1024 · 메뉴 버튼은 숨김) | 로고 + 앱 열기 + 메뉴 버튼 |

- 장면 사이 이음은 **배경 리듬**으로 한다: 밝음(1~4) → 어두움(5~6) → 밝음(7~11) → 어두움(12, 남색 밤) → 폼 · 푸터가 같은 남색 그라데이션. 색 전환은 마스크 · 카드 축소(5.7)로 하고 하드 컷 경계선을 두지 않는다(`ref:toss` vis-11 · vis-08).
- 장면 안: 시각 ↔ 메타 `--seed-dimension-x3` · 제목 ↔ 설명 `--seed-dimension-x1`~`x1_5` · 목록 항목 사이 `--seed-dimension-x10`(단계 목록) (`ui-detail:B`). 섹션 헤더 ↔ 내용 `--seed-dimension-x6`~`x10` (`ui-detail:C`).
- 정렬 기준선: 장면의 좌측 시작점은 하나(콘텐츠 좌측). 가로 카드 행 첫 카드도 같은 기준선(`ui-detail:D`). 예외는 full-bleed 표기.
- 모바일 변환 요약(screens.json `mobileChange`가 정본): 카드 확장 · 카메라 이동 · 마스크 · 3D 폰 · 고정 교체 · 가로 이동 · 단어 교체는 빼고, **장면 순서 · 모든 정보 · 시간 기반 값 바뀜 · 기록 카드 타일(모바일은 세로 시간 축 · 카드 수 줄임) · 배경 리듬**은 남긴다. 페르소나 · 문제 결과 · 기록 화면은 가로 넘김 없이 세로.

## 2. 타이포 (위계 `ui-detail:A`)
- **display(히어로 제목)**: 모바일 `--seed-font-size-t11-static`(28) → 태블릿(768~) `t13` → ≥1024 `t14` → ≥1280 **64px · 줄 간격 80px**. bold · 2줄(모바일 2줄, 카드 아랫단에 겹침).
  - SEED 예외 ① (1차 승인 · **2차 재승인 필요**): 64px 는 SEED 최대 t14(48) 밖. 값 하나로 고정하고 `--hero-display-size` · `--hero-display-leading` 한 곳에만 정의(lint-tokens 예외). 이유: 5초 테스트 제목 위계(`ref:toss` · `ui-detail:A`). 1024~1279 에서 3줄로 넘어가지 않는지 P5 에서 폭별 확인(`ui-detail:G`).
- **장면 문장(stmt)**: 모바일 `t10` → 768~ `t12` → ≥1024 `t14`(48). 어두운 장면 · 큰 글자 줄 · 마무리 문장에 쓴다. bold · 줄 간격 1.25~1.3.
- 섹션 제목 h2: t10 → t12 → t13 · 소제목 h3: t7 → t8 · 리드 t5 → t7 · 본문 t5 → t6(최소 t5 16px `prd`) · 캡션 t3(13px) · 보조 색 `--seed-color-fg-neutral-muted`(3순위 `--seed-color-fg-neutral-subtle` 도 4.5:1 이상).
- 배지 · 칩 · 단계 번호 · 라벨은 글자 `--seed-font-size-t3-static`(13px) 이상(12px 이하 금지 · rv-20 · `prd`). 단계 번호 t5 bold(원 `--seed-dimension-x9`) 또는 t12 bold(큰 번호).
- 한국어는 단어 단위 줄바꿈(`word-break: keep-all`) · 제목은 `text-wrap: balance`. 마지막 한두 글자만 넘기면 폭 · 배치를 먼저 조정(`ui-detail:G`). 칩 · 배지는 한 줄.

## 3. 색
- **밝은 면**: `--seed-color-bg-layer-default`(흰) · 연회색 `--seed-color-palette-gray-100` · 파스텔 패널 `--seed-color-palette-carrot-100` / `blue-100` / `gray-100`(solution-principles 한 곳). hero 바탕은 `--seed-color-palette-carrot-100`(크림). 격자선(solution-steps · solution-records)은 `--seed-color-stroke-neutral-muted` 세로선 6칸.
- **어두운 장면은 SEED 다크 모드로 그린다 (예외 ② 대체 · 사용자 확인 필요)**: 어두운 면(problem-gap · problem-effects · closing · 내비/하단 버튼의 반전)은 그 영역 요소에 `data-seed-color-mode="dark-only"` 를 걸어 SEED 의미 토큰(`--seed-color-bg-layer-default` · `fg-neutral` · `stroke-neutral-muted` …)이 다크 값으로 바뀌게 한다. 1차의 palette 직접 지정(gray-1000)을 쓰지 않는다 → 짝 토큰표가 필요 없다. 대비 4.5:1 은 P5 `measure`.
- **남색 면 (예외 ②′)**: 남색 밤(closing · value-gains)은 다크 모드 영역에서 `--seed-color-palette-blue-100`(→ `blue-200` 그라데이션)을, 밝음 → 남색 그라데이션(value-gains)은 라이트 값 `--seed-color-palette-blue-1000` + 글자 `--seed-color-palette-static-white`. SEED 의미 토큰에 남색 면이 없어 palette 를 직접 지정한다(P5 `measure` 로 대비).
- **브랜드 글자 = 진한 짝**: 크림 면(`carrot-100/200`) 위 주황 글자는 `--seed-color-palette-carrot-800`(5.25:1 ↑).
- **SEED 예외 ③ 주 버튼 바탕** (1차 승인 · 2차 재승인 필요): brandSolid 바탕 `--seed-color-bg-brand-solid`(carrot-600, 흰 글자 2.94:1)는 대비 부족 → 주 버튼(본문 CTA)만 바탕 `--seed-color-palette-carrot-800`(5.76:1) · hover/pressed `--seed-color-palette-carrot-900`. 어두운 장면의 본문 CTA(closing)는 **밝은 모드 토큰 영역**(`data-seed-color-mode="light-only"` 래퍼)에서 그려 같은 색을 유지한다.
- **주황은 아껴 쓴다**: 본문 CTA · 기록 카드 시간 축의 6개월 눈금 · closing 핀 번짐(`--seed-color-palette-carrot-500`) 정도. 한 장면의 강조 색은 하나(`law:폰 레스토르프 효과`).
- **내비 위 사진 · 밝은 면**: 사진이 내비 아래로 들어오면(hero 확장 끝) 내비를 다크 모드로 바꾸고 내비 뒤에 위에서 아래로 사라지는 어두운 띠(`--seed-color-palette-static-black-alpha-700` → 투명, 내비 높이 + `--seed-dimension-x6`)를 깔아 로고 · 앵커 글자를 `--seed-color-palette-static-white` 로 읽히게 한다. 진행 눈금이 사진 위에 놓이면 사진 쪽 가장자리에 `static-black-alpha-500` 가로 스크림(왼쪽 14%)을 겹친다 (`usability:이해가능성`). 내비 글자 대비는 P5 `measure`.
- 실사 위 글자: 하단 스크림 `--seed-color-palette-static-black-alpha-700` → 투명 + 글자 `--seed-color-palette-static-white`. hero 확장 후 문구 · 모바일 hero 제목(카드 아랫단 겹침) · problem-effects 문장에만 허용, 대비는 P5 에서 `measure`(스크림 끝 지점 기준). 그 밖의 실사 위 글자 금지.
- 정보성 요소(칩 · 배지 · 메타)는 버튼처럼 보이지 않게: 테두리 · 그림자 · 눌림 표현 없음(`ui-detail:H`). 검정 채움 알약 금지.

## 4. 모서리 · 그림자
- 사진 카드 · 확장 카드 `--seed-radius-r6`(확장하며 0 으로) · 앱 카드(튀어나온 · 가로 행 · 타일) `--seed-radius-r4`~`r5` · 칩 · 알약 `--seed-radius-full`. 그림자는 떠 있는 앱 카드만 `--seed-shadow-s3`, 그 밖 s1~s2(`ref:toss`).

## 5. 스크롤 연출 · 모션 (새 절)

### 5.1 모델: 장면 = 진행값 p(0~1)의 함수
- 모든 PC 장면은 **진행값 p(0~1)를 받아 그려지는 함수**다. p 는 그 장면 높이(= `lengthScreens` × 100vh)에서 고정 구간의 스크롤 비율. 같은 함수가 (a) 실제 스크롤 (b) 캡처 프레임(p 고정) (c) 움직임 줄이기 정적 배치(p = 끝 또는 지정값)를 모두 만든다 — 구현 한 벌.
- **확정 방향 A(스크럽)**: 모든 연출 값이 p 의 연속 함수(구간 보간)다 — 스크롤을 멈추면 장면도 멈추고 되감을 수 있다. 시간 기반은 값 바뀜 · 핀 퍼짐 고리뿐. 앵커 도착 위치와 움직임 줄이기 정적 배치도 p 하나로 정해진다.

### 5.2 라이브러리 결정 (설치는 P4 prototype-builder · 시안은 순수 JS(rAF) + CSS)
| 용도 | 선택 | 이유 |
|---|---|---|
| 스크롤 고정 · 진행값 · 스냅 · 반응형 분기 | **GSAP + ScrollTrigger**(`@gsap/react` useGSAP) | pin · scrub(smoothing) · `matchMedia`(≥1024 · reduced-motion 분기) · 앵커 이동 보정을 한 도구로. 시안의 `Pinned`(sticky + p) 와 같은 모델 |
| 부드러운 스크롤(관성) | **쓰지 않는다**(Lenis 불채택) | 네이티브 스크롤 유지 → 앵커 · 키보드 · 접근성 · 모바일 관성 안전. 관성이 필요하면 ScrollTrigger `scrub: 0.6` 으로만 |
| 3D | **CSS 3D**(perspective + rotateX · problem-gap 기록 카드 타일) · Blender 정지 렌더(폰 · closing 밤 도시) · 폰 `.glb`(`web/l01-phone-mockup.glb`, `MeshoptDecoder`, P4). three.js 는 시안에서 쓰지 않는다(핀 · 메모 카드는 DOM) | prd §7 허용 |
| 글자 · 값 바뀜 | DOM + CSS(opacity · blur · translate) · 값 롤링은 작은 JS | 3D 가 아닌 것은 DOM |
- 캡처 · 측정 브라우저가 `window.__HARNESS_CAPTURE__.freezeMotion` 을 켜면 앱은 ScrollTrigger 를 만들지 않고 정적 배치(끝 상태)로 그린다.

### 5.3 장면 길이 · 고정
- 고정 장면 높이 = `lengthScreens` × 100vh(screens.json 값). 무대는 sticky 100vh. 단계 하나 ≈ **0.4 화면(PC 900px 기준 약 360px)**, 한 줄 드러남 한 줄 ≈ 0.1~0.15 p. 장면 앞 · 뒤에 읽는 정지 구간(앞 8% · 뒤 8%)을 둔다. (`ref:toss` mot-23 · mot-25, 수치는 `llm-inferred` — 구현 때 measure)
- **긴 장면과 짧은 장면을 번갈아**: 현재 길이 hero 2 · hero-alert 4 · background 3 · persona 3 · problem-gap 4 · problem-effects 2 · solution-steps 5 · solution-principles 2 · solution-records 3 · value-compare 3 · value-gains 2 · closing 3 (합 36). 고정 연속 구간에서는 짧은 장면(problem-effects)이 긴 장면 사이 숨 고르기가 된다.
- **고정 장면 안 스크롤 방향 규칙**: 고정 중에는 장면 안 변화만, 가로 흐름은 solution-records 한 장면만.

### 5.4 이징 · 시간
- 진행값 보간(스크럽): 위치 · 크기 = **선형 + 구간 끝만 `ease-out`**, 나타남 = `--seed-timing-function-enter` 계열 ease-out(cubic: `easeOut = 1-(1-t)^3`), 사라짐 = ease-in. 한 값의 구간은 겹쳐도 되나 한 장면에서 동시에 3개 이상 큰 움직임(위치 · 크기)을 주지 않는다.
- 시간 기반(값 바뀜 · 핀 퍼짐 고리): 짧은 전환 `--seed-duration-d6`(.3s) · 이징 `--seed-timing-function-enter-expressive`(등장) / `--seed-timing-function-easing`(교체) / `--seed-timing-function-exit`(퇴장). 값 롤링 ≤ 600ms.
- 스크럽 관성(smoothing): 진행값이 스크롤을 따라가는 지연 ≤ 0.6s(ScrollTrigger `scrub: 0.6` · 시안 lerp 0.1). 그 이상은 어지러움.

### 5.5 글자 드러남 — 전체 한 가지 (`ref:toss` mot-14 · mot-23)
- **줄 단위 흐림 → 또렷**(opacity .16→1 · blur 8px→0 · translateY 14px→0), 한 줄 구간 p 0.1. 아직 안 나온 줄은 **자리를 먼저 차지**(레이아웃 점프 없음). 한 페이지에서 다른 드러남 방식을 섞지 않는다.
- 줄별 드러남 대상: hero 확장 후 문구 · problem-gap 문장 · closing 4줄 · problem-effects 장면 문장. 제목 한 단어 교체(value-compare)는 `WordSwap` 으로 같은 자리에서(`mot-15`).
- 드러남이 끝난 줄은 **최종 선명도**로 남는다(다시 흐려지지 않음) — 읽는 동안 사라지는 글자 없음.
- 모바일 · 움직임 줄이기: 드러남 없이 전체 노출. 모바일은 화면 진입 시 짧은 페이드 1종(`--seed-duration-d6` · 한 번)만 허용.

### 5.6 카드 확장 · 축소 (`MaskExpandScene` · `ScenePhoto`)
- 둥근 카드 → 화면 꽉(hero): clip-path inset(위 · 옆 · 아래 여백) 과 모서리 `--seed-radius-r6` 가 0 으로, 사진 배율 1.12 → 1(시차). 구간은 hero p 0.04~0.78. 확장 전 카드 위치: 제목 아래. 확장이 끝나면 제목 · CTA 는 화면 밖(상단 버튼이 이어받음 — 5.9 · 6).
- **반대 방향(복귀)**: 어두운 장 → 둥근 카드로 줄어 위로 빠짐(solution-steps 진입). 같은 곡선의 역. 줄어드는 동안 안의 문장 한 줄이 먼저 사라진다.
- **마스크 확장**(problem-gap): 문장 사이 가로 막대가 자라 화면을 덮는 동안 양쪽 문장이 밀려나고, 덮은 뒤에 안쪽 문장이 나온다. 막대는 **문장 폭에 가까운 가로로 긴 낮은 띠**(폭 약 60% · 높이 `--seed-dimension-x4`)로 시작해 누르는 버튼처럼 보이지 않게 하고, 안쪽 문장은 바깥 줄과 **다른 말**(바깥 줄을 이어받는 문장)로 쓴다.
- closing 진입: 앞 장면(value-gains)의 남색 면에서 **밤 도시 렌더가 어둠 속에서 드러난다**(카메라가 천천히 다가옴: 판 1.0 → 1.14배). 핀이 하나씩 켜지는 동안(p 0~0.8 연속) 줄별 문장이 드러난다.

### 5.7 장면 전환 · 배경 리듬
- 전환은 항상 **무언가가 이어받는다**: 확장한 사진이 다음 장면 배경 · 줄어드는 검정 카드가 다음 장면 위로 빠짐 · 기록 카드 판이 어두운 면 위에 놓임. 장면 경계에 선 · 그림자를 두지 않는다.
- 어두운 면 진입: problem-gap p ≈ 0.46 에서 막대가 화면을 모두 덮은 뒤 안쪽 문장이 시작. 앵커 도착 위치(pc-24)는 **제목이 읽히는 첫 프레임**(진입 전환이 끝난 뒤).

### 5.8 값 바뀜 · 3D · 기록 카드 타일 · 밤의 내 지도
- 값 바뀜(hero-alert 방문 횟수 3번째 · solution-principles 카드): 화면에 들어올 때 시간 기반으로 롤링(≤ 600ms) · 모바일에서도 유지(가벼운 DOM).
- **기록 카드 타일 3D(`RecordTileTimeline`, problem-gap)**: 그림이 하는 말 = 「손으로 적는 수고는 매번, 쓸모는 한참 뒤」(flows.md 장면 그림 기준). **입력 칸(식당 · 메뉴 · 금액 · 별점) 달린 기록 카드**가 눕힌 판(`perspective` + `rotateX` PC 34도)에서 시간 축 1일 **촘촘히 겹쳐 쌓임(9장)** → 1주 듬성(4장, 칸이 비어 가기 시작) → 1개월 한두 장(2장, 칸 거의 빔) → 이후 멈춤(점선 구간 + 「기록이 멈췄어요」), 6개월 끝은 **비어 있는 재방문 알림 카드 자리**(점선 틀 · 모은 기록 없음). 빛나는 보상은 두지 않는다(해결은 solution-steps). 카드 면은 흰색(`--seed-color-palette-static-white`) · 글자 `--seed-color-palette-static-black` · 칸 선 `--seed-color-palette-static-black-alpha-200`(어두운 장면의 다크 모드에서 palette-gray 는 뒤집혀 쓰지 않는다) · 썸네일은 카드 폭 × 3/5 높이의 폰 스냅 사진(`design/assets-src/codex/tiles`, 카드 면적의 절반 이하) · 카드 폭 PC `--seed-dimension-x16` × 2.6 · 모바일 × 1.9. 시간 축 눈금 라벨 `--seed-font-size-t6-static`(6개월만 `--seed-color-palette-carrot-500`). 모바일은 시간이 위 → 아래로 읽히는 세로 축 · 구간마다 카드 4 · 3 · 2장 + 6개월 빈 자리. **멈춤 문구 「기록이 여기서 멈춰요」(`axis-stop-note`) 위치(rv-19 · `law:근접의 법칙`)**: PC 는 1개월 → 6개월 점선 위(그대로). mobile 은 **1개월 카드 묶음 바로 아래 · 6개월 눈금 위 점선 구간**에 둔다(점선 세로축 위에 걸쳐 문구가 점선을 끊는다). 6개월 빈 알림 상자 아래에는 두지 않는다 — 그 아래 글자는 결론 줄 「1개월 뒤로는 기록이 멈췄어요」 하나뿐('6개월에서 멈춘다'로 읽히지 않게).
- 폰(solution-steps): 시안은 새 폰(`blender/v2/solution-phone-step1-saved · step2 · step3-nearby.webp` · 얇은 베젤 · 티타늄 · Cycles · 화면 발광 1.08 로 앱 캡처 색 그대로, 2026-11-06 재렌더) 정지 렌더 3장 크로스페이드 — **(라운드 3 설계 수정으로 아래 부록의 1 · 2단계 규칙이 이 문장을 대체한다)** 1단계 = 찍은 영수증 썸네일 + 읽은 결과 표 4줄(`step1-receipt-two` · 최신 앱 quality-r1) · 2단계 = 「식당 정하기」(꿈결국수 42m 맨 위) · 3단계 = 앱을 열지 않은 홈 화면 위쪽 재방문 알림 배너(`step3-home-banner`). 튀어나온 카드는 폰 화면과 다른 정보를 코드 카드로 보여 준다 — 1단계 사진 고르기(사진 9장에서 방문 3건 · 코드 카드) · 2단계 눌린 뒤 상태 「꿈결국수로 저장했어요」(`pick`) · 3단계 「꿈결국수 · 지난 방문 8월 20일」 메뉴 줄(`list` · 1단계 영수증 4줄 중 어느 줄만 보여도 영수증과 어긋나지 않게 — 줄 수 · 「외 n개」는 ux-writer). 1단계 영수증 4줄과 3단계 카드 메뉴 줄은 같은 값(8월 20일 꿈결국수)에서 온다. 모바일 단계 카드도 같은 폰 렌더(`PhoneCrop`), P4 에서 `v2/solution-phone.glb`(`Phone_Screen` 재질 `Screen` 텍스처 교체) + three.js 로 같은 자리에 올리고 정지 렌더는 WebGL 실패 · 움직임 줄이기 · 모바일 대체로 남긴다. 1차 `l05-phone-step*` 는 쓰지 않는다. problem-gap mobile 빈 알림 자리 제목은 한 줄(`white-space: nowrap` · `word-break: keep-all`)로 두고 결론 줄 「1개월 뒤로는 기록이 멈췄어요」는 상자 아래 한 줄 큰 굵은 흰 글자(`--seed-font-size-t6-static` · bold)로 둔다.
- **closing 밤의 내 지도(`NightCityScene`)**: Blender 로 만든 지어낸 도시 밤 항공 렌더(PC `closing-night-city-wide` 2880×1620 · 모바일 `…-tall` 1170×1600; 굽은 강 · 다리 · 휘어진 길 · 창문 불빛) 한 장 위에 **내가 간 곳의 핀(PC 10 · 모바일 9)과 솔직한 한 줄 메모 카드(PC 4 · 모바일 3)만** 빛난다. 별점 · 리뷰 · 방문 횟수 숫자 · 자물쇠 없음. 핀 = 흰 점 + `--seed-color-palette-carrot-500` 번짐(`box-shadow`) + 느린 퍼짐 고리(캡처 · 움직임 줄이기 제외). 메모 카드 = `--seed-color-palette-blue-100` 78% 반투명 면 + `backdrop-filter` + `--seed-color-palette-carrot-500` 55% 테두리 + 흰 글자 `--seed-font-size-t4-static`(모바일 t3). 메모 문구는 content.json 키(이미지에 굽지 않음). 렌더는 후보정(건물 부피 · 달빛 · 불빛 번짐 · 위쪽 대기 원근 · 비네트)이 이미 들어 있어 **CSS 밝기 필터를 쓰지 않는다**(SEED 예외 ④ 폐기). 글자 자리는 판 안 막(`nc__veil`: PC 아래쪽 `static-black-alpha-600→800→900`(문장 블록 위 여백부터 끝까지) · 모바일은 문장을 렌더 아래 남색 면으로 완전히 내리고 렌더 아랫단을 `--seed-color-palette-blue-100` 으로 길게 녹임 — 모바일 정적은 판 확대 없음)으로 눌러 주고 핀 · 메모는 막 위에 둔다. 핀은 문장 자리(PC 가운데 아래)에 두지 않는다. 메모 카드는 글자 왼쪽 정렬 · `keep-all` · `balance` · 면 96% 불투명 · 핀과 `--seed-dimension-x5` 떨어짐. 판 전체를 16:9(PC) · 1170:1600(모바일) 비율로 두고 핀 좌표를 이미지 비율 %로 얹어 크기가 바뀌어도 어긋나지 않게 하며 판째 확대한다. **폴백(이미지 실패)**: `--seed-color-palette-blue-100` 면 + 「지도를 불러오지 못했어요」, 4줄 + CTA 는 제자리. 움직임 줄이기 · 모바일은 `lit = 1` 정지 화면.
- 앱 화면 흐름 노출(prd §7-7): 한 장면 안 **상태 변화**로 보여 준다(사진 고름 → 식당 후보 탭 → 지난 메뉴 알림). 앱 카드는 폰 **바깥 빈 자리**(PC: 폰 옆 · 아래, 폰 테두리와 겹치지 않음)에 놓고 폰 화면 글자를 가리지 않는다. 카드는 **폰 화면과 다른 정보**여야 하고(1단계 폰 = 안내 화면 / 카드 = 결과 안내 · 3단계 폰 = 지난 방문 상세 / 카드 = 근처에서 가본 곳 목록(지난 메뉴 한 줄씩)), 위쪽 가장자리 선 없이 그림자만(`--seed-shadow-s3`)으로 다른 카드와 같은 모양을 쓴다. **모바일**은 기기 틀 없는 앱 화면 카드(캡처 구간 잘라내기)를 회색 패널 폭 가득 보이고(단계마다 desktop 폰과 같은 앱 화면), 튀어나온 카드는 패널 아래 가장자리에 걸쳐 화면 글자와 겹치지 않게 한다. 단계 번호 원은 불투명 바탕(`--seed-color-bg-layer-default`)으로 진행 세로선이 숫자를 가리지 않게 하고, 비활성 단계의 글자는 투명도 .5 까지만(P5 `measure`).

### 5.9 고정 장면 진행 표시 (pc-28 ② 결정: **둔다 — PC 만**)
- 컴포넌트 `SceneProgressRuler`: 왼쪽 가장자리(`--seed-dimension-x3`) 세로 눈금 12칸(장면 수) · 칸 폭 `--seed-dimension-x2`, 지금 장면 칸은 `--seed-dimension-x5` 로 길어지고 진행값만큼 찬다 · 지나간 칸은 진하게. 어두운 장면에서는 다크 모드로 색 반전. **비조작**(aria-hidden · 테두리 · 그림자 · 눌림 없음 · `ui-detail:H`). 모바일 없음(고정이 없어 해당 없음). 근거 `ref:toss` ux-13 · 연속 프레임 분석 진행 눈금.
- 이유: 한 장면이 길어(최대 5화면) 스크롤이 막힌 것처럼 보이지 않게 남은 길을 알린다. 클릭 이동은 상단 앵커가 맡는다.

### 5.10 움직임 줄이기 (`prefers-reduced-motion: reduce`)
- 고정 해제 · 스크럽 · 시간 전환 모두 끄고 **정적 배치**(장면별 `reducedMotion` 이 정본): 모든 단계를 위에서 아래로 펼침, 글자는 최종 선명도, 기록 카드 타일은 모든 구간 1 정지(모바일은 세로 시간 축), 값 바뀜은 최종값과 시작값을 함께 보임, 확장 전 카드(hero)는 확장 전 모습. 연출을 꺼도 정보는 하나도 빠지지 않는다.

### 5.11 모바일 변환 (<1024)
- 5.1 의 함수를 쓰지 않고 정적 배치. 순서 · 모든 정보 · 배경 리듬(밝음 → 어두운 시트 → 밝음 → 남색 — 폼 장면은 pc-49 로 제거)은 유지. 어두운 장면은 **둥근 윗모서리 검정 시트**(`--seed-radius-r6`)로 시작한다. 점 그래픽은 점 수를 줄여 유지(세로 흐름). 하단 고정 신청 버튼은 6 의 기준.

### 5.12 성능
- 화면 밖 장면은 그리기를 멈춘다(IntersectionObserver · rAF 해제). WebGL 컨텍스트 동시 ≤ 2 · DPR ≤ 2. scroll 핸들러 → rAF 한 번에 한 번만 읽고 쓰기(레이아웃 읽기 · 쓰기 섞지 않음). `will-change` 는 지금 움직이는 장면에만. 확장 사진 PC 2400px 이하 webp · LCP 이미지(hero)는 preload · `.glb` 는 Meshopt 압축 ≤ 500KB. 목표: 스크롤 중 프레임 55fps 이상(P5 측정, `llm-inferred`).

## 6. 앱 열기 버튼 모양 (pc-06 결정 · pc-48 로 「신청」→「앱 열기」 이름만 바뀜, 모양 규칙 그대로)
- **주 모양(ActionButton `brandSolid` + 예외 ③)은 본문 CTA(hero · closing)에만** 쓴다. 한 장면에 주 행동은 하나(`ui-detail:F`).
- PC 상단 내비 버튼: 본문 CTA 가 화면에 보이면 **보조 `neutralWeak`**. 보이지 않는 구간(hero 확장 후 ~ closing 전)에서는 그 화면의 유일한 신청 버튼이라 **`neutralSolid`(밝은 바탕 = 어두운 버튼)**. 어두운 장면에서는 헤더에 다크 모드를 걸어 같은 `neutralSolid` 가 **밝은 버튼으로 뒤집힌다**(CTA 접근 표 · `ref:toss`). closing CTA 가 보이면 다시 `neutralWeak`.
- 모바일: 상단 버튼은 항상 `neutralWeak`(보조). **하단 고정 버튼**은 hero CTA 가 화면 밖으로 나가면 나타나고 closing CTA 가 보이면 숨는다(pc-22 · pc-52) · 모양 `neutralSolid`(어두운 장면에서 뒤집힘) · 폭 100% · size large.
- value-gains 는 읽는 장면이라 CTA 를 두지 않는다.

## 7. 장면별 소스 · 틀 규칙과 에셋 계획
- 이웃 장면 3장(앞뒤 각 2장) 안에서 **주 소스 · 틀이 겹치지 않는다**(pc-20 · `ref:toss` vis-12). 같은 재료가 다시 나오면 크기 · 역할을 바꾼다. 폰 틀은 hero-alert(실사 손 속) · solution-steps(3D 렌더) 두 곳만, 나머지는 기기 틀 없는 카드. 같은 앱 캡처는 장면 사이에서 겹치지 않게 나눈다(**notify 앱 캡처 = hero-alert 전용** · solution-steps 3단계 폰 = 앱을 열지 않은 홈 화면 위쪽 재방문 알림 배너 렌더 `step3-home-banner`(hero-alert 의 잠금 화면 큰 카드와 다른 그림 · 라운드 3 설계 수정) · 카드는 코드 카드(지난 방문 메뉴 줄) — `place` 는 solution-records 몫 · `nearby` 는 value-compare 타일과 3장면 떨어짐). 같은 음식 사진(hero 식탁의 들기름막국수)이 다른 장면에서 반복되지 않게, 앱 캡처 선택에서도 hero 와 같은 그릇이 큰 면으로 다시 나오지 않게 한다(2단계 `register` 의 작은 앱 속 사진만 예외 — 다른 후보 화면이 없음, P5 확인).
- **장면별 에셋 계획** (도구: **C**laude 2D · UI 카드 · SVG · 코드 / **X** Codex 실사 · 이미지 생성 / **B**lender 실물 렌더 · 모션 / **T** three.js 점 그래픽). 상태: 있음 · **생성 필요**(코디네이터가 생성). 파일은 `design/assets-src/{claude,codex,blender,app-capture}/` 규칙.

  | # | 장면 | 소스 종류 | 도구 | 파일명 | 상태 |
  |---|---|---|---|---|---|
  | 1 | hero | 실사 둥근 카드 1장(PC 와이드 · 모바일 세로) | X | `codex/l01-dining-scene-wide.webp` · `…-tall.webp` — 자르기: PC 와이드 `object-position 40% 66%`(그릇 전체가 카드 안 · 확장 중 배율 변화 없음) · 모바일 세로 `50% 6%`(그릇이 카드 위쪽 2/3 안, 제목은 아랫단 식탁 면) | 있음 |
  | 2 | hero-alert | 실사(식당 앞 · 손에 든 폰, 화면 자리 비움) + 속 폰 앱 UI | X + 앱 캡처(`notify`) | `codex/hero-alert-hand-phone-wide.webp` · `…-tall.webp` / `app-capture/notify.webp` · `notify-rated.webp` | 있음 (폰 화면 검정 = 앱 캡처 합성 자리 — P4) |
  | 3 | background | 2D UI 카드 칩 5 + 조각 카드 5(사진 · 카드 문자 · 인스타 저장 · 지도 별표 · 영수증) | C + X (앱 캡처 쓰지 않음 · rv-05) | 카드 문자 `claude/background-fragment-sms.svg` · 인스타 저장 `claude/background-fragment-saved.svg`(저장 표시가 있는 게시물 틀 + 사진 `codex/tiles/tile-13-hotteok.webp` · 부록 라운드 3 rv-26) · 지도 별표 `claude/background-fragment-map-star.svg`(별 마커 지도 카드 — 번호 핀 아님) · 영수증 `codex/background-fragment-receipt.webp`(구겨진 감열지 영수증 실사 — 「읽은 값이 흐릿해요」 태그 · X 없음, 「메뉴는 버려진 영수증에」와 맞아 확정 · rv-15) · 사진 `codex/tiles/tile-06-jjamppong.webp`(problem-gap 썸네일 · solution-records 에 안 쓴 사진 — 냉면 · 편육 아님) | 있음 (라벨은 content.json) |
  | 4 | persona | 같은 틀 실사 카드 2장(얼굴 안 보임 · 생활) | X | `codex/persona-repeat-photo-wide.webp` · `persona-explore-photo-wide.webp` (3:2 · rv-04 · 세로 원본 `*-photo.webp` 는 쓰지 않는다) | 있음 |
  | 5 | problem-gap | 입력 칸 달린 기록 카드 타일 3D(틀 없는 시간 축 · 실제 사진 썸네일) | T | 코드(`RecordTileTimeline` · CSS 3D) + `codex/tiles/tile-01~16-*.webp`(음식 사진 16장 중 15장 사용) | 있음 (코드 · `codex/tiles`) |
  | 6 | problem-effects | 화면 꽉 실사 3장(어두운 톤: 같은 메뉴 고민 · 별로였던 집 재방문 · 물어봐도 못 꺼냄) | X | `codex/problem-effect-1-menu.webp` · `-2-revisit-sign.webp`(간판 앞에 다시 선 운동화 · 접시 없음 · rv-03 · 기존 `-2-revisit.webp` 국그릇은 쓰지 않는다) · `-3-recall.webp` (PC 2400w · 모바일 카드용 크롭) | 있음 ×3 |
  | 7 | solution-steps | 실물 3D 렌더 폰 1대(새 폰 v2) + 폰 밖 앱 카드 + 모바일 앱 화면 카드 | B + 앱 캡처 | `blender/v2/solution-phone-step1-receipt-two.webp`(1단계 · 화면 `app-capture/receipt-two-photo.webp` — 찍은 영수증 썸네일 + 읽은 결과 표 4줄 · 합계 38,000원) · `solution-phone-step2.webp`(화면 `app-capture/register.webp` — 「식당 정하기」 · 꿈결국수 42m 맨 위) · `solution-phone-step3-home-banner.webp`(3단계 · 화면 `app-capture/home-alert-banner.webp` — 홈 화면 위쪽 재방문 알림 배너) · `blender/v2/solution-phone.glb`(P4) / 카드 = 코드 카드(1단계 사진 고르기 · 2단계 `pick` · 3단계 지난 방문 메뉴 `list`) · 모바일 화면 = 위 폰 렌더 3장과 같은 캡처. 쓰지 않는다: `step1-saved` · `step1-loading` · `step3-nearby` · `step3-nearby-long` · `step3-rated` · `step3-visit` | 있음 (**notify 는 쓰지 않는다** — hero-alert 전용) |
  | 8 | solution-principles | 2D UI 카드 3(값이 바뀜) + 파스텔 패널 + 소형 선 아이콘 3 | C | `claude/principle-zero-input.svg` · `principle-first-nudge.svg` · `principle-menu-memory.svg` | 있음 (`currentColor` 선 아이콘 · 점토 금지) |
  | 9 | solution-records | 앱 UI 카드 4장 가로 행(기기 틀 없음) | 앱 캡처 | `app-capture/home.webp`(최근 방문 목록) · `map.webp`(미식 지도 · 방문 횟수 핀) · `search-results.webp`(「냉면」 검색 결과 · 식당 · 방문) · `place.webp`(장소 상세 · 먹은 메뉴 · 방문 이력) — 모두 2026-11-12 최신 앱(quality-r1) 캡처 · 순서 기록 목록 → 지도 → 검색 결과 → 장소 상세 · 영수증 카드(`receipt-clear`)는 빠진다(라운드 3 설계 수정) | 있음 ×4 |
  | 10 | value-compare | 엇갈린 실사 4~6장 + UI 타일 | X + 앱 캡처 | 「전」 = `codex/value-compare-before.webp`(식탁 위 화면 꺼진 폰 · 메뉴판 — 순간 배정 「알림 없이 꺼진 폰」 · rv-03) 한 장을 전 쪽 큰 타일로 · 「후」 = UI 타일(반복 방문형 후 = 「가본 곳 두 곳 비교」 코드 타일 — 부록 라운드 3 rv-23 · 탐색 기록형 후 = 「다녀온 곳」 목록 코드 타일). `codex/value-compare-photo-1…4.webp`(음식 클로즈업)는 「전」에 쓰지 않는다 — 쓴다면 「후」 기록 타일 속 작은 썸네일(카드 면적 일부)로만, 안 써도 된다(고민 · 기억 못 함이 아니라 '맛있는 음식'으로 읽힘) | 있음 (`value-compare-before.webp`) · 캡처 있음 |
  | 11 | value-gains | 큰 글자 줄 4줄(남색 위) | C(코드) | 없음(CSS 남색 그라데이션) | 에셋 없음 |
  | 12 | closing | 밤의 내 지도 — 도시 밤 항공 렌더 + 핀 · 솔직한 한 줄 메모 카드 + 줄별 문장 | B + 코드 | `blender/v2/closing-night-city-wide.webp`(2880×1620) · `…-tall.webp`(1170×1600) · 핀 · 메모는 코드(`NightCityScene`) | 있음 (render) |

  - 이웃 장면 검증: 1 실사 → 2 앱 UI 흐름(실사 속 폰) → 3 2D UI 카드 → 4 실사 → 5 기록 카드 타일 3D(사진 썸네일) → 6 실사 → 7 실물 3D 폰 → 8 2D UI 카드 → 9 앱 UI 흐름 → 10 실사 → 11 2D 큰 글자 → 12 실물 3D 렌더(밤의 내 지도 · 5 번과 7 장면 떨어짐, 흰 카드 판 ↔ 어두운 도시 렌더로 다름). 이웃끼리 같은 주 소스 없음. 실사(1 · 2 · 4 · 6 · 10)는 서로 장면 · 구도가 달라야 한다(식탁 · 식당 앞 손 · 생활 · 어두운 일상 · 음식 클로즈업).
  - **2차 최종 검수 라운드 2 반영 (rv-03 · rv-05)**: ① 같은 앱 캡처 · 같은 음식 사진은 background 와 solution-records 사이에서 다시 쓰지 않는다 — background 는 '흩어진 남의 앱 조각'(별 지도 코드 카드 · 영수증 실사 · 사진첩 짬뽕), solution-records 는 '우리 앱 화면'. ② 순간 배정(flows.md) 대로 value-compare 전 = 꺼진 폰 1장, problem-effects ② = 간판 앞 발. 대체 텍스트는 rv-08(ux-writer)로 새 사진 내용에 맞춘다.
  - 실사 규칙(`design/assets-src/README.md`): 얼굴이 알아볼 수 있는 사람 · 실제 상표 · 읽히는 글자 없음. 앱 화면은 가상 식당 데이터판만.

## 8. 상태 표현
- hero · hero-alert · solution-steps · solution-records `image-missing`: 같은 자리의 틀 + 문구(`SafeImg` 방식)로 대체하고 주 행동 · 문장은 제자리에 둔다. closing `image-missing` 은 **밤 도시 렌더 폴백**(`--seed-color-palette-blue-100` 면 + 문구, 핀 · 메모 없음) 위에 4줄 + CTA 를 그대로 둔다. 사진이 핵심인 persona · problem-effects · value-compare 는 공통 규칙(pc-09)으로 처리(필수 상태 아님 · 사용자 결정 2026-11-05).
- 이미지 · 렌더 실패(기록 카드 썸네일 · 폰 · 밤 도시): 같은 크기 틀 + 문구, 레이아웃 유지.
- signup 화면 · form-* 상태 · 앱 준비중 · 개인정보 다이얼로그는 제거됐다(pc-49 · 2026-11-29). 필수 상태 칸은 screens.json 그대로(화면 15개).

## 9. Custom 사용 규칙
- SEED 조합으로 되면 Custom 을 만들지 않는다. Custom 은 `custom-registry.json` 의 18개만. 새로 필요하면 등록 먼저. Custom 안의 색 · 간격 · 모서리는 SEED 토큰만.
- `NightRenderScene` 은 `NightCityScene`(밤의 내 지도)으로 바꿨다. `DotTerrain` · `NightMapScene`(점 지형 · 밤 점 지도)은 2차 시안 수정 라운드 3 에서 폐기했다.
- 1차 Custom 중 `ClayObject` · `TimeGapDiagram`(막대 도식) · `PopoutCard` · `StickyScene` 은 폐기 → `AppCard` · `DotTerrain` · `PinnedScene` 으로 대체.

## 10. SEED 예외 (사용자 승인 필요 목록)
| 예외 | 내용 | 상태 |
|---|---|---|
| ① 히어로 제목 64px | SEED t14(48) 밖 · 값 하나 | 1차 승인 → **2차 재승인 필요** |
| ② 어두운 면 | 1차 palette 직접 지정 → **SEED `dark-only` 다크 토큰으로 대체**(예외 사실상 해소) · 남색 면 palette 직접(②′) | **새 방식 확인 필요** |
| ③ 주 버튼 바탕 carrot-800 | 대비 5.76:1 | 1차 승인 → 2차 재승인 필요 |
| ④ closing 렌더 밝기 보정 | **폐기** — 렌더에 후보정을 넣어 필터 없이 쓴다 | 해소 |

## 11. 방향 (선택됨: A 「스크럽」)
- 사용자 선택 2026-11-06: **A 「스크럽」** — 스크롤 진행값에 모든 연출이 묶여 되감을 수 있는 스크럽이 토스 원리(고정 장면 안 변형 · 줄별 드러남)에 가장 가깝고, 앵커 도착 위치와 움직임 줄이기 정적 배치가 진행값 하나로 정해져 구현이 한 벌로 끝난다(`direction.md`). 시안 검수 회차 4 PASS(미해결 Major 0). B 의 값은 위 절에서 걷었다.
- **P4 다듬기로 넘기는 Minor (시안 검수 미해결 · 막지 않음)**: 
  - pv-18 solution-steps 1단계 폰 화면에 음식 사진 · 고른 표시가 없음 → **해소: 1단계 폰이 영수증 읽은 결과로 바뀌고 사진 고르기는 튀어나온 카드가 맡는다(라운드 3 설계 수정).**
  - pv-43 closing 밤 도시 렌더의 창문 불빛이 같은 간격 점 줄로 반복 → 불빛 크기 · 밝기를 흩뜨리고 큰길 빛 번짐 · 강 면 반사를 더한다(렌더 후보정).
  - pv-44 solution-steps 모바일 1단계: 튀어나온 카드가 폰 아랫단 버튼 글자를 반쯤 가림 → 카드를 버튼 아래 바깥으로 내리거나 글자를 통째로 덮는다(잘린 글자 줄 금지).
  - pv-45 solution-steps desktop 3단계 · mobile: 「근처에서 가본 곳」 목록이 6줄에서 끝나 폰 아래 1/3 이 비어 있음 → 줄을 더 채우거나 줄 높이 · 썸네일을 키운다. **→ 해소: 라운드 3 설계 수정으로 3단계가 홈 화면 배너 렌더로 바뀌어 목록 자체를 쓰지 않는다.**

## 부록 — 시안 3라운드 반영 (2026-11-06)
- problem-gap 기록 카드: 카드 폭 `--seed-dimension-x16` × 3.8 · 입력 칸 라벨 t3 · 값 t4 · 줄 높이 x7 · 판 높이 x16 × 10 · 세로로 판 전체에 퍼짐. 더미 뒤쪽 카드(1일 3번째부터)의 입력 줄은 흐리게(불투명도 0.3). 시간 축 눈금 라벨 t5 · 진행 채움은 **1개월 눈금에서 멈추고** 1개월 → 6개월은 끝까지 점선(`static-white-alpha-700` 3px). 결론 「1개월 뒤로는 기록이 멈췄어요」 t11 흰색 · 빈 알림 자리 제목 t8 · 점선 3px · 장면에서 가장 큰 글자는 문장 다음으로 이것.

## 부록 — 2차 최종 검수 라운드 3 반영 (2026-11-06 · rv-13 · 15 · 19 · 23 · 26 · 27 · 34)
다른 확정 사항은 바꾸지 않았다. 이 부록의 설계 변경은 사용자 `/approve G3` 재승인 대상이다.
- **(대체됨 — 아래 라운드 3 설계 수정 3: 영수증 카드 삭제) rv-15 · solution-records ④ 영수증 카드**: 기존 `receipt.webp` 는 「읽은 값이 흐릿해요」 헤더 · 편육 줄 태그 · X 가 남아 캡션 「영수증에서 읽은 메뉴가 기록에 붙어요」와 말이 다르고 카드 아래 절반이 비었다. 앱 캡처 중 정상 결과 화면이 없어(`receipt-default` = 찍기 안내 · `receipt-loading` = 읽는 중) **새 캡처 `app-capture/receipt-clear.webp`(생성 필요)로 확정**한다: `/receipt?state=result` 에서 흐림 없는 데이터 6줄(물냉면 13,000 · 편육 24,000 · 만두 9,000 · 비빔냉면 13,000 · 사리 추가 3,000 · 메밀전 8,000, 합계 70,000원) · 줄마다 태그 · X 없음 · 헤더는 「읽은 결과」 + 아이콘 없는 한 줄. 780×1688 · 가상 식당 데이터판 · 크롭 `y0 330 · y1 1450` 에서 합계 아래 빈 면이 15% 이하. 경로 `public/assets/app/receipt-clear.webp`. **background 영수증 조각**(`codex/background-fragment-receipt.webp` 구겨진 실물 영수증)은 이미 흐림 태그 · X 가 없는 그림이고 「메뉴는 버려진 영수증에」와 맞아 그대로 확정한다(바꿀 것 없음). `usability:이해가능성`
- **rv-26 · background 인스타 저장 조각 틀**: 7절 3번 확정 — `claude/background-fragment-saved.svg`(364×440 · 게시물 머리줄 아바타 · 점 셋 · 하트 · 말풍선 · **오른쪽에 채워진 저장 아이콘** · 글자 자리 막대)를 틀로 쓰고 사진 자리(viewBox 기준 x20 y64 260×220 · rx14)에 `tile-13-hotteok.webp`(종이컵에 담긴 호떡 · solution-records 와 다른 음식)를 `object-fit: cover` 로 채운다. 사진첩 조각(4:3 사진 + 아래 캡션)과 틀이 달라져 「저장해 둔 게시물」로 읽힌다. 조각 안 글자는 `card-bookmark-caption`(저장한 게시물)만 · 계정 · 날짜는 막대 그대로(특정 서비스 UI 흉내 아님 · 상표 없음). 코드 쪽: `public/assets/svg/` 로 복사. **대체 텍스트 키 `card-bookmark-alt`(예: 저장한 게시물 속 종이컵에 담긴 호떡 사진)를 ux-writer 가 더한다.** `ui-detail:H`
- **rv-27 · solution-principles 칩 줄 없음**: 제목 아래 칩 줄(ChipSentence · Chip)은 이 장면에서 쓰지 않는다 — 카드 제목이 원칙 이름이고 칩 줄은 같은 말을 한 번 더 보였다. visual-spec · seed-map · custom-registry(`ChipSentence.usedIn` 은 background 한 곳) 정리. 이 장면의 구성 = 장면 제목 + 원칙 3(번호 · 제목 · 설명) + `ValueCounterCard` 3장. `ui-detail:H`
- **rv-34 · solution-principles 세 번째 카드 태그**: 「지난 메뉴」를 감자전 한 줄에만 붙이면 그 줄만 지난 메뉴로 읽힌다(다른 장면에서는 들기름막국수가 지난 메뉴). 두 메뉴 모두 같은 방문(8월 20일)의 메뉴라 **태그를 메뉴 줄에서 빼고 카드 제목 줄 바로 아래 메타 한 줄 「지난 방문 8월 20일」**(`--seed-font-size-t3-static` · `--seed-color-fg-neutral-muted` · 바탕 없는 글자)로 옮긴다. 메뉴 두 줄(들기름막국수 · 감자전)은 태그 없이 같은 모양. `card-tag` 키의 값은 ux-writer 가 「지난 방문 8월 20일」로 바꾼다(날짜는 steps 3단계 카드와 같은 날). `llm-inferred`
- **(대체됨 — 아래 라운드 3 설계 수정 2: 3단계는 홈 화면 배너) rv-13 · solution-steps 3단계 폰 빈칸**: 3단계 폰 화면 = `app-capture/nearby-long.webp`(생성 필요) — 「근처에서 가본 곳」 **8줄 이상**(맨 위 6줄은 기존 `nearby.webp` 와 같고 아래에 가상 식당 2줄 이상: 다온칼국수 1.1km 지난번엔 칼국수 · 청솔순두부 1.3km 지난번엔 순두부찌개 좋음 …, 마지막 줄은 화면 아래에서 잘려도 됨 — 스크롤 목록) → 폰 화면 아래 빈칸이 10% 이하. 이 캡처로 `blender/v2/solution-phone-step3-nearby-long.webp` 를 다시 렌더하고(`public/assets/render/phone-step3.webp` 교체), 모바일 단계 카드 캡처(`/assets/app/nearby-long.webp`)도 같은 파일. 3단계 제목 · 설명 · 대체 텍스트는 그대로(42m 꿈결국수가 맨 위). 근거 `ui-detail:M`
- **rv-19 · problem-gap mobile 멈춤 문구**: 5.8 절에 위치를 적었다 — 1개월 카드 묶음 아래 · 6개월 눈금 위 점선 구간(6개월 빈 알림 상자 아래 아님). `law:근접의 법칙`
- **rv-23 · value-compare 반복 방문형 후 타일**: 「꿈결국수 · 지난번엔 들기름막국수를 드셨어요」 알림 모양은 이미 4곳이 쓴다. 후 타일은 **「점심 어디 갈까」 순간의 「가본 곳 두 곳 비교」 코드 타일**로 바꾼다 — 두 줄 나란히: ①「물결수제비 · 수제비 · 지난 9월엔 좋음」 ②「온기곰탕 · 곰탕 · 지난 8월엔 별로」(둘 다 근처 목록 캡처에 있는 가상 식당). 평가는 걸러 내지 않고 그대로 보이며(prd F6) 경고 색 없이 muted 글자 + 평가 말. 같은 장면의 탐색 기록형 후 타일(「다녀온 곳」 3줄 목록)과 모양이 겹치지 않게 반복 방문형은 두 칸이 가로로 나란한 비교 카드(칸마다 가게 이름 t5 bold · 메뉴 t4 · 평가 t3)로 한다. 타일 틀은 `AppCard` 와 같은 모서리 · 그림자(`--seed-radius-r4` · `--seed-shadow-s3`). **ux-writer 가 키를 다시 쓴다**: `repeat-tile-place` · `repeat-tile-body` 를 대체하는 `repeat-tile-title`(예: 가본 곳 두 곳) · `repeat-tile-1-name` · `-1-menu` · `-1-rating` · `repeat-tile-2-name` · `-2-menu` · `-2-rating`, `repeat-tile-caption`(앱이 나오면 고르는 자리에서 지난 평가를 같이 봐요 류). `llm-inferred` · `prd`

## 부록 — P5 라운드 3 설계 수정 반영 (G2 재승인 2026-11-06T09:19)
승인된 `screens.json` · `flows.md`(라운드 3 수정 절)의 바뀐 부분만 옮긴다. 시안 2안(방향 A)은 다시 만들지 않는다. 이 부록의 변경은 사용자 `/approve G3` 재승인 대상이다. Custom 은 새로 만들지 않고 `custom-registry.json` 은 구조 변경 없음(`AppCard` · `PhoneMockup3D` · `CardRow` · `ValueCounterCard` 그대로 · 쓰는 에셋만 바뀜).

1. **solution-steps 1단계 「사진·영수증을 올려요」** (`prd` · `ref:flows 라운드 3`)
   - 폰 = `blender/v2/solution-phone-step1-receipt-two.webp`, 폰 화면 원본 = `app-capture/receipt-two-photo.webp`: 찍은 영수증 썸네일 + 읽은 결과 표 4줄(8월 20일 꿈결국수 · 들기름막국수 1 11,000원 · 감자전 1 15,000원 · 메밀전병 1 9,000원 · 사이다 1 3,000원 · 합계 38,000원 · 2026-11-12 최신 앱 quality-r1 · 썸네일이 작아 2줄이면 폰 아래가 비어 4줄). 웹 프로토타입 문구(「기록은 이 브라우저에만 저장돼요」)가 화면에 없는 캡처만 쓴다.
   - 튀어나온 카드 = 사진 고르기(사진 9장에서 방문 3건 · 코드 카드 `AppCard` — 폰과 다른 정보). 식당은 사진의 시간 · 위치로 찾는다고만 말하고 영수증만으로 식당이 자동 등록된다고 말하지 않는다 · 「인증」 개념 없음.
   - 모바일 단계 카드(`PhoneCrop`) 화면도 같은 캡처(`/assets/app/receipt-two-photo.webp`). 정지 렌더 폴백 = 위 렌더. `step1-saved` · `step1-loading` 은 쓰지 않는다.
   - 폰 3D(`solution-phone.glb`)의 `Screen` 텍스처도 1단계는 `receipt-two-photo.webp` 로 교체한다.
2. **solution-steps 3단계 「다시 가면 알려줘요」** (`prd` · `ux-17`)
   - 폰 = `blender/v2/solution-phone-step3-home-banner.webp`, 화면 원본 = `app-capture/home-alert-banner.webp`: 앱을 열지 않은 홈 화면 위쪽에 재방문 알림 배너. 렌더 교체 `public/assets/render/phone-step3.webp`, 모바일 단계 카드 캡처 `/assets/app/home-alert-banner.webp`. `step3-nearby` · `step3-nearby-long` 은 쓰지 않는다.
   - 카드 = 「꿈결국수 · 지난 방문 8월 20일」 + 메뉴 줄 (1단계 영수증 4줄 들기름막국수 1 · 감자전 1 · 메밀전병 1 · 사이다 1 에서 온 값 · `list` · 줄 수 · 「외 n개」는 ux-writer — 어느 쪽이든 영수증과 어긋나지 않게).
   - 7절 이웃 장면 규칙: **notify 앱 캡처 = hero-alert 전용 · solution-steps 3단계 = 홈 화면 배너(잠금 화면 큰 카드 vs 홈 화면 위쪽 작은 배너)**. `nearby` 는 value-compare 후 타일과 무관해졌다(solution-steps 에서 빠짐).
3. **solution-records** 카드 4장 순서 = 기록 목록(`home.webp`) → 지도(`map.webp`) → 검색 결과(`search-results.webp`) → 장소 상세(`place.webp`). 영수증 카드(`receipt-clear`)는 빠진다 — `receipt-clear.webp` 는 어느 장면에서도 쓰지 않는다. 모바일 세로 순서 · 가로 행 순서 · 움직임 줄이기 펼침 순서 모두 같다. 카드 이름(설명 키 순서)이 바뀐다(아래 content 변경). `pc-38`
4. **solution-principles 원칙 2 카드**: hero-alert 알림 문장(옛 pc-42 문장은 대체됨 · 지금 문장은 라운드 20 부록)을 되풀이하지 않고 **알림 도착 시각 · 식당까지 거리**로 보여 준다. 값 바뀜 = 시작값 「앱을 열기 전」 → 끝값 「도착 시각 · 거리」(구조 · 글자 크기 · 롤링 규칙은 다른 두 카드와 같다 · `--seed-font-size-t8-static`). 문구 값은 ux-writer. `usability:이해가능성`
5. **build-log 라운드 6 반송 3건 처리**
   - ① **value-compare 정적 배치**(모바일 · 768 · 움직임 줄이기): 「지금은」 사진(`codex/value-compare-before.webp`) **한 장을 장면 맨 위에 한 번만** 두고(alt = `repeat-before-alt`, `explore-before-alt` 는 정적 배치에서 쓰지 않음) 두 페르소나는 제목(전 → 후) + 후 타일만 둔다. 반복 방문형 후 타일 = 「가본 곳 두 곳」 두 칸 가로 비교 카드(`repeat-tile-title` · `-1/2-name` · `-menu` · `-rating` · `repeat-tile-caption` · rv-23 그대로) 후 탐색 기록형 = 「다녀온 곳」 목록 타일. 실제 스크롤(≥1024) 배치는 그대로. 값은 5.1 의 p 고정 끝값과 같은 구성(구현 한 벌).
   - ② **closing 핀 y 좌표 조정**(메모 3 · 메모 2 · 평핀): 코드 판단으로 수용한다. 설계 값이 아니다 — 핀 좌표는 이미지 비율 기준이며 규칙 값은 바꾸지 않는다(규칙: 카드끼리 겹치지 않고 보이는 창 안, 핀은 문장 자리에 두지 않음).
   - ③ **capture 의 `__HARNESS_CAPTURE__` 미표시**: 설계 규칙이 아니라 하네스 개선 메모다. 앱이 주소로 캡처를 판단하는 현재 방식은 그대로 두고 규칙 문서에는 넣지 않는다(5절 규칙은 표시가 켜졌을 때의 동작).

### content.json 변경 목록 (ux-writer 용)
- solution-steps: `step-1-title`(예: 사진·영수증을 올려요) · `step-1-desc`(사진 고르기 + 영수증 읽기, 직접 적을 건 없다는 말 유지; 영수증만으로 식당이 자동 등록된다는 말 금지) · `step-1-phone-alt`(찍은 영수증 썸네일과 읽은 메뉴 4줄 · 합계 38,000원이 보이는 앱 화면 예시) · `step-1-popout-title`(예: 사진 9장에서 방문 3건) · `step-1-popout-meta`(사진의 시간 · 위치로 찾았어요 류) · `step-1-row-1..3-*` 는 유지 가능(찾은 방문 날짜 목록) · `step-3-phone-alt`(앱을 열지 않은 홈 화면 위쪽 재방문 알림 배너 앱 화면 예시) · `step-3-desc`(앱을 열지 않아도 알려준다는 말 유지) · `step-3-popout-title`(꿈결국수) · `step-3-popout-meta`(지난 방문 8월 20일) · `step-3-popout-item-1/2` 유지. 웹 프로토타입 문구는 어느 키에도 없다.
- solution-records: 카드 순서에 맞춰 `record-3-*` = 검색 결과(name · desc 예: 냉면을 검색하면 가본 곳이 나와요 · alt), `record-4-*` = 장소 상세(기존 `record-3-*` 값을 옮김). 영수증 값(`record-4-*` 옛 값) 삭제.
- solution-principles: `principle-2-card-after` 를 도착 시각 · 거리 표현으로(예: 낮 12:42 · 식당 앞 42m). `principle-2-card-before` 는 유지. 알림 문장 되풀이 금지.
- value-compare: 변경 없음(`repeat-before-alt` 가 정적 배치 사진의 alt — 두 페르소나 공통 「전」 사진 내용과 `explore-before-alt` 의 불일치는 ux-writer 가 별도 확인).

## 부록 — P5 추가 다듬기 라운드 (2026-11-06 · rv-37)
다른 확정 사항은 바꾸지 않았다. 구조 · 구성 · 글자 크기 · 롤링 규칙은 그대로이고 **원칙 2 카드의 시작값 · 끝값 표현만** 바꾼다. 이 부록의 변경은 사용자 `/approve G3` 재승인 대상이다.
- **원칙 2 카드 전 → 후 표현 (rv-37)**: 취소선은 다른 두 카드에서 「없어지는 것」(입력 칸 4개)을 뜻한다. 그러므로 취소선이 그어지는 시작값은 **「없어지는 불편」** 이어야 하고, 「앱을 열기 전」처럼 시점을 줄이 그으면 「앱을 열기 전이 아니다」로 거꾸로 읽힌다.
  - 시작값 = 앱을 열어야 알 수 있던 상태를 말하는 문장 — 「앱을 열어야 보여요」(취소선 · 흐림은 다른 두 카드와 같은 모양). 취소선이 가리키는 것이 「앱을 열어야 하는 수고」라 원칙 문장 「앱을 열지 않아도 알려줘요」와 같은 방향으로 읽힌다.
  - 끝값 = **알림이라는 말 + 도착 시각 + 식당까지 거리** — 「알림 도착 11:52 · 식당 앞 42m」. 시각은 hero-alert 잠금 화면 알림(꿈결국수 3번째 방문)과 같은 **11:52** 로 맞춘다(「낮」 말머리는 뗀다 — hero-alert 렌더 속 시각 표기와 같은 꼴). 42m 는 앱 캡처 값 그대로.
  - 글자 크기 `--seed-font-size-t8-static` · 두 줄로 꺾이면 「알림 도착 11:52」 / 「식당 앞 42m」 사이(`·` 에서)에서만 끊는다(ui-detail:G). 정적 배치(움직임 줄이기 · 모바일)는 시작값 취소선 + 아래 화살표 + 끝값, 세 번째 카드와 같다. 근거 `usability:이해가능성` · `ui-detail:G · H`
- **visual-spec**: `solution-principles.card2-expression` 값을 위 표현으로 갱신(같은 날 파일 반영).

### content.json 변경 목록 (ux-writer 용)
- `solution-principles.default.principle-2-card-before`: 「앱을 열기 전」 → 「앱을 열어야 보여요」 (취소선이 그어지는 값 · 길이는 원칙 1 카드의 「입력 칸 4개」 정도 이하로 짧게)
- `solution-principles.default.principle-2-card-after`: 「낮 12:42 · 식당 앞 42m」 → 「알림 도착 11:52 · 식당 앞 42m」 (hero-alert 시각 11:52 와 동일 · 42m 유지)
- 키 추가 · 삭제 없음. 키 설명(`_notes` 류 `principle-2-card-after`) 도 「알림 도착 시각 11:52 는 hero-alert 와 같은 값」으로 맞춘다.
- 다른 키는 바꾸지 않는다. 문구 Minor(rv-35 · 38)는 ux-writer 몫.

### 이 라운드 다른 Minor의 설계 변경 필요 여부 (확인만)
- 코드 Minor rv-29 · 36 · 39 · 40 · 문구 Minor rv-35 · 38: 이 부록 외에 규칙 · 매핑 · 등록부 변경이 필요한 것은 없다(설계 값은 이미 정해져 있고 구현 · 문구 쪽 조정). 단 rv-29 · 36 · 39 · 40 이 값(간격 · 크기 · 색)을 새로 정해야 하는 내용이면 다시 알려 달라.

## 부록 — 최신 앱 화면 반영 (2026-11-12 · 사용자 요청 · 앱 quality-r1)
승인된 구조(G2 재승인 대상 — screens.json · flows.md 2026-11-12 수정)와 에셋 교체(파일 이름 그대로, 내용만 최신 앱)를 규칙에 옮긴다. 시안 2안(방향 A)은 다시 만들지 않는다. 장면 목적 · 상태 · 주 행동 · 순서 · 토큰 · Custom 은 바뀌지 않는다(`seed-map.json` · `custom-registry.json` 변경 없음). 이 부록의 변경은 사용자 `/approve G3` 재승인 대상이다.
- **solution-steps 1단계 폰 (`prd` · `ref:flows 2026-11-12`)**: 찍은 영수증 썸네일 + 읽은 결과 표 4줄 — 8월 20일 꿈결국수 · 들기름막국수 1 11,000원 · 감자전 1 15,000원 · 메밀전병 1 9,000원 · 사이다 1 3,000원 · **합계 38,000원**(사용자 결정). 옛 「2줄 · 합계 26,000원」은 폐기. 렌더 `v2/solution-phone-step1-receipt-two.webp` · 화면 `receipt-two-photo.webp` 다시 렌더됨.
- **solution-steps 2단계 폰**: 최신 앱 「식당 정하기」 · 후보 맨 위 꿈결국수 42m(「가장 가까워요」 · 1번 방문). 렌더 `v2/solution-phone-step2.webp` ← `register.webp`. 앱 캡처 거리는 원칙 2 카드 끝값(「식당 앞 42m」)과 같은 42m 로 맞춰 다시 찍었다.
- **3단계 카드 메뉴 줄**: 1단계 영수증 4줄과 어긋나지 않는다. 4줄 모두 적거나 「들기름막국수 1 · 감자전 1 외 2개」처럼 줄이는 선택은 ux-writer 몫. 규칙 권고: 카드 폭이 좁으므로 「외 n개」 형태(한 줄 · `ui-detail:G` 줄바꿈 없음)를 우선 검토한다.
- **solution-records 4장**: 기록 목록(최근 방문 타임라인 · 확인 필요 1건 · 올리기 버튼) · 지도(방문 횟수 핀) · 검색 결과(「냉면」 · 식당 1곳 · 방문 3건) · 장소 상세(먹은 메뉴 칩 · 방문 이력)로 최신 앱 화면 4장. 순서 · 이름 · 구조는 그대로.
- 근거 `prd` · `usability:이해가능성`(문장과 폰 화면 일치).

### content.json 변경 목록 (ux-writer 용 · 2026-11-12)
- `solution-steps.default.step-1-phone-alt`: 「찍은 영수증 미리보기와 읽은 메뉴 2줄, 합계 26,000원이 보이는 앱 화면 예시」 → 「찍은 영수증 썸네일과 읽은 메뉴 4줄, 합계 38,000원이 보이는 앱 화면 예시」. (`_notes` 의 「읽은 2줄·합계 26,000원」 설명도 4줄 · 38,000원으로)
- `solution-steps.default.step-2-phone-alt`: 「식당 후보를 고르는 앱 화면 예시」 → 「식당 정하기 화면에서 꿈결국수 42m가 후보 맨 위에 있는 앱 화면 예시」 류(「식당 정하기」 · 「꿈결국수 42m」가 드러나게).
- `solution-steps.default.step-3-popout-item-1` · `step-3-popout-item-2`: 영수증 4줄(들기름막국수 1 · 감자전 1 · 메밀전병 1 · 사이다 1)과 어긋나지 않게. (가) 4줄 모두 → `step-3-popout-item-3` · `step-3-popout-item-4` 키 추가 · (나) 「외 n개」 → `item-1` 「들기름막국수 1」 · `item-2` 「감자전 1 외 2개」 류로 값만 변경. 둘 중 하나는 ux-writer 결정. 현재 「들기름막국수 1 · 감자전 1」만 두면 영수증 4줄 중 2줄만 있는데 「외」 표시가 없어 어긋난다.
- `solution-steps.default.step-1-desc` · `step-2-desc`: 「식당 정하기」 · 「가장 가까운 후보가 맨 위」 같은 최신 앱 말과 어긋나면 손본다(영수증만으로 식당이 자동 등록된다는 말 금지는 유지).
- `solution-steps` 폰 alt 의 42m 는 `solution-principles.default.principle-2-card-after`(「알림 도착 11:52 · 식당 앞 42m」)의 42m 와 같은 값이다(앱 캡처도 42m 로 재촬영 — 2026-11-12).
- `solution-records.default.record-1-alt` ~ `record-4-alt` · `record-N-desc`: 화면이 최신 앱으로 바뀌었어도 현재 문구와 어긋나지 않는다(기록 목록 · 지도 · 검색 결과 · 장소 상세). 필요한 변경 없음 — 확인만. 키 설명 `_notes`(`record-*`)에 「2026-11-12 최신 앱 캡처 기준」만 더해도 된다.
- 키 추가는 (가) 선택 때만(`step-3-popout-item-3` · `4`). 삭제 없음.

## 부록 — 평가 되새김 반영 (2026-11-12 · 사용자 결정 pc-42)
> **대체됨(2026-12-25 · pc-69 · pc-70).** 아래 1~5 의 알림 문장 「3번째 · 꿈결국수 / 지난번엔 들기름막국수 · 좋았어요」 · 「앱은 현재 알림에 평가를 보여 주지 않음」 현황 메모 · 「앱에서 만나요」(앱 출시 뒤) 시점 규칙과 이 부록의 content.json 변경 목록 중 그에 해당하는 줄은 **기록으로만 남기며 적용하지 않는다.** 지금 규칙은 맨 아래 라운드 20 부록.

승인된 구조(screens.json · flows.md 의 pc-42 수정 — 앞 결정 pc-41 을 고침)를 규칙에 옮긴다. 시안 2안(방향 A)은 다시 만들지 않는다. 장면 · 상태 · 주 행동 · 순서 · 토큰 · Custom 은 바뀌지 않는다(`seed-map.json` · `custom-registry.json` 변경 없음 — `phone-notify-card` · `AppCard` 그대로). 이 부록의 변경은 사용자 `/approve G3` 재승인 대상이다. 근거 `prd` · `usability:이해가능성`(문장과 폰 화면 일치).

1. **재방문 알림 문장(pc-42)** — 「3번째 · 꿈결국수 / 지난번엔 들기름막국수 · 좋았어요」. 첫 줄 = 방문 횟수 + 가게 이름, 둘째 줄 = 지난 메뉴 + 그때 남긴 평가(꿈결국수 8월 20일 방문의 평가). 지난 메뉴만 알리던 옛 문장(「여기 3번째예요. 지난번엔 들기름막국수를 드셨어요」)을 대체한다. 같은 문장을 두 곳이 쓴다.
   - **hero-alert** 잠금 화면 큰 알림 카드 — 에셋 `app-capture/notify.webp` 다시 찍음(`notify-idle.webp` 와 렌더 합성 방식은 그대로 · 폰 속 글자 = 위 문장).
   - **solution-steps ③** 홈 화면 위쪽 작은 배너 — `app-capture/home-alert-banner.webp` 다시 찍고 `blender/v2/solution-phone-step3-home-banner.webp` 다시 렌더. 잠금 화면 큰 카드 vs 홈 화면 작은 배너로 그림이 다른 구분(7절 이웃 장면 규칙)은 그대로.
2. **③ 폰 밖 카드(`list`)** — 평가 줄 없이 **메뉴 상세만**(「꿈결국수 · 지난 방문 8월 20일」 + 메뉴 줄). 평가는 폰 안 알림 문장에 있으므로 카드에서 되풀이하지 않는다. 메뉴 줄 값은 앞 부록(최신 앱 화면 반영)의 결정 그대로(`item-1` · `item-2`).
3. **원칙 2 카드는 그대로** — 알림 문장(평가 포함)을 되풀이하지 않고 「알림 도착 11:52 · 식당 앞 42m」를 쓴다.
4. **에셋 표 변경 없음** — 파일 이름이 그대로라 7절 에셋 표의 경로는 바뀌지 않는다(`notify.webp` · `home-alert-banner.webp` · `solution-phone-step3-home-banner.webp` 내용만 교체). 표에 있는 `notify-rated.webp` 는 쓰지 않는 보관 파일이다(별도 평가 장면 없음).
5. **앱 현황 메모(사실 기록)** — **앱은 현재 알림에 평가를 보여 주지 않음 — 사용자가 앱에서 검토 중.** 이 랜딩의 알림 문장 속 「좋았어요」는 앱 출시 뒤 기능으로 보여 주는 예시다. 그러므로 hero-alert · solution-steps ③ 의 「앱에서 만나요」 시점 문구(앱 출시 뒤)를 유지하고, 지금 앱에 있는 기능처럼 읽히는 말(「이미 보여 드려요」 류)을 쓰지 않는다. 앱 쪽 결정이 바뀌면 이 문장과 알림 문장을 함께 다시 본다.
- **visual-spec**: `hero-alert.notes.alert-sentence`(새 칸) · `solution-steps.notes.phone3-banner` · `solution-principles` 카드 2 설명 · `value-compare.repeat-after-tile` 의 알림 문장 표기를 갱신했다.

### content.json 변경 목록 (ux-writer 용 · pc-42)
알림 문장이 들어가는 키 — 문장 값이 위와 같은지 맞춘다(키 추가 · 삭제 없음).
- `hero-alert.default.notify-body`: 「여기 3번째예요. 지난번엔 들기름막국수를 드셨어요」 → 「지난번엔 들기름막국수 · 좋았어요」 꼴(평가 포함. 첫 줄 「3번째 · 꿈결국수」는 `visit-count-after`(3번째) + `notify-place`(꿈결국수 · 유지)로 조립되는지, 아니면 `notify-body` 에 첫 줄까지 넣을지는 ux-writer 가 코드 쪽 쓰임을 보고 정한다 — 키 추가가 필요하면 보고). 폰 렌더 속 글자와 같게. 근거 노트(`_notes` `hero-alert.default.notify-body`)의 「prd §4 L-01 예시 문구 그대로」도 「pc-42 · 2026-11-12 사용자 결정 문장」으로.
- `hero-alert.default.photo-alt`(알림 장면 alt — 현재 「…폰 화면에 재방문 알림이 도착한 모습」): 알림 속 「3번째 · 꿈결국수」 + 「지난번엔 들기름막국수 · 좋았어요」가 드러나게. `static-before-label` · `static-after-label` · `mock-caption` 은 변경 없음.
- `hero-alert.default.desc`: 「지난번에 먹은 메뉴와 방문 횟수를 알림으로 보여줘요…」 → 평가까지 보여 준다는 말 필요 여부 확인(예: 「지난번에 먹은 메뉴와 평가, 방문 횟수를 …」). 「재방문 알림은 앱 출시 뒤에 만나요」 시점은 유지.
- `hero-alert.default.expanded-line-1`(「지난번에 먹은 들기름막국수」): 알림 문장과 겹치거나 어긋나지 않는지 확인만(변경 없어도 됨).
- `solution-steps.default.step-3-phone-alt`: 「…꿈결국수 재방문 알림 배너가 떠 있는 앱 화면 예시」 → 배너 속 「3번째 · 꿈결국수」 · 「지난번엔 들기름막국수 · 좋았어요」가 드러나게. (`_notes` 의 근거도 pc-42 문장 기준으로)
- `solution-steps.default.step-3-desc`: 「앱을 열지 않아도 그 식당 앞에서 지난번 메뉴를 먼저 알려줘요…」 → 지난 메뉴와 평가를 알려 준다는 말 필요 여부 확인. 「이 알림은 앱 출시 뒤에 만나요」 유지.
- `solution-steps.default.step-3-popout-*`(title · meta · item-1 · item-2): **평가 줄 키를 추가하지 않는다.** 변경 없음 — 확인만.
- `gain-1-desc`(「다시 간 식당에서 지난번 메뉴를 바로 알 수 있어요」): 평가가 빠져 있어 어긋나지 않는지 확인만(필수 아님).
- `solution-principles.default.principle-2-card-after`: 변경 없음(알림 문장 되풀이 금지 유지).

## 부록 — 모바일 · 태블릿 배치 · 모션 규칙 (2026-11-13 · 사용자 요청 · 방향 A 유지 · 확장 규칙)
요청: 「모바일 · 태블릿도 퀄리티 · 스크롤 애니메이션 · 인터랙션 · 모션」. 구조(장면 순서 · 정보 · 상태)와 문구는 바꾸지 않는다. 시안 2안은 다시 만들지 않는다(방향 A). 코드 확인(2026-11-13 `src/lib/env.ts` · `src/screens/*`): 지금 <1024 는 `mode === "mobile"` = **정적 배치 + `FadeIn` 진입 페이드 1종(+ 값 바뀜 · 하단 버튼 전환)** 뿐이고, 스크럽 · 고정 · 줄 드러남 · 가로 넘김은 `mode === "live"`(≥1024) 전용이다. 태블릿(768~1023)은 `mobile` 모드에 CSS 글자 단계만 한 칸 올린 것이 전부다. 근거 `ref:toss`(모바일 웹 랜딩의 장면 진입 드러남 · 짧은 고정 · 가로 카드 스냅) · `usability:사용자 통제` · `pyramid-5` · `ui-detail:M`.

### M1. 크기 구간 (전환 지점은 768 · 1024 두 개 — 1 절의 「하나」를 대체)
| 구간 | 이름 | 기준 화면 | 연출 모드 | 좌우 여백 | 비고 |
|---|---|---|---|---|---|
| 360~767 | **S** 모바일 | 390×844 · 360×740 | `touch`(새) | `--seed-dimension-x5` | 단 1 |
| 768~1023 | **M** 태블릿 세로 | 768×1024 | `touch` | `--seed-dimension-x8` | 콘텐츠 폭 `min(100% − 2×여백, calc(var(--seed-dimension-x16) * 11))`(704) 가운데 · 본문 글 블록 `max-width: 36em` |
| 1024~1279 | **L** 태블릿 가로 · 작은 노트북 | 1024×768 · 1180×820 | `live`(PC 연출) + **가벼운 변형**(M5) | `--seed-dimension-x8` | 콘텐츠 `--layout-content-max-width` 이내 · 3D DPR ≤ 1.5 |
| ≥1280 | PC | 1440×900 | `live` | x8 → x10 | 변경 없음 |
- `useMode()` 에 `touch`(<1024 · 움직임 허용)를 더한다(기존 `mobile` 을 대체). `reduced` 는 그대로(정지 배치). 구현 한 벌: 모든 `touch` 연출은 **진행값 p 또는 진입 신호**의 함수이고 `reduced` 는 같은 함수의 끝값.
- 세로 높이 단위는 `svh`(주소창 접힘에 튀지 않게). 고정은 `position: sticky` + p(5.1 모델)만 — **transform 고정(`pin-spacer`) · `normalizeScroll` · 스크롤 가로채기 금지**(손가락 스크롤 튐 방지, qa-08 · qa-10).

### M2. 글자 · 간격 단계 (qa-09 판정 수치)
| 역할 | S (360~767) | M (768~1023) | L (1024~1279) |
|---|---|---|---|
| display | `t11`(28) | `t13`(40) | `t14`(48) |
| 장면 문장 stmt | `t10`(26) | `t12`(32) | `t13`(40) |
| h2 | `t10`(26) | `t12`(32) | `t13`(40) |
| h3 · 카드 제목 | `t7`(20) | `t8`(22) | `t8`(22) |
| 리드 | `t6`(18) | `t7`(20) | `t7`(20) |
| **본문** | `t5`(16) | **`t6`(18)** | `t6` |
| 캡션 · 메타 | `t3`(13) | **`t4`(14)** | `t4` |
| 칩 · 배지 · 라벨 | `t3` | `t4` | `t4` |
- 크기 값은 설치된 `@seed-design/css` 확인값(`--seed-font-size-tN-static`: t3 13 · t4 14 · t5 16 · t6 18 · t7 20 · t8 22 · t10 26 · t11 28 · t12 32 · t13 40 · t14 48). 코드는 기존처럼 `-static` 토큰을 쓴다(글자 키움 설정과 무관하게 판정 수치가 고정). 초안의 stmt S `t10`(24) · M display `t13`(36) · L stmt `t13`(36) 표기는 틀려 고쳤다.
- 판정: 본문 계산 글자 크기 S ≥ 16px · M ≥ 18px(13px 본문 금지) · 캡션 S ≥ 13 · M ≥ 14. 어느 구간에서도 읽는 글자 12px 이하 금지(`prd`).
- 장면 위아래 여백: S `--seed-dimension-x12`(48) · M `--seed-dimension-x16`(64). 장면 안 시각 ↔ 글 `x6`(S) · `x8`(M).
- **빈 면 상한(qa-04)**: 글 · 사진 · 카드가 하나도 없는 연속 세로 구간 ≤ 화면 높이의 40%(S 844 → 338px · M 1024 → 410px). 어두운 장면 아래 · 장면 사이 이음도 같다. 고정 무대는 내용이 무대 높이의 70% 이상을 채운다(남으면 가운데 정렬 + 무대 `min-height` 를 줄인다). 점검 대상(코디네이터 캡처 관찰: 모바일 영수증 폰 아래 · 태블릿 persona 끝 · 태블릿 closing 위 · 둥근 어두운 장면 위 빈 띠 · 흰색→남색 큰 그라데이션 띠): background 끝 · solution-steps → solution-principles 사이 · value-gains 아래 어두운 면 · problem-gap 끝 · value-compare 마지막 → value-gains 사이 그라데이션 띠(높이 ≤ `--seed-dimension-x16`, 내용 없이 길게 두지 않는다).
- 흐린 글자 대비: 읽는 글자는 투명도 .8 미만 금지 · 보조 글자 `--seed-color-fg-neutral-muted` 4.5:1 이상. **value-compare 「지금은 …」 줄**(코드 캡처에서 「메뉴 고민이 그대로예요」 · 「물어보면 기록을 뒤적여요」 처럼 제목 쌍의 윗줄이 연한 회색으로 보임 · 태블릿 · 모바일 공통)은 흐림(opacity · 옅은 색)으로 구분하지 않는다. 판정: 그 줄 계산 색 대비 ≥ 4.5:1 · opacity 1 — 글자 `--seed-color-fg-neutral-muted`(불투명) + 앞 라벨 칩, 「앱이 나오면」 줄은 `--seed-color-fg-neutral` + bold. 비활성처럼 보이면 안 된다(`usability:이해가능성`).

### M3. 크기별 배치 그림 (글 표)
`[ ]` = 블록 · `║` = 열 나눔 · `⟶` = 가로 스와이프 · `▽` = sticky 무대.

| 장면 | S 모바일 (390) | M 태블릿 세로 (768) | L 가로 (1024×768) |
|---|---|---|---|
| hero | [라벨][둥근 사진 카드(제목은 아랫단 겹침)][부제][CTA 큰 버튼][보조 줄] | [라벨][사진 카드 폭 가득 · 4:3 · 제목 t13 겹침][부제 36em ║ CTA 같은 줄 오른쪽] | PC 확장 연출(고정 1.4화면) |
| hero-alert | ▽ 1.9화면: [사진 · 알림 카드 내려옴][횟수 롤링][문장] | ▽ 1.9화면: [사진 폭 가득 · 알림 카드][문장 36em 가운데] | PC(고정 3화면) |
| background | [제목][칩 줄바꿈 한 단][조각 카드 2열 격자 5장][문장] | [제목 ║ 칩 세로 목록][조각 카드 3열 격자][문장 36em] | PC(고정 2.2화면) |
| persona | [페르소나 ①(사진 · 글)][②] 세로 | **[① ║ ②] 2단**(사진 위 · 글 아래, 열 폭 = (콘텐츠 − x6)/2) | PC(고정 2.2화면) |
| problem-gap | [문장][세로 시간 축 + 카드 4·3·2장 + 빈 알림 자리][결론] | [문장][세로 축 왼쪽 라벨 폭 `x16×2` ║ 카드 판 오른쪽 · 카드 ×2.4][결론] | PC(기록 카드 타일 3D · 고정 2.6화면 · DPR ≤ 1.5) |
| problem-effects | 사진 3장 세로(4:5) · 문장 아래단 겹침 | **[사진 1 폭 가득 16:9][사진 2 ║ 사진 3]** · 문장 t12 | PC(고정 1.4화면) |
| solution-steps | ▽ 2.4화면: [단계 점 3][제목 · 설명][큰 폰/앱 화면 + 확대 카드] | ▽ 2.4화면: **[글 열 40% ║ 폰 열 60%]** 좌우 | PC(고정 3.6화면) |
| solution-principles | [원칙 ①][카드]·[원칙 ②][카드]·[③][카드] 세로 | **원칙 한 줄 = [번호 · 제목 · 설명 ║ 값 바뀜 카드]** × 3 | PC |
| solution-records | [제목] ⟶ 카드 4장 스냅(카드 폭 78%) [진행 바] | [제목] ⟶ 카드 4장 스냅(카드 폭 46% · 2.2장 보임) [진행 바] | PC(고정 가로 이동 2.2화면) |
| value-compare | [「지금은」 사진 한 장][페르소나 ①: 제목 · 후 타일][②] | [사진 21:9 폭 가득][**페르소나 ① ║ ②** 2단 · 후 타일] | PC(고정 2.2화면) |
| value-gains | 큰 글자 줄 4줄 · 남색 면 | 같은 4줄 t12 · 가운데 36em | PC(고정 1.4화면) |
| closing | ▽ 1.5화면: [밤 도시 세로 렌더 · 핀 · 메모 3][4줄][CTA] | ▽ 1.5화면: [렌더 폭 가득 · 메모 3 · 핀 9][4줄 · CTA 가운데] | PC(고정 2.2화면) |
| footer | 한 단 | 2단(로고 ║ 링크) | PC |
- 카드 · 사진의 가로 점유: 한 줄에 하나만 놓이는 카드 · 사진은 콘텐츠 폭의 **≥ 85%**, 반쪽만 쓰면 옆 칸을 반드시 채운다(2단). qa-09: 카드가 폭 절반만 차지하고 옆이 빈 면 0.
- **고정 장면 길이(S · M · L)** — PC 의 `lengthScreens`(36화면 합)를 그대로 두지 않는다: S · M 고정은 hero-alert **1.9** · solution-steps 2.4 · closing 1.5 세 곳뿐(합 5.8화면), 한 고정 ≤ **2.5화면**(100svh 기준). L 은 PC 연출을 같은 장면에 쓰되 `lengthScreens × 0.75`(1024×768 에서 스크롤이 막힌 느낌 줄임). problem-gap · persona · background · value 장면은 S · M 에서 고정하지 않는다(진입 신호 + 짧은 스크럽).

### M4. 모바일 · 태블릿 연출 세트 (`touch` 모드 · 숫자는 visual-spec 의 `touch-motion` 노트와 같다)
**공통 연출 3종**(한 페이지에서 이 3종만 쓴다):
1. **줄 드러남(진입)**: 줄 · 블록 윗변이 화면 높이의 **88%** 선을 지나면 한 번 시작 — opacity .16 → 1 · blur `--seed-dimension-x2` → 0 · translateY `--seed-dimension-x4` → 0 · 시간 `--seed-duration-d6` · 이징 `--seed-timing-function-enter-expressive` · 줄 간 시차 `calc(var(--seed-duration-d3) * 0.5)`(≈ 75ms) · 줄은 자리를 먼저 차지(점프 없음) · 끝나면 최종 선명도로 남고 되감지 않는다(위로 되돌려도 다시 흐려지지 않음). blur 는 동시에 3 요소까지 · 끝나면 `filter` · `will-change` 제거.
2. **카드 올라옴(진입)**: 카드 · 사진 블록은 opacity 0 → 1 · translateY `--seed-dimension-x6` → 0 · `--seed-duration-d6` · 이징 `--seed-timing-function-enter` · 한 줄에 여러 개면 시차 `calc(var(--seed-duration-d3) * 0.5)` 로 순서대로. 안의 사진은 scale 1.06 → 1 으로 같이 정착(같은 시간).
3. **위치 스크럽(스크롤 연동)**: 값이 진행값 p(그 요소가 화면 아래 90% → 위 30% 를 지나는 비율, 고정 장면은 무대 p)의 연속 함수. rAF 한 번에 읽기 · 쓰기, 보간 지연 ≤ 0.3s(`lerp 0.18` — PC 0.6 보다 짧게: 손가락은 바로 따라와야 한다), **transform · opacity 만**.
- 되돌림 규칙: 진입형(1 · 2)은 한 번 켜지면 유지, 스크럽형(3)은 p 가 되돌아가면 같은 값으로 되돌아간다. 어느 쪽도 위로 스크롤할 때 튐이 없다.

**장면별 연출 (qa-10 판정 단위 · 진행 5 지점 = p 0 · .25 · .5 · .75 · 1)**
| 장면 | S · M 연출 | 진행값 구간 · 값 |
|---|---|---|
| hero | 진입: 라벨 → 제목 → 부제 → CTA 가 줄 드러남 순서로(첫 화면 로드 시) · 스크롤: 사진 카드 **scale 1 → 0.94 · translateY 0 → `--seed-dimension-x6`** 로 위로 빠지며 줄어듦(스크럽) · 사진 안 translateY 0 → `--seed-dimension-x4`(시차) | 스크럽 p = 카드 윗변이 화면 위쪽 0% → −60% |
| hero-alert | ▽ **1.9화면**(고정 스크롤 거리 = 0.9 × 100svh, 844 에서 ≈760px · rv-64: 1.2 는 0.2화면 ≈169px 라 세 단계가 한 번 밀면 지나갔다). 무대 p 0~.06 정지 · **.06~.30 사진 scale 1 → 1.06(스크럽)** · **.30~.52 알림 카드 translateY `-x8` → 0 + opacity 0 → 1** · 횟수 「2번째 → 3번째」 시간 기반 롤링(≤ 600ms · p .52 를 지날 때 1회 · 카드가 다 내려온 뒤 읽히게) · **.58~.92 문장 줄 드러남** · .92~1 정지 | 단계 하나가 ≥ 22% p(≥ 170px)를 차지해 한 번 밀어도 한 단계 안에 머문다. 되돌리면 스크럽 값은 되돌아가고 롤링 · 줄 드러남은 유지 |
| background | 진입: 제목 줄 드러남 → 칩 5개 시차 올라옴 → 조각 카드 5장 시차 올라옴(카드 고유 기울기 유지 · translateY `x6` → 0) · 스크럽: 조각 카드 3겹 깊이로 translateY ±`--seed-dimension-x3`(앞겹 크게) | 스크럽 p = 장면이 화면을 지나는 0 → 1 |
| persona | 진입: 사진 카드 올라옴(사진 scale 1.06 → 1) → 라벨 · 인용 · 장면 줄 드러남 · M 은 두 열 동시 시작(시차 d3×0.5) | — |
| problem-gap | **고정 없음**. 시간 구간(1일 → 1주 → 1개월 → 6개월)마다: 구간 라벨 줄 드러남 → 카드가 **쌓임**(카드 한 장씩 translateY `x8` → 0 · rotate ±2° → 본래 기울기 · opacity · 시차 d3×0.5 · 위 카드가 아래 카드 위로 얹힘) · 시간 축 선은 **scaleY 0 → 1 스크럽**(transform-origin 위 · 1개월에서 멈추고 이후 점선) · 「기록이 멈춰요」 줄 드러남 → 6개월 빈 알림 자리 올라옴 → 결론 줄 드러남 | 스크럽(선) p = 축 윗변 화면 80% → 아랫변 화면 40% · 카드는 구간 윗변이 88% 선을 지날 때 |
| problem-effects | 진입: 사진 카드 올라옴 · 스크럽: 사진 translateY ±`--seed-dimension-x4` · scale 1.08 → 1(사진이 화면 가운데에 올 때 1) · 문장은 아래 스크림 위에서 줄 드러남 | 사진마다 p = 카드가 화면을 지나는 0 → 1 |
| solution-steps | ▽ 2.4화면 · 3단계 = 구간 p 0~.33 · .33~.66 · .66~1(각 구간 앞 15% 에 교체). **폰/앱 화면 크로스페이드**(opacity · d6) · 제목 · 설명 교체(이전 줄 translateY 0 → `-x4` · opacity 1 → 0 / 새 줄 translateY `x4` → 0 · opacity 0 → 1 · d6) · **확대 카드**(M6)는 단계 교체 직후 scale .92 → 1 · translateY `x6` → 0 · 시간 d6 enter-expressive · 단계 점 3개: 지금 단계 점이 `--seed-dimension-x5` 폭으로 길어짐(scaleX · 비조작) | 단계 구간 값 위 |
| solution-principles | 진입: 원칙 줄 드러남 → 값 바뀜 카드 올라옴 → 값 롤링(≤ 600ms · 카드가 화면 가운데에 든 순간 1회, 취소선 → 끝값). 세 원칙은 각자 진입 | — |
| solution-records | **가로 스와이프 · 스냅**(M7). 카드 이동에 연동: 가운데 카드 scale 1 · opacity 1, 양옆 scale .94 · opacity .6(스크럽 p = 카드 중심의 화면 가운데에서의 거리) · 진행 바 scaleX · 첫 진입 시 카드 시차 올라옴 | 스크럽 p = 가로 스크롤 위치 |
| value-compare | 진입: 「지금은」 사진 올라옴 → 제목 **단어 교체**(「지금은」 → 「앱이 나오면」 `WordSwap` 시간 기반 d6 · 카드가 화면 가운데에 든 순간 1회) → 후 타일 올라옴(두 칸 비교 타일은 칸마다 시차 d3×0.5) | — |
| value-gains | **위치 스크럽 줄 드러남**: 줄마다 p = 줄이 화면 80% → 50% 선을 지나는 비율 · opacity .16 → 1 · translateY `x4` → 0(blur 없음 — 큰 글자 blur 비용) · 끝나면 최종 값 유지 | 줄 독립 |
| closing | ▽ 1.5화면. p 0~.9 밤 도시 판 scale 1 → 1.08(스크럽) · 핀 켜짐 p 0~.7 순서(opacity · scale .6 → 1) · 메모 카드 p .25 · .45 · .65 에 올라옴 · 4줄 줄 드러남 p .1~.8(위치 스크럽 · blur 없음) · CTA 올라옴 p .85 | 위 값 · 폴백(이미지 실패)은 제자리 |
| footer | 진입 연출 없음(정적) | — |

### M5. L (1024~1279 · 터치 태블릿 가로 포함) 가벼운 변형
- PC 연출 그대로(스크럽 · 3D)이되: 고정 길이 `lengthScreens × 0.75` · WebGL DPR ≤ 1.5 · 동시 컨텍스트 1(`(pointer: coarse)` 이면 solution-steps 폰 3D 는 정지 렌더 크로스페이드로 대체 허용 · closing 은 렌더 이미지만) · 호버 전용 반응 없음(눌림 반응으로 대체) · 낮은 높이(768)에서 무대 내용이 `100svh` 안에 들어오게 글자 · 그림을 `max-height` 로 제한(qa-05).
- L 의 글자는 M2 표 L 열(1024 에서 display 가 3줄로 안 넘어가는지 P5 폭별 확인).

### M6. solution-steps 폰 · 확대 카드 (판독 가능, qa-09)
- **S**: 무대 = 위 `--seed-dimension-x6` 여백 → 단계 점 3 → 제목(`t10`) · 설명(`t5`) → 폰/앱 화면. 폰(`PhoneCrop` 확대 렌더)은 **콘텐츠 폭의 92% 이상**(최대 `calc(var(--seed-dimension-x16) * 5.5)`)이고 **아래 가장자리가 무대 밖으로 흘러도 된다**(폰 높이의 ≤ 22% · qa-01 예외는 이 줄에 적힌 것만). 폰 화면은 단계마다 **핵심 구간만 확대해 보인다**: 1단계 = 영수증 읽은 결과 표(4줄 · 합계), 2단계 = 식당 후보 맨 위 3줄, 3단계 = 홈 화면 알림 배너 + 그 아래 한 줄. 폰 화면 속 글자는 렌더 크기로 **환산 12px 이상**(그보다 작으면 구간을 더 좁혀 확대).
- 폰 밖 **확대 카드**(`AppCard` · 코드 `PopCard`): 폰 화면의 핵심(1단계 영수증 줄 · 2단계 「꿈결국수 42m」 후보 줄 · 3단계 알림 배너 줄)을 폰 **밖으로 끌어낸** 카드로 다시 보인다 — 폰 아래 가장자리에 걸쳐 폰의 다른 글자를 가리지 않고, 카드 글자 `t5`(16px) 이상 · 카드 폭 콘텐츠 폭의 ≥ 80% · 그림자 `--seed-shadow-s3`. S · M 에서는 이 카드가 「폰과 다른 정보」(5.8)가 아니라 **폰 화면 핵심의 확대**다(폰 글자가 작아 읽히지 않는 문제 해결 · 코드 카드 `step-N-popout-*` 키는 그대로 쓴다).
- **M**: 좌(글 열 40% · 단계 목록 3줄 — 지금 단계 `--seed-color-fg-neutral` bold · 지나간 단계 muted · 번호 원 `--seed-dimension-x9`) ║ 우(폰 열 60% · 폰 높이 ≤ `76svh` · 폰 아래 가장자리 흘림 없음) + 글 열 아래단에 확대 카드. 폰 화면 글자 환산 13px 이상.

### M7. solution-records 가로 카드 (스와이프 · 스냅)
- `CardRow` 를 `snap-x` 상태로: 가로 스크롤 컨테이너 `scroll-snap-type: x mandatory` · 카드 `scroll-snap-align: center` · `scroll-padding-inline` = 좌우 여백 · 카드 폭 S 78% · M 46%(다음 카드가 보여 가로로 넘길 수 있음을 알림) · 카드 간격 `--seed-dimension-x4` · 첫 카드 왼쪽 시작선 = 콘텐츠 좌측(`ui-detail:D`). `overscroll-behavior-x: contain` · `touch-action: pan-x pan-y`(세로 스크롤은 그대로 페이지가 받음).
- 카드 수 4 · 순서(기록 목록 → 지도 → 검색 결과 → 장소 상세)는 그대로. 진행 바: 4칸 가로 막대(칸 폭 `--seed-dimension-x6` · 간격 `--seed-dimension-x1` · 지금 칸 `--seed-color-fg-neutral` · 나머지 `--seed-color-stroke-neutral-muted`) — **비조작**(aria-hidden). 컨테이너는 `role="region"` · `tabIndex=0` · 좌우 방향키로 카드 이동(키보드 대체) · 이름 키 `carousel-label`(ux-writer).
- 움직임 줄이기: 스냅 · 스와이프는 유지(움직임이 아니라 조작), 카드 scale · opacity 연동만 끈다(모두 scale 1 · opacity 1) — 정보는 하나도 안 빠진다.
- **구조 영향**: screens.json `solution-records.mobileChange`(「가로 이동 없음 · 세로」)와 다르다 → G2 구조 재승인이 필요할 수 있다(보고에 올림).

### M8. 하단 고정 신청 버튼 (S · M — 6 절 모바일 문장을 대체)
- **나타남**: 첫 화면(hero CTA)을 지난 뒤 — hero CTA 윗변이 화면 위로 나가고 **스크롤 위치 ≥ 1.0 × 100svh** 가 되면 · **보이는 구간(show zone)만**: background · persona · problem-gap · problem-effects · solution-principles · value-compare · value-gains. **숨는 구간**: hero · hero-alert · solution-steps · solution-records · closing(CTA 가 본문에 있음) · footer(signup 은 pc-49 로 제거 — 숨는 구간에서 신청 섹션 항목만 빠짐, pc-52). 구간 판단은 각 장면 `section` 의 IntersectionObserver(윗변이 화면 하단 80% 선 안에 들어오면 그 장면 구간). 메뉴(Dialog)가 열려 있는 동안도 숨김.
- **전환**: 나타남 = translateY `--seed-dimension-x6` → 0 + opacity 0 → 1 · `--seed-duration-d6` · `--seed-timing-function-enter-expressive` / 숨김 = translateY 0 → `x6` + opacity → 0 · `--seed-duration-d6` · `--seed-timing-function-exit`(끝난 뒤 `pointer-events: none` · `tabIndex -1` · `aria-hidden`). 구간이 빠르게 바뀌어도 마지막 상태로 이어진다(끊기지 않음).
- **모양**: `neutralSolid` large(높이 `--seed-dimension-x14`) · S 폭 = 콘텐츠 폭 · **M 폭 `calc(var(--seed-dimension-x16) * 6)`(384) 가운데** · 바닥 여백 `calc(var(--seed-dimension-x3) + env(safe-area-inset-bottom, 0px))` · **전체 높이 = 버튼 x14 + 스크림 x3 + 바닥 x3 = 80 이하**(qa-09 ≤ 80 · 실측 76 · rv-70: 이전 표기 x6 스크림 합 92 는 폐기) · 뒤 스크림(그라데이션)은 높이 `--seed-dimension-x3` 로 줄여 **내용을 덮지 않는다**(기존 52% 높이 그라데이션 폐기) · 그림자 `--seed-shadow-s3`.
- **여백 확보**: show zone 장면의 아래 여백 = `calc(var(--seed-dimension-x14) + var(--seed-dimension-x6))`(80) 이상 — 버튼이 떠 있어도 장면 마지막 줄이 버튼에 가린 채 멈추지 않는다.
- **중복 제거(qa-09)**: 하단 버튼이 나타나면 **상단 내비 신청 버튼은 숨는다**(opacity 1 → 0 · translateY 0 → `-x2` · d6 · 로고 · 메뉴 버튼만 남음). 하단이 숨으면 상단 버튼이 돌아온다. 첫 화면(hero)에서는 hero CTA(주) + 상단 버튼(보조 `neutralWeak`)만. **첫 화면 이후 화면에 보이는 신청 버튼은 언제나 1개**(closing 의 본문 CTA 는 그 자리가 유일).

### M9. 눌림 반응 · 상호작용
- 누를 수 있는 모든 요소(ActionButton · 메뉴 줄 · 링크; 칩 · 배지는 비조작이라 제외): SEED 눌림 규칙을 쓴다 — 요소에 `seed-scale-feedback` 클래스(`@seed-design/css/scale-feedback` 의 `SCALE_FEEDBACK_CLASS_NAME`)를 달면 눌렀을 때 `--seed-feedback-scale`(요소 크기에서 SEED 가 계산)로 줄고 `--seed-duration-pressed-scale`(= d3) · `--seed-timing-function-pressed-scale` 로 움직인다. 이 클래스를 못 다는 Custom 요소만 `transform: scale(.97)` + 같은 두 토큰. SEED 컴포넌트(ActionButton · ResponsiveDialog 등)는 내장이라 따로 쓰지 않는다(초안의 d3/d6 · `easing` 직접 지정은 폐기). 눌림 색은 SEED `pressed` 상태 토큰. 눌림 영역 높이 ≥ `--seed-dimension-x12`(48). 호버 전용 표현 금지(터치).
- 상단 내비: 스크롤이 내려가면 경계선 `--seed-color-stroke-neutral-muted` 가 d6 로 나타남(기존 `scrolled` 상태). 메뉴 시트는 SEED `ResponsiveDialog` 기본 전환.
- 앵커 이동: smooth(움직임 줄이기에서는 auto) · 도착 위치 = 제목이 내비 아래 `--seed-dimension-x4` 에 오는 지점(고정 장면이 없는 곳도 같은 규칙).
- 터치 성능: 스크롤 · 터치 리스너 `passive` · 스크럽은 단일 rAF · `transform` · `opacity` 이외 속성 변경 금지(blur 는 M4-1 진입 한정) · `will-change` 는 지금 움직이는 장면 한 곳 · 화면 밖 장면 그리기 중단(IntersectionObserver) · 이미지 `loading="lazy"`(hero 제외) · 3D 는 S · M 에서 쓰지 않는다(정지 렌더 · 폰 크로스페이드). 목표 55fps 이상(P5 측정, `llm-inferred`).

### M10. 움직임 줄이기 (`prefers-reduced-motion: reduce`) — touch 계열
- 고정(sticky 무대) 해제 · 스크럽 · 줄 드러남 · 올라옴 · 하단 버튼 전환 · 눌림 scale 모두 끄고 **정지 배치**(5.10 과 같은 끝값 · solution-steps 는 단계 3개를 세로로 펼치되 확대 카드 포함). 하단 버튼은 show zone 에서 전환 없이 나타남/사라짐, 눌림은 색만. solution-records 스와이프 · 스냅은 유지. 값 바뀜은 최종값 + 시작값을 함께 보임.

### M11. qa-04 · qa-09 · qa-10 판정 수치 요약
| id | 항목 | 통과 기준 |
|---|---|---|
| qa-09 | 본문 글자 | 계산 크기 S ≥ 16 · M ≥ 18 · 캡션 S ≥ 13 · M ≥ 14 · 12 이하 0 |
| qa-09 | 본문 폭 | M 에서 글 블록 폭 ≤ 36em(≈ 648px) |
| qa-09 | 열 나눔 | M: persona · value-compare · solution-principles · problem-effects(2~3번) · solution-steps 가 M3 표의 열 수 · 카드/사진 가로 점유 ≥ 85%(또는 2단 합 ≥ 90%) |
| qa-09 | 신청 폼 | M 폼 폭 512 가운데(좌우 여백 같음 ±2px) |
| qa-09 | 하단 버튼 | 하단 버튼 전체 높이(스크림 포함) ≤ 80px · 첫 화면(스크롤 < 100svh)에서 숨음 · 숨는 구간 6곳에서 숨음 · 켜진 동안 첫 화면 이후 보이는 신청 버튼 1개 · show zone 장면 마지막 줄 아래 여백 ≥ 80 |
| qa-09 | 폰 판독 | 폰 화면 글자 환산 S ≥ 12px · M ≥ 13px · 확대 카드 글자 ≥ 16px |
| qa-04 | 빈 면 | 연속 빈 세로 구간 ≤ 화면 높이 × 0.4 |
| qa-10 | 장면 연출 | 장면 12개(+폼)마다 p 0 → 1 사이 transform 또는 opacity 가 변하는 요소 ≥ 1 · 변하는 속성은 transform · opacity(진입 blur 제외)뿐 · 고정 장면 길이 ≤ 2.5화면 |
| qa-10 | 튐 없음 | 스크롤 60px 단위 연속 프레임에서 `scrollTop` 변화 = 입력량 ±2px(고정 · 해제 점프 0) · 요소 진행값 한 프레임 변화 ≤ 0.25 · 가로 넘침 0 |
| qa-10 | 눌림 | 버튼 · 메뉴 줄 `:active` 에서 계산 scale < 1(SEED 피드백 값 · Custom 은 .97) + 눌림 전환 시간 = `--seed-duration-pressed-scale`(150ms) + 색 변화 |
| qa-10 | 움직임 줄이기 | 켬 → 위 연출 전부 꺼진 정지 배치 · 정보 동일 |

### M12. SEED 예외 ⑤ (사용자 확인 필요)
토큰이 없는 **연출 비율 상수**: 줄 드러남 시작 opacity .16(5.5 와 같음) · 줄 시차 `d3 × 0.5` · Custom 눌림 scale .97(SEED 요소는 `--seed-feedback-scale`) · 확대 카드 시작 scale .92 · 옆 카드 scale .94 · opacity .6 · 보간 lerp .18 · 시작선 88% · 폭 비율(78% · 46% · 92% · 40% · 60%) · 글 폭 `36em` · 폭 곱(`x16 × 5.5 · 6 · 8 · 11` — SEED 토큰의 곱으로 표기하고 직접 px 는 쓰지 않는다). 색 · 간격 · 글자 크기는 모두 SEED 토큰이다.

### M13. 성능 · 접근성 보강 (검토 라운드 추가)
- **관찰된 문제 대응표(코디네이터 캡처 · 390×844 · 768×1024)**: ① 태블릿 늘린 배치 → M1 · M2 · M3(2단 · 36em · 글자 한 단계 위) ② 하단 고정 버튼이 내용을 가림(모바일 · 태블릿 거의 모든 프레임) → M8(show zone 한정 · 스크림 `x3` · 높이 ≤ 80 · 장면 아래 여백 80 · 상단 신청 버튼 숨김) ③ 폰 목업 글자 판독 불가(solution-steps 1 · 2단계) → M6(핵심 구간 확대 · 환산 12px · 확대 카드 16px) ④ 큰 빈 면 → M2 빈 면 상한 · 점검 대상 ⑤ 「지금은」 줄 흐림 → M2 흐린 글자 대비.
- **rv-63 터치 내비 투명 구간**: S · M 은 스크롤 > 0 이 되는 즉시 내비 scrolled 바탕(`--seed-color-bg-layer-default` + 경계선)을 켠다. 로고 · 보조 버튼이 hero 제목 · CTA 위에 투명하게 겹치는 구간은 두지 않는다(PC 는 투명 → hero 확장 규칙 그대로).
- **rv-65 작은 글자 하한**: M(768~1023)의 캡션 · 배지 · 폼 안내 · closing 메모 · 확대 카드 둘째 줄 = `--seed-font-size-t4`(14) 이상(S 는 t3 13 허용). 12 이하 금지(M11 과 같음).
- **rv-67 한 화면 주 버튼 1개**: 어느 스크롤 위치에서도 화면에 보이는 신청(주) 버튼은 1개 — 첫 화면은 hero CTA(주) + 상단 내비 보조 `neutralWeak`, 이후는 M8 하단 버튼 또는 본문 CTA 중 하나. 보조 버튼은 주 버튼과 같은 바탕색을 쓰지 않는다(`ui-detail:F`).
- **hero-alert 사진 속 폰**은 장식이다(작은 폰 글자는 판독 대상 아님). 알림 문장은 사진 위 알림 카드(S 폭 ≥ 85% · 글자 `t5`+)가 맡는다.
- **터치 3D**: S · M 3D 금지(M9). L(1024~1279)은 `(pointer: coarse)` 이면 3D 대신 정지 렌더 · 그 외 DPR ≤ 1.5. 3D 프레임이 55fps 미만으로 1초 이어지면 정지 렌더로 한 번 강등(되돌리지 않음 · `llm-inferred`). 화면 밖 3D 는 그리기 중단 · 탭이 숨으면(`visibilitychange`) 중단.
- **접근성**: 움직임 줄이기(M10) · 키보드로 모든 조작(가로 카드 방향키 · 메뉴 · 폼) · `:focus-visible` 고리 `--seed-color-stroke-focus-ring`(설치 패키지 확인) · 눌림 영역 높이 ≥ `--seed-dimension-x12`(48) · 연출로 추가된 텍스트(단계 점 · 진행 바)는 `aria-hidden` 또는 스크린 리더 이름(ux-writer 키 3종) · 스크롤 가로채기 없음 · 줄 드러남 중에도 글자는 DOM 에 있어 읽기 순서 그대로.

### content.json 변경 목록 (ux-writer 용 · 2026-11-13)
- `solution-records.default.carousel-label`(새 · 가로 카드 영역 이름 예: 앱 화면 4장, 옆으로 넘겨 보기) — 스크린 리더 · 방향키 안내.
- `solution-records.default.carousel-position`(새 · 예: 「4장 중 {n}번째」) — 스크린 리더용(화면 표시 없음).
- `solution-steps.default.steps-progress-label`(새 · 예: 단계 {n} / 3) — 단계 점의 스크린 리더 이름.
- 기존 키 변경 없음. 확대 카드는 `step-N-popout-*` · 폰 대체 텍스트 `step-N-phone-alt` 를 그대로 쓴다(확대 구간이 바뀌어도 설명이 맞는지 ux-writer 확인).


## 부록 — CTA 앱 링크 전환 (2026-11-29 · G2 재승인 18:43 · pc-48 ~ pc-58 반영)
> 이 부록은 위 문장 중 「신청」 · 「가입 폼」 · 「signup」 을 쓴 모든 곳보다 **우선**한다. 위 본문의 「신청 버튼」은 **앱 열기 버튼**으로 읽는다(주 행동 id `go-signup` → `open-app`). 색 · 단계 · 전환 지점 · 수치 규칙은 그대로.

### L1. 앱 열기 버튼 = 바깥 링크 (`ref:prd` · `usability:예측가능성`)
- 모양: SEED `ActionButton` + `asChild` 로 **`a` 요소**를 감싼다(`ActionButtonProps extends PrimitiveProps` — `node_modules/@seed-design/react-primitive` 의 `asChild` 확인). `href="https://refeat-xi.vercel.app/home"` · `target="_blank"` · `rel="noopener"`. 버튼이 아니라 링크라 키보드 Enter 로 열리고 가운데 클릭 · 길게 눌러 새 탭 열기가 된다(`usability:자유`). variant · size 는 6 절 · M8 그대로(hero · closing `brandSolid` large · 상단 `neutralWeak`/`neutralSolid` small · 모바일 상단 medium · 하단 고정 `neutralSolid` large).
- 바깥 링크 표시: 글자 뒤 **`SuffixIcon`**(`@seed-design/react` export 확인) — 바깥 링크 화살표(↗) 인라인 SVG(`aria-hidden`), 크기 `--seed-dimension-x4`, 글자와 간격 `--seed-dimension-x1`, 색은 버튼 글자색 상속. `@seed-design/react-icon` 은 설치돼 있지 않아 SEED 아이콘 패키지 이름은 쓰지 않고 SEED 컴포넌트 `SuffixIcon` 에 SVG 를 넣는다(Custom 아님 · 기존 `MenuIcon` 과 같은 방식).
- 스크린리더: 링크 안에 `VisuallyHidden`(SEED export 확인) 으로 「새 탭에서 열림」(content.json `common."link.new-tab"`). 버튼 보이는 이름 + 안내가 이어 읽힌다(`usability:정확성`).
- hover · focus · pressed: 6 절 · M9 의 눌림 규칙 그대로(`:active` scale .97 · SEED pressed 색 · focus ring 은 SEED 기본). 상태 id 는 늘리지 않는다(pc-53). 이동은 새 탭이라 이 탭의 포커스 · 스크롤 위치는 바뀌지 않는다.

### L2. 주 버튼 곁 보조 줄 `cta-note` (hero · closing — 새 탭 · 계정 없이도 씀(pc-63 이 「가입 필요」를 대체), `usability:오류예방`)
- 위치: 주 버튼 **바로 아래 한 줄**, 버튼과 간격 `--seed-dimension-x2`, 가운데 정렬은 버튼과 같은 정렬 축.
- 글자 단계: S · M `--seed-font-size-t3-static` · L · PC `--seed-font-size-t4-static`(M2 캡션 단계와 같은 값 · 본문보다 한 단계 아래) · 굵기 regular. **한 줄**(줄바꿈 없음 · 문구는 ux-writer 가 한 줄에 들어오게 쓴다 · `ui-detail:G`).
- 색: hero(밝은 면) `--seed-color-fg-neutral-subtle` · closing(어두운 면) 같은 토큰을 **어두운 모드 값**으로(대비 4.5:1 이상 — P5 measure). 주 버튼보다 눈에 띄지 않는다(강조 하나, `ui-detail:F`). 보조 줄은 조작이 아니다(밑줄 · 테두리 없음, `ui-detail:H`).
- 하단 고정 버튼 · 상단 버튼 곁에는 두지 않는다(버튼 이름 + 새 탭 아이콘으로 충분, 한 화면 보조 문구 하나).

### L3. 모바일 메뉴 시트 (pc-58)
- 시트 안 앱 열기 링크를 누르면 새 탭을 열고 **같은 탭의 시트는 닫는다**(앵커 누름과 같은 닫힘 · 닫힘 모션 M9 그대로). 돌아오면 메뉴가 닫힌 채 보던 위치 · 하단 고정 버튼의 「메뉴 열림 중 숨김」은 풀려 M8 노출 구간 규칙으로 돌아간다.

### L4. 제거된 것과 유지되는 것 (pc-49 · pc-52 · pc-53)
- 제거: signup 화면 · 폼(TextField · Checkbox · 폼용 PageBanner · Callout) · form-* 상태 5개 · app-pending-dialog · privacy-dialog · 푸터 개인정보 링크. 겹침 화면은 `mobile-menu` 1종만(ResponsiveDialog). seed-map · visual-spec 에서 해당 항목을 지웠고 custom-registry 에는 원래 해당 항목이 없다.
- 유지: M8 하단 고정 버튼(show zone 은 그대로 · 숨는 구간에서 신청 섹션 항목만 빠짐) · rv-67 「한 화면 주 버튼 1개」(첫 화면 이후 보이는 앱 열기 버튼 1개 · 보조는 주와 같은 바탕색을 쓰지 않음) · pc-06 변형 규칙(상단 `neutralWeak` ↔ `neutralSolid` · 어두운 장면 다크 모드 뒤집힘).
- 푸터: (2026-12-25 pc-66 이 고침 — 앱 처리방침 링크를 다시 둔다. 라운드 20 부록 R4) 로고 · 서비스 이름 · 문의 이메일. 다이얼로그는 두지 않는다.
- content.json 변경 목록(ux-writer 용): CTA 라벨(앱 열기) · `cta-note`(hero · closing 한 줄) · 「새 탭에서 열림」 스크린리더 문구 · signup · form-* · 다이얼로그 · 푸터 개인정보 문구 키 삭제.

## 부록 — 실제 알림 모양 · 새 링크 · 보호 사실 (2026-12-25 · 라운드 20 · pc-62 ~ pc-70)
시안 2안은 다시 만들지 않는다(방향 A). 장면 순서 · 상태 · 주 행동 · Custom 개수(18)는 그대로다.

### R1. 재방문 알림 = 실제 안드로이드 알림 (pc-69 · 「실제 알림에 맞추기」, pc-42 문장을 대체) — `prd` · `usability:정확성`
- 제목 「꿈결국수」(식당 이름) · 본문 「지난번엔 들기름막국수 · 좋음 · 맛있었어요」 · 보조 글 「재방문 알림」(`hero-alert.default.notify-kind` 새 키) · 앱 마크(그릇) · **사진 없음 · 「3번째」 없음**. 문구는 content.json `notify-place` · `notify-body` · `notify-kind` · `notify-app-name` · `notify-time`.
- 근거: 앱 `android/app/src/main/java/com/refeat/app/notify/NotifyEngine.java`(`setContentTitle` 식당 이름 · `setContentText` · `BigTextStyle` · `setSubText` · 색 `#B93901` · 작은 아이콘 `ic_stat_bowl`) · `src/lib/notify.ts`.
- 모양: 머리줄(작은 앱 마크 · 앱 이름 · 보조 글 · 시각) → 제목 → 본문. 밝은 면 `--seed-color-bg-layer-default` · `--seed-radius-r4` · `--seed-shadow-s3`. 앱 마크 색은 `--seed-color-palette-carrot-800`(라이트 값 #b93901 — 앱 알림 색과 같음, 어두운 장면 안에서도 라이트 값). 글자: 머리줄 t3(M 이상 t4) muted · 제목 t5 bold · 본문 t5.
- 두 곳이 같은 내용: hero-alert 잠금 화면 카드(폰 속 그림 + 폰 밖 코드 카드) · solution-steps ③ 홈 화면 위 배너.
- **방문 횟수 카드(`visit-count` 2번째 → 3번째)는 유지** — 알림이 아니라 앱 기록함 도장(`nth-seal`)이다. 알림 카드 밖 별도 면, 간격 `--seed-dimension-x3` 이상, 앱 마크 · 알림 머리줄을 붙이지 않는다. 부록 M4 의 연출(알림 카드 뒤 1회 롤링)은 그대로.
- **원칙 2 카드 「알림 도착 11:52 · 식당 앞 42m」 는 유지**(알림 문장을 되풀이하지 않는 시각 · 거리 표현. 현재 content 값은 앞에 「테스트 중」이 붙은 꼴 — 그대로 둔다). 11:52 는 hero-alert 잠금 화면 시계, 42m 는 앱 캡처 값.

### R2. 알림 상태 말 (pc-64 · pc-70) — `usability:예측가능성`
- 「안드로이드 앱에서 먼저(비공개 테스트 중) · 웹은 아직」. 「앱 출시 뒤에 만나요」 · 「준비 중」 시점 규칙은 폐기.
- 받는 방법(플레이 스토어 버튼 · 테스터 모집 · 링크)은 이번에 말하지 않는다. 정식 출시 때 스토어 버튼을 더한다. 대상: hero-alert · solution-steps ③ · solution-principles 원칙 2.

### R3. 에셋 (/build 에서 다시 만든다) — `prd` · `usability:일관성`
| 에셋 | 새 모양 |
|---|---|
| `app-capture/notify.webp` (잠금 화면 큰 카드) → `public/assets/app/notify.webp` | R1 의 안드로이드 알림 틀 · 사진 없음 · 큰 「3번째」 없음. `notify-idle.webp`(알림 전 화면)는 그대로 |
| `app-capture/home-alert-banner.webp` (홈 화면 위 배너) → `public/assets/app/home-alert-banner.webp` | 같은 안드로이드 알림 틀의 배너 · **사진 썸네일 없음** |
| `blender/v2/solution-phone-step3-home-banner.webp`(.png) → `public/assets/render/phone-step3.webp` | 위 배너 캡처로 다시 렌더 |
- 파일 이름 · 경로는 그대로(7절 에셋 표 변경 없음). `notify-rated.webp` 는 쓰지 않는 보관 파일.

### R4. 새 요소 (pc-62 · pc-65 · pc-66) — `law:폰 레스토르프 효과` · `usability:사용자 통제`
- **open-demo 보조 링크**(hero · closing 만): SEED `ActionButton` `variant="ghost"` `size="medium"` `asChild` `a` · `color="fg.neutralMuted"` · `fontWeight="medium"` · 글자 밑줄 · 바깥 링크 `SuffixIcon` · 스크린리더 「새 탭에서 열림」 · 새 탭. 바탕 · 테두리 없음이라 주 버튼(`brandSolid` large)보다 약하다. `data-testid` `hero-demo-link` · `closing-demo-link`. **S 순서: 주 버튼 → `cta-note` → 보조 링크**(간격 `--seed-dimension-x2`). M 은 주 버튼과 같은 줄. nav · 메뉴 시트 · 하단 고정 버튼에는 없다. 누르는 영역 44×44 이상(위아래 `--seed-dimension-x0_5` 확장).
- **closing-my-records**: 4줄 문장 아래 · 주 버튼 위. 제목 `Text` t5Bold + SEED `List`(`List.Root` · `Item` · `Content` · `Title`) 3줄, 비조작 · 아이콘 · 자물쇠 없음. 4줄 문장보다 작은 위계, 최대 폭 36em, `data-testid="closing-my-records"`. 고정 무대에 넘치면 고정 거리를 늘리지 않고 일반 흐름으로 내린다(PC 는 낮은 노트북 높이에서 실제 스크롤 확인).
- **footer-policy-link**: 보조 링크와 같은 ghost 링크 모양, `https://refeat-xi.vercel.app/policy-document` 새 탭, `data-testid="footer-policy-link"`, 누르는 영역 44×44 이상. S 는 문의 이메일 아래, M · PC 는 로고 ║ 링크 열.
- SEED 에 링크 전용 부품은 없다(`LinkContent` 는 deprecated — ghost 권장). 새 Custom 없음. 밑줄과 누르는 영역 확장은 SEED 스펙 밖 결정이라 visual-spec `uncataloged` 에 올렸다(사용자 확인).

### content.json (ux-writer)
라운드 20 키(`notify-kind` · `demo-link` · `my-records-*` · `policy-link`)는 이미 들어가 있다. 이 부록으로 더 바꿀 키 없음.
