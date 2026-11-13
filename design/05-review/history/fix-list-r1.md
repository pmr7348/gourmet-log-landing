# fix-list · 라운드 1 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-07 | signup.default | Major | 동의 · 사용자 테스트 체크 줄(라벨 전체), 「자세히 보기」, 모바일 메뉴 버튼 · 상단 신청 버튼, 푸터 「개인정보처리방침」, desktop 내비 앵커의 누르는 영역을 44×44 이상으로 (현재 32~40 — 측정: design/04-build/evidence/rv-07--*.json) | prototype-builder | law:피츠의 법칙 · usability:행동유도성 |
| 2 | rv-05 | signup.default.privacy-dialog | Major | 다이얼로그 · 시트 내용(포털 루트 포함)에 word-break: keep-all 적용 — 개인정보 다이얼로그(signup · footer) · 앱 준비중 다이얼로그/시트의 단어 중간 줄바꿈 제거, desktop · mobile 다시 캡처 | prototype-builder | ui-detail:G · writing:원칙10 |
| 3 | rv-01 | solution.default | Major | desktop 고정 장면 정지 끝 상태에서 지금 단계 튀어나온 카드 하나만 보이게(2단계 · 3단계 카드 겹침 제거, image-missing 도 같음) | prototype-builder | usability:이해가능성 · law:프래그난츠 법칙 · ui-detail:H |

- 남은 open 지적(Major rv-02 · rv-03 · rv-04 · rv-06 · rv-08 · rv-10, Minor 10개)은 review.json 에 두고 다음 라운드로 넘긴다.
- rv-08 · rv-09 · rv-11 · rv-16 은 rules-builder 몫(규칙 · seed-map 변경 → 사용자 재승인 필요), rv-14 는 ux-writer 몫이다.
- 성능 참고: glb 6개 원본(약 4.6MB)은 지적이 아니다. 3D 장면을 고치는 라운드라면 압축본 `design/assets-src/blender/web/` 을 같은 경로(`public/assets/3d/`)로 교체하는 것을 함께 권한다.
