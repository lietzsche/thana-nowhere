# something 아키텍처 및 운영 가이드

`something`(`https://lietzsche.github.io/something/`)은 아티스트 **THANA**의 개인 사진전 **《OUT》**(2026. 12. 18 – 12. 24, 서울 홍대 클럽 춘희)을 위해 원본 에셋·PDF 원고를 전수 추출·교정하고 **GitHub Pages** 정적 호스팅 및 오프라인 **PWA** 환경에 최적화해 구축한 디지털 전시 아카이브입니다.

제품 철학은 [PRODUCT.md](../PRODUCT.md), 다크룸·무광 프루프 시트 디자인 시스템은 [DESIGN.md](../DESIGN.md)에 정의되어 있습니다.

## 1. 기술 스택 및 인프라

- **호스팅**: GitHub Pages (`build_type: workflow`, Fastly CDN 기반 자동 HTTPS 서빙, 서버·DB 런타임 없음)
- **프로덕션 URL**: `https://lietzsche.github.io/something/`
- **배포 자동화**: `main` 브랜치 푸시 시 [.github/workflows/deploy.yml](../.github/workflows/deploy.yml)이 공식 `actions/configure-pages@v5` → `actions/upload-pages-artifact@v3`(`path: ./site`) → `actions/deploy-pages@v4`를 실행하여 자동 배포합니다.
  - 외부 API 시크릿이 전혀 필요 없으며, GitHub 기본 `GITHUB_TOKEN`(`pages: write`, `id-token: write`)만으로 동작합니다.
  - `docs/**`, `.agents/**`, `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `README.md`, `skills-lock.json`만 변경된 푸시는 `paths-ignore`로 불필요한 재배포를 생략합니다.

## 2. 라우트 및 정적 파일 구조 (`site/`)

| 경로 | 담당 파일 | 설명 |
| --- | --- | --- |
| `/` | `site/index.html`, `site/assets/out-main.webp`, `out-main.jpg` | **메인 전시 포스터 화면**: 순수 포스터 미학을 보존한 `100dvh` 무스크롤 뷰(`<picture>` WebP 157KB + JPG 폴백, `fetchpriority="high"`), 4코너 고대비 크림슨 벡터 SVG QR (`PRICE LIST`, `PORTFOLIO`, `ARTIST STATEMENT`, `BROCHURE`), Speculation Rules 프리렌더링, View Transitions, `ExhibitionEvent` JSON-LD |
| `/statement/` | `site/statement/index.html`, `site/assets/docs/artist-statement-1p.pdf`, `artist-statement-1p.webp` | **ARTIST STATEMENT (왼쪽 하단 QR)**: 통합 다크룸 상단 바 + 데스크톱 2단 재단선(`┌`/`┘`) / 모바일 1단 반응형 웹 조판 작가 노트 + `@media print` A4 인쇄 스타일 + 다음 관람 동선 안내 + 검색 가능 A4 벡터 `PDF` (`/note/` 경로는 자동 리다이렉트) |
| `/book/` | `site/book/index.html`, `site/assets/book/p1.webp`~`p6.webp`, `site/assets/docs/curating-book.pdf` | **BROCHURE (오른쪽 하단 QR)**: 통합 상단 바 + 데스크톱·가로 모드 CSS 3D 양면 스프레드 플립북 & 모바일 세로 모드 단면 풀사이즈 3D 스파인 플립북 + **듀얼 레이어 가독성 및 무깜빡임 2D GPU 줌 체계**(① 3D `perspective`/`preserve-3d` 무대와 분리된 사전 디코딩 평면 2D GPU 합성 레이어(`#zoom-overlay` → `#zoom-sheet`) 위에서 동작하는 `2025×2865` 원본 기반 **문단 클릭·더블탭·핀치·`Ctrl+휠` 225%~320% 고해상도 줌 & 경계 제한 드래그 패닝**, ② 현재 3D 북 페이지와 양방향 동기화되고 글자 크기를 3단계(`가-`·`가`·`가+`, `16px~21px`)로 조절하는 **리플로우 `읽기 모드` `<dialog>`**) + 검색 가능 6페이지 벡터 `PDF` |
| `/portfolio/` | `site/portfolio/index.html`, `site/assets/price/w01.webp`~`w12.webp` | **PORTFOLIO (오른쪽 상단 QR)**: `Section 1. Through (01–06)` · `Section 2. Throw (07–12)` 섹션 필터(`?section=1\|2`) + `#work-01`~`#work-12` 작품별 고유 딥링크 + 터치 스와이프 상세 해설 모달(`<dialog>`) + 작품 정보 자동 기입 `mailto:` 소장 문의 및 작품 링크 복사 + `ImageGallery` JSON-LD |
| `/price/` | `site/price/index.html`, `site/assets/price/w01.webp`~`w12.webp`, `site/assets/docs/price-list.pdf` | **PRICE LIST (왼쪽 상단 QR)**: 3페이지(`01–04` / `05–08` / `09–12`) 반응형 무광 가격표(`320×568` 및 가로 모드 행 겹침 방지 스크롤 지원, 비활성 슬라이드 `inert`) + `#work-01`~`#work-12` 딥링크 확대 모달(`<dialog>`, `/portfolio/#work-XX` 해설 직결 및 `mailto:` 소장 문의 포함) + 검색 가능 3페이지 벡터 `PDF` |
| `/qr/` | `site/qr/index.html`, `site/assets/qr/*` | **5종 경로 QR 허브 및 A4 안내판 인쇄**: 5개 전시 경로(`메인 포스터`, `작가 노트`, `큐레이팅북`, `포트폴리오`, `가격표`) 실시간 QR 전환 + 경로별 `2405×2405` 다크 PNG·인쇄용 고대비 PNG·SVG 즉시 생성 다운로드 + 링크 복사 + **`@media print` 전시장 비치용 A4 QR 안내판(`PRINT`)** |
| `/manifest.webmanifest`, `/sw.js` | `site/manifest.webmanifest`, `site/sw.js`, `site/apple-touch-icon.png`, `site/assets/icons/*` | **오프라인 지원 PWA**: 지하 전시장(클럽 춘희) 음영 지역을 대비해 코어 HTML 쉘을 프리캐시하고, 문서 내비게이션은 Network-First(오프라인 캐시 폴백), 이미지·PDF·Pretendard 웹폰트는 Stale-While-Revalidate 전략으로 서빙 |
| `404.html` | `site/404.html` | **GitHub Pages 커스텀 404**: 하위 어느 경로에서든 `/something/` 및 `/something/portfolio/`로 복귀시키는 다크룸 404 안내 화면 |
| `/robots.txt`, `/sitemap.xml` | `site/robots.txt`, `site/sitemap.xml` | 검색 엔진 크롤링 허용 및 정규 URL 6종 사이트맵 |

## 3. 원고 추출 및 교정 반영 내역

원본 에셋(래스터 PDF 및 브로슈어 WebP)에서 텍스트를 전수 추출해 아래 12건의 오타·문장 부호·표기 불일치를 모두 교정하고 모든 웹 화면과 벡터 PDF 3종에 일괄 반영했습니다.

- **작가 노트 (`/statement/`, `artist-statement-1p.pdf`)**:
  - `장미발 속 사무용 의자` → **`장미밭 속 사무용 의자`** (`05`장 오타 수정)
  - `화이트큐브` → **`화이트 큐브`** (브로슈어 `08`번 해설과 외래어 띄어쓰기 통일)
  - `ARTIST NOTE / 작가노트` → **`ARTIST STATEMENT / 작가 노트`** (메인 포스터 QR 라벨과 명칭 일치 및 띄어쓰기 교정)
  - 기존 텍스트 레이어 0바이트 래스터 PDF(1.50MB) → **검색·복사 가능한 2,583자 벡터 PDF(338KB)** 로 재제작
- **큐레이팅북 및 포트폴리오 (`/book/`, `/portfolio/`, `curating-book.pdf`)**:
  - `02. Live`: `정낙 네 개의 분할 화면` → **`정작 네 개의 분할 화면`**, `살아있는` → **`살아 있는`**, 문장 끝 마침표 누락(`교차한다` → **`교차한다.`**) 수정, `(Set of 3)` 표기 통일
  - `06. Incubater`: 영문 철자 오타 **`06. Incubator`** 로 수정, 본문 `기과한 대열` → **`기괴한 대열`** 오타 수정
  - `Section 2. Throw` 리드문: `내부세계의` → **`내부 세계의`** (전 문서 용어 띄어쓰기 통일)
  - `07. Return to Sender`: `반속 (Return to Sender)조차` → **`반송(Return to Sender)조차`** 오타 및 괄호 공백 수정
  - `08.Jackson Pollock`: 마침표 뒤 공백 추가(**`08. Jackson Pollock`**), 본문 `정작사진 속` → **`정작 사진 속`** 띄어쓰기 수정
  - `11. Vip Seat`: 대문자 표기 **`11. VIP Seat`** 로 가격표·본문과 통일, `회전 의자` → **`회전의자`** 표준어 반영
  - 전 구간 직선 따옴표(`'...'`)를 한글 편집 규격 둥근 따옴표(`‘…’`)로 교정
