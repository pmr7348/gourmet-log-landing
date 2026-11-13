# UX 사전 점검 (precheck)
- 대상: screens.json v1 · flows.md · 점검일 2026-11-04 · 회차 3
- 함께 본 것: PRD.md(핵심 과업 5 · 가정 로그 「신청 완료 토스트」 갱신본) · design/01-research/analysis.md · guides/ux-principles.md · 사용자 지정(메인 레퍼런스 토스 · three.js 허용) · 사용자 결정(signup-toast 없앰 · 동의 누락은 form-invalid 에 포함, 캡처 장면 "이메일 형식 틀림 + 동의 안 함" 한 화면 · `reason=` 주소 조각 없앰) · PRD 상태 표 · 가정 로그 「동의 누락」 갱신본

## 지적
| id | 화면.상태 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 상태 |
|---|---|---|---|---|---|---|
| pc-01 | nav-mobile.default | Major | prd · ref:grail · usability:행동유도성 | 모바일 하단 고정 신청 버튼은 "히어로를 지나면 나타나고 L-07 이 보이면 숨는다"(PRD §4)인데, 계약에는 nav-mobile 상태가 default(페이지 맨 위) 하나뿐이다. 맨 위에서는 이 버튼이 안 보이므로 모바일 유입 대부분(PRD §2 가정)의 주 신청 경로(F5 단계 3)를 캡처 · 검수할 칸이 없다 | nav-mobile 에 `scrolled`(히어로를 지나고 L-07 은 화면 밖) 상태를 더해 하단 고정 버튼이 보이는 화면을 계약에 넣는다. L-07 진입 때 숨는 동작은 flows.md 에 적는다 | resolved |
| pc-02 | signup.form-duplicate | Major | usability:오류회복성 · pyramid-3 | primaryAction 이 none 이고 flows F5 단계 8 의 다음 화면이 `-` 다. 이메일을 잘못 넣어 남의 주소와 겹쳤거나 다른 주소로 받고 싶은 사람이 빠져나갈 길이 없는 막다른 상태다 | 입력칸을 남겨 두고 안내는 칸 아래(cmp-08)에 둔 뒤, 「다른 이메일로 신청」을 single 주 행동으로 둔다 (또는 form-invalid 처럼 submit-signup 을 다시 쓸 수 있게) | resolved |
| pc-03 | signup.default.signup-toast | Major | prd · usability:변화제시성 | (확인 필요 판단 4) PRD 는 토스트를 "상단 내비 버튼에서 신청했을 때(폼이 화면 밖일 때)"로 정했지만 내비 버튼은 이메일을 받지 않아 그런 신청 경로가 없다. 계약은 대신 폼 안에서 신청하면 뜨게 적어, 폼 자리 완료 안내(form-success)와 토스트가 같은 화면에 겹쳐 나온다. flows F5 단계 6 "폼 밖에서 신청한 경우"도 계약 어디에도 없는 경로다 | 토스트 조건을 "신청 응답이 왔을 때 폼이 화면 밖이면"(form-submitting 중 스크롤로 벗어난 경우)으로 다시 정하거나 토스트를 뺀다. 어느 쪽이든 PRD 해석이 바뀌므로 사용자 확인 뒤 PRD 가정 로그에 적는다 | resolved |
| pc-04 | signup.default | Major | prd · usability:오류감지성 · usability:사전방지성 | PRD L-07 에 개인정보 수집 동의가 필수인데, 동의하지 않고 신청을 누른 경우가 어느 상태에도 없다. form-invalid 는 이메일 형식만 다룬다(PRD 상태 표). 버튼이 그냥 안 눌리면 왜 신청이 안 되는지 모른다 | form-invalid 가 "동의 누락"도 칸 아래 안내로 다루도록 상태 설명에 넣거나, 동의 전 버튼 비활성 + 이유 안내를 계약에 적는다 | resolved |
| pc-05 | signup.default.app-pending-dialog | Minor | prd · llm-inferred | (확인 필요 판단 3) 한 testid 로 PC 다이얼로그 · 모바일 바텀시트를 함께 여는 것은 받아들일 만하다. 다만 kind 가 `dialog` 하나라 P5 모바일 캡처를 다이얼로그 모양 기준(두 선택지)으로 보게 되고, 바텀시트 손잡이 · 닫기 판정이 빠진다 | screens.json 스키마가 허용하면 모바일용 id(예: `app-pending-sheet`, kind sheet)로 나누고, 안 되면 flows.md F7 에 "모바일은 바텀시트" 판정 기준을 한 줄 적는다 | resolved |
| pc-06 | nav-mobile.default | Minor | law:폰 레스토르프 효과 · ref:toss | (확인 필요 판단 2) nav / nav-mobile 분리와 하단 고정 버튼을 nav-mobile 에 둔 것은 타당하다. 다만 히어로를 지나면 상단 내비 「출시 알림 받기」와 하단 고정 버튼이 같은 행동으로 동시에 보인다. 토스 모바일 내비는 버튼 없이 로고 + 메뉴만 둔다(ux-19) | PRD 요구라 구조는 유지한다. P3 에서 위 버튼은 보조 모양, 하단 고정 버튼만 주 모양으로 강조를 하나로 모으도록 rules-builder 에 넘긴다 | open |
| pc-07 | nav.default | Minor | prd · ref:toss | PRD §4 "지금 보고 있는 섹션을 앵커에 표시"인데 nav 는 default(맨 위, 활성 앵커 없음) 하나라 활성 표시(ux-13)를 볼 칸이 없다 | pc-01 과 같은 `scrolled` 상태를 nav 에도 두어 활성 앵커가 보이는 화면을 계약에 넣는다 | resolved |
| pc-08 | value.default | Minor | ref:toss · usability:이해가능성 | referenceMatch 의 ux-16(모바일 가로 넘김 · 가운데 1장)은 가치 카드 2~4번째를 첫눈에 숨긴다. 같은 토스 분석의 ux-17 "모바일에서 정보를 줄이지 않는다" · PRD §4 페르소나 가로 스와이프 금지 취지와 어긋난다 | 가치 4개는 모바일에서 세로(또는 2열)로 두고 ux-16 은 referenceMatch 에서 빼거나 "참고만"으로 낮춘다 | resolved |
| pc-09 | hero.image-missing · solution.image-missing | Minor | prd · usability:정확성 · llm-inferred | image-missing 은 PRD 대로 L-01 · L-05 에만 있다. 그러나 사용자 요구(PRD §7-2·3)로 실사 · 3D 그래픽이 L-02 조각 타일(vis-06) · L-03 일러스트 · L-04 문제 카드(cmp-10) · L-06 패널(vis-04)에도 들어갈 전망이고, three.js 장면이 못 뜨는 경우의 자리도 정해져 있지 않다 | P3 방향에서 실사 · 3D 를 L-02~L-06 에 쓰기로 하면 같은 `image-missing` 상태를 그 화면에도 더한다. three.js 실패 · 움직임 줄이기 설정 때 정적 이미지로 대신하는 것을 flows.md 에 적는다 | open |
| pc-10 | footer.default | Minor | prd · usability:예측가능성 | 개인정보처리방침 링크(PRD L-08)가 어디로 가는지 정해져 있지 않다. 다른 페이지는 제외 범위(PRD §5)라 누르면 빈 곳으로 갈 수 있다. L-07 동의 문구의 자세한 내용(수집 항목 · 목적 · 보관 기간)을 보여 줄 자리도 없다 | 링크 대상을 겹침 화면(다이얼로그) 또는 외부 문서로 정해 계약 · flows 에 적는다. 겹침 화면이면 footer.default · signup.default 의 overlays 에 넣는다 | resolved |
| pc-11 | value.default | Minor | prd · usability:대체성 | value 의 주 행동이 go-signup 인데 F5(출시 알림 신청) 진입 경로에 hero · nav · nav-mobile 만 있고 value 가 빠졌다 | F5 에 "value default 「출시 알림 받기」 → signup" 단계를 더한다 | resolved |
| pc-12 | signup.default | Minor | law:힉스의 법칙 · prd | referenceMatch cmp-12(persona_hint 선택 칩)를 넣으면 폼에 고를 것이 하나 더 는다. PRD §6 "입력은 이메일 하나 · 클릭 2회 이하"는 지금도 동의 체크 + 신청으로 한도에 닿아 있다 | 칩을 쓰면 선택 사항 · 기본값 없음으로 두고 고르지 않아도 신청되게 계약 purpose 에 적는다. 넣을지 말지는 P3 에서 정한다 | resolved |
| pc-13 | signup.form-invalid | Major | prd · usability:오류감지성 · pyramid-2 | (회차 2 새 지적 · 확인 요청 판단 b) 동의 누락은 form-invalid 안에 넣었지만, 캡처 기본값은 이메일 형식 오류이고 동의 누락은 `?state=form-invalid&reason=consent` 로만 연다. `reason` 은 screens.json 상태 · overlays 어디에도 없는 주소 조각이라 P4 routes.json · 캡처 · P5 검수 범위(화면×상태)에 들어가지 않는다. 핵심 과업 5 를 막는 두 원인 중 하나(동의 누락 안내)를 확인할 칸이 계약에 없는 셈이다. 또 PRD §4 상태 표의 form-invalid 는 여전히 "이메일 형식"만 적고 있다 | 둘 중 하나로 계약에 넣는다: ① form-invalid 의 캡처 장면을 "이메일 형식 틀림 + 동의 안 함"으로 정해 한 화면에 두 안내가 칸마다 따로 보이게 한다(상태 id 그대로 · 권장) ② `form-consent-missing` 상태를 required 로 더한다. flows.md 의 `reason=consent` 예시는 ①이면 지우고 ②면 상태 주소로 바꾼다. 어느 쪽이든 PRD 가정 로그에 "form-invalid 가 동의 누락도 다룬다" 한 줄을 남긴다 | resolved |
| pc-14 | nav.scrolled · nav-mobile.scrolled | Minor | prd · llm-inferred | 새 `scrolled` 상태가 어느 스크롤 위치인지 정해져 있지 않다. nav.scrolled 는 어느 섹션 앵커가 활성인지, nav-mobile.scrolled 는 "히어로를 지났고 L-07 은 화면 밖"인 범위 안 어디인지가 비어 있어 캡처마다 장면이 달라질 수 있다. L-07 이 들어오면 하단 버튼이 숨는 동작도 상태가 아니라 P5 스크롤 확인으로만 남아 있다 | flows.md 에 scrolled 캡처 위치를 한 섹션으로 못박는다(예: L-03 페르소나 상단 — 활성 앵커 하나 · 하단 버튼 보임). 숨김 동작은 P5 에서 코드 · 흐름으로 확인한다고 적힌 대로 두어도 된다 | resolved |

## 회차 1 지적 판정 (회차 2)
- pc-01 resolved — `nav-mobile.scrolled`(required · go-signup single) 추가, 숨김 동작은 flows.md 「동작 · 결정 기록」에 적힘. 장면 위치가 비어 있는 점은 pc-14.
- pc-02 resolved — form-duplicate 주 행동 `use-other-email` single, F5 단계 9 다음 화면 signup(막다름 없음), 입력칸 유지 · 칸 아래 안내.
- pc-03 resolved — 사용자 결정대로 signup-toast 가 screens.json 에서 빠졌다(남은 overlays: mobile-menu · app-pending-dialog · privacy-dialog). PRD 핵심 과업 5 와 가정 로그 「신청 완료 토스트」가 갱신됐고, F5 머리말이 "신청 경로는 폼 하나 · 결과는 폼 자리"로 맞다. 고정 버튼 4곳(hero · value · nav.scrolled · nav-mobile.scrolled)이 모두 signup 으로 이어진다.
- pc-04 resolved — 동의 누락이 form-invalid 에 들어갔다. 다만 캡처 · 검수 칸 문제가 남아 pc-13 으로 새로 올린다.
- pc-05 resolved — F7 아래 크기별 판정 기준(PC 다이얼로그 · 모바일 바텀시트 손잡이 · 닫기 · 폭 100%)이 적혔다. P5 에서 이 기준을 쓴다.
- pc-06 open — 계약으로 풀 수 없는 강조 문제라 P3 rules-builder 로 넘어간다(flows.md 기록 확인). Minor 라 G2 를 막지 않는다.
- pc-07 resolved — `nav.scrolled` 추가.
- pc-08 resolved — value referenceMatch 에서 ux-16 이 빠졌다(cmp-07 · vis-04 · ux-05 · ux-07).
- pc-09 open — 대체 규칙(이미지 실패 · three.js 실패 · prefers-reduced-motion 때 정적 이미지 또는 틀 + 문구)은 flows.md 에 적혔다. L-02~L-06 에 image-missing 을 더할지는 P3 방향 결정 뒤라 열어 둔다 — P3 에서 실사 · 3D 를 그 섹션에 쓰기로 하면 structure-builder 가 계약에 상태를 더해야 한다.
- pc-10 resolved — `privacy-dialog` 가 signup.default(`signup-consent-detail`) · footer.default(`footer-privacy-link`) 양쪽 overlays 에 들어갔고 F8 로 흐름이 이어진다.
- pc-11 resolved — F5 단계 2 에 value 경로가 들어갔다.
- pc-12 resolved — signup.purpose 에 "선택 사항 · 기본값 없음 · 고르지 않아도 신청됨"이 적혔다. 넣을지는 P3.

## 확인 요청 판단 점검 (structure-builder 회차 2)
- (a) 동의 누락을 별도 상태 없이 form-invalid 안에서 이메일 오류와 구분해 보여 줌 · 버튼 비활성 방식 안 씀 — 받아들인다. 비활성 버튼은 왜 안 눌리는지 알려 주지 못하고(usability:오류감지성), 눌렀을 때 그 칸 옆에 이유가 나오면 고칠 곳이 바로 보인다(usability:오류회복성). 클릭 2회 기준(PRD §6)도 그대로다. 조건: 두 안내가 각각 자기 칸(이메일 칸 아래 · 동의 줄 아래)에 붙어 어느 쪽이 문제인지 구분돼야 하고, 이 장면이 캡처 칸에 들어와야 한다(pc-13).
- (b) flows.md 의 `?state=form-invalid&reason=consent` 주소 예시 — 이대로는 받아들이지 않는다. `reason` 은 계약 밖 주소 조각이라 캡처 · 검수 범위가 이를 보장하지 않는다. pc-13 의 ① 또는 ② 로 계약 안에 넣는다.
- 사용자 지정(토스 메인 레퍼런스 · three.js 허용)과 계약이 맞는다 — referenceMatch 에 토스 패턴(ux-13 · ux-14 · ux-15 · ux-17 · ux-19 · vis-04 등)이 고루 들어 있고, three.js 실패 · 움직임 줄이기 대체가 flows.md 공통 규칙으로 적혔다.

## 회차 2 지적 판정 (회차 3)
- pc-13 resolved — 제안 ①로 풀렸다. flows.md 「동작 · 결정 기록」 pc-04 줄에 form-invalid 캡처 장면이 한 화면으로 못박혔다: 이메일 형식이 틀리고 동의도 하지 않은 채 신청을 누른 모습 · 안내 두 개가 각자 칸 아래(이메일 칸 아래 · 동의 줄 아래). `reason` 주소 조각은 쓰지 않고 상태 id 도 늘리지 않는다고 적혔고, flows.md · PRD.md · screens.json 어디에도 `reason=` 이 남아 있지 않다(검색 확인). screens.json 의 form-invalid 는 required · submit-signup single 그대로라 P4 routes · 캡처 · P5 검수 범위에 이 장면이 들어온다. PRD §4 상태 표 form-invalid 가 "이메일 형식이 틀렸거나 개인정보 수집에 동의하지 않았을 때, 각 칸 아래에 따로 안내"로 갱신됐고, 가정 로그 「동의 누락」 줄(사용자 결정 2026-11-04)이 같은 내용과 이유를 남겼다. F5 단계 8 도 "이메일 형식 또는 동의 누락 안내"로 맞다.
- pc-14 resolved — flows.md 「동작 · 결정 기록」 pc-14 줄에 `nav.scrolled` · `nav-mobile.scrolled` 캡처 위치가 한 곳(L-03 `persona` 섹션 상단이 화면 맨 위)으로 정해졌다. 활성 앵커는 페르소나 하나, 히어로는 지났고 L-07 은 화면 밖이라 하단 고정 버튼이 보이는 장면이 정해진다. 숨김 동작은 P5 에서 L-07 진입 스크롤로 확인한다고 적혀 있다.
- pc-06 open (P3 이관 유지) — flows.md pc-06 줄에 "계약에서 풀 수 없다(PRD 요구) · P3 에서 상단은 보조 모양, 하단 고정만 주 모양으로 rules-builder 에 넘긴다"는 이유가 있다.
- pc-09 open (P3 이관 유지) — flows.md pc-09 줄에 "PRD §4 상태 표가 L-01 · L-05 로 한정, 실사 · 3D 를 어느 섹션에 넣을지는 P3 방향에서 결정 · 넣기로 하면 같은 image-missing 을 더한다"는 이유와 공통 대체 규칙이 있다.
- 새 지적 없음 — 이번 수정(flows.md pc-04 · pc-14 줄 · PRD 상태 표 · 가정 로그)이 다른 화면의 상태 · 주 행동 · 흐름을 바꾸지 않았다. form-invalid 장면이 상태 설명(screens.json)이 아니라 flows.md 에 적힌 점은 앞 회차의 scrolled 위치와 같은 방식이라 받아들인다 — P4 msw 시나리오 · routes.json 이 flows.md 의 이 줄을 따라야 한다.

## 요약
- Critical 0 · Major 5 · Minor 9 (미해결 Critical 0 · 미해결 Major 0 · 미해결 Minor 2)
- 판정: PASS — 미해결 Critical 0 (미해결 Major 0 · pc-06 · pc-09 는 P3 이관)
