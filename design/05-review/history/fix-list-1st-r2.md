해결됨 — 라운드 3 PASS

# fix-list · 라운드 2 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-22 | footer.default | Major | 푸터 이메일 링크(134.9×19)와 신청 카드 유형 칩 2개(각 95.9×40)의 누르는 영역을 44×44 이상으로 (측정: design/04-build/evidence/rv-22--footer--default@mobile--audit.json · rv-22--signup--default@mobile--audit.json). 고친 뒤 a · Chip · Checkbox 등 ActionButton 밖 누르는 요소를 한 번 더 훑어 44 미만 목록을 build-log 에 남긴다 | prototype-builder | law:피츠의 법칙 · usability:행동유도성 · prd |
| 2 | rv-21 | hero.image-missing | Minor | mobile 대체 상태에서 튀어나온 카드가 안내 「새로고침하면 다시 볼 수 있어요」 앞머리를 덮지 않게 자리를 나누고(측정: design/04-build/evidence/rv-21--hero--image-missing@mobile--audit.json), hero · solution image-missing 안내의 「볼 수 / 있어요」 꼬리 줄을 없앤다 | prototype-builder | usability:이해가능성 · ui-detail:G |
| 3 | rv-19 | value.default | Minor | 가치 칸 설명 「바로 알 / 수 있어요」 「보여줄 / 수 있어요」 꼬리 줄바꿈 제거 (desktop · mobile) — 라운드 2 캡처에서 그대로다 | prototype-builder | ui-detail:G |

- 남은 open 지적: rv-20(Minor, 배지 11~12px — design-rules §2 에 배지 라벨 크기 규칙이 없음)은 rules-builder 몫이다. 규칙 변경이 필요하면 사용자 재승인 후 반영한다. review.json 에 두고 다음 라운드로 넘긴다.
- 라운드 1 fix-list(rv-07 · rv-05 · rv-01)와 같은 라운드에 함께 고친 rv-02~04 · 06 · 08~18 은 모두 해결됐다 (history/fix-list-r1.md · history/review-r1.json 참고).
