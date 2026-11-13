해결됨 — 라운드 5 PASS
해결됨 — 라운드 4 PASS
해결됨 — 라운드 3 PASS

# fix-list · 라운드 2 (2차 리디자인 · 최대 3라운드)

> 라운드 1 fix-list(rv-01 · rv-02 · rv-04 — 이번 라운드에 모두 해결)는 history/fix-list-2nd-r1.md 에 보관.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-30 | value-compare.default (정적 배치 — mobile 390 · 768 · 움직임 줄이기) | Major | 같은 「지금은」 사진(꺼진 폰 · 메뉴판 · 물컵)이 반복 방문형 · 탐색 기록형 두 행에 연달아 두 번 나온다(PRD 같은 사진 두 번 금지). 정적 배치에서는 사진을 맨 위에 한 번만 두고 그 아래에 두 사람의 제목(전 → 후) + 후 타일 두 묶음을 잇는다. desktop 실제 스크롤(같은 자리에서 행만 바뀜)은 그대로 둔다. 고친 뒤 alt 정리는 rv-28(ux-writer) | prototype-builder | prd · ui-detail:H · usability:이해가능성 |
| 2 | rv-25 | problem-effects.default (mobile ② 실사) | Major | mobile 세로 자르기에서 주인공 운동화가 오른쪽 끝에 앞코만 남아 그림이 '간판 앞에 다시 선 사람'을 말하지 못한다. object-position 을 오른쪽으로(대략 75~85% 에서 시작) 옮겨 운동화 · 바지가 카드 안에 들게 하고 제목 · 설명은 아래 스크림에. 비율상 안 되면 모바일 카드용 크롭 파일. 390 · 768 캡처를 build-log 에 | prototype-builder | prd · usability:이해가능성 · ui-detail:M |
| 3 | rv-31 | closing.default (laptop 1024×768 실제 스크롤) | Major | 오른쪽 위 메모 「혼자 가기 딱 좋다. 또 갈 듯」이 화면 끝을 넘어 잘리고 옆 메모 「간이 너무 셌다. 다시 갈 일 없음」의 끝을 덮는다. 메모 위치를 화면 폭 안(오른쪽 안쪽 여백 이상)으로 제한하거나 1024~1279 에서는 핀 왼쪽으로 뒤집고, 카드끼리 최소 간격. 1024 · 1280 진행 0.6 · 0.95 스크린샷을 build-log 에 | prototype-builder | prd · ui-detail:G · usability:이해가능성 |

- 남은 open 지적은 review.json 에 두고 다음 라운드로 넘긴다. 이번 라운드에 함께 고치면 좋은 prototype-builder 몫(Minor): rv-33(정식 캡처 빈 면 — 캡처 전 img decode 대기 후 다시 캡처, G5 승인 자료라 우선 권장) · rv-24(problem-gap 뒤 카드 흰 판 · 「직」 조각) · rv-29(신청 카드 「자세히 보기」 아래 빈 간격 · 오류 문구 순서 · 보내는 중 링크 활성) · rv-32(1024 · 1280 value 행 바뀜 중 제목 겹침) · rv-14(정적 배치 격자선이 글자 위) · rv-10(mobile 「인스타 / 저장에」 줄바꿈).
- 설계 파일 · 에셋 변경(rules-builder · 사용자 재승인 대상, Minor): rv-15(흐림 표시 없는 정상 결과 영수증 에셋 — 코드로 못 고침) · rv-26(인스타 저장 조각 틀 · tile-13 호떡 확정) · rv-27(visual-spec solution-principles 의 ChipSentence 삭제 — 칩 줄 제거는 수용) · rv-34(세 번째 원칙 카드 「지난 메뉴」 태그 위치) · rv-13 · rv-19 · rv-23(라운드 1 그대로).
- 문구(ux-writer, Minor): rv-28(explore-before-alt — rv-30 배치가 정해진 뒤) · rv-26 의 card-bookmark-alt 새 키.
- 라운드 3 이 마지막이다. 라운드 3 에서도 미해결 Major 가 남으면 fix-list 를 쓰지 않고 사용자에게 선택지를 보고한다.
