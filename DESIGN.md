# DESIGN — Darkroom & Matte Proof Sheet

## 1. 시각 세계관 (Visual World)
지하 서브컬처 클럽 ‘춘희’의 어두운 벽면(**Darkroom**, `#0e0e0e`) 위에 액자 없이 고정된 빛 흡수 무광 인쇄지(**Matte Proof Sheet**, `#eae7e1` / `#d8d6d4`)와 인쇄 재단선(`┌`, `┘`)을 모티프로 삼습니다.

## 2. 컬러 토큰
- `--bg-room: #0e0e0e` — 전시장 기본 암실 배경
- `--bg-surface: #141313` — 암실 위 카드 및 모달 보조 표면
- `--bg-paper: #eae7e1` — 스테이트먼트·가격표 무광 아카이벌 인쇄 지면
- `--ink-primary: #121110` — 지면 본문 및 제목 잉크 (`#eae7e1` 대비 `15.1:1`, AAA)
- `--ink-muted: #54504b` — 지면 보조 메타데이터 (`#eae7e1` 대비 `6.5:1`, AA)
- `--text-room: #edeae4` — 암실 본문 텍스트 (`#0e0e0e` 대비 `16.2:1`, AAA)
- `--text-room-muted: #a8a29c` — 암실 보조 텍스트 (`#0e0e0e` 대비 `7.6:1`, AAA)
- `--crimson-poster: #981e34` — 주요 강조 버튼 채움 배경 (흰색 텍스트 대비 `6.8:1`)
- `--crimson-qr: #d83b55` — 암실 위 벡터 QR 코드 그래픽 (`#0e0e0e` 대비 `4.4:1`, WCAG 1.4.11 충족)
- `--crimson-ui: #e4586e` — 암실 위 크림슨 텍스트·라벨·보더 (`#0e0e0e` 대비 `5.4:1`, WCAG 1.4.3 AA 충족)
- `--cover-red: #c9332b` — 큐레이팅북 표지·뒤표지 지면 (`#151313` 잉크 대비 `4.6:1`)

## 3. 타이포그래피 및 조판 규칙
- **서체**: `Pretendard Variable` (`pretendardvariable-dynamic-subset.min.css`) 단일 패밀리 위계 운용
- **한글 조판**: 본문 `word-break: keep-all`, `text-wrap: pretty`, 줄높이 `1.68`–`1.76`, 최대 글줄 길이 `65ch` 이내, 둥근 따옴표(`‘…’`) 및 겹화살괄호(`《OUT》`), 곱셈 기호(`×`), 엔 대시(`–`) 적용
- **수치 정렬**: 작품 번호(`01`–`12`), 규격(mm), 가격(KRW), 페이지 인디케이터(`1 / 6`, `1 / 3`) 전 구간 `font-variant-numeric: tabular-nums` 적용
- **최소 가독 크기**: 모든 기능성 UI·메타 텍스트 최소 `11.5px` 이상 유지

## 4. 인터랙션 및 접근성 기준
- 모든 인터랙티브 컨트롤 최소 터치 영역 `44×44px` 확보 및 `:focus-visible` `2px` 고대비 포커스 링 제공
- 포인터 호버 효과는 `@media (hover: hover)` 내부로 한정, 모션은 `@media (prefers-reduced-motion: reduce)` 즉시 감쇠 지원
- 라이트박스 및 상세 모달은 네이티브 `<dialog>`(`showModal()`) + `overscroll-behavior: contain` + 닫힘 시 트리거 포커스 복원 적용
