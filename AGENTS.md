# Agent Rules

## 프로젝트 구조 및 인수인계 문서

- 작업을 시작하기 전에 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)와 [docs/HANDOFF.md](docs/HANDOFF.md)를 먼저 읽어 `site/` 정적 라우트 구조, GitHub Pages 자동 배포 방식, 교정된 전시 데이터 및 주의사항을 파악합니다.
- 구조나 주요 운영 방식이 바뀌면 커밋 전 [docs/HANDOFF.md](docs/HANDOFF.md)(필요 시 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md))를 최신 상태로 함께 갱신합니다. (단, 비밀번호·API 토큰 등 민감 정보는 절대 기록하지 않습니다.)
- 세션을 마무리하거나 새 세션으로 교체할 때 진행 맥락·결정 사항·다음 할 일을 [docs/HANDOFF.md](docs/HANDOFF.md)에 반영하고 커밋·푸시합니다.

## 자동 배포 및 운영 환경 (GitHub Pages)

- **푸시만으로 자동 배포**: `main` 브랜치에 `git push`하면 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)이 공식 `actions/upload-pages-artifact`(`path: ./site`) 및 `actions/deploy-pages`를 통해 `https://lietzsche.github.io/something/`에 자동 배포합니다.
- **외부 API 토큰 불필요**: GitHub Actions 내장 `GITHUB_TOKEN`(`pages: write`, `id-token: write`)만으로 배포되므로 별도 외부 시크릿을 요구하거나 추가하지 않습니다.
- **배포 트리거 예외**: [.github/workflows/deploy.yml](.github/workflows/deploy.yml)에 `paths-ignore`(`docs/**`, `.agents/**`, `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `README.md`, `skills-lock.json`)가 설정되어 있어 문서·스킬만 수정된 푸시는 불필요한 재배포가 생략됩니다. (`site/` 또는 워크플로 변경 푸시, 혹은 `workflow_dispatch` 수동 실행 시 배포)
- **배포 확인**: `gh run list --limit 3`으로 워크플로 성공 여부를 확인하고, `https://lietzsche.github.io/something/` 실응답으로 반영을 검증합니다.

## Git 워크플로우 (필수)

- **작업 완료 시 항상 커밋 및 푸시**: 모든 작업을 마칠 때마다 `git status`로 불필요한 임시 파일이나 민감 정보가 없는지 확인한 후 `git commit` 및 `git push`합니다.
- **한글 커밋 메시지 작성**: 모든 커밋 메시지는 반드시 **한글**로 변경 의도가 명확히 드러나도록 작성합니다.
