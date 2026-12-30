# 화면 구성과 상태 관리

[개발 시작하기](../README.md) · [콘텐츠 편집·검수](CONTENT.md) · [배포와 복구](DEPLOYMENT.md)

## 앱이 시작되는 순서

1. `index.html`이 앱의 진입점인 [src/main.tsx](../src/main.tsx)를 불러옵니다. `src/main.tsx`에서 `src/styles/index.css`를 불러오고 `#root`에 `SvgSprite`와 `App`을 차례로 렌더링합니다.
2. [src/app/App.tsx](../src/app/App.tsx)의 `App`이 `useRoute()`로 현재 주소를 읽고 `Context.Provider` 안에 `Header`, `main#main`, `Footer`, `GlobalOverlay`를 배치합니다.
3. `main` 안의 `Page`가 `route.page`에 따라 화면을 선택합니다. `key={route.page}`이므로 페이지 키가 바뀌면 해당 화면의 로컬 상태가 초기화됩니다. 같은 페이지에서 쿼리만 바꾸면 화면 인스턴스가 유지됩니다.

## 해시 라우팅

[src/lib/router.ts](../src/lib/router.ts)의 `pages`가 정의하는 경로는 10개입니다. 쿼리도 `#` 뒤에 넣습니다.

| 해시                         | 페이지 키          | 컴포넌트         | 사용하는 쿼리         |
| ---------------------------- | ------------------ | ---------------- | --------------------- |
| `#/`                         | `home`             | `HomePage`       | —                     |
| `#/products/individual-loan` | `navIndividual`    | `LoansPage`      | `product`, `section`  |
| `#/products/group-loan`      | `navGroup`         | `LoansPage`      | `product`, `section`  |
| `#/calculator`               | `commonCalculator` | `CalculatorPage` | `type`, `product`     |
| `#/aml-cft`                  | `aml`              | `LibraryPage`    | `category`, `doc`     |
| `#/branches`                 | `navBranches`      | `BranchesPage`   | `office`              |
| `#/about`                    | `navAbout`         | `AboutPage`      | `tab`                 |
| `#/activities`               | `archive`          | `LibraryPage`    | `category`, `article` |
| `#/careers`                  | `navCareers`       | `CareersPage`    | —                     |
| `#/contact`                  | `utilContact`      | `ContactPage`    | —                     |

`parseRoute(hash)`는 브라우저 상태를 읽거나 변경하지 않는 순수 함수입니다. 경로를 대조하고 `URLSearchParams`로 쿼리를 읽어 `{ page, hash, param }`을 반환합니다. 빈 해시와 `#`는 홈으로, 등록되지 않은 경로는 `notFound`로 해석해 `NotFoundPage`를 표시합니다. 쿼리 값의 유효성은 각 페이지가 판단합니다.

- 내부 링크는 `link(page, params)`, 상품 링크는 `productLink(product)`로 만듭니다. 영업점은 `link('navBranches', { office: 'pathein' })`처럼 ID를 씁니다. [findBranch](../src/data/branches.ts)는 영문명도 정확히 일치하면 허용하므로 기존 `#/branches?office=Pathein`도 열립니다.
- `useRoute`는 `useSyncExternalStore`로 해시를 구독합니다. 라우터는 별도의 내부 히스토리 스택을 유지하지 않습니다. `hashchange`나 `popstate`가 발생하면 `history.state`에서 현재 히스토리 항목을 확인합니다. `navigate`는 히스토리 항목을 추가하거나 교체한 뒤 구독자에게 알립니다.
- [LibraryPage](../src/pages/LibraryPage.tsx)와 통합 검색에서 내부 상세 링크를 열면 `followHashLink`가 `navigate`를 호출합니다. `navigate`는 새 히스토리 항목을 추가할 때 출발지 항목이 현재 세션에 속하는지 확인합니다. 같은 세션이면 출발지 해시를 새 항목의 `ibkRoute.originHash`에 기록합니다.
- 게시물이나 AML 요약 모달을 닫을 때 `LibraryPage`는 현재 분류를 유지한 목록 주소를 `closeModalRoute`에 넘깁니다. 현재 페이지 로드 이후 기록된 직전 해시가 목록 주소와 정확히 일치할 때만 `history.back()`을 호출합니다. 주소가 다르거나 직전 해시를 알 수 없으면 현재 히스토리 항목을 목록 주소로 교체합니다. 상세 링크로 직접 접속하거나 새로고침한 뒤 브라우저의 ‘뒤로 가기’로 이전 모달에 돌아온 경우도 여기에 해당합니다.

새 페이지를 추가할 때는 페이지 제목용 번역 키를 먼저 등록한 뒤 `pages`에 경로를 추가하고 `App.tsx`의 `Page` 분기에 연결하세요. 새 쿼리 매개변수가 필요하면 `Query`도 확장하세요. 메뉴 노출 위치는 [src/app/navigation.ts](../src/app/navigation.ts)에서 정합니다.

## 상태를 두는 위치

| 위치                                                | 관리하는 값                                                                                                                                  |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| URL 해시                                            | 위 표의 페이지와 쿼리. 게시물·AML 상세와 분류, 영업점 선택, 회사 소개 탭 등 공유할 수 있는 상태                                              |
| `App`과 [AppContext.tsx](../src/app/AppContext.tsx) | `App`이 언어와 전역 오버레이(드로어·모달) 상태를 관리합니다. `useApp()`은 `lang`, `setLang`, `open`, 현재 언어의 번역 객체 `t`를 제공합니다. |
| 화면·컴포넌트                                       | 검색어, 영업점 지역 필터, 선택한 채용 공고, 폼 오류·제출 상태, 슬라이드 위치, 계산기 입력값과 상환 방식                                      |

해시가 바뀌면 `App`이 전역 메뉴(`drawer`), 사기 예방 안내(`fraud`), 개인정보 처리방침(`privacy`), 검색(`search`)을 닫습니다. `CareersPage`는 선택한 공고에 따라 채용 지원 모달을 표시합니다. 계산기 링크에는 금액·기간·금리·수수료율과 상환 방식이 포함되지 않습니다.

### 스크롤과 키보드 포커스

[src/app/useNavigationEffects.ts](../src/app/useNavigationEffects.ts)가 페이지 이동 후 스크롤과 포커스 동작을 처리합니다.

- 영업점 페이지에 `office`가 있으면 영업점 상세(`#office`)가, 대출 페이지에 `product`가 있으면 상품 상세(`#detail`)가 화면 중앙에 오도록 스크롤합니다. 상품 선택이 섹션 이동보다 우선합니다.
- `section`이 `terms`, `documents`, `comparison`이면 해당 섹션의 시작 부분이 화면 상단에 오도록 스크롤합니다. 비교표는 그룹대출 페이지에만 있습니다.
- 지정한 요소를 찾지 못하면 페이지 맨 위로 스크롤합니다. 대상이 지정되지 않은 경우에는 첫 렌더링 때, 페이지 키가 바뀔 때, 직전 주소에 `section`이 있을 때만 맨 위로 스크롤합니다.
- 첫 렌더링 이후 **페이지 키가 바뀔 때만** `main`으로 포커스를 옮깁니다. 이때 `preventScroll: true`로 스크롤 위치를 유지합니다.

## 다국어와 글꼴

[src/i18n/types.ts](../src/i18n/types.ts)의 `tr(en, ko, my)`가 `Localized` 객체를 만듭니다. [index.ts](../src/i18n/index.ts)의 `mergeLabels`는 영역별 문구를 합치고 중복 키가 있으면 예외를 던집니다. UI 문구는 `t.commonCalculator`처럼, 데이터는 `product.name[lang]`처럼 읽습니다. 초기 언어는 `en`이며 새로고침하면 영어로 돌아갑니다. `useNavigationEffects`가 `<html>`의 `lang` 속성과 문서 제목(`document.title`)을 갱신합니다.

- [fonts.css](../src/styles/fonts.css)는 Noto Sans 라틴 가변 글꼴(100–900)과 Noto Sans Myanmar 정적 글꼴(400·600·700)을 등록합니다. Fontsource 파일을 빌드에 포함하므로 외부 글꼴 서버로 요청을 보내지 않습니다.
- `lang === 'ko'`일 때만 `@fontsource-variable/noto-sans-kr`를 동적으로 가져옵니다. 한 번 시작한 로드 Promise를 재사용하고, 로드에 실패하면 시스템 대체 글꼴을 사용합니다. 다음에 한국어로 전환할 때 다시 시도합니다. `--ibk-font`는 라틴 글꼴을 첫 번째로 유지합니다.
- `:root:lang(my)`는 위아래로 겹치는 문자를 위해 히어로·제목·본문 줄 높이를 각각 1.6·1.65·1.75로 늘리고 히어로·제목 자간을 0으로 설정합니다.
- [BranchesPage.tsx](../src/pages/BranchesPage.tsx)는 본사 주소에 선택 언어를 적용합니다. 나머지 지점은 모든 언어에서 미얀마어 원문을 쓰므로 표와 상세 주소에 `lang="my"`를 지정합니다. 표의 `.offices td:lang(my)`에는 줄 높이 1.9를 적용합니다.

## CSS 적용 순서와 공통 규칙

[src/styles/index.css](../src/styles/index.css)의 import 순서입니다. 선택자 우선순위가 같으면 뒤의 선언이 앞의 값을 덮어씁니다.

```text
fonts.css
tokens.css
base.css
components/controls.css
components/chrome.css
components/dialogs.css
components/panels-tables.css
pages/home.css
pages/loans.css
pages/directory.css
pages/company.css
```

공통 값은 [tokens.css](../src/styles/tokens.css)에서 관리합니다.

| 항목      | 적용 기준                                                                                                                                                                                               |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 색상      | 주요 버튼은 `--ibk-primary`(#004ca5), 강조 제목은 `--ibk-deep`(#004f9d), 홈 게시판의 날짜·활성 탭은 `--ibk-accent`(#0082c1)를 사용합니다.                                                               |
| `z-index` | `--ibk-z-` 접두사 뒤에 `base` 1, `ctrl` 2, `bar` 5, `overlay` 10, `header` 20, `toast` 60, `skip` 100을 씁니다. `Dialog`는 네이티브 `<dialog>`의 `showModal()`로 엽니다.                                |
| 모서리    | 좌상·우상·우하·좌하 순으로 계산기 `--ibk-radius-calc`는 `60px 60px 6px 60px`, 추천상품 `--ibk-radius-featured`는 `60px 60px 6px 90px`입니다. 767px 이하에서는 계산기만 `40px 40px 6px 40px`로 바뀝니다. |

- **1024px**부터 데스크톱 헤더를 사용합니다. 1023px 이하에서는 메뉴 버튼과 드로어를 사용합니다.
- **768px** 미만에서는 홈이 한 열로 바뀝니다. `HomePage.tsx`도 `(max-width: 767px)`로 게시판 세 개를 하나의 탭형 게시판으로 합치므로 CSS와 함께 수정하세요.
- **410px 이하**에서는 빠른 메뉴, 홈 카드 제목, 영업점 검색창의 여백과 글자 크기 등을 추가로 조정합니다.
- `.ibk-detail-panel`은 상품 상세, 영업점 상세, 채용 공고가 공유합니다. `components/panels-tables.css`에서 수정하면 세 화면을 모두 확인하세요.
- 검색창의 공통 클래스는 `.ibk-search`입니다. 헤더·드로어의 `SearchButton`은 `.ibk-search--trigger`, 입력란이 있는 `SearchBox`는 `.ibk-search--field`로 구분합니다.

## SVG와 공식 IBK CI

[src/components/svgManifest.ts](../src/components/svgManifest.ts)의 `svgMarkup`은 승인된 정적 SVG입니다. [SvgSprite.tsx](../src/components/SvgSprite.tsx)가 `dangerouslySetInnerHTML`로 한 번 삽입하므로 CMS 응답이나 사용자 입력을 섞지 마세요.

[Icon.tsx](../src/components/Icon.tsx)은 `SymbolId`로 `symbolBoxes`의 `viewBox`를 찾고 `<use>`로 심벌을 참조합니다. 새 심벌을 추가할 때는 SVG와 `symbolBoxes` 양쪽에 같은 ID와 `viewBox`를 등록하고 `tests/integrity.test.ts`의 심벌 개수도 갱신하세요. 카드의 곡면 장식인 `art-dome`은 너비에 맞게 늘어나도록 심벌과 바깥 SVG 모두 `preserveAspectRatio="none"`을 유지하세요.

**브랜드 승인 없이 공식 CI를 변경하지 마세요.** `ibk-emblem`의 `#0099DA`, `#F15C21`, `#0055A2`를 UI 토큰 색으로 바꾸지 마세요. `ibk-logo`의 세 텍스트 요소로 구성된 워드마크를 단일 이미지나 하나의 `<path>`로 합치지 마세요.
