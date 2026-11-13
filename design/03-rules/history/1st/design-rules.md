---
status: confirmed
seedVersion: 2.6.1
---
# 디자인 규칙 (SSOT)

> 초안이다. (라운드 2 규칙 변경: 브랜드 글자 진한 짝 · SEED 예외 ③ · PageBanner · 캡션 명시 — 재승인 필요) 방향은 사용자가 A(점토 무대)로 골랐다(2026-11-05, direction.md) — 「방향별 차이」 절은 A 로 좁혔다. 나머지는 두 안 공통이다. 값은 SEED 토큰 이름으로 적는다(근거 태그 포함). 컴포넌트 · 토큰 목록은 `seed-inventory.md`.

## 0. 컨셉 (두 안 공통)
- 메인 레퍼런스 = 토스(구조 · 이야기 흐름 · 연출 · 모바일 변환). 토스 브랜드 · 그래픽 · 문구는 쓰지 않는다 (prd §7).
- 이야기 장면: L-01 실사 + 폰(T1~T3) · L-02 점토 조각이 폰으로 모임(L-02) · L-04 마스크 확장 전환 · L-05 고정 2단 + 폰(L-05) · L-03 같은 틀 반복 · L-07 줄별 등장. `ref:toss`
- 한 구간 = 제목 하나 + 시각 하나. 화면 요소는 SEED 먼저, 없으면 custom-registry.json 등록 후에만 쓴다.

## 1. 레이아웃 · 간격
- 콘텐츠 폭: PC 최대 `--layout-content-max-width`(= config `layout.contentMaxWidth` 1280, 근거 `config`) 가운데 정렬. 값은 바꾸지 않고 변수 이름으로만 쓴다(1280px 직접값 금지). 배경 · 실사 카드는 화면 끝까지(full-bleed).
- 좌우 여백(최상위 컨테이너에 한 번만): 모바일 `--seed-dimension-x5`(20) · 태블릿 `--seed-dimension-x8`(32) · PC `--seed-dimension-x10`(40) (prd).
- 구간: 모바일 ≤767 1단 · 태블릿 768~1023 1단(여백 32) · PC ≥1024 2단 배치 · ≥1280 콘텐츠 `--layout-content-max-width` 고정. 전환 지점은 이 값 하나. 고정(sticky) · 3D 연출은 ≥1024 에서만(`ref:toss` 모바일 변환 지도).
- 섹션 사이: 모바일 `--seed-dimension-x16` · PC `--seed-dimension-x16` × 1.5. 섹션 헤더 ↔ 내용 `--seed-dimension-x4`~`x12` (`ui-detail:C`).
- 카드 안: 시각 ↔ 메타 `--seed-dimension-x2`~`x3` · 제목 ↔ 설명 `--seed-dimension-x1`~`x1_5` (`ui-detail:B`).
- 모바일 변환(prd §4): 히어로 문구 → CTA → 목업 순서, CTA 가 390×844 첫 화면 안 · 배경 세로 목록 · 페르소나 세로 2장(가로 스와이프 없음) · 문제 도식 세로 · 솔루션 단계별 세로(번호 → 설명 → 목업) · 가치 세로(가로 넘김 없음).

## 2. 타이포 (위계 `ui-detail:A`)
- display(히어로): 모바일 `--seed-font-size-t11-static` · 태블릿(768~1279) `--seed-font-size-t14-static` · PC(≥1280) **값 하나 64px · 줄 간격 80px**. bold · 두 줄 이내.
  - **SEED 예외 ① (사용자 승인 2026-11-05 · 시안 검수 찬성)**: 64px 는 SEED 최대 글자 크기(t14 48px) 밖이다. 곱셈식(t14 × 1.35)은 쓰지 않고 값 하나로 고정한다. 이유: 5초 테스트용 큰 제목 위계(`ref:toss` · `ui-detail:A`)이고 주황 CTA 가 가장 센 조작 요소로 남는다(`ui-detail:F`). 구현에서는 한 곳(`--hero-display-size` · `--hero-display-leading`)에만 정의하고 lint-tokens 예외로 적는다. 조건: 1024~1279 폭에서 세 줄로 넘어가지 않는지 P5 에서 폭별로 본다(`ui-detail:G`).
- 섹션 제목 h2: t10 → t12 → t13(static). 소제목 h3: t7 → t8. 리드 t5 → t7 · 본문 최소 t5(16px, prd). 캡션 t3 · 보조 색 `--seed-color-fg-neutral-muted`(3순위도 대비 4.5:1 이상).
  - 캡션 t3(13px)은 보조 안내(버튼 아래 안내 · 페르소나 장면 · 메타)용으로 그대로 둔다 — 본문 최소 t5(16px)와 별개다 (사용자 결정 2026-11-05, rv-11 · `prd`).
  - **배지 글자 크기 (rv-20 · `ui-detail:A` · `prd`)**: 배지 · 칩 · 단계 번호 · 라벨 배지(페르소나 유형 배지 · 솔루션 「가장 가까워요」 · 「기록 1개」 등)의 글자는 `--seed-font-size-t3-static`(13px) 이상이다. 12px 이하 금지. SEED `Chip` 은 기본 t4(14px)라 그대로 충족한다. SEED `Badge` 는 기본 최대 t2(12px)라 라벨 글자 크기만 `--seed-font-size-t3-static` 으로 맞춘다(바탕 · 색 · 모서리 · 높이 규칙은 그대로, 새 토큰 · 새 SEED 예외 없음 — 토큰은 위 t3 하나). 구현은 한 곳(Badge 라벨 클래스)에서만 하고, 글자색은 §3 브랜드 글자 짝(carrot-800)을 따른다. 대비 · 크기는 P5 에서 `measure` 로 재확인.
- 한국어는 단어 단위 줄바꿈(`word-break: keep-all`). 마지막 한두 글자만 넘기면 폭 · 배치를 먼저 조정 (`ui-detail:G`). 짧은 칩 · 배지는 한 줄.
- 헤드라인 등장은 한 가지 방식만 쓴다(A: 정지 · 줄별은 L-07 만 / B: 페이드). 모바일은 등장 없이 전체 노출 (`ref:toss` mot-14).

## 3. 색
- **브랜드 글자 = 진한 짝 (rv-08 · `usability:이해가능성`)**: 크림 면(`--seed-color-palette-carrot-100/200`) 위의 주황 글자(알약 문구 · 유형 배지 · 강조어)는 `--seed-color-fg-brand`(carrot-700, 3.64:1) 대신 `--seed-color-palette-carrot-800` 을 쓴다. carrot-800 은 carrot-100 위 5.25:1 · carrot-200 위 4.88:1 (SEED 팔레트 값 #b93901 로 계산, P5 에서 `measure` 재확인). 배지·알약은 면이 `brand-weak` 계열이어도 글자는 같은 짝.
- **SEED 예외 ③ 주 버튼 바탕 (사용자 결정 2026-11-05, rv-09)**: brandSolid 기본 바탕(`--seed-color-bg-brand-solid` = carrot-600, 흰 글자 2.94:1)은 접근성 · PRD 성공 기준의 읽기 대비에 못 미친다. 주 버튼(ActionButton `brandSolid`) 바탕만 한 단계 진한 주황으로 바꾼다. 브랜드 색감(주황)은 유지, 글자는 `--seed-color-fg-brand-contrast` 가 아닌 기본 흰색(`--seed-color-palette-static-white`) 그대로.
  | 상태 | 바탕 | 흰 글자 대비 |
  |---|---|---|
  | 기본 | `--seed-color-palette-carrot-800` | 5.76:1 |
  | hover · pressed | `--seed-color-palette-carrot-900` | 8.90:1 |
  구현은 한 곳(brandSolid 주 버튼 클래스 · 변수 덮어쓰기)에서만 하고 lint-tokens 예외로 적는다. 다른 요소의 `--seed-color-bg-brand-solid` 사용(예: 활성 표시)은 그대로.
- 주 행동 = `--seed-color-bg-brand-solid`(ActionButton brandSolid). 한 화면에 같은 행동 버튼이 여럿 보이면 주 모양은 하나 (`ui-detail:F`).
- pc-06: 모바일 상단 신청 버튼 = neutralWeak(보조) 고정, 하단 고정 버튼 = brandSolid(주). PC 내비 버튼 = 히어로 안 neutralWeak · 히어로를 지나면 brandSolid(그 화면 유일한 신청 버튼).
- 면: A = `--seed-color-palette-carrot-100/200`(크림) + `--seed-color-bg-layer-default` / B = `--seed-color-palette-gray-1000`(저녁) + `--seed-color-palette-carrot-900/1000`(따뜻한 빛) → 솔루션 `--seed-color-palette-gray-100`. 어두운 면 글자 `--seed-color-palette-gray-00` · 보조 `--seed-color-palette-static-white-alpha-700`.
- 섹션 사이 이음 = 세로 그라데이션(`ref:toss` vis-08, 모바일 유지).
- **어두운 면 묶음 — SEED 예외 ② (사용자 승인 2026-11-05 · 시안 검수 찬성)**: SEED 의미 토큰이 light-only 라 어두운 면(L-04 문제 구간)의 바탕은 `--seed-color-palette-gray-1000` 을 직접 지정한다. 어두운 면 위의 것은 아래 짝 토큰만 쓴다(한 묶음, 다른 조합 금지). 대비 4.5:1 은 P5 에서 `measure` 로 잰다.
  | 요소 | 토큰 |
  |---|---|
  | 면 | `--seed-color-palette-gray-1000` |
  | 글자(제목 · 본문) | `--seed-color-palette-gray-00` |
  | 보조 글자 · 내비 링크 | `--seed-color-palette-static-white-alpha-700` |
  | 구분선 · 내비 아래 선 | `--seed-color-palette-static-white-alpha-200` |
  | 내비 활성 링크 바탕 | `--seed-color-palette-static-white-alpha-200` + 글자 `--seed-color-palette-gray-00` |
  | 주 버튼(하단 고정 · 본문 CTA) | ActionButton `brandSolid` 그대로(화면에서 가장 센 대비는 이것 하나) |
  | 보조 버튼(상단 내비, 어두운 면) | 바탕 `--seed-color-palette-static-white-alpha-200` · 글자 `--seed-color-palette-gray-00` (흰 면으로 반전하지 않는다 — pv-03) |
  | 아이콘 버튼(메뉴) | 글자 `--seed-color-palette-gray-00` · 바탕 없음 |
  | 하단 고정 버튼 바탕 그라데이션 | `--seed-color-palette-gray-1000` → 투명 |
- 실사 위에는 글자를 올리지 않는다. 문구는 크림 면(`--seed-color-palette-carrot-100`)이나 어두운 면 위에만 둔다 — 히어로 실사는 둥근 카드 안에서 폰 · 점토와만 겹친다(4.5:1 보장).
- 정보성 요소(칩 · 배지 · 메타)는 버튼처럼 보이지 않게: 테두리 · 그림자 · 눌림 표현 없음 (`ui-detail:H`). 검정 채움 알약 금지 — 「기록 1개」 같은 라벨은 SEED `Badge`(brand weak)로 둔다(pv-08).
- 내비의 메뉴 버튼은 모바일 · 태블릿(≤1023)에서만 보인다. PC(≥1024)는 앵커 5개 + 신청 버튼(pv-13).

## 4. 모서리 · 그림자
- 카드 `--seed-radius-r4`~`r6`, 실사 카드 r6, 칩 · 알약 `--seed-radius-full`. 그림자 `--seed-shadow-s1`~`s3`(떠 있는 카드만).

## 5. 모션 · 3D
- three.js 허용(사용자 지정). 3D 폰 · 점토 오브젝트는 Custom `PhoneMockup3D` · `ClayObject`, 스크롤 고정은 `StickyScene` (custom-registry). 모션 시간 `--seed-duration-d3`~`d6` · 곡선 `--seed-timing-function-enter`.
- 공통 대체 규칙(ux-precheck pc-09 · flows.md): 이미지 로딩 실패 · three.js 장면 실패(WebGL 미지원 · 오류) · `prefers-reduced-motion` 이면 같은 자리의 정적 이미지 또는 틀 + 문구로 대신하고 레이아웃이 무너지지 않는다. 움직임 줄이기에서는 끝 상태를 바로 보여 준다(글 · 정보는 그대로).
- 첫 화면은 정지 이미지 먼저(5초 테스트를 해치지 않게). 모바일은 3D 폰 · 고정 연출을 끄고 정지 목업(`ref:toss` 080 · 081).
- 3D 점토 에셋 스타일: 무광 점토 · 둥근 형태 · 테두리 없음 · 투명 배경(`design/assets-src/3D icon reference/`). 앱 화면 목업 · 음식 사진은 프로젝트 공급 에셋만(`../Gourmet Log/` 사진 · 캡처).
- **에셋 분담 (원본은 `design/assets-src/{claude,codex,blender}/`, 폴더별 `index.md` 에 파일마다 기록)**:
  | 종류 | 만드는 도구 | 폴더 |
  |---|---|---|
  | 2D 그래픽 · 아이콘 · 도식(SVG) | Claude | `claude/` |
  | 3D 아이콘(점토) · 실사(식사 장면 · 식당 앞) | GPT / Codex | `codex/` |
  | 고퀄 3D 모델 · 모션(`.glb` · `.blend` · 렌더) | Blender | `blender/` |
- 에셋 연결: 히어로 바탕 `codex/l01-dining-scene-{wide,tall}.webp`(PC · 모바일) · 3D 폰 `blender/l01-phone-mockup.glb`(시안은 정지 렌더 `l01-phone-tilt-render.webp`) · L-02 조각 `blender/l02-{photo,sms,bookmark,mappin,receipt}-clay.glb`(시안은 `-render.webp`) · 페르소나 `codex/l03-persona-{repeat,explore}-clay.webp` · L-04 도식 `claude/l04-timegap-diagram-{horizontal,vertical}.svg`(글자 없음 — 라벨은 content.json) · L-04→L-05 전환 안쪽 `codex/l05-revisit-storefront.webp`. 구현은 `.glb` + three.js 로 교체하고 정지 렌더는 대체(WebGL 실패 · 움직임 줄이기 · 모바일)로 남긴다.
- 해상도: 실사 · 3D 렌더는 표시 크기의 2배 이상으로 쓴다(흐리게 줄이지 않는다). 앱 화면 텍스처도 표시 크기의 2배 캡처를 쓴다(pv-16).
- 3D 폰 위 · 둘레 요소(점토 조각 · 튀어나온 카드)는 폰 화면의 글자 영역을 가리지 않는 자리에 둔다. 조각 궤도는 폰 테두리 바깥, 정지 대표 상태는 「다 모인 끝 상태」(pv-07 · 11).

## 6. 상태 표현
- hero · solution `image-missing`: 폰 목업 자리를 같은 크기의 틀 + 문구로 대신(SafeImg 방식), 주 행동 유지. pc-09 에 따라 L-02 · L-03 · L-04 · L-06 의 실사 · 3D 도 같은 대체 규칙을 쓰며, 계약에 상태를 더할지는 사용자 결정(보고).
- signup: form-invalid(칸 아래 안내 두 개) · form-submitting(불러오는 중 · 다시 누르기 막음) · form-success(폼 자리 완료 안내) · form-duplicate(안내 + 「다른 이메일로 신청」) · form-error(원인 없이 다시 시도 안내). 4분기(`ui-detail:E`)는 screens.json 계약이 대신한다.

## 7. Custom 사용 규칙
- SEED 조합으로 되면 Custom 을 만들지 않는다. Custom 은 `custom-registry.json` 의 12개만(`LogoLockup` · `ScenePhoto` · `PhoneMockup3D` · `ClayObject` · `StickyScene` · `StepList` · `PopoutCard` · `MaskExpandScene` · `TimeGapDiagram` · `PersonaCard` · `ValueTile` · `BeforeAfterPair`). 새로 필요하면 등록 먼저.
- Custom 안의 색 · 간격 · 모서리는 SEED 토큰만. 직접값 금지.

## 8. 선택된 방향 — A 「점토 무대」 (사용자 선택 2026-11-05)
- 톤: 밝은 크림(`--seed-color-palette-carrot-100/200`) · 3D 비중 높음(폰 + 점토 조각이 폰 둘레에 모임) · 실사는 히어로 둥근 카드 한 장 + 폰 속 · 튀어나온 카드 · 연출 강함(고정 장면 · 부유).
- 히어로: 왼쪽 문구 + CTA(크림 면) · 오른쪽 실사 둥근 카드(r6) 위 Blender 폰 렌더 + 점토 악센트 2개 + 튀어나온 기록 카드 1개. 모바일은 문구 → CTA → 실사 카드(tall) + 폰.
- B 안(저녁 식탁)은 채택하지 않았다. B 코드는 시안 기록으로만 남는다.
