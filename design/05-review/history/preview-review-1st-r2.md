# 시안 검수 (preview)
- 대상: src/preview/a × hero · background · solution · 검수일 2026-11-05 · 회차 2
- 캡처: design/05-review/preview/a--{screen}@{크기}.png 6장 (화면마다 desktop 1440×900 · mobile 390×844, 크기마다 따로 봄). B 캡처 6장은 index.json 에 남아 있으나 사용자가 A 를 골라(direction.md 「선택: A」) 판정 범위 밖이다.
- 시안 해시: sha256:70bd03854ac762f8598dc46a0a6efbfc5cea428d90733c416a4c1cc7b4e348f4
- 감안한 것: 폰 · 점토는 Blender 정지 렌더(시안) — 구현은 three.js `.glb` 로 교체(design-rules 「에셋 연결」). 움직임 · 재질 반응은 판정하지 않고 자리 · 크기 · 겹침 · 선명도만 본다. 시안 문구 · 금액은 임시값이라 문구 품질은 판정하지 않는다(문구 길이로 레이아웃이 깨지는 것만 본다). preview 단계라 수치는 적지 않는다. design/rules/audit-checks.project.md 가 없어 고정 점검은 건너뛴다.
- 회차 1 → 2 처리: A 선택으로 B 해당 지적(pv-02 · 03 · 04 · 05 · 06 · 14 · 15)과 두 안 공통 지적의 B 부분은 「A 선택으로 범위 밖」으로 닫는다(resolved — 고쳐진 것이 아니라 대상이 빠진 것).

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-01 | a.hero | Major | ref:toss · prd | desktop · mobile 모두 실사 장면이 폰 화면 속 사진뿐이다. 바탕은 크림 단색 + 점토 아이콘 5개라, design-rules §0 의 「L-01 실사 + 폰(T1~T3)」 · screens.json hero referenceMatch 의 ux-02(실사 히어로 + 실사 속 폰) · vis-01(둥근 대형 실사 카드)이 화면에 보이지 않는다. 회차 2: desktop 은 오른쪽 칸에 둥근 실사 카드(들기름막국수 식탁) 위 기울인 폰 + 점토 2개(하트 책갈피 · 영수증) + 튀어나온 기록 카드 1개, mobile 은 문구 → CTA → 세로 실사 카드 + 폰 순서로 보인다. 2단 · 주 CTA 우세 유지. 해결 | PRD 2단(왼쪽 문구 · 오른쪽 목업)은 그대로 두고, 오른쪽 폰 뒤에 둥근 실사 카드(식당 앞 · 식사 장면)를 깔고 점토는 1~2개 악센트로 줄인다. 모바일은 CTA 아래 둥근 실사 카드 + 폰 | rules-builder | resolved |
| pv-02 | b.hero | Major | prd · ref:toss | desktop 이 가운데 정렬 1단(헤드라인 → CTA → 아래 전폭 실사 카드 + 폰)이다. PRD §4 섹션별 변환표의 L-01 PC 「왼쪽 문구 · 오른쪽 앱 목업, 2단」과 다르다. 회차 2: A 선택으로 범위 밖 | 2단(왼쪽 문구 + CTA · 오른쪽 둥근 실사 카드 위 폰)으로 바꾸거나, 가운데 정렬을 유지하려면 PRD 변환표를 바꿀지 사용자 확인을 먼저 받는다 | rules-builder | resolved |
| pv-03 | b.hero | Major | ui-detail:F · usability:행동유도성 | 어두운 면 위 상단 내비 「출시 알림 받기」(neutralWeak)가 흰 면으로 그려져 주 CTA 와 같은 문구 버튼이 두 개 강하게 보인다. 회차 2: A 선택으로 범위 밖(어두운 면 짝 토큰 묶음은 design-rules SEED 예외 ② 로 기록됨) | 어두운 면에서는 내비 보조 버튼을 약한 모양으로 반전하고, 주 CTA 만 가장 센 대비로 남긴다 | rules-builder | resolved |
| pv-04 | b.hero | Major | prd · usability:일반화 가능성 | B 의 내비 구성이 화면마다 다르다(mobile hero · background 에 메뉴 버튼 없음). 회차 2: A 선택으로 범위 밖 | 모든 화면에서 같은 내비 부품 하나를 쓴다 | rules-builder | resolved |
| pv-05 | b.background | Major | law:근접의 법칙 · ui-detail:B | 대비 한 줄이 카드 라벨 사이에 끼어 카드 설명처럼 읽힌다. 회차 2: A 선택으로 범위 밖 | 대비 한 줄을 카드 묶음과 떼어 독립 블록으로 둔다 | rules-builder | resolved |
| pv-06 | b.solution | Major | prd | mobile 단계 순서가 [목업 → 번호 → 제목 → 설명]으로 PRD §4 L-05 모바일과 반대다. 회차 2: A 선택으로 범위 밖 | 번호 → 제목 → 설명 → 목업 순서로 바꾼다 | rules-builder | resolved |
| pv-07 | a.background | Minor | usability:이해가능성 · llm-inferred | desktop: 날아드는 점토 조각과 점선 궤도가 폰 화면 글자 위에 겹치고, 5개 칩 중 3개는 흐린 회색이라 정지 캡처에서 2개만 또렷하다. 회차 2: 조각 5개(사진 · 문자 · 책갈피 · 지도 핀 · 영수증)가 모두 또렷한 색으로 폰 테두리 바깥 궤도에 있고 폰 화면 글자를 가리지 않는다. 해결 | 대표 정지 상태는 「다 모인 끝 상태」로, 궤도는 폰 테두리 바깥으로 | rules-builder | resolved |
| pv-08 | a.background | Minor | ui-detail:H | mobile: 「기록 1개로 모여요」 라벨이 검정 채움 알약이라 버튼처럼 보인다. 회차 2: 연한 주황 면 · 주황 글자 배지로 바뀌어 아래 주황 고정 버튼과 모양 계열이 갈린다(desktop 「기록 1개」도 같은 배지). 해결 | 연한 면 배지로 바꾼다 | rules-builder | resolved |
| pv-09 | a.background | Minor | llm-inferred | mobile: 패널 아래 끝이 폰 목업을 「2026년 8월」 글자 가운데에서 잘랐다. 회차 2: 목업 아래쪽이 흰 페이드로 사라지며 끝나 글자가 반만 잘린 선이 보이지 않는다. 해결 | 행 경계에 맞추거나 페이드로 마감 | rules-builder | resolved |
| pv-10 | a.hero | Minor | ui-detail:H · llm-inferred | desktop · mobile: 「3번째」를 폰 알림과 튀어나온 카드 배지에서 두 번 강조하고, 폰 화면 아래쪽 절반 가까이가 빈 어두운 잠금 화면이다. 회차 2: 이중 강조는 풀렸다(튀어나온 카드는 「지난 방문 기록 · 8월 20일 · 들기름막국수」로 바뀌고 「3번째」는 폰 알림에만). 빈 아래쪽은 mobile 에서는 튀어나온 카드가 덮어 줄었으나, desktop 은 폰 화면 아래 약 절반이 여전히 빈 어두운 면이다. a.solution@mobile 3단계 목업(같은 잠금 화면)도 아래 절반이 비어 있다. 일부 남음 | desktop 은 폰을 실사 카드 아래 끝에서 더 잘라 보이게 하거나 알림 카드를 키운다(three.js 구도 잡을 때 같이) | rules-builder | open |
| pv-11 | a.solution | Minor | llm-inferred | desktop: 튀어나온 카드가 폰 둘째 행 오른쪽 글자를 반쯤 가렸다. 회차 2: 카드(가장 가까워요 · 삼청수제비)가 폰 오른쪽 위 테두리 바깥으로 옮겨 가 폰 안 행 글자를 가리지 않는다(mobile 2단계도 같음). 해결 | 글자 없는 자리로 옮긴다 | rules-builder | resolved |
| pv-12 | a.solution | Minor | llm-inferred | 1단계 폰 화면이 대부분 빈 흰 면 + 선 그림 하나라 「사진 · 영수증을 올린다」는 동작이 보이지 않는다. 회차 2: a.solution@mobile 1단계에 사진 썸네일 3장 + 「방문 11건 · 사진 42장에서 찾았어요」 튀어나온 카드가 붙어 사진에서 기록이 나온다는 것이 보인다. desktop 은 2단계 활성 캡처라 1단계 목업은 이번에 보지 않았다(P5 에서 단계별로 본다). A 해결 · B 부분은 A 선택으로 범위 밖 | 동작이 보이는 캡처로 바꾼다 | rules-builder | resolved |
| pv-13 | a.hero | Minor | prd · llm-inferred | A 모든 화면 desktop: 앵커 5개가 다 보이는데 오른쪽 끝에 메뉴 버튼이 하나 더 있다. 회차 2: a.hero · background · solution desktop 모두 메뉴 버튼이 없고(로고 · 앵커 5개 · 신청 버튼), mobile 은 메뉴 버튼이 있다. A 해결 · B 부분은 A 선택으로 범위 밖 | desktop(≥1024)에서는 메뉴 버튼을 숨긴다 | rules-builder | resolved |
| pv-14 | b.hero | Minor | usability:정확성 · llm-inferred | 실사 카드 음식과 캡션 · 폰 알림 음식이 다르다. 회차 2: A 선택으로 범위 밖(A 히어로는 실사 · 폰 속 사진 · 카드 모두 들기름막국수로 맞다) | 사진과 문구 음식을 맞춘다 | rules-builder | resolved |
| pv-15 | b.background | Minor | ref:toss · llm-inferred | 카드 5장이 흩어진 채 끝나 L-02 「모여서 기록 1개」가 없다. 회차 2: A 선택으로 범위 밖 | 모인 결과 장면을 둔다 | rules-builder | resolved |
| pv-16 | a.solution | Minor | llm-inferred | 모든 폰 목업(desktop 특히): 폰 화면 속 작은 글자가 뭉개져 출시급 선명도에 못 미친다. 회차 2: Blender 정지 렌더로 바뀌어 desktop 폰 화면의 시트 제목 · 행 이름 · 거리(42m · 88m · 880m)는 또렷이 읽힌다. 남은 것: 메타 글자(한식 · 수제비 · 지난 방문 없음 · 「한 곳을 누르면 바로 정해져요」)와 a.background desktop 폰 상단 아이콘 라벨(미식 지도 · 검색 · 설정)은 기울기 때문에 아직 흐릿하고, mobile 목업 속 글자는 대부분 읽기 어렵다. 일부 남음 — P4 three.js 화면 텍스처(표시 크기 2배, design-rules 해상도 규칙)에서 다시 본다 | three.js 화면 텍스처를 표시 크기 2배 이상으로 쓰고, mobile 정지 목업은 기울기를 줄여 같은 해상도로 만든다. P5 에서 다시 본다 | prototype-builder | open |
| pv-17 | a.solution | Minor | usability:정확성 · llm-inferred | desktop: 오른쪽 아래 점토 달력이 영문 「JUL 17」이다. 같은 화면 폰 속 기록 날짜는 「8월 20일」이고 화면 전체가 한글이라, 날짜도 표기도 서로 맞지 않는다. 왼쪽 위 점토 촛불 케이크는 「식당 후보에서 탭 한 번」 단계와 이어지는 뜻이 보이지 않는다 | 달력 조각은 글자 없는 달력이나 폰 속 날짜와 같은 날로 바꾸고(점토 속 글자는 문구 규칙 밖이라 숫자 · 영문 없이 두는 편이 안전), 케이크는 단계와 이어지는 조각(지도 핀 · 그릇 등)으로 바꾼다 | rules-builder | open |
| pv-18 | a.background | Minor | ui-detail:D · llm-inferred | mobile: 흩어진 기록 알약 5개의 오른쪽 끝이 헤드라인 · 본문 · 아래 패널의 오른쪽 끝보다 안쪽에서 끝나, 왼쪽은 한 기준선인데 오른쪽 여백만 크게 남는다(아래 「기록 1개로 모여요」 패널은 좌우 여백이 같다) | 모바일에서는 알약을 콘텐츠 폭 가득으로 늘리거나, 글자 폭에 맞춘 알약으로 줄여 같은 폭이 아님을 분명히 한다 | rules-builder | open |
| pv-19 | a.background | Minor | llm-inferred | mobile: 「기록 1개로 모여요」 배지 바로 위에 짧은 주황 세로 선 조각이 떠 있다. 이어지는 대상 없이 끊겨 남은 선(궤도 · 연결선의 남은 부분)으로 보인다 | 연결선을 배지까지 이어 그리거나 mobile 에서는 지운다 | rules-builder | open |
| pv-20 | a.background | Minor | ref:toss · llm-inferred | desktop: 정지 대표 상태에서 점토 조각 5개가 폰 둘레 궤도에 떠 있어 「폰 하나로 모인 끝」보다 「폰 주위를 도는 중」으로 읽힌다. 같은 5개 아이콘이 왼쪽 알약 목록에도 있어 한 화면에 같은 조각이 두 벌 보인다 | 끝 상태는 조각이 폰 테두리에 붙거나 작아지며 폰 쪽으로 들어간 모습으로 두고(궤도는 테두리 바깥 유지), 왼쪽 알약 아이콘은 조각이 모일수록 흐려지게 하거나 desktop 에서는 빼서 「흩어짐(왼쪽) → 모임(오른쪽)」이 한 번만 읽히게 한다 | rules-builder | open |

## 사용자 지정 기준별 관찰 (판정 참고)
1. **토스 메인 레퍼런스** — hero 는 이제 T1 · vis-01(둥근 대형 실사 카드 + 큰 헤드라인 + 실사 위 폰)을 따른다. background 는 mot-05(조각이 폰으로 모임), solution 은 ux-04 고정 2단(왼쪽 단계 목록 활성 1개 + 오른쪽 기울인 폰 + 튀어나온 카드), mobile solution 은 ux-14(번호 → 제목 → 설명 → 패널). 토스 브랜드 · 그래픽 · 문구 복제는 보이지 않는다(주색 SEED 주황 · 자체 폰 렌더 · 프로젝트 사진).
2. **타이포 위계** — 세 화면 모두 눈썹(주황 점 + 작은 글자) → 헤드라인 → 보조 → CTA/목록 순서가 desktop · mobile 에서 고르다. hero desktop 헤드라인(SEED 예외 ①)은 두 줄로 들어오고 주황 CTA 가 가장 센 조작 요소로 남는다(ui-detail:F 지킴). 다만 둘째 줄 끝이 오른쪽 실사 카드 왼쪽 끝에 가깝다 — design-rules 조건대로 1024~1279 폭에서 세 줄 넘김(ui-detail:G)을 P5 에서 폭별로 본다.
3. **간격 리듬 · 정렬** — 로고 · 눈썹 · 헤드라인 · CTA · 단계 번호가 한 세로선(desktop · mobile 모두). 걸린 것은 mobile 알약 오른쪽 여백(pv-18).
4. **이미지 품질** — 실사 카드는 음식 · 그릇 질감이 또렷하고, 폰 렌더는 테두리 · 반사가 출시급에 가깝다. 남은 것은 폰 화면 속 작은 글자(pv-16, P4)와 점토 조각의 뜻 맞춤(pv-17).
5. **대비** — 실사 위에 문구를 올리지 않았다(튀어나온 카드는 흰 면 위 글자). 수치 대비는 P5 measure 로 확인.
6. **모바일 = PC 수준** — hero mobile 첫 화면(390×844)에 헤드라인 두 줄 · 주 CTA(폭 가득) · 실사 카드 윗부분이 들어온다. 히어로 지난 화면은 하단 고정 brandSolid + 상단 neutralWeak(pc-06). mobile 목업 속 글자 선명도는 PC 보다 떨어진다(pv-16).

## 요약
- Critical 0 · Major 6 · Minor 14 (미해결 Critical 0 · Major 0 · Minor 6 — pv-10 · 16 · 17 · 18 · 19 · 20)
- 회차 1 → 2: A 지적 중 pv-01(Major) · 07 · 08 · 09 · 11 · 12 · 13 해결, pv-10 · 16 일부 남음(open). B 지적 7건은 A 선택으로 범위 밖(resolved). 새 지적 4건(pv-17~20, 모두 Minor).
- 판정: PASS — 미해결 Critical/Major 0 (미해결 Minor 6 은 막지 않는다 — /rules 확정 또는 P4 에서 반영 권장)
