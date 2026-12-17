# something 작업 인수인계 (Handoff)

> 상세 아키텍처와 원고 교정 내역은 [docs/ARCHITECTURE.md](ARCHITECTURE.md), 전시 철학은 [PRODUCT.md](../PRODUCT.md), 디자인 토큰은 [DESIGN.md](../DESIGN.md)를 참고하세요.

## 1. 현재 운영 상태

- **프로덕션 URL**: `https://lietzsche.github.io/something/`
- **호스팅 및 자동 배포**: GitHub Pages (`build_type: workflow`). `main` 브랜치에 `site/` 변경 사항을 푸시하면 [.github/workflows/deploy.yml](../.github/workflows/deploy.yml)이 외부 시크릿 없이 `site/` 디렉터리만 아티팩트로 패키징하여 자동 배포합니다.
- **참조 원본 보존**: 참조용 로컬 프로젝트 `C:\coding\thana`는 단 한 줄도 수정하지 않고 읽기 전용으로 보존했습니다.
- **설치된 에이전트 스킬 (`.agents/skills/` & `skills-lock.json`, 총 31종)**:
  - 자율 실행·스킬 탐색·문서화·인수인계 (5종): `afk`, `find-skills`, `visual-explainer`, `handoff`, `pdf`
  - GitHub Pages·CI/CD (3종): `publish-to-pages`, `github-actions-templates`, `create-github-action-workflow-specification`
  - 웹 품질·성능·오프라인 PWA·SEO·테스트 (8종): `web-quality-audit`, `core-web-vitals`, `performance`, `pwa-development`, `accessibility`, `seo`, `best-practices`, `webapp-testing`
  - UI·디자인·모바일 네이티브·제스처·뷰포트 감사 (15종): `frontend-design`, `impeccable`, `interface-review`, `viewport-audit`, `mobile-native`, `gestures`, `web-design-guidelines`, `better-interface`, `better-accessibility`, `better-colors`, `better-layout`, `better-motion`, `better-typography`, `better-ui`, `better-writing`

## 2. 구현 및 전수 감사 고도화 완료 항목

1. **메인 포스터 및 4코너 QR 완성 (`/`, `site/index.html`)**:
   - 순수 포스터 미학을 해치지 않도록 상단 크롬 없이 `<picture>` WebP(`157KB`, 기존 `650KB` 대비 76% 경량화) + JPG 폴백 + `fetchpriority="high"` + Speculation Rules 프리렌더링 + View Transitions 적용
   - 4코너 벡터 SVG QR 모두 라이브 경로(`./price/`, `./portfolio/`, `./statement/`, `./book/`)로 연결 완료
2. **원고 추출·오타 12건 교정 및 벡터 PDF 3종 생성 (`site/assets/docs/`)**:
   - `artist-statement-1p.pdf` (`338KB`, 2,583자 텍스트 검색 가능 벡터 A4 1페이지)
   - `curating-book.pdf` (`1.81MB`, 텍스트 검색 가능 벡터 A4 6페이지) 및 고해상도 북릿 이미지 `p1.webp`~`p6.webp`
   - `price-list.pdf` (`1.09MB`, A4 3페이지 벡터 가격표)
3. **77개 뷰포트(`7 라우트 × 11 해상도`) 실측 감사 결함 수정 및 관람 동선 고도화**:
   - **전시 통합 내비게이션 & 작품별 딥링크**: 모든 서브 페이지에 절제된 다크룸 상단 바(`←`, `작가 노트`, `큐레이팅북`, `포트폴리오`, `가격표`, `QR`, `PDF`/`PRINT`)를 도입(`390px` 이상 전 탭 무스크롤 노출, `320px` 현재 탭 자동 중앙 정렬 및 소프트 마스크 적용)하고, `#work-01`~`#work-12` 해시 딥링크(`hashchange` 포함)로 `/price/`와 `/portfolio/` 간 특정 작품을 양방향 연결
   - **컬렉터 소장 문의 동선**: `/portfolio/` 상세 리더와 `/price/` 확대 라이트박스에 작품 번호·제목·규격·가격이 자동 입력된 `mailto:` 소장 문의 링크 및 작품 고유 주소 복사 버튼 탑재
   - **`/price/` 소형·가로 뷰포트 겹침 해결 및 포커스 누수 차단**: `320×568` 및 `844×390` 가로 화면에서 고정 높이 격자로 인해 행이 겹치던 문제를 슬라이드 내부 수직 스크롤 및 유연 시트 높이로 해결하고, `/price/`와 `/book/`의 비활성 슬라이드·리프에 `inert`를 적용해 화면 밖 키보드 포커스 누수를 원천 차단
   - **전 기기 진짜 3D 큐레이팅북·듀얼 레이어 가독성 및 모바일 무깜빡임 줌 체계 (`/book/`)**: 모바일 세로 **단면 풀사이즈 3D 스파인 플립북** 및 가로·태블릿·데스크톱 **양면 펼침 3D 플립북**(`960ms` / `880ms` 종이 관성 곡선) 위에, 디지털 뮤지엄 도록 베스트 프랙티스(듀얼 레이어 뷰어 + 스마트 줌·패닝 + WCAG 1.4.10 리플로우·1.4.4 텍스트 확대)와 모바일 GPU 합성 베스트 프랙티스(PhotoSwipe v5 평면 2D 레이어 분리 패턴)를 반영해 두 가지 읽기 도구를 탑재:
     1) **무깜빡임 평면 2D GPU 고해상도(`2025×2865`) 줌 & 패닝 (`100% ↔ 225%`, 최대 `320%`)**:
        - **3D/2D 레이어 분리**: iOS Safari·인앱 `WKWebView`·Samsung Internet·Android Chrome에서 `perspective`+`preserve-3d` 3D 씬 자체를 스케일링하거나 확대 도중 `will-change`를 토글할 때 발생하는 GPU 텍스처 재할당·Z-파이팅 깜빡임을 근원 차단하기 위해, 3D 플립 무대(`#m-book-3d`, `#book-3d`)는 항상 `scale(1)`로 유지하고 사전 디코딩(`img.decode()`)·서브픽셀 정렬(`<= 0.02px` 오차)된 평면 2D GPU 레이어(`#zoom-overlay` → `#zoom-sheet`)에서 확대를 수행(진입 시 1 `rAF` 뒤 3D 무대 `is-3d-parked` 파킹, 축소 시 애니메이션 완료 전 언파킹)
        - **네이티브 핀치 충돌 및 더블탭 합성 이벤트 충돌 제거**: `<meta name="viewport">`의 사용자 확대 권한(WCAG 1.4.4)은 그대로 보존하면서, `#stage-wrap` 위 멀티터치 핀치·패닝(`passive: false` `preventDefault()`)과 iOS Safari `gesturestart`/`gesturechange`/`gestureend`를 격리하고 `requestAnimationFrame`으로 `translate3d(...) scale(...)` 갱신을 배칭하며, 터치 `touchend` 더블탭 직후 브라우저가 합성하는 `dblclick` 중복 발화로 인한 확대 즉시 축소 플리커를 차단
        - **모바일 전역 핀치 줌 합성 최적화**: `@media (hover: none), (pointer: coarse)` 환경에서 고정 상단 바(`.site-topbar`)의 `backdrop-filter: blur(10px)`를 `none`(`rgba(14, 14, 14, 0.97)`)으로 전환해 서브 페이지 네이티브 핀치 줌 시 고정 블러 셰이더 깜빡임을 제거하고, `/book/` `.m-leaf` 및 `/price/` `.slider-track`(평상시 2D `translateX` 유지)의 유휴 `will-change`를 제거해 모바일 GPU 타일 메모리 압박을 해소
     2) **양방향 페이지 동기화 `읽기 모드` (`<dialog>`, `?mode=reader`)**: 북릿에서 이탈하지 않고 현재 보고 있던 페이지(`1P`~`6P`)의 교정 완료 해설과 원화를 AAA 고대비(`15.1:1`) 무광 지면 웹 타이포그래피로 즉시 열람하며, 3단계 글자 크기 조절(`가-` `16px` / `가` `18.2px` 기본 / `가+` `21.1px`) 및 닫을 때 3D 북 페이지 자동 동기화 지원
   - **5종 QR 허브 및 전시장 비치용 A4 안내판 (`/qr/`)**: 5개 전시 경로별 실시간 QR 전환과 클라이언트 캔버스 기반 `2405×2405` 다크/인쇄용 PNG·SVG 다운로드, 그리고 `@media print` A4 단일 페이지 안내판 인쇄 기능 구현
   - **지하 전시장 대비 오프라인 PWA (`manifest.webmanifest`, `sw.js`)**: 설치형 아이콘 4종(`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`), 바로가기 4종, 오프라인 캐싱 서비스 워커 구축
   - **검증 결과**: `impeccable detect` 경고 `0건([])`, 정적 링크·매니페스트·SW·사이트맵·벡터 PDF 무결성 검증 오류 `0건`, Chrome Headless CDP 77개 뷰포트 감사 및 딥링크·인쇄·PWA 기능 테스트 전 항목 통과

## 3. 향후 확장 및 유지보수 참고

- **서비스 워커 캐시 갱신**: `site/` 정적 HTML·에셋 구조가 크게 변경될 경우 [site/sw.js](../site/sw.js) 상단의 `CACHE_VERSION` 문자열 버전을 올리면 기존 방문자 브라우저의 이전 캐시가 자동 정리됩니다.
- **커스텀 도메인 연결 시**: `site/CNAME` 파일에 도메인명을 추가하고, `site/` 내 HTML의 `canonical`·`og:url`·`og:image` 절대 URL, `manifest.webmanifest`(`id`, `start_url`, `scope`), 그리고 QR 코드 매트릭스(`site/index.html`, `site/qr/index.html`, `site/assets/qr/*`)를 새 도메인 기준으로 재생성한 뒤 `main`에 푸시하면 됩니다.
