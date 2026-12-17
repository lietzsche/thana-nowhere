# DESIGN — Darkroom & Matte Proof Sheet

## 1. 시각 세계관 (Visual World)

지하 서브컬처 클럽 ‘춘희’의 어두운 벽면(**Darkroom**, `#0e0e0e`) 위에 액자 없이 고정된 빛 흡수 무광 인쇄지(**Matte Proof Sheet**, `#eae7e1`)와 인쇄 재단선(`┌`, `┘`)을 모티프로 삼습니다. 네온 효과·글래스모피즘 카드 남용·둥근 알약형 장식을 배제하고 날카로운 재단 직선과 절제된 크림슨 포인트만 사용합니다.

## 2. 컬러 토큰

- `--bg-room: #0e0e0e` — 전시장 기본 암실 배경 (`color-scheme: dark`, 다크 스크롤바 `#383532`)
- `--bg-surface: #141313` — 암실 위 카드·상단 바·모달 보조 표면
- `--bg-paper: #eae7e1` — 스테이트먼트·가격표 무광 아카이벌 인쇄 지면
- `--ink-primary: #121110` — 지면 본문 및 제목 잉크 (`#eae7e1` 대비 `15.1:1`, AAA)
- `--ink-muted: #54504b` — 지면 보조 메타데이터 (`#eae7e1` 대비 `6.5:1`, AA)
- `--text-room: #edeae4` — 암실 본문 텍스트 (`#0e0e0e` 대비 `16.2:1`, AAA)
- `--text-room-muted: #a8a29c` — 암실 보조 텍스트 (`#0e0e0e` 대비 `7.6:1`, AAA)
- `--crimson-poster: #981e34` — 주요 강조 버튼(소장 문의 등) 채움 배경 (`#ffffff` 텍스트 대비 `6.8:1`, AA)
- `--crimson-qr: #d83b55` — 암실 위 벡터 QR 코드 그래픽 (`#0e0e0e` 대비 `4.4:1`, WCAG 1.4.11 비텍스트 명암비 충족)
- `--crimson-ui: #e4586e` — 암실 위 크림슨 텍스트·라벨·보더 (`#0e0e0e` 대비 `5.4:1`, WCAG 1.4.3 AA 충족)
- `--cover-red: #c9332b` — 큐레이팅북 표지·뒤표지 지면 (`#151313` 잉크 대비 `4.6:1`)

## 3. 타이포그래피 및 조판 규칙

- **서체**: `Pretendard Variable` (`pretendardvariable-dynamic-subset.min.css`) 단일 패밀리 위계 운용
- **한글 조판**: 본문 `word-break: keep-all`, `text-wrap: pretty`, 줄높이 `1.68`–`1.76`, 최대 글줄 길이 `65ch` 이내, 둥근 따옴표(`‘…’`) 및 겹화살괄호(`《OUT》`), 곱셈 기호(`×`), 엔 대시(`–`) 적용
- **수치 정렬**: 작품 번호(`01`–`12`), 규격(mm), 가격(KRW), 페이지 인디케이터(`1 / 6`, `1 / 3`, `1 / 12`) 전 구간 `font-variant-numeric: tabular-nums` 적용
- **최소 가독 크기**: 모든 기능성 UI·메타 텍스트 최소 `11.5px` 이상 유지

## 4. 반응형·모바일 네이티브·접근성 기준

- **뷰포트 전 구간 무결성**: `320×568` 초소형 세로 화면과 `844×390` 모바일 가로 화면부터 `1920×1080` 데스크톱까지 수평 오버플로나 행 겹침 없이 대응 (`/price/` 슬라이드는 저해상도·가로 모드에서 내부 수직 스크롤 자동 전환, `390px` 이상 스마트폰에서는 상단 5개 전시 탭 무스크롤 전체 노출 및 `320px`에서는 현재 탭 자동 중앙 정렬·마스크 페이드 적용)
- **터치 & 제스처**: `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, 버튼 프레스 피드백 `:active { transform: scale(0.96) }`, 속도 감지형 플릭 스와이프 + 끝단 러버밴딩 저항 + `touchcancel`/`blur` 복구 지원
- **3D 큐레이팅북 물성 모션·듀얼 레이어 가독성 및 무깜빡임 2D 하드웨어 줌 (`/book/`)**: 웹 플립북 표준(`StPageFlip`·`Turn.js`·`Codrops BookBlock`)에 맞춰 버튼·외곽 여백 탭 넘김은 `960ms`(`880ms` 양면 스프레드) `cubic-bezier(0.645, 0.045, 0.355, 1)` 곡선을, 드래그 해제는 잔여 각도·속도 비례 `440–920ms` `cubic-bezier(0.22, 0.61, 0.36, 1)` 감속을 적용. 소형 도록 본문 가독성과 모바일 브라우저 확대 깜빡임 방지를 동시에 달성하기 위해 **PhotoSwipe v5 방식의 3D/2D 레이어 분리 아키텍처**를 채택하여, 3D 플립 무대(`perspective` + `preserve-3d`)는 항상 `1×`에 고정하고 확대 시 사전 디코딩(`img.decode()`)·서브픽셀 정렬(`<= 0.02px` 오차)된 평면 2D GPU 레이어(`#zoom-overlay` → `#zoom-sheet`)로 무중단 핸드오프하며 `requestAnimationFrame` 배칭·iOS Safari `gesture*`/`passive: false` 멀티터치 격리·터치 더블탭 후 합성 `dblclick` 중복 토글 차단·온디맨드 `will-change: transform`을 적용. 또한 3단계 글자 크기(`1rem` / `1.14rem` / `1.32rem`) 조절이 가능한 페이지 동기화 `읽기 모드`(WCAG 2.2 SC 1.4.4·1.4.10 충족)를 함께 제공
- **포인터·모션·모바일 핀치 줌 합성 분기**: 호버 스타일은 `@media (hover: hover) and (pointer: fine)`으로 격리해 터치 기기 스티키 호버를 방지하고, `@media (hover: none), (pointer: coarse)` 터치 환경에서는 상단 고정 바(`.site-topbar`)의 `backdrop-filter`를 해제(`rgba(14, 14, 14, 0.97)`)하여 네이티브 핀치 줌 시 고정 블러 셰이더 재샘플링 깜빡임을 차단. 페이지 전환 `@view-transition { navigation: auto; }` 및 모션은 `@media (prefers-reduced-motion: reduce)`을 준수
- **키보드·스크린리더 접근성**: 모든 인터랙티브 타깃 WCAG 2.2 SC 2.5.8(`>= 24×24px`, 주요 컨트롤 `36–44px`) 충족, 비활성 슬라이드·리프 `inert` 처리로 화면 밖 포커스 누수 차단, 네이티브 `<dialog>`(`showModal()`) 닫힘 시 트리거 포커스 복원 및 `aria-live="polite"` 상태 알림 제공
