# IBK Capital Myanmar (IBKCM)

미얀마 소액금융 상품을 영어(EN), 한국어(KO), 미얀마어(MY)로 안내하는 React 19 · TypeScript · Vite 웹 앱입니다. 개인·그룹 대출 비교, 상환액 계산, 영업점 검색, AML/CFT 자료 열람, 채용 지원과 고객 문의를 제공합니다.

**현재는 정적 데모입니다.** 백엔드 없이 실행할 수 있습니다. 문의나 지원을 완료해도 입력 내용이 서버에 전송되거나 저장되지 않습니다. 테스트에는 예시 정보만 사용하세요.

## 빠른 시작

Node.js **22.18.0 이상**과 npm이 필요합니다. 저장소 루트에서 실행하세요.

```sh
npm ci
npm run dev
```

터미널에 표시된 주소를 엽니다. 검사와 빌드 확인은 개발 서버를 종료한 뒤 또는 별도 터미널에서 아래 순서로 실행합니다.

```sh
npm run check
npm run format:check
npm run build
npm run preview
```

`check`는 타입 검사, ESLint, Vitest를 순서대로 실행합니다. 서식 오류는 `npm run format`으로 정리합니다. `build`는 TypeScript 검사 후 Vite로 `dist/`를 만듭니다. `preview`는 빌드 결과물을 로컬 서버로 띄워 미리 봅니다.

## 디렉터리 안내

| 경로                                 | 역할                                                                    |
| ------------------------------------ | ----------------------------------------------------------------------- |
| `src/main.tsx`, `src/app/`           | 앱 진입점, 페이지 선택, 공통 상태, 메뉴와 화면 이동 처리                |
| `src/pages/`                         | 회사·영업점·채용·문의·자료·오류 화면과 `home/`, `loans/`, `calculator/` |
| `src/components/`                    | 공통 폼, 모달, 검색, SVG와 `layout/`의 헤더·푸터·메뉴                   |
| `src/data/`, `src/i18n/`             | 업무 데이터와 언어별 문구                                               |
| `src/domain/loans/`, `src/services/` | 대출 규칙·상환 계산과 문의·지원 접수 함수                               |
| `src/lib/`, `src/hooks/`             | 해시 라우팅·검색·값 변환과 미디어 쿼리·메뉴·슬라이드 훅                 |
| `src/styles/`                        | 글꼴, 디자인 토큰, 기본 스타일, `components/`와 `pages/`의 CSS          |
| `tests/`                             | `calculator.test.ts`, `router.test.ts`, `integrity.test.ts`             |

## 백엔드 연동과 기능 확장

### 문의·지원 접수

먼저 [src/services/submissions.ts](src/services/submissions.ts)의 두 함수에서 `demoConfirmation()` 호출을 `fetch` 또는 API 클라이언트의 POST 요청으로 교체합니다.

| 화면          | 함수                | 공통 필드 `name`, `email`, `phone` 외에 보내는 값 |
| ------------- | ------------------- | ------------------------------------------------- |
| `ContactPage` | `submitInquiry`     | `subject`, `message`                              |
| `CareersPage` | `submitApplication` | `jobId`, `motivation`                             |

[DemoForm](src/components/DemoForm.tsx)은 반환값의 `ok`만 보고 완료·실패 화면을 선택하며 예외도 실패로 처리합니다. 서비스에서 HTTP 상태와 접수 결과를 확인해 `Promise<SubmissionResult>`로 반환하면 UI 컴포넌트를 그대로 쓸 수 있습니다. 현재 성공 타입은 `mode: 'demo'`로 고정되어 있으므로 실제 접수 방식에 맞게 타입을 바꾸고 `referenceId`에 서버 접수번호를 연결하세요.

### 상품·영업점·게시물과 대출 규칙

[src/data/](src/data/)의 상품, 영업점, 게시물, AML 자료, 채용 공고는 각 항목의 `id`로 구분합니다. REST API나 CMS로 옮길 때도 이 값을 유지해야 기존 링크와 채용 지원서의 공고 연결이 깨지지 않습니다. 현재 각 화면과 [통합 검색](src/lib/search.ts)은 정적 배열을 직접 읽습니다. 비동기로 전환할 때는 메뉴·검색·목록이 같은 데이터를 사용하도록 하고 로딩·빈 목록·오류 상태를 처리하세요.

대출 한도와 입력 범위는 [rules.ts](src/domain/loans/rules.ts), 상환표와 공제액은 [calculator.ts](src/domain/loans/calculator.ts), 화면에 표시하는 조건은 [products.ts](src/data/products.ts)에서 관리합니다. 정책이 바뀌면 세 곳을 함께 확인하세요.

### 운영 전 문구 변경

실제 접수나 분석 도구를 도입할 때는 [forms.ts](src/i18n/forms.ts)의 `formNote`, `apply`, `sent`, `applied`와 [common.ts](src/i18n/common.ts)의 `demo`, `policy`를 세 언어로 갱신하세요. `demo`는 푸터와 게시물 상세에, `policy`는 개인정보 처리방침 모달에 표시됩니다.

## 인수인계 문서

- [화면 구성과 상태 관리](docs/ARCHITECTURE.md)에서 라우팅, 다국어, CSS, SVG 규칙을 확인하세요.
- [콘텐츠 편집과 운영 검수](docs/CONTENT.md)에서 데이터 추가 방법과 계산기 산출 기준을 확인하세요.
- [배포와 복구](docs/DEPLOYMENT.md)에서 `main` 자동 배포 조건과 공개 전 점검 항목을 확인하세요.
