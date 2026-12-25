해결됨 — 라운드 21 PASS

# fix-list · 라운드 20 (2차 리디자인 · 앱 최신 업데이트 반영 재검수 — 이 변경의 수정 1라운드째, 최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-80 | solution-steps.default | Major | 1280×609(1280×720 노트북) 고정 장면에서 3단계 설명 셋째 줄 「아직 없어요」와 폰 아래 「알림 화면은 예시예요…」가 진행 0 ~ 1 내내 창 밖 — 높이 ≤ 640 대에서 왼쪽 열 위 여백 · 제목 크기 · 단계 간격을 줄이거나 비활성 단계 설명을 접어 활성 설명 전체 · 예시 표시가 창 안에 들게. 1280×609 · 1366×657 진행 5 지점 프레임을 build-log 에 | prototype-builder | usability:가시성 · ui-detail:M · prd |
| 2 | rv-81 | solution-steps.default | Minor | 정식 캡처 solution-steps--default@mobile.png 가 흰 면만 찍힘 — 정적 배치 · 이미지 해독 뒤 찍히게 캡처 대기를 확인하고 다시 캡처 | prototype-builder | usability:정확성 · prd |
| 3 | rv-79 | hero-alert.default | Minor | desktop 정적 배치(움직임 줄이기) 알림 카드 머리줄이 두 줄 · 「· 지금」으로 시작 — 카드 최소 폭을 머리줄 한 줄 폭 이상으로 넓히거나 머리줄 nowrap (문구 그대로) | prototype-builder | ui-detail:G · usability:일관성 · prd |

- 남은 open 지적(review.json 에만): rv-82(Minor — touch 360 · 390 hero-alert 설명 마지막 줄이 고정 중 창 밖 · 360 알림 카드 윗변이 내비 아래) · rv-83(Minor — closing 「내 기록은 내 것」만 왼쪽 맞춤).
- 라운드 19 까지의 지적 rv-01 ~ rv-78 은 모두 resolved (이번 라운드 재발 없음).
