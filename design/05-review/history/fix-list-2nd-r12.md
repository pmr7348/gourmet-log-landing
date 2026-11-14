해결됨 — 라운드 12 PASS (개인정보 다이얼로그 개정 확인 · 새 Minor rv-62 · 남은 Minor rv-61 은 review.json 에만)
해결됨 — 라운드 11 PASS (rv-52 · rv-53 · rv-58 · rv-59 · rv-60 해결 · 새 Minor rv-61 은 review.json 에만)
해결됨 — 라운드 10 PASS (rv-54 · rv-55 · rv-56 · rv-57 해결 · 남은 Minor rv-52 · rv-53 · rv-58 · rv-59 · rv-60 은 review.json 에만)

# fix-list · 라운드 9 (2차 리디자인 · 최신 앱 화면 반영 라운드 — 검수 한도 초과 · 사용자 결정 라운드)

> 라운드 8 판정은 history/review-2nd-r8.json · history/fix-list-2nd-r8.md 에 보관. 이번 라운드는 앱 화면을 최신 앱(quality-r1) 캡처로 바꾼 것의 검수다. 운영 빌드(http://localhost:4791 · vite preview · dist) 실제 스크롤 8 크기 × 9 장면 × 진행 5 지점 측정은 라운드 8 과 ±1px로 같다. 근거: `~\AppData\Local\Temp\claude\8bf8f5df0344a5aa\3e47dc49-86da-48cd-b4af-24025d8e5d3a\scratchpad\qa10\`
> 고칠 것은 모두 에셋(앱 캡처 다시 찍기 · 렌더)이다. 코드 · 문구는 바꾸지 않는다.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-54 | solution-steps.default | Major | 2단계 폰 「식당 정하기」에서 꿈결국수 후보 옆이 「3번 방문」이다(8월 20일). hero-alert 는 11월 3일을 「2번째 → 3번째」라고 하므로 8월 20일에는 「1번 방문」이어야 한다(옛 캡처 값). 가상 데이터 복사본에서 꿈결국수 지난 방문 수를 1로 두고 register 를 다시 찍는다(42m · 맨 위 · 「가장 가까워요」는 유지). 그다음 blender phone-step2 정지 렌더와 public/assets/app/register.webp · public/assets/render/phone-step2.webp 를 바꾼다. desktop 3D 폰과 mobile 단계 카드 둘 다에서 확인 | prototype-builder | prd · usability:정확성 · pyramid-2 |
| 2 | rv-55 | hero-alert.default | Minor | notify 캡처 폰 화면에 앱 프로토타입 안내 두 줄(「…바로 평가해요」 · 「…예시예요」)이 남아 있다. 이 두 줄을 뺀 화면으로 바꾼다(그 자리는 잠금 화면 배경으로 잇거나, 안내 줄 없이 다시 찍는다) | prototype-builder | usability:이해가능성 · llm-inferred |
| 3 | rv-56 | hero-alert.default | Minor | notify-idle(알림이 오기 전 폰 화면)의 시계 아래와 화면 아래쪽에 밝기가 갑자기 바뀌는 가로 경계가 두 줄 있다. 이음 구간을 넓혀 부드럽게 섞거나 흐린 배경 한 장으로 다시 채운다. rv-55 와 같은 원본에서 함께 만든다 | prototype-builder | ui-detail:M |

- 남은 열린 지적은 review.json 에만 둔다. rv-57(기록 목록 크롭 아랫변의 반쪽 줄 · 목록에 8월 20일 꿈결국수 없음 · Minor · prototype-builder) · rv-58(design-rules 「41m」 표기 → 42m 정정 · Minor · rules-builder) · rv-52 · rv-53(라운드 8 Minor 그대로).
- 다시 판정할 때는 정식 캡처를 다시 찍고(에셋이 바뀌면 코드 해시가 같아도 hero-alert · solution-steps 캡처 이미지가 달라진다) 운영 빌드를 다시 만든다. 그 뒤 qa-01~08 을 같은 8 크기 × 진행 5 지점으로 돌린다. 범위가 에셋뿐이니 hero-alert · solution 장면 대조와 회귀 확인용 전체 실행이면 된다.
- **확인 필요(코디네이터 · 사용자, 라운드 6~8 과 같음):** 배포본 /api/signup 이 실제로 접수되는지. 데이터가 생길 수 있어 POST 시험은 하지 않았다.
- 이 라운드는 검수 한도(3라운드)를 넘긴 사용자 결정 라운드다. 다음 수정 · 재검수 라운드를 열지는 사용자가 정한다.
