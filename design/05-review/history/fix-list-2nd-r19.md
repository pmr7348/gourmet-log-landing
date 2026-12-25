해결됨 — 라운드 19 PASS (rv-78 해결 · 미해결 Critical/Major/Minor 0)
해결됨 — 라운드 18 PASS (rv-73 · rv-75 · rv-76 · rv-77 해결 · 미해결 Critical/Major 0 · 남은 open 은 Minor rv-78 하나 — review.json 에만)
해결됨 — 라운드 17 PASS (rv-72 · rv-74 해결 · rv-73 일부 해결 · 미해결 Critical/Major 0 · 남은 open 은 Minor rv-73 · rv-75 · rv-76 · rv-77 — review.json 에만)
해결됨 — 라운드 16 PASS (CTA 앱 링크 전환 재검수 · 미해결 Critical/Major 0 · 남은 open 은 Minor rv-72 · rv-73 · rv-74 — review.json 에만)
해결됨 — 라운드 15 PASS (rv-71 · rv-61 · rv-70 해결 · 남은 open 은 Minor rv-72 하나 — review.json 에만)

# fix-list · 라운드 14 (2차 리디자인 · 모바일 · 태블릿 품질 · 모션 라운드 — 검수 한도 초과 · 사용자 결정 라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-71 | solution-steps.default | Major | 3단계 폰 확대의 원점 · 배율을 폰 화면 안에서 다시 잡아 배너 카드 좌우 끝(둥근 모서리 · 썸네일)과 아이콘 열이 잘리지 않고, 폰 화면 아래쪽이 검게 비지 않게 한다 (M6 「배너 + 그 아래 한 줄」 · M 은 라운드 13 배율 유지도 가능). 360 · 390 · 768 solution 진행 .75 · 1 에서 검은 빈 면 · 좌우 잘림 0 확인 · 768 2단계 아래 검은 띠도 함께 | prototype-builder | ui-detail:M · usability:가시성 · pyramid-4 |
| 2 | rv-61 | hero-alert.default | Minor | 정적 배치 desktop 알림 카드 문장을 splitDot 처리하거나 카드 폭을 한 줄 폭으로 — 「·」 줄 끝 매달림 없애기 (문구 그대로) | prototype-builder | ui-detail:G · usability:이해가능성 |
| 3 | rv-70 | nav-mobile.scrolled | Minor | design-rules 부록 M8 스크림 높이 표기를 --seed-dimension-x3 으로 정정 (화면 변경 없음) | rules-builder | usability:일반화 가능성 |

- 라운드 13 fix-list(rv-63 · rv-64 · rv-65)와 남은 Minor rv-66 ~ rv-69 는 라운드 14 에서 모두 해결.
- 남은 open 지적: 위 3건이 전부.
