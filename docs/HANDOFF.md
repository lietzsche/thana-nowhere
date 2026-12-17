# something 작업 인수인계 (Handoff)

> 상세 아키텍처와 교정 내역은 [docs/ARCHITECTURE.md](ARCHITECTURE.md)를 참고하세요.

## 1. 현재 운영 상태

- **프로덕션 URL**: `https://lietzsche.github.io/something/`
- **호스팅 및 자동 배포**: GitHub Pages (`build_type: workflow`). `main` 브랜치에 `site/` 변경 사항을 푸시하면 `.github/workflows/deploy.yml`이 외부 시크릿 없이 `site/` 디렉터리만 아티팩트로 패키징하여 자동 배포합니다.
- **설치된 에이전트 스킬 (`.agents/skills/`, 총 24종)**:
  - 스킬 탐색·문서화·인수인계: `find-skills`, `visual-explainer`, `handoff`, `pdf`
  - GitHub Pages·CI/CD: `publish-to-pages`, `github-actions-templates`, `create-github-action-workflow-specification`
  - 웹 품질·성능·SEO·테스트: `web-quality-audit`, `core-web-vitals`, `performance`, `accessibility`, `seo`, `best-practices`, `webapp-testing`
  - UI·디자인·타이포그래피·접근성: `frontend-design`, `impeccable`, `web-design-guidelines`, `better-interface`, `better-accessibility`, `better-colors`, `better-layout`, `better-typography`, `better-ui`, `better-writing`

## 2. 구현 완료 항목

1. **메인 포스터 및 4코너 QR 완성 (`/`, `site/index.html`)**:
   - `<picture>` WebP(`157KB`, 기존 `650KB` 대비 75.8% 경량화) + JPG 폴백 + `fetchpriority="high"` + Speculation Rules 프리렌더링 적용
   - 4개 코너 모두 `https://lietzsche.github.io/something/` 하위 경로로 인코딩된 벡터 SVG QR 및 실제 클릭 링크(`<a>`) 연결 완료:
     - 왼쪽 상단: `PRICE LIST` → `./price/`
     - 오른쪽 상단: `PORTFOLIO` → `./portfolio/` (미연결 상태였던 포트폴리오 코너를 12점 출품작 아카이브로 완성)
     - 왼쪽 하단: `ARTIST STATEMENT` → `./statement/`
     - 오른쪽 하단: `BROCHURE` → `./book/`
2. **원고 추출·오타 교정 및 벡터 PDF 3종 생성 (`site/assets/docs/`)**:
   - `artist-statement-1p.pdf` (`338KB`, 텍스트 검색 가능 벡터 A4 1페이지, `장미발`→`장미밭` 등 교정)
   - `curating-book.pdf` (`1.81MB`, 텍스트 검색 가능 벡터 A4 6페이지, `정낙`→`정작`·`Incubater`→`Incubator`·`기과한`→`기괴한`·`반속`→`반송`·`Vip Seat`→`VIP Seat` 등 전수 교정) 및 고해상도 북릿 이미지 `p1.webp`~`p6.webp` 재생성
   - `price-list.pdf` (`1.09MB`, A4 3페이지 벡터 가격표)
3. **전 화면 반응형·접근성·품질 검수 통과**:
   - `/statement/`를 래스터 이미지 뷰어에서 **데스크톱 2단 / 모바일 1단 실제 웹 타이포그래피 조판 시트**로 업그레이드하여 모바일 확대 없이도 선명한 열람 및 텍스트 복사·검색 지원
   - `/qr/`에 암실 테마 PNG(`out-qr.png`)뿐 아니라 실제 인쇄·저조도 스캔 신뢰성을 높인 고대비 인쇄용 PNG(`out-qr-print.png`) 다운로드 추가
   - `impeccable detect` 전 파일 경고 `0건([])` 검증 완료

## 3. 향후 확장 및 유지보수 참고

- **커스텀 도메인 연결 시**: `site/CNAME` 파일에 도메인명을 추가하고, `site/` 내 HTML의 `canonical`·`og:url`·`og:image` 절대 URL과 QR 코드 매트릭스(`site/index.html`, `site/qr/index.html`, `site/assets/qr/*`)를 새 도메인 기준으로 재생성한 뒤 `main`에 푸시하면 됩니다.
