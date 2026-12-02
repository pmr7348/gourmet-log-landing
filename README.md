# 먹었지 (Refeat) — 서비스 소개 랜딩페이지

> 그 식당 앞에서 앱을 열면, 지난번 메뉴부터 보여줘요

사진과 영수증만 올리면 먹은 기록이 남고, 다시 간 식당에서 지난번 메뉴와 평가를 떠올리게 해 주는 미식 기록 앱 **「먹었지」** 의 소개 랜딩페이지입니다.
스크롤에 맞춰 장면이 이어지는 12개 장면 구성으로, PC · 태블릿 · 모바일을 각각 따로 설계했습니다.

- **랜딩페이지:** https://gourmet-log-landing.vercel.app
- **앱 서비스(웹 앱 · 가입 필요):** https://refeat-xi.vercel.app/home

| PC | 모바일 |
|---|---|
| <img src="docs/readme/pc-hero.jpg" alt="PC 첫 화면 — 들기름막국수 사진과 제목, 먹었지 써보기 버튼" width="520"> | <img src="docs/readme/mobile-hero.jpg" alt="모바일 첫 화면" width="200"> |
| <img src="docs/readme/pc-solution.jpg" alt="PC 솔루션 장면 — 3단계 설명과 3D 폰 속 식당 정하기 화면" width="520"> | <img src="docs/readme/mobile-solution.jpg" alt="모바일 솔루션 장면 — 3단계 폰 화면" width="200"> |
| <img src="docs/readme/pc-closing.jpg" alt="PC 마지막 장면 — 밤의 도시 지도 위 기록 핀과 마지막 문장" width="520"> | <img src="docs/readme/mobile-closing.jpg" alt="모바일 마지막 장면과 푸터" width="200"> |

---

## 이야기 구성

방문자가 품는 질문 하나에 장면 하나가 답하는 순서로 짰습니다.

| # | 질문 | 장면 |
|---|---|---|
| 1–2 | 이게 뭐지? | 히어로 · 식당 앞에서 먼저 알려주는 알림(준비 중) 예시 |
| 3 | 왜 만들었지? | 흩어진 기록 조각(사진첩 · 영수증 · 메모) |
| 4 | 누구 얘기지? | 두 사람, 두 순간 (반복 방문형 · 탐색 기록형) |
| 5–6 | 그게 왜 문제지? | 수고는 지금 들고, 쓸모는 한참 뒤에 온다 |
| 7–9 | 어떻게 풀었지? | 올리기 → 식당 한 번 누르기 → 다시 가면 보이기 · 원칙 3개 · 쌓인 기록 |
| 10–11 | 나한테 뭐가 남지? | 페르소나별 전후 비교 · 남는 것 4가지 |
| 12 | 마지막 한 줄 | 밤의 내 지도 — 나만 보는 솔직한 기록 |

## 어떻게 만들었나

직접 설계한 AI 에이전트 디자인 파이프라인(my-design-harness)으로 진행했습니다. 레퍼런스 분석 · 구조 · 규칙 · 문구 · 구현 · 검수를 역할별 에이전트가 나눠 맡고, 이 프로젝트의 회고 기록([`retro.md`](design/05-review/retro.md))이 파이프라인을 고치는 근거가 됩니다.
단계마다 **스크립트 게이트**를 통과해야 다음 단계로 넘어가고, 구조 · 방향 · 최종 세 지점은 **사람이 직접 승인**해야 합니다.

```
P0 PRD 점검 → P1 레퍼런스 분석 → P2 화면 구조 ─👤G2→ P3 방향 · 규칙 · 문구 ─👤G3→ P4 구현 → P5 UX 검수 ─👤G5→ 배포
```

| 단계 | 하는 일 | 산출물 |
|---|---|---|
| P0 · PRD | 목표 · 대상 · 범위 · 성공 기준 점검 | [`PRD.md`](PRD.md) · [`design/00-prd/`](design/00-prd/) |
| P1 · 레퍼런스 | 경쟁 앱 · 레퍼런스 사이트 패턴 분석 (메인 레퍼런스: 토스의 스크롤 연출 원리) | [`analysis.md`](design/01-research/analysis.md) · [`competitors.md`](design/01-research/competitors.md) |
| P2 · 구조 | 화면 15개 × 상태 계약, 핵심 시나리오, UX 사전 점검 | [`screens.json`](design/02-structure/screens.json) · [`flows.md`](design/02-structure/flows.md) · [`ux-precheck.md`](design/02-structure/ux-precheck.md) |
| P3 · 방향 · 규칙 | 대표 화면 2안 비교 → 선택, 디자인 규칙(단일 기준 문서), SEED 컴포넌트 매핑, 화면 문구 | [`direction.md`](design/03-rules/direction.md) · [`design-rules.md`](design/03-rules/design-rules.md) · [`seed-map.json`](design/03-rules/seed-map.json) · [`content.json`](design/03-rules/content.json) |
| P4 · 구현 | 모든 화면 × 상태를 주소(`?state=`)로 열 수 있는 코드 프로토타입 · 캡처 | [`src/`](src/) · [`build-log.md`](design/04-build/build-log.md) |
| P5 · 검수 | 캡처를 한 장씩 보고 위계 · 가독성 · 밀도 · 일관성 · 사용성 · 라이팅 1~5점 판정, 수정 목록 | [`review.json`](design/05-review/review.json) · [`retro.md`](design/05-review/retro.md) |

**운영 원칙 몇 가지**

- **코드가 정본** — 화면의 최종 상태는 `src/` 에 있고, 디자인 파일은 코드에서 캡처한 기록입니다.
- **문구는 코드에 직접 쓰지 않음** — 모든 화면 문구는 [`content.json`](design/03-rules/content.json) 키로만 불러오고, 린트가 코드 속 한글 문구를 막습니다.
- **수치는 측정값으로** — 글자 크기 · 간격 · 대비 판정은 측정 스크립트 결과([`evidence/`](design/04-build/evidence/))만 증거로 씁니다.
- **승인 기록이 남음** — 사람의 승인은 산출물 해시와 함께 [`approvals.json`](design/approvals.json) 에 쌓이고, 승인 뒤 산출물이 바뀌면 게이트가 다시 막습니다.
- **고정 점검 항목** — 운영 빌드 실제 스크롤 · 낮은 노트북 높이 · 모바일 · 태블릿 배치 · 터치 모션을 매 검수에 확인합니다 ([`audit-checks.project.md`](design/rules/audit-checks.project.md)).

**진행 기록**

- 최종 검수 19라운드 · 마지막 판정 PASS (미해결 지적 0) · 점수 위계 4 · 가독성 4 · 밀도 4 · 일관성 4 · 사용성 4 · 라이팅 4
- 사람 승인 37회 (구조 10 · 방향 17 · 최종 10) — 출시 알림 신청 폼에서 앱 바로가기로 전환하는 등 방향이 바뀔 때마다 다시 승인
- 랜딩 문구는 실제 앱 기능과 대조해, 지금 되는 기능과 준비 중인 기능(재방문 푸시 알림)을 나눠 씁니다

## 기술 스택

| 구분 | 사용 |
|---|---|
| 프레임워크 | React 19 · TypeScript · Vite |
| 디자인 시스템 | 당근 SEED (`@seed-design/react` · `@seed-design/css`) |
| 모션 | GSAP ScrollTrigger (고정 장면 스크럽) · CSS 3D · three.js (솔루션 장면 3D 폰) |
| 3D · 이미지 | Blender 렌더(폰 · 밤의 도시) · 가상 식당 데이터로 찍은 앱 화면 · 생성 이미지 |
| 개발용 데이터 | msw (화면 상태별 시나리오) |
| 품질 | ESLint · Playwright 캡처 · 토큰 · 문구 린트 |
| 배포 | Vercel (정적 사이트) |

반응형 기준: 모바일 360–767 · 태블릿 768–1023 · PC 1024 이상 (+ 터치 기기 전용 모션). `prefers-reduced-motion` 이면 움직임 없는 정적 배치로 보여 줍니다.

## 실행

```bash
npm install
npm run dev       # 개발 서버
npm run build     # 타입 검사 + 운영 빌드 (dist/)
npm run preview   # 운영 빌드 미리 보기
```

개발 서버에서는 `?state=<상태 id>` 주소로 화면별 상태를 열 수 있습니다 (목록: [`design/04-build/routes.json`](design/04-build/routes.json)).

## 보안 메모

- 이 저장소에는 API 키 · 토큰 · 환경 변수 값이 없습니다. 지금 랜딩은 데이터를 받지 않는 정적 사이트입니다.
- 비밀값이 필요해지면 코드에 넣지 않고 Vercel 환경 변수나 GitHub Secrets 에만 둡니다. `.env*` · `.vercel` 은 [`.gitignore`](.gitignore) 로 제외합니다.
- 경쟁 앱 캡처 · 원본 레퍼런스 이미지 · 3D 원본 파일은 저작권 · 용량 때문에 저장소에 올리지 않았습니다.

---

© 2026 Refeat
