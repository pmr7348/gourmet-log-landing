# fix-list · 라운드 13 (2차 리디자인 · 모바일 · 태블릿 품질 · 모션 라운드 — 검수 한도 초과 · 사용자 결정 라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-63 | hero.default | Major | 터치 모드(S · M)에서 스크롤이 0 을 넘으면 곧바로 내비 scrolled 바탕을 켜서, 스크롤을 시작할 때 로고 · 보조 버튼이 hero 제목 · 본문 CTA 위에 투명하게 겹치지 않게 한다 (390 · 360 · 768 hero 진행 .25 · .5 · .75 확인 · PC 는 그대로) | prototype-builder | ui-detail:A · usability:예측가능성 · law:피츠의 법칙 |
| 2 | rv-64 | hero-alert.default | Minor | S · M hero-alert 고정 길이를 1.2 → 1.8~2.0화면으로 늘리고 사진 · 알림 카드 · 문장 세 박자를 그 안에 고르게 나눈다 (규칙 M3 · M4 · screens.json 표기 변경 → 반영) | rules-builder → prototype-builder | pyramid-4 · ref:toss · usability:변화제시성 |
| 3 | rv-65 | signup.default | Minor | M(768~1023)의 캡션 · 배지 · 폼 안내 · closing 메모 · 확대 카드 둘째 줄을 t3(13) → t4(14) 로 (S 는 그대로) | prototype-builder | ui-detail:A · prd |

- 남은 open 지적(review.json 에만): rv-61 · rv-66 · rv-67 · rv-68 · rv-69 · rv-70 (모두 Minor)
