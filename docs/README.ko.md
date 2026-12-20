<h1 align="center">Design Codex</h1>

<p align="center">
  <strong>사람을 위한 라이브 인터랙티브 웹 디자인 벤치마크와 AI 코딩 에이전트를 위한 기계 판독형 <code>DESIGN.md</code> + CSS 토큰 패키지를 제공하는 오픈소스 라이브러리입니다.</strong>
</p>

<!-- i18n-nav:start -->
<p align="center">
  <a href="../README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <strong>한국어</strong> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.de.md">Deutsch</a>
</p>
<!-- i18n-nav:end -->

<p align="center">
  <strong>라이브 데모:</strong> <a href="https://design-codex-rho.vercel.app/ko">https://design-codex-rho.vercel.app/ko</a> ·
  <a href="https://design-codex-rho.vercel.app/llms.txt">llms.txt</a>
</p>

---

## 왜 Design Codex인가요?

AI 코딩 에이전트는 React, Tailwind, HTML을 손쉽게 작성하지만, 엄격한 미적 가이드라인이 없으면 천편일률적인 보라색 그라데이션, 과도한 그림자, 일관성 없는 여백으로 수렴합니다.

Design Codex는 이중 표면(dual-surface) 아키텍처로 이를 해결합니다:

- **사람을 위한 화면 (`/`, `/styles/[slug]`, `/<locale>/...`)**: 격리된 `iframe` 뷰포트(`데스크톱`, `768px 태블릿`, `390px 모바일`)에서 실제 반응형 인터랙티브 데모를 확인하고, 색상 팔레트를 탐색하며, 8개 인터페이스 언어를 전환하고, 한 번의 클릭으로 AI 프롬프트 팩(영문 원본 또는 현지화 작업 래퍼)을 복사할 수 있습니다.
- **AI 에이전트를 위한 엔드포인트 (`/llms.txt`, `/specs/[slug]`, `/specs/[slug]/tokens.css`)**: 접두사 없는 안정적인 URL에서 HTML 없는 순수 Markdown 명세와 원본 CSS 사용자 지정 속성을 직접 가져옵니다.

---

## 포함된 벤치마크 표준

### 풀페이지 디자인 표준

| Slug | 이름 | 카테고리 | 모드 |
| :--- | :--- | :--- | :--- |
| `liquid-glass` | 스페이셜 리퀴드 글래스 | `product-app` | `light` |
| `bento-spotlight` | 스포트라이트 Bento 쇼케이스 | `product-app` | `dark` |
| `retro-desktop-os` | 레트로 데스크톱 OS 홈 | `creative-showcase` | `light` |
| `spatial-canvas` | 무한 공간 캔버스 | `creative-showcase` | `light` |
| `prism-kinetic` | 크로매틱 키네틱 쇼케이스 | `creative-showcase` | `dark` |
| `hardware-minimal` | 플래그십 하드웨어 내러티브 | `hardware` | `light` |
| `editorial-atelier` | 에디토리얼 브랜드 플래그십 | `brand-editorial` | `light` |
| `ai-canvas-product` | 모던 AI & 프로덕트 페이지 | `product-app` | `light` |
| `obsidian-flagship` | 누아르 럭셔리 플래그십 | `brand-editorial` | `dark` |
| `neo-brutalist` | 스위스 네오 브루탈리즘 팝 | `creative-showcase` | `light` |
| `corporate-trust` | 모던 엔터프라이즈 트러스트 | `enterprise` | `light` |
| `dark-precision-saas` | 프리시전 다크 개발자 SaaS | `developer-saas` | `dark` |

### 고빈도 UI 컴포넌트 키트

| Slug | 이름 | 카테고리 | 모드 |
| :--- | :--- | :--- | :--- |
| `spotlight-cards` | 3D 글레어 & 스포트라이트 카드 | `interactive` | `dark` |
| `magnetic-dock` | 마그네틱 독 & 래디얼 메뉴 | `interactive` | `dark` |
| `kinetic-typography` | 키네틱 텍스트 & 스플릿 플랩 키트 | `interactive` | `dark` |
| `command-beam` | ⌘K 커맨드 팔레트 & 시그널 빔 | `interactive` | `dark` |
| `progress-bars` | 프로그레스 바 & 미터 | `progress` | `light` |
| `loading-orbitals` | 로딩 오비탈 & 스피너 | `loading` | `dark` |
| `step-indicators` | 스텝 인디케이터 & 파이프라인 | `progress` | `dark` |
| `skeleton-shimmer` | 스켈레톤 쉬머 키트 | `loading` | `light` |
| `toast-notifications` | 토스트 & 피드백 키트 | `feedback` | `light` |
| `tactile-controls` | 택타일 마이크로 컨트롤 | `feedback` | `light` |

---

## 국제화 (i18n)

Design Codex는 **영어(`en`)를 기본값**으로 하며 8개 언어를 기본 지원합니다. 모든 로케일은 [src/i18n/locales.json](../src/i18n/locales.json)에서 단일 소스로 관리됩니다:

- **SEO 친화적 서브패스 라우팅**: 영어는 접두사 없는 URL(`/`, `/styles/[slug]`, `/contributing`)을 유지하고, 나머지 언어는 `src/proxy.ts`와 정적 사전 렌더링을 통해 `/<locale>/...`(`/zh-CN`, `/zh-TW`, `/ja`, `/ko`, `/es`, `/fr`, `/de`)로 제공됩니다. `hreflang` 메타데이터, 쿠키 기반 언어 저장, `?lang=` 하위 호환 리다이렉트를 지원합니다.
- **언어별 번들 분할**: 각 언어의 UI 문자열과 현지화 AI 프롬프트 래퍼는 독립된 `src/i18n/messages/<locale>.json` 파일에 저장되며 서버에서 동적으로 로드되므로 브라우저에는 활성 언어만 전송됩니다.
- **점진적 콘텐츠 번역**: 스타일 메타데이터(`content/styles/*/meta.json`)와 데모(`src/demos/*/copy.ts`)는 `en`만 필수이며 추가 언어는 선택 사항입니다. 누락된 항목은 `pickLocalized()`를 통해 안전하게 폴백됩니다.
- **자동 일관성 검증**: `npm run validate:i18n`이 사전 키·플레이스홀더 일치 여부, 모든 README의 `## ` 섹션 수, 스타일 슬러그 포함 여부, 상대 링크를 검증합니다. `npm run i18n:sync-nav`로 모든 README의 언어 바로가기 바를 자동 동기화할 수 있습니다.

새 언어를 추가하는 단계별 체크리스트는 [CONTRIBUTING.md](../CONTRIBUTING.md)를 참고하세요.

---

## 프로젝트 구조

```text
design-codex/
├── content/styles/<slug>/       # 프레임워크 독립형 디자인 표준 (meta.json, DESIGN.md, tokens.css, snippet.html)
├── docs/README.<locale>.md      # 루트 README.md와 동기화되는 다국어 README 문서
├── src/i18n/                    # 로케일 레지스트리(locales.json), 설정·헬퍼, 지연 로더 및 messages/*.json
├── src/demos/<slug>/            # tokens.css를 사용하는 인터랙티브 데모 (Page.tsx + copy.ts)
├── src/lib/                     # 콘텐츠 로더, 사이트 설정, 공용 타입, 프롬프트 및 llms.txt 빌더
├── src/components/              # 갤러리 UI, 워크벤치, LanguageSwitcher, LocalizedLink, Markdown 뷰어
├── src/proxy.ts                 # Next.js 16 Proxy (필요 시 로케일 라우팅, ?lang= / 쿠키 처리)
├── src/app/[locale]/            # 정적 사전 렌더링된 다국어 갤러리, 워크벤치, 기여 가이드
├── src/app/preview/[slug]/      # 격리된 iframe 미리보기 라우트
├── src/app/llms.txt/            # AI 탐색 인덱스
├── src/app/specs/[slug]/        # 순수 Markdown 명세 및 원본 tokens.css 엔드포인트
└── scripts/                     # 스타일 표준, i18n 사전 및 README 동기화 CI 검증 스크립트
```

---

## 빠른 시작

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

### 검증 및 빌드

```bash
npm run validate        # 스타일 표준 및 i18n/README 검증 모두 실행
npm run validate:styles # content/styles/* 폴더와 src/demos/registry.ts 검증
npm run validate:i18n   # locales.json, messages/*.json 및 모든 README 검증
npm run i18n:sync-nav   # README.md 및 docs/README.*.md의 언어 이동 바 재생성
npm run lint            # ESLint 실행
npm run build           # 프로덕션 Next.js 번들 빌드
```

---

## 배포 (Vercel / Cloudflare Pages / VPS)

Design Codex는 데이터베이스 의존성이 없는 파일 시스템 기반 프로젝트입니다:

1. [.env.example](../.env.example)을 `.env.local`로 복사하고 `NEXT_PUBLIC_SITE_URL`에 사용자 지정 도메인(예: `https://designcodex.dev`), `NEXT_PUBLIC_GITHUB_URL`에 저장소 주소를 설정합니다.
2. GitHub에 푸시한 뒤 **Vercel** 또는 **Cloudflare Pages**에 연결하고 플랫폼 DNS 설정에서 도메인을 바인딩합니다.
3. 표준 Next.js App Router와 정적 파일 읽기로 동작하므로 Nginx/Caddy 뒤의 모든 Node.js VPS에서도 셀프 호스팅(`npm run build && npm start`)할 수 있습니다.

---

## 기여 및 라이선스

새로운 디자인 표준과 언어 번역을 포함한 커뮤니티 Pull Request를 환영합니다! PR을 제출하기 전에 [CONTRIBUTING.md](../CONTRIBUTING.md)를 읽어 주세요.

[MIT License](../LICENSE) 하에 배포됩니다.
