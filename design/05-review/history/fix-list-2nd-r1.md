# fix-list · 라운드 1 (2차 리디자인 · 최대 3라운드)

> 1차 랜딩 fix-list(라운드 2 · 라운드 3 PASS 로 해결)는 history/fix-list-1st-r2.md 에 보관.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-01 | problem-effects.default (실제 페이지 전체) | Critical | 끝까지 스크롤해도 lazy 이미지가 로드되지 않는다 — desktop 1440 에서 42장 중 16장(background 조각 4 · persona 2 · problem-effects ②③ · solution-records 4 · value-compare 4), mobile 390 에서 14장(problem-effects 3 · solution-steps 폰 3 · solution-records 4 · value-compare 4). 장면 이미지는 lazy 를 빼거나 장면 진입 전에 직접 src 를 넣어 decode 하고, 높이 0~4px 로 접히는 이미지는 width/height · aspect-ratio 로 자리를 먼저 잡는다. 고친 뒤 1440 · 1024 · 768 · 390 에서 휠 스크롤 후 미로드 0 을 build-log 에 남긴다 | prototype-builder | pyramid-2 · prd · usability:정확성 |
| 2 | rv-02 | solution-steps.default (desktop 실제 스크롤 3D 폰) | Major | ① 화면 위 약 1/5 검정 띠(아일랜드 UV 띠) → 앱 배경색 + 상태바로 채움 ② 측면이 흰 판지처럼 보임 → PMREM + RoomEnvironment 환경맵 ③ 떠 있는 측면 버튼 · 아랫모서리 회색 쐐기 → 메쉬 수정 ④ 흐린 화면 글자 → 텍스처 colorSpace SRGB · anisotropy 최대 · 해상도 상향 ⑤ 단계 전환 중 두 화면 · 두 카드가 겹쳐 보임 → 이전이 사라진 뒤 다음이 나오게 구간 분리 · 카드가 화면 끝에서 잘리지 않게 · 내용 없는 주황 테두리 카드 제거 ⑥ 기울기를 줄여 화면 글자가 읽히게. 진행값 0.3 · 0.55 · 0.8 프레임을 build-log 에 | prototype-builder | prd · usability:이해가능성 · ui-detail:A |
| 3 | rv-04 | persona.default | Major | 두 카드 사진을 가로 구도 design/assets-src/codex/persona-repeat-photo-wide.webp · persona-explore-photo-wide.webp 로 교체하고, desktop 카드 비율 · object-position 을 맞춰 사람 · 폰 · 그릇이 모두 카드 안에 들게 한다(반복 방문형 뒤통수만 보이는 크롭 해소). mobile 도 같은 사진. 교체 뒤 alt 는 rv-08(ux-writer) | prototype-builder | prd · usability:이해가능성 · ui-detail:M |

- 남은 open 지적은 review.json 에 두고 다음 라운드로 넘긴다. 이번 라운드에 함께 고치면 좋은 prototype-builder 몫: rv-06(problem-gap 입력 칸 글자 겹침 · Major) · rv-07(solution-principles 시작/끝값 중복 · Major) · rv-09(hero-alert '전' 폰 검정 화면 · Major) · rv-11(hero 대체 상태 제목 대비 · Major) · Minor rv-10 · 12 · 14 · 15 · 16 · 17 · 18 · 20 · 21 · 22.
- 에셋 · 규칙 변경이 필요한 Major(사용자 재승인 대상): rv-03(value-compare 전 사진 · problem-effects ② 가 장면 문장을 그리지 않음 — 새 사진 생성은 코디네이터) · rv-05(background 조각이 solution-records 와 같은 지도 · 영수증 · 사진을 다시 씀) → rules-builder. 문구: rv-08(alt 와 사진 불일치) → ux-writer(사진 확정 뒤).
