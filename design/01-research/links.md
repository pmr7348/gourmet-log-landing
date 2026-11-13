# 레퍼런스 링크

PC 웹사이트처럼 uibowl 에 없는 레퍼런스는 여기에 링크를 적는다. `/collect` 가 `capture-refs` 로 링크마다 화면 크기별(예: desktop · mobile)로 캡처해 `inbox/` 에 넣는다.
`design/config.json` 의 `referenceSource` 에 `capture` 가 있어야 한다.

- **URL** — 그 화면이 바로 열리는 주소. 하위 페이지를 스스로 찾아 들어가지 않는다 → 보고 싶은 화면마다 한 줄
- **앱** — 사이트 표기. 소문자 영문·숫자 한 토큰, `-` 없음 (예: `notion` · `stripe`). 같은 사이트는 항상 같은 표기
- **화면** — 소문자 kebab-case 의미 이름 (예: `home` · `pricing` · `search-result`)
- **화면 크기** — `design/config.json` 의 viewports 이름 쉼표 목록. 비우면 전부 (반응형 비교)

로그인이 필요한 화면 · 메뉴를 눌러야 보이는 상태는 자동으로 찍지 않는다. 결과는 `capture-report.md` 에 남고, 실패한 장은 그 파일명대로 직접 캡처해 `inbox/` 에 넣는다.

| URL | 앱 | 화면 | 화면 크기 |
|---|---|---|---|
| https://toss.im/ | toss | home |  |
| https://grail-app.com/ | grail | home |  |
| https://premotio.com/ | premotio | home |  |
| https://www.beliapp.com/ | beli | home |  |
| https://youate.com/ | ate | home |  |
| https://carnilove.ashfall.studio/ | carnilove | home |  |
