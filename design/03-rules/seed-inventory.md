# SEED 목록 (설치된 패키지에서 확인)

- @seed-design/react 2.6.1 · @seed-design/css 2.9.2
- 출처: `node_modules/@seed-design/react/lib/index.d.ts` (값 export 573개) · `node_modules/@seed-design/css/all.css` 의 `--seed-…` 변수 602개 · `css/recipes/*.d.ts`
- 이 목록 밖의 이름은 매핑에 쓰지 않는다. 확인 스크립트: scripts/lib/seed.mjs (check-rules 가 같은 목록으로 대조)

## 컴포넌트 (하위 부품 제외 105개)
Accordion · ActionButton · ActionChip · ActionSheet · Article · AspectRatio · AttachmentDisplay · AttachmentInput · Avatar · Badge · BottomSheet · Box · BreakpointProvider · Callout · Celsius · CheckSelectBox · Checkbox · Chip · Column · ConsistentWidth · ContentDialog · ContentPlaceholder · ContextualFloatingButton · ContinuousDatePicker · ControlChip · Count · DatePicker · Dialog · Divider · ExtendedActionSheet · ExtendedFab · Fab · Field · Flex · Float · Footer · Grid · HStack · HelpBubble · Icon · IdentityPlaceholder · ImageFrame · Inline · Layout · LinkContent · List · LoadingIndicator · MannerTemp · Menu · NavigationMenu · NotificationBadge · PageBanner · Portal · PrefixIcon · ProgressCircle · PullToRefresh · QuantityPicker · RadioGroup · RadioSelectBox · ReactionButton · ResponsiveDialog · ResponsivePair · ResponsiveSidePanel · ScaleFeedback · ScrollFog · SegmentedControl · Select · SideNavigation · SidePanel · Skeleton · Slider · Snackbar · Stack · SuffixIcon · SwipeableMenuSheet · Switch · Tabs · TagGroup · Text · TimePicker · ToggleButton · TwoMonthDatePicker · VStack · VisuallyHidden · WeekDatePicker · WheelPicker · compareDates · dateKey · dateOnOrAfter · dateOnOrBefore · excludeDates · isSameDate · maxSelectionCount · pullToRefreshPreventPull · rangeDayCountAtLeast · rangeDayCountAtMost · tabsCarouselPreventDrag · useBreakpoint · useBreakpointValue · useResponsiveDialogContext · useResponsiveSidePanelContext · useScaleFeedback · useSnackbarAdapter · useSnackbarContext · useTextFieldWithGraphemes

## 이번 매핑에서 쓰는 컴포넌트와 확인한 props
- ActionButton: variant = brandSolid | neutralSolid | neutralWeak | criticalSolid | brandOutline | neutralOutline | ghost · size = xsmall(32) | small(36) | medium(40) | large(52) · layout = withText | iconOnly (css/recipes/action-button.d.ts)
- Badge: size = medium | large · variant = weak | solid | outline · tone = neutral | brand | informative | positive | warning | critical
- Text: textStyle = t1~t14 + Regular|Medium|Bold (+Static) · color = fg.* (react/lib/components/Text/Text.d.ts)
- 그 밖: Icon · Callout · PageBanner(PageBannerRoot · Content · Body · Title · Description · Button · CloseButton — variant = weak | solid · tone = neutral | informative | positive | warning | critical | magic; InlineBanner 는 @deprecated 라 쓰지 않는다) · TextField · Checkbox · Chip · ResponsiveDialog · ContentDialog · LoadingIndicator · Field

## 토큰 그룹 (이름 접두 · 개수)
- --seed… (602)

## 이번 시안 · 규칙에서 쓰는 토큰
- 색: --seed-color-bg-brand-solid · bg-brand-weak · bg-neutral-weak · bg-neutral-solid · bg-layer-default · bg-layer-basement · fg-neutral · fg-neutral-muted · fg-neutral-subtle · fg-neutral-inverted · fg-brand · stroke-neutral-muted · palette-gray-00/100/200/800/900/1000 · palette-carrot-100/200/300/400/900/1000 · palette-yellow-100 · palette-static-black-alpha-300/500 · palette-static-white-alpha-200/300/700
- 간격: --seed-dimension-x1 ~ x16 (x1=4 · x2=8 · x3=12 · x4=16 · x5=20 · x6=24 · x8=32 · x10=40 · x12=48 · x14=56 · x16=64)
- 글자: --seed-font-size-t3-static(13) · t4(14) · t5(16) · t6(18) · t7(20) · t8(22) · t10(26) · t11(28) · t12(32) · t13(40) · t14(48) · --seed-font-weight-medium/bold
- 모서리: --seed-radius-r1 ~ r6(24) · full · 그림자: --seed-shadow-s1~s3 · 모션: --seed-duration-d3~d6 · --seed-timing-function-enter/easing/enter-expressive
- 폰트 패밀리: --seed-font-family

## 2차 리디자인에서 추가로 확인한 것
- 다크 모드 범위 적용: `@seed-design/css/all.css` 에 `[data-seed-color-mode="dark-only"]` · `:root [data-seed-color-mode="dark-only"]` 선택자 확인 — 영역(요소) 단위로 의미 토큰이 다크 값으로 바뀐다(어두운 장면 · 내비 · 하단 고정 버튼 반전에 사용). `light-only` 도 같은 방식(어두운 영역 안 CTA 를 밝은 모드로 유지).
- 색: `--seed-color-palette-blue-100/200/1000`(다크 모드 blue-100 = #202742 남색 밤 · 라이트 blue-1000 = #032451) · `--seed-color-palette-carrot-100/600/800/900` · `--seed-color-palette-static-black-alpha-500/700` · `--seed-color-palette-static-white` · `--seed-color-stroke-neutral-muted` · `--seed-color-bg-neutral-solid` · `--seed-color-fg-neutral-inverted`
- 모션: `--seed-duration-d3~d6`(.15~.3s) · `--seed-timing-function-enter` · `enter-expressive` · `easing` · `exit`
- ActionButton variant `neutralSolid` 확인(내비 · 하단 고정 버튼) · Text textStyle `t14StaticBold` · `t12Bold` 등 css/recipes/text.d.ts
- three 0.187 (node_modules/three) — P4 폰 `.glb`(시안에서는 three 미사용)

- 앱 열기 링크(2026-11-29 확인): ActionButton 은 PrimitiveProps 를 받아 `asChild` 로 `a` 를 감쌀 수 있다(react/lib/components/ActionButton/ActionButton.d.ts · react-primitive/lib). 바깥 링크 표시 = `SuffixIcon`(svg) · 스크린리더 문구 = `VisuallyHidden` — 둘 다 index.d.ts export 확인. `@seed-design/react-icon` 은 설치돼 있지 않다(아이콘은 SVG 를 `svg` prop 으로 전달).
